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
What we ultimately wish to study is the calculus of general functions $\mathbb{R}^m\rightarrow\mathbb{R}^n$. We first prepared for this by raising the dimension of the codomain in [§Curves and Vector Functions](/en/math/calculus/vector_functions){: data-lid="glm3l" }, and raising the dimension of the domain from [§Multivariable Functions and Partial Derivatives](/en/math/calculus/partial_derivatives){: data-lid="q8s28" } onward. We now combine the two directions into one to begin the general case in which both the domain and the codomain are multidimensional. In particular, the most natural object is a function $\mathbb{R}^n\rightarrow\mathbb{R}^n$ whose domain and codomain have the same dimension; it then takes an $n$-dimensional vector and outputs an $n$-dimensional vector.

## Vector Fields

In practice, within the scope of calculus, we will mostly work in $3$ dimensions and its $2$-dimensional subspace, but in any case the following definitions make sense in general dimensions.

::: Definition 1
Given a domain $D \subseteq \mathbb{R}^n$, a function assigning to each point $\mathbf{x}$ a vector $\mathbf{F}(\mathbf{x}) \in \mathbb{R}^n$, namely $\mathbf{F}\colon D \rightarrow \mathbb{R}^n$, is called a *vector field*. In the plane we write $\mathbf{F}(x,y)=(P(x,y), Q(x,y))$, and in space we write $\mathbf{F}(x,y,z)=(P, Q, R)$; if each component function is $C^1$, we call $\mathbf{F}$ a $C^1$ vector field.
:::

The most intuitive way to understand a vector field is as a picture with an arrow attached at each point, emanating from that point. For example, in a fluid flow, representing the fluid velocity at each point forms a vector field. We already know one such object ([§Multivariable Functions and Partial Derivatives, ⁋Definition 2](/en/math/calculus/partial_derivatives#def2){: data-lid="8byij" }).

::: Definition 2
The vector field given by the gradient of a $C^1$ scalar field $f$, namely $\nabla f=(\partial f/\partial x_1, \ldots, \partial f/\partial x_n)$, is called the *gradient field* of $f$. If for some scalar field $f$ we can write $\mathbf{F}=\nabla f$, then the vector field $\mathbf{F}$ is called a *conservative field*, and $f$ is called a *potential* of $\mathbf{F}$.
:::

To give some physical intuition, a conservative field $\mathbf{F}$ represents a force acting at each point in space, and the potential function $f$ corresponds (up to a sign) to the potential defined by this force. Gravitational and electric fields are prime examples.

::: Example 3
The vector field defined on space excluding the origin by

$$\mathbf{F}(\mathbf{x})=-\frac{\mathbf{x}}{\lVert\mathbf{x}\rVert^3} \qquad (\mathbf{x}\neq 0)$$

is conservative. Indeed, differentiating $f(\mathbf{x})=1/\lVert\mathbf{x}\rVert=(x_1^2+\cdots+x_n^2)^{-1/2}$ with respect to each variable $x_i$ yields

$$\frac{\partial f}{\partial x_i}=-\frac{1}{2}(x_1^2+\cdots+x_n^2)^{-3/2}(2x_i)=-\frac{x_i}{\lVert\mathbf{x}\rVert^3}$$

so we can verify that $\nabla f=\mathbf{F}$.
:::

## Divergence and Curl

On the other hand, not every vector field is conservative, so determining whether a given $\mathbf{F}$ is the gradient of some $f$ becomes a central problem. The operations used for this determination are those in the following definition; in particular, since defining $\curl$ requires the cross product, we have no choice but to restrict ourselves to $3$ dimensions.

::: Definition 4
The *divergence* of a $C^1$ vector field $\mathbf{F}=(P, Q, R)$ is the scalar field

$$\divergence \mathbf{F}=\nabla \cdot \mathbf{F}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}$$

and its *curl* is the vector field

$$\curl \mathbf{F}=\nabla \times \mathbf{F}=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}, \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}, \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)$$

Viewing a planar vector field $\mathbf{F}=(P, Q)$ as a $z$-independent vector field $(P, Q, 0)$, we have $\curl \mathbf{F}=(0, 0, \partial Q/\partial x-\partial P/\partial y)$, and we call this last component the curl of the planar vector field.
:::

The two notations $\nabla\cdot \mathbf{F}$ and $\nabla \times \mathbf{F}$ above are formal, obtained by treating $\nabla=(\partial_x, \partial_y, \partial_z)$ as a vector and taking the dot and cross products.

