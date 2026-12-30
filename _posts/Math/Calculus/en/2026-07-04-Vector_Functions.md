---
title: "Curves and Vector Functions"
description: "We introduce vector-valued functions, which trace out space curves with a single parameter, and define velocity, acceleration, and the unit tangent vector by componentwise differentiation. We also cover arc length and the arc length parameter, curvature and the unit normal vector, and the decomposition of acceleration."
excerpt: "Vector-valued functions and parametrized curves, velocity and tangents, arc length, the curvature formula, and the decomposition of acceleration"

categories: [Math / Calculus]
permalink: /en/math/calculus/vector_functions
sidebar: 
    nav: "calculus-en"

date: 2026-07-04
weight: 13
translated_at: 2026-12-10T15:21:09+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-12T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
So far, we have dealt only with functions $f:\mathbb{R}\rightarrow\mathbb{R}$ from real numbers to real numbers. Frankly, apart from the rigorous $\epsilon$-$\delta$ definition of a limit, little of this has gone beyond high school mathematics. We now generalize and turn to genuinely new material. The generalization is to higher dimensions, and we can raise the dimension of either the domain or the codomain. In this post, we treat the latter first, that is, functions $\mathbf{r}:\mathbb{R}\rightarrow\mathbb{R}^n$ sending one real number to several. Such a vector-valued function traces out a curve in space with a single parameter. We can think of the curve as the path of a point moving in time, so that derivatives acquire the physical meaning of velocity and acceleration, and integration measures the length of the curve.

## Vector Spaces

A curve is a function that takes one real number and returns a point consisting of several real numbers, that is, a function into $\mathbb{R}^n$. We therefore begin with a brief summary of the structure of this space. The space $\mathbb{R}^n$ is a *vector space*, and its elements are called *vectors*. A vector is written as a tuple

$$\mathbf{a}=(a_1, \ldots, a_n)\qquad (a_i\in\mathbb{R})$$

and there are two basic operations on vectors. One is *addition*, which adds two vectors $\mathbf{v}=(v_1,\ldots,v_n)$ and $\mathbf{w}=(w_1,\ldots,w_n)$ as

$$\mathbf{v}+\mathbf{w}=(v_1+w_1,\ldots,v_n+w_n)$$

and the other is *scalar multiplication* by a real number $c$, given by

$$c\mathbf{v}=(cv_1,\ldots,cv_n)$$

These are the familiar vector operations of the coordinate plane carried over to $n$ dimensions, and the commutative, associative, and distributive laws hold as expected. In particular, the vectors

$$\mathbf{e}_1=(1,0,\ldots, 0,0),\ldots, \mathbf{e}_n=(0,0,\ldots, 0,1)$$

are called the *standard basis vectors*, and any vector can be written in terms of them as

$$\mathbf{v}=\sum_{i=1}^n v_i \mathbf{e}_i$$

Since we work in Euclidean space, we also use the inner product and the norm. The *inner product* of two vectors $\mathbf{v},\mathbf{w}\in\mathbb{R}^n$ is the sum of the coordinatewise products

$$\mathbf{v}\cdot \mathbf{w}=v_1w_1+\cdots+v_nw_n$$

and the *norm*, or magnitude, of a vector is then given by $\lVert \mathbf{v}\rVert=\sqrt{\mathbf{v}\cdot \mathbf{v}}$. The inner product is also used to measure the angle between two vectors. In particular, two vectors are said to be *orthogonal* if $\mathbf{v}\cdot \mathbf{w}=0$.

In three-dimensional space $\mathbb{R}^3$, there is also the *cross product*. For two vectors $\mathbf{v},\mathbf{w}\in\mathbb{R}^3$, the cross product $\mathbf{v}\times \mathbf{w}$ is the vector orthogonal to both $\mathbf{v}$ and $\mathbf{w}$ whose direction is given by the right-hand rule and whose magnitude is the area of the parallelogram spanned by $\mathbf{v}$ and $\mathbf{w}$. In coordinates, it is computed as

$$\mathbf{v}\times \mathbf{w}=(v_2w_3-v_3w_2, v_3w_1-v_1w_3, v_1w_2-v_2w_1)$$

In this post, we use the cross product mainly to compute the curvature of curves in three dimensions.

