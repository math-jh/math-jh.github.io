---
title: "Vector Fields"
description: "Introduces vector fields that assign a vector to each point in space, and defines gradient fields, conservative fields, and potentials. Defines the divergence and curl of a vector field, examines their meaning, and establishes differential identities and the irrotationality of conservative fields."
excerpt: "Vector fields, gradient and conservative fields, potentials, divergence, curl, and differential identities"

categories: [Math / Calculus]
permalink: /en/math/calculus/vector_fields
sidebar: 
    nav: "calculus-en"

date: 2026-07-06
weight: 16
translated_at: 2026-12-10T23:18:47+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-12T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
What we ultimately want to study is the calculus of general functions $\mathbb{R}^m\rightarrow\mathbb{R}^n$. In preparation, we raised the dimension of the codomain in [§Curves and Vector Functions](/en/math/calculus/vector_functions){: data-lid="glm3l" }, and the dimension of the domain from [§Multivariable Functions and Partial Derivatives](/en/math/calculus/partial_derivatives){: data-lid="q8s28" } onward. We now combine the two and begin the general case, in which both the domain and the codomain are multidimensional. The most natural case is that of functions $\mathbb{R}^n\rightarrow\mathbb{R}^n$, whose domain and codomain have the same dimension. Such a function takes an $n$-dimensional vector and returns an $n$-dimensional vector.

## Vector Fields

Within calculus we will work mostly in $3$ dimensions, or in its $2$-dimensional subspace, but the following definitions make sense in any dimension.

::: Definition 1
A *vector field* on a domain $D \subseteq \mathbb{R}^n$ is a function $\mathbf{F}\colon D \rightarrow \mathbb{R}^n$ that assigns a vector $\mathbf{F}(\mathbf{x}) \in \mathbb{R}^n$ to each point $\mathbf{x}$. We write $\mathbf{F}(x,y)=(P(x,y), Q(x,y))$ in the plane and $\mathbf{F}(x,y,z)=(P, Q, R)$ in space. If each component function is $C^1$, we call $\mathbf{F}$ a $C^1$ vector field.
:::

The most intuitive way to picture a vector field is to draw, at each point, an arrow starting from that point. For example, in a fluid flow, the velocities at the various points form a vector field. We already know one object of this kind. ([§Multivariable Functions and Partial Derivatives, ⁋Definition 2](/en/math/calculus/partial_derivatives#def2){: data-lid="8byij" })

::: Definition 2
The *gradient field* of a $C^1$ scalar field $f$ is the vector field given by its gradient $\nabla f=(\partial f/\partial x_1, \ldots, \partial f/\partial x_n)$. A vector field $\mathbf{F}$ that can be written as $\mathbf{F}=\nabla f$ for some scalar field $f$ is called a *conservative field*, and $f$ is called a *potential* of $\mathbf{F}$.
:::

Physically, a conservative field $\mathbf{F}$ represents a force acting at each point in space, and the potential function $f$ corresponds, up to sign, to the potential defined by this force. Gravitational and electric fields are the standard examples.

::: Example 3
The vector field defined on space minus the origin by

$$\mathbf{F}(\mathbf{x})=-\frac{\mathbf{x}}{\lVert\mathbf{x}\rVert^3} \qquad (\mathbf{x}\neq 0)$$

is conservative. Indeed, differentiating $f(\mathbf{x})=1/\lVert\mathbf{x}\rVert=(x_1^2+\cdots+x_n^2)^{-1/2}$ with respect to each variable $x_i$ yields

$$\frac{\partial f}{\partial x_i}=-\frac{1}{2}(x_1^2+\cdots+x_n^2)^{-3/2}(2x_i)=-\frac{x_i}{\lVert\mathbf{x}\rVert^3}$$

so $\nabla f=\mathbf{F}$.
:::

## Divergence and Curl

Not every vector field is conservative, so a central problem is to determine whether a given $\mathbf{F}$ is the gradient of some $f$. The operations used for this are defined below. Since the definition of $\curl$ requires the cross product, here we have no choice but to restrict ourselves to $3$ dimensions.

::: Definition 4
The *divergence* of a $C^1$ vector field $\mathbf{F}=(P, Q, R)$ is the scalar field

$$\divergence \mathbf{F}=\nabla \cdot \mathbf{F}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}$$

and its *curl* is the vector field

$$\curl \mathbf{F}=\nabla \times \mathbf{F}=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}, \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}, \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)$$

Regarding a planar vector field $\mathbf{F}=(P, Q)$ as the vector field $(P, Q, 0)$ independent of $z$, we have $\curl \mathbf{F}=(0, 0, \partial Q/\partial x-\partial P/\partial y)$. We call the last component the curl of the planar vector field.
:::