::: Example 5
The radially outward vector field $\mathbf{F}(x,y,z)=(x, y, z)$ has $\divergence \mathbf{F}=1+1+1=3$, which is positive everywhere. Intuitively, this calculation tells us that the vector field points *outward* at every point. Meanwhile, $\curl \mathbf{F}=0$. We can think of this as meaning that $\mathbf{F}$ has no rotational component at all and consists purely of an outward component.

{% diagram Math/Calculus/Vector_Fields-1.svg width="14.01em" alt="Vector field F=(x,y,z) on the xy-plane" %}

As a contrasting example, the vector field rotating around the $z$-axis, $\mathbf{G}(x,y,z)=(-y, x, 0)$, has $\divergence \mathbf{G}=0$ but $\curl \mathbf{G}=(0, 0, 2)$, showing that it is a vector field rotating about the $z$-axis.

{% diagram Math/Calculus/Vector_Fields-2.svg width="14.01em" alt="Vector field G=(-y,x,0) on the xy-plane" %}
:::

We now examine how these determine whether a given vector field is conservative. To do so, we first need the following.

::: Proposition 6
For a $C^2$ function $f$ and a $C^2$ vector field $\mathbf{F}$, the identities

$$\curl(\nabla f)=0, \qquad \divergence(\curl \mathbf{F})=0$$

hold.
:::

::: Proof
The first component of the curl of $\nabla f=(f_x, f_y, f_z)$ is $\partial_y f_z-\partial_z f_y=f_{zy}-f_{yz}$, which is $0$ by [§Multivariable Functions and Partial Derivatives, ⁋Theorem 7](/en/math/calculus/partial_derivatives#thm7){: data-lid="e0214" }, and the remaining two components are $0$ for the same reason. Moreover, the divergence of $\curl \mathbf{F}=(R_y-Q_z, P_z-R_x, Q_x-P_y)$ can be grouped as

$$\partial_x(R_y-Q_z)+\partial_y(P_z-R_x)+\partial_z(Q_x-P_y)=(R_{yx}-R_{xy})+(P_{zy}-P_{yz})+(Q_{xz}-Q_{zx})$$

and applying [§Multivariable Functions and Partial Derivatives, ⁋Theorem 7](/en/math/calculus/partial_derivatives#thm7){: data-lid="o06o9" } again to each parenthesized expression shows that it is $0$.
:::

The first identity gives a necessary condition for a vector field to be conservative. If a $C^1$ vector field $\mathbf{F}$ satisfies $\mathbf{F}=\nabla f$, then all first-order partial derivatives of the potential function $f$ are $C^1$, meaning that $f$ is $C^2$, and hence, by [Proposition 6](#prop6){: data-lid="sf1fu" }, $\curl \mathbf{F}=\curl(\nabla f)=0$. Therefore, a vector field whose curl is not $0$ can never be conservative. From this we obtain the following.

::: Proposition 7
Every conservative vector field is irrotational. That is, if a $C^1$ vector field $\mathbf{F}$ is conservative, then $\curl \mathbf{F}=0$. For a planar vector field $\mathbf{F}=(P, Q)$, this is equivalent to $\partial Q/\partial x=\partial P/\partial y$.
:::

However, this condition is only necessary, and its converse does not hold. Interestingly, this converse depends on the shape of the domain: if the domain has no *holes*, the converse holds as well, whereas if it has holes, there exist vector fields that are irrotational yet not conservative.

::: Example 8
Consider $\mathbf{F}=(2xy, x^2+z, y)$. Computing its curl gives

$$\curl \mathbf{F}=(\partial_y y-\partial_z(x^2+z), \partial_z(2xy)-\partial_x y, \partial_x(x^2+z)-\partial_y(2xy))=(1-1, 0, 2x-2x)=0$$

so it may be conservative. Let us therefore check whether $\mathbf{F}=\nabla f$ can be solved for $f$.

Such an $f$ must first satisfy $f_x=2xy$ by the first component, so it must be of the form $f=x^2 y+g(y, z)$. Now differentiating this with respect to $y$ gives $f_y=x^2+g_y$, and if $\mathbf{F}$ is conservative, this value must match the second component of $\mathbf{F}$, namely $x^2+z$, so we must have $g_y=z$, that is, $g=yz+h(z)$. Finally, substituting this back into $f$, differentiating with respect to $z$, and matching coefficients requires $f_z=y+h'(z)=y$, so $h'=0$. Thus $f=x^2 y+yz$ can serve as a potential function, and indeed $\mathbf{F}=\nabla f$ holds.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