## Vector-Valued Functions

We begin with the following definition.

::: Definition 1
A function $\mathbf{r}\colon I \rightarrow \mathbb{R}^n$ that assigns to each $t$ in an interval $I \subseteq \mathbb{R}$ a point $\mathbf{r}(t)=(x_1(t), \ldots, x_n(t)) \in \mathbb{R}^n$ is called a *vector-valued function* or *parametrized curve*, and the functions $x_i$ are called its *component functions*.
:::

Intuitively, such a function assigns different points of the vector space as $t$ varies, and we can think of it as describing the path of a point moving in time.

The limit of a vector-valued function is defined just as in one dimension. We say that $\mathbf{r}$ converges to the vector $\mathbf{v}$ as $t\rightarrow t_0$ if for every $\epsilon>0$ there exists $\delta>0$ such that

$$0<\lvert t-t_0\rvert<\delta\implies \lVert \mathbf{r}(t)-\mathbf{v}\rVert<\epsilon$$

By the definition of the norm, for each $i$ we have

$$\lvert x_i(t)-v_i\rvert=\sqrt{(x_i(t)-v_i)^2}\leq\sqrt{\sum_{j=1}^n (x_j(t)-v_j)^2}=\lVert\mathbf{r}(t)-\mathbf{v}\rVert$$

so if $\mathbf{r}(t)\rightarrow\mathbf{v}$, then $x_i(t)\rightarrow v_i$ for each component. Conversely, if all the components converge, then

$$\lVert\mathbf{r}(t)-\mathbf{v}\rVert^2=\sum_i(x_i(t)-v_i)^2\rightarrow 0$$

and hence $\mathbf{r}(t)\rightarrow\mathbf{v}$. Thus a vector-valued function converges if and only if each of its component functions does. In particular, both continuity and differentiation of vector-valued functions can be defined componentwise.

::: Proposition 2
If each component function of $\mathbf{r}(t)=(x_1(t), \ldots, x_n(t))$ is differentiable at $t$, then $\mathbf{r}$ is also differentiable at $t$, and $\mathbf{r}'(t)=(x_1'(t), \ldots, x_n'(t))$.
:::

::: Proof
The $i$-th component of the difference quotient $(\mathbf{r}(t+h)-\mathbf{r}(t))/h$ is precisely $(x_i(t+h)-x_i(t))/h$. Since each component has limit $x_i'(t)$, we have $\mathbf{r}'(t)=(x_1'(t), \ldots, x_n'(t))$.
:::

By a similar argument, rules such as the product rule carry over from scalar functions to the various products of vectors.

::: Proposition 3 (Differentiation rules)
If $\mathbf{u}, \mathbf{v}\colon I \rightarrow \mathbb{R}^n$ are differentiable, $f\colon I \rightarrow \mathbb{R}$ is differentiable, and $\varphi\colon J \rightarrow I$ is a differentiable real-valued function, then

$$(f \mathbf{u})'=f' \mathbf{u}+f \mathbf{u}', \qquad (\mathbf{u} \cdot \mathbf{v})'=\mathbf{u}' \cdot \mathbf{v}+\mathbf{u} \cdot \mathbf{v}', \qquad (\mathbf{u} \circ \varphi)'(t)=\varphi'(t) \mathbf{u}'(\varphi(t))$$

and when $n=3$, the cross product satisfies $(\mathbf{u} \times \mathbf{v})'=\mathbf{u}' \times \mathbf{v}+\mathbf{u} \times \mathbf{v}'$.
:::

::: Proof
Written out in components, all of these reduce to the product rule and chain rule for scalar functions. For instance, the inner product is $\mathbf{u} \cdot \mathbf{v}=\sum_i u_i v_i$, so $(\mathbf{u} \cdot \mathbf{v})'=\sum_i (u_i' v_i+u_i v_i')=\mathbf{u}' \cdot \mathbf{v}+\mathbf{u} \cdot \mathbf{v}'$. Each component of the cross product is a sum of products of the form $u_i v_j$, and the scalar multiple has components $f u_i$, so both are proved in the same way. For the composition, we apply [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="odgwr" } to each component.
:::