The notations $\nabla\cdot \mathbf{F}$ and $\nabla \times \mathbf{F}$ are formal: we treat $\nabla=(\partial_x, \partial_y, \partial_z)$ as a vector and take the dot and cross products.

::: Example 5
The radial vector field $\mathbf{F}(x,y,z)=(x, y, z)$ has $\divergence \mathbf{F}=1+1+1=3$, which is positive everywhere. Intuitively, this tells us that the vector field points *outward* at every point. Meanwhile, $\curl \mathbf{F}=0$, which we can interpret as saying that $\mathbf{F}$ has no rotational component at all and is purely outward.

{% diagram Math/Calculus/Vector_Fields-1.svg width="14.01em" alt="Vector field F=(x,y,z) on the xy-plane" %}

By contrast, the vector field $\mathbf{G}(x,y,z)=(-y, x, 0)$, which circles around the $z$-axis, has $\divergence \mathbf{G}=0$ but $\curl \mathbf{G}=(0, 0, 2)$, and the latter shows that it rotates about the $z$-axis.

{% diagram Math/Calculus/Vector_Fields-2.svg width="14.01em" alt="Vector field G=(-y,x,0) on the xy-plane" %}
:::

We now look at how these operations help determine whether a given vector field is conservative. First, we need the following.

::: Proposition 6
For a $C^2$ function $f$ and a $C^2$ vector field $\mathbf{F}$, we have

$$\curl(\nabla f)=0, \qquad \divergence(\curl \mathbf{F})=0$$
:::

::: Proof
The first component of the curl of $\nabla f=(f_x, f_y, f_z)$ is $\partial_y f_z-\partial_z f_y=f_{zy}-f_{yz}$, which is $0$ by [§Multivariable Functions and Partial Derivatives, ⁋Theorem 7](/en/math/calculus/partial_derivatives#thm7){: data-lid="e0214" }, and the other two components are $0$ for the same reason. The divergence of $\curl \mathbf{F}=(R_y-Q_z, P_z-R_x, Q_x-P_y)$ can be grouped as

$$\partial_x(R_y-Q_z)+\partial_y(P_z-R_x)+\partial_z(Q_x-P_y)=(R_{yx}-R_{xy})+(P_{zy}-P_{yz})+(Q_{xz}-Q_{zx})$$

and applying [§Multivariable Functions and Partial Derivatives, ⁋Theorem 7](/en/math/calculus/partial_derivatives#thm7){: data-lid="o06o9" } again to each parenthesized expression shows that it is $0$.
:::

The first identity gives a necessary condition for a vector field to be conservative. If a $C^1$ vector field $\mathbf{F}$ satisfies $\mathbf{F}=\nabla f$, then all first-order partial derivatives of the potential $f$ are $C^1$, so $f$ is $C^2$, and [Proposition 6](#prop6){: data-lid="sf1fu" } gives $\curl \mathbf{F}=\curl(\nabla f)=0$. Therefore, a vector field whose curl is not $0$ can never be conservative. We thus obtain the following.

::: Proposition 7
Conservative fields are irrotational. That is, if a $C^1$ vector field $\mathbf{F}$ is conservative, then $\curl \mathbf{F}=0$. For a planar vector field $\mathbf{F}=(P, Q)$, this condition is $\partial Q/\partial x=\partial P/\partial y$.
:::

However, this condition is only necessary, and the converse fails. Interestingly, whether the converse holds depends on the shape of the domain. If the domain has no *holes*, the converse holds as well, but if it has holes, there are vector fields that are irrotational yet not conservative.

::: Example 8
Consider $\mathbf{F}=(2xy, x^2+z, y)$. Its curl is

$$\curl \mathbf{F}=(\partial_y y-\partial_z(x^2+z), \partial_z(2xy)-\partial_x y, \partial_x(x^2+z)-\partial_y(2xy))=(1-1, 0, 2x-2x)=0$$

so $\mathbf{F}$ may be conservative. Let us see whether we can find $f$ satisfying $\mathbf{F}=\nabla f$.

From the first component, such an $f$ must satisfy $f_x=2xy$, so it has the form $f=x^2 y+g(y, z)$. Differentiating this with respect to $y$ gives $f_y=x^2+g_y$. If $\mathbf{F}$ is conservative, this must match the second component $x^2+z$ of $\mathbf{F}$, so $g_y=z$, that is, $g=yz+h(z)$. Finally, substituting this back into $f$, differentiating with respect to $z$, and comparing with the third component, we need $f_z=y+h'(z)=y$, so $h'=0$. Thus $f=x^2 y+yz$ is a candidate for the potential, and indeed $\mathbf{F}=\nabla f$.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