One useful consequence of this proposition is that if $\lVert \mathbf{u}(t)\rVert$ is constant, then $\mathbf{u} \cdot \mathbf{u}=\lVert \mathbf{u}\rVert^2$ is also constant, so $(\mathbf{u} \cdot \mathbf{u})'=2 \mathbf{u} \cdot \mathbf{u}'=0$, i.e., $\mathbf{u} \perp \mathbf{u}'$. Geometrically, the rate of change of a vector of constant length is always perpendicular to the vector itself. In circular motion, for example, the velocity is perpendicular to the position vector.

## Velocity and Acceleration

As we have seen, vector-valued functions are a good tool for describing physical phenomena.

::: Definition 4
For a curve $\mathbf{r}(t)$, we call $\mathbf{r}'(t)$ the *velocity*, its magnitude $\lVert \mathbf{r}'(t)\rVert$ the *speed*, and $\mathbf{r}''(t)$ the *acceleration*. At a point where $\mathbf{r}'(t) \neq 0$, we call

$$\mathbf{T}(t)=\frac{\mathbf{r}'(t)}{\lVert \mathbf{r}'(t)\rVert}$$

the *unit tangent vector*.
:::

The velocity points in the direction of motion along the curve, and its magnitude is how fast the point moves. The unit tangent vector retains only the direction of the velocity. For it to be well-defined, we require the parametrized curve $\mathbf{r}$ to be a *$C^1$-regular curve*, that is, to satisfy both of the following conditions.

1. $\mathbf{r}$ is *$C^1$*. That is, the velocity vector $\mathbf{r}'(t)$ exists and is continuous.
2. $\mathbf{r}$ is *regular*. That is, $\mathbf{r}'(t)$ is nowhere $0$.

The second condition ensures that the unit tangent vector $\mathbf{T}$ is well-defined everywhere, and the first ensures that $\mathbf{T}(t)$ is continuous. In this post, all curves are $C^1$-regular unless otherwise stated.

Given a moving object, one thing we want to know is how far it travels over a period of time. As in one dimension, we obtain this by integrating the speed. More rigorously, we approximate the curve by a polygonal path joining points on it. For a partition

$$a=t_0<\cdots<t_m=b$$

we form the sum of the segment lengths

$$\sum_k \lVert \mathbf{r}(t_k)-\mathbf{r}(t_{k-1})\rVert$$

and show that, as the partition is refined, this converges to a Riemann sum of $\lVert \mathbf{r}'(t)\rVert$.

{% diagram Math/Calculus/Vector_Functions-1.svg width="24.39em" alt="Polygonal approximation of a curve" %}

Written as an integral, this gives the following definition.

::: Definition 5
The *arc length* of a $C^1$ curve $\mathbf{r}\colon [a, b] \rightarrow \mathbb{R}^n$ is

$$L=\int_a^b \lVert \mathbf{r}'(t)\rVert \dd{t}$$
:::

Since the integrand $\lVert \mathbf{r}'(t)\rVert$ is continuous, it is integrable ([§Integration, ⁋Theorem 12](/en/math/calculus/integration#thm12){: data-lid="s9kqi" }). Now suppose we reparametrize the same curve as $\tilde{\mathbf{r}}(\tau)=\mathbf{r}(\varphi(\tau))$, where $\varphi\colon [\alpha, \beta]\rightarrow [a, b]$ is a $C^1$ function with $\varphi(\alpha)=a$, $\varphi(\beta)=b$, and $\varphi'>0$. Then [Proposition 3](#prop3){: data-lid="eqmtb" } and integration by substitution yield

$$\int_\alpha^\beta \lVert \tilde{\mathbf{r}}'(\tau)\rVert \dd{\tau}=\int_\alpha^\beta \lVert \mathbf{r}'(\varphi(\tau))\rVert\varphi'(\tau) \dd{\tau}=\int_a^b \lVert \mathbf{r}'(t)\rVert \dd{t}$$

so the arc length $L$ is a geometric quantity independent of the choice of parametrization. Consider the arc length measured from the starting point,

$$s(t)=\int_a^t \lVert \mathbf{r}'(\tau)\rVert \dd{\tau}$$

By [§Fundamental Theorem of Calculus, ⁋Theorem 1](/en/math/calculus/fundamental_theorem_of_calculus#thm1){: data-lid="w1d38" } and the condition $\mathbf{r}'(t)\neq 0$, we have $s'(t)=\lVert \mathbf{r}'(t)\rVert>0$. Hence $s$ is an increasing function, and we can solve for $t$ in terms of $s$ and reparametrize the curve by arc length.

::: Proposition 6
A curve parametrized by arc length $s$ has unit speed. That is, $\lVert d\mathbf{r}/\dd{s}\rVert=1$.
:::

::: Proof
By the chain rule, $d\mathbf{r}/\dd{t}=(d\mathbf{r}/\dd{s})(\dd{s}/\dd{t})$, and $\dd{s}/\dd{t}=\lVert \mathbf{r}'(t)\rVert=\lVert d\mathbf{r}/\dd{t}\rVert$, so $\lVert d\mathbf{r}/\dd{s}\rVert=\lVert d\mathbf{r}/\dd{t}\rVert / (\dd{s}/\dd{t})=1$.
:::

A parametrization obtained in this way is called an *arc length parametrization*.

## Curvature

We measure how much a curve bends by how fast the direction of its unit tangent vector changes as we move along it. If we move along the curve faster, however, the direction also changes faster, so to measure the bending of the shape itself, we must fix a common speed. Moreover, this quantity involves differentiating the unit tangent vector, which already comes from differentiating the curve, so we now need *twice continuously differentiable* curves. That is, we assume that the acceleration vector $\mathbf{r}''(t)$ also exists and is continuous.

::: Definition 7
The *curvature* of a twice continuously differentiable regular curve is the magnitude

$$\kappa=\left\lVert \frac{d\mathbf{T}}{\dd{s}}\right\rVert$$

of the rate of change of the unit tangent vector with respect to arc length.

When $d\mathbf{T}/\dd{s} \neq 0$, the unit vector in its direction

$$\mathbf{N}=\frac{d\mathbf{T}/\dd{s}}{\lVert d\mathbf{T}/\dd{s}\rVert}$$

is called the *unit normal vector*.
:::

Note that by [Proposition 6](#prop6){: data-lid="smni0" }, $\mathbf{T}=d\mathbf{r}/\dd{s}$ is a unit vector. As observed right after [Proposition 3](#prop3){: data-lid="xseen" }, the rate of change of a vector of constant length is perpendicular to the vector itself, so $d\mathbf{T}/\dd{s} \perp \mathbf{T}$. In other words, the unit normal vector $\mathbf{N}$ is always perpendicular to the tangent, and it points inward, toward the side to which the curve bends.

For instance, for a straight line $\mathbf{r}(t)=\mathbf{p}+t\mathbf{v}$ ($\mathbf{v}\neq 0$), the unit tangent vector $\mathbf{T}$ is constant, so $\kappa=0$. By contrast, the circle of radius $R$

$$\mathbf{r}(t)=(R\cos t, R\sin t)$$

has constant speed $R$, so its arc length parametrization is given by $\mathbf{r}(s)=(R\cos(s/R), R\sin(s/R))$. From

$$\mathbf{T}(s)=(-\sin(s/R), \cos(s/R))$$

we obtain

$$\frac{d\mathbf{T}}{\dd{s}}=\left(-\frac{1}{R}\cos\frac{s}{R}, -\frac{1}{R}\sin\frac{s}{R}\right)$$

so the curvature is $\kappa=\lVert d\mathbf{T}/\dd{s}\rVert=1/R$. Thus, the smaller the radius, the more sharply the circle bends and the larger its curvature; as $R$ grows without bound, the curvature decreases and the circle approaches a straight line.

The definition above applies to curves in $n$-dimensional space for any $n$, but in $3$-dimensional space the cross product makes the curvature easier to compute. The following formula is especially convenient because it applies directly, without an arc length parametrization.

::: Proposition 8 (Curvature formula)
The curvature of a twice continuously differentiable regular curve $\mathbf{r}(t)$ in $3$-dimensional space is

$$\kappa=\frac{\lVert \mathbf{r}' \times \mathbf{r}''\rVert}{\lVert \mathbf{r}'\rVert^3}$$

and in particular, the curvature of a plane curve $y=f(x)$ is

$$\kappa=\frac{\lvert f''\rvert}{(1+f'^2)^{3/2}}$$
:::

::: Proof
Set $v=\lVert \mathbf{r}'\rVert=\dd{s}/\dd{t}$, so that $\mathbf{r}'=v\mathbf{T}$. By the product rule,

$$\mathbf{r}''=v'\mathbf{T}+v\mathbf{T}'(t)$$

and from the chain rule $\mathbf{T}'(t)=(d\mathbf{T}/\dd{s})v$ together with $\lVert d\mathbf{T}/\dd{s}\rVert=\kappa$, we have $\lVert \mathbf{T}'(t)\rVert=\kappa v$. Therefore,

$$\mathbf{r}' \times \mathbf{r}''=(v\mathbf{T}) \times (v'\mathbf{T}+v\mathbf{T}'(t))=v^2(\mathbf{T} \times \mathbf{T}'(t))$$

where the second equality follows from $\mathbf{T}\times \mathbf{T}=0$. Now $\mathbf{T}$ is a unit vector, so $\mathbf{T} \perp \mathbf{T}'(t)$ by the observation right after [Proposition 3](#prop3){: data-lid="iz0v0" } that the rate of change of a vector of constant length is perpendicular to the vector itself. Thus $\lVert \mathbf{T} \times \mathbf{T}'(t)\rVert=\lVert \mathbf{T}'(t)\rVert=\kappa v$, and hence

$$\lVert \mathbf{r}' \times \mathbf{r}''\rVert=v^3 \kappa=\lVert \mathbf{r}'\rVert^3 \kappa$$

which gives the desired formula. The formula for a plane curve $y=f(x)$ follows by setting $\mathbf{r}(x)=(x, f(x),0)$ and applying the $3$-dimensional formula directly.
:::

In the proof, differentiating $\mathbf{r}'=v\mathbf{T}$ once more gave $\mathbf{r}''=v'\mathbf{T}+v\mathbf{T}'(t)$. At any point where $\kappa \neq 0$, we have $d\mathbf{T}/\dd{s}=\kappa\mathbf{N}$ and hence $\mathbf{T}'(t)=\kappa v\mathbf{N}$, so at such points we can write $\mathbf{r}''=v'\mathbf{T}+\kappa v^2\mathbf{N}$. Physically, this says that the acceleration of a moving object splits into a tangential component and a normal component.

::: Proposition 9 (Decomposition of acceleration)
At any point of a twice continuously differentiable regular curve where $\kappa \neq 0$, the acceleration decomposes as

$$\mathbf{r}''=\frac{\dd{v}}{\dd{t}}\mathbf{T}+\kappa v^2\mathbf{N}$$

where $v=\lVert \mathbf{r}'\rVert$ is the speed.
:::

For example, for motion at constant speed we have $\dd{v}/\dd{t}=0$, so the acceleration is purely normal, with magnitude $\kappa v^2$. In particular, for circular motion of radius $R$, we have $\kappa=1/R$, so the magnitude of the centripetal acceleration is $v^2/R$.

{% interactive Math/Calculus/Vector_Functions-2 width="24em" alt="Tangential and normal components of acceleration" %}

::: Example 10 (Helix)
For the helix $\mathbf{r}(t)=(\cos t, \sin t, t)$, we have $\mathbf{r}'(t)=(-\sin t, \cos t, 1)$ and $\mathbf{r}''(t)=(-\cos t, -\sin t, 0)$. The cross product is

$$\mathbf{r}' \times \mathbf{r}''=(\sin t, -\cos t, 1), \qquad \lVert \mathbf{r}' \times \mathbf{r}''\rVert=\sqrt{2}$$

and since $\lVert \mathbf{r}'\rVert=\sqrt{2}$, the curvature is constant, equal to $\kappa=\sqrt{2}/(\sqrt{2})^3=1/2$. Because the speed $v=\sqrt{2}$ is constant, [Proposition 9](#prop9){: data-lid="oh44e" } shows that the acceleration has only a normal component, of magnitude $\kappa v^2=(1/2)\cdot 2=1$. Indeed, a direct computation also gives $\lVert \mathbf{r}''(t)\rVert=\lVert(-\cos t, -\sin t, 0)\rVert=1$.

{% interactive Math/Calculus/Vector_Functions-3 width="16em" alt="Velocity and acceleration of the helix" %}
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
