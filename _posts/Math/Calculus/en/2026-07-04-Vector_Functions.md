---
title: "Curves and Vector Functions"
description: "Introduces vector-valued functions that trace space curves with a single parameter and defines velocity, acceleration, and the unit tangent vector via componentwise differentiation. Also covers arc length, the arc-length parameter, curvature, the unit normal vector, and the decomposition of acceleration."
excerpt: "Vector functions, parametric curves, velocity, tangents, arc length, curvature, and acceleration decomposition"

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
Up to this point, the only functions we have considered are maps $f:\mathbb{R}\rightarrow\mathbb{R}$ sending real numbers to real numbers; candidly, aside from the concept of a limit being rigorously defined using $\epsilon$-$\delta$, there has been little difference from what we learned in high school. We now generalize this to explore genuinely new material. The direction of generalization is to increase the dimension, which can be done either by raising the dimension of the domain or by raising the dimension of the codomain. In this post, we first treat the latter: functions $\mathbf{r}:\mathbb{R}\rightarrow\mathbb{R}^n$ that map a single real number to multiple real numbers. These are vector-valued functions tracing out curves in space with a single parameter; since they can be viewed as the trajectory of a point moving in time, differentiation acquires the physical meaning of velocity and acceleration, and integration measures the length of the curve.

## Vector Spaces

Since a curve is a function that takes a single real number and outputs a point consisting of several real numbers (that is, a function into $\mathbb{R}^n$), we first briefly summarize the structure of this space. $\mathbb{R}^n$ is a *vector space*, and an element of this space is called a *vector*. A vector is written as an ordered tuple

$$\mathbf{a}=(a_1, \ldots, a_n)\qquad (a_i\in\mathbb{R})$$

and there are two basic operations on vectors. One is *addition*, which adds two vectors $\mathbf{v}=(v_1,\ldots,v_n)$ and $\mathbf{w}=(w_1,\ldots,w_n)$ as

$$\mathbf{v}+\mathbf{w}=(v_1+w_1,\ldots,v_n+w_n)$$

and the other is *scalar multiplication* by a real number $c$, given by

$$c\mathbf{v}=(cv_1,\ldots,cv_n)$$

These operations directly carry over the vector operations from the coordinate plane to $n$ dimensions, and laws such as commutativity, associativity, and distributivity naturally hold. In particular, the vectors

$$\mathbf{e}_1=(1,0,\ldots, 0,0),\ldots, \mathbf{e}_n=(0,0,\ldots, 0,1)$$

are called the *standard basis vectors*, and using them, any vector can be written as

$$\mathbf{v}=\sum_{i=1}^n v_i \mathbf{e}_i$$

Because the space we work in is Euclidean space, we also use an inner product and a norm on it. The *inner product* of two vectors $\mathbf{v},\mathbf{w}\in\mathbb{R}^n$ is defined as the sum of the coordinatewise products

$$\mathbf{v}\cdot \mathbf{w}=v_1w_1+\cdots+v_nw_n$$

and from this, the *norm* (that is, the magnitude) of a vector is given by $\lVert \mathbf{v}\rVert=\sqrt{\mathbf{v}\cdot \mathbf{v}}$. The inner product is also used to measure the angle between two vectors; in particular, when $\mathbf{v}\cdot \mathbf{w}=0$, the two vectors are said to be *orthogonal* to each other.

Meanwhile, in three-dimensional space $\mathbb{R}^3$, the *cross product* is additionally defined. For two vectors $\mathbf{v},\mathbf{w}\in\mathbb{R}^3$, the cross product $\mathbf{v}\times \mathbf{w}$ is the vector orthogonal to both $\mathbf{v}$ and $\mathbf{w}$ whose direction follows the right-hand rule and whose magnitude equals the area of the parallelogram formed by $\mathbf{v}$ and $\mathbf{w}$. In coordinates, it is computed as

$$\mathbf{v}\times \mathbf{w}=(v_2w_3-v_3w_2, v_3w_1-v_1w_3, v_1w_2-v_2w_1)$$

In this post, we mainly use the cross product as a tool for computing the curvature of three-dimensional curves.

## Vector-Valued Functions

Then we can first make the following definition.

::: Definition 1
A function on an interval $I \subseteq \mathbb{R}$ assigning to each $t$ a point $\mathbf{r}(t)=(x_1(t), \ldots, x_n(t)) \in \mathbb{R}^n$, namely $\mathbf{r}\colon I \rightarrow \mathbb{R}^n$, is called a *vector-valued function* or *parametrized curve*, and each $x_i$ is called its *component function*.
:::

Intuitively, this is a rule assigning different points of the vector space as $t$ varies, and it can be thought of as representing the trajectory of a point moving over time.

The limit of a vector-valued function is defined in the same way as the limit of a function in one dimension. Namely, if for any given $\epsilon>0$ there always exists a suitable $\delta>0$ such that

$$0<\lvert t-t_0\rvert<\delta\implies \lVert \mathbf{r}(t)-\mathbf{v}\rVert<\epsilon$$

holds, then we say that this vector function $\mathbf{r}$ converges as $t\rightarrow t_0$ to the vector $\mathbf{v}$. Then from the definition of the norm, for each $i$ we have

$$\lvert x_i(t)-v_i\rvert=\sqrt{(x_i(t)-v_i)^2}\leq\sqrt{\sum_{j=1}^n (x_j(t)-v_j)^2}=\lVert\mathbf{r}(t)-\mathbf{v}\rVert$$

so if $\mathbf{r}(t)\rightarrow\mathbf{v}$, then each component also converges, with $x_i(t)\rightarrow v_i$. Conversely, if all components converge, then

$$\lVert\mathbf{r}(t)-\mathbf{v}\rVert^2=\sum_i(x_i(t)-v_i)^2\rightarrow 0$$

and hence $\mathbf{r}(t)\rightarrow\mathbf{v}$. That is, the convergence of a vector function is equivalent to the convergence of each of its component functions; in particular, both continuity and differentiation of a vector function are well-defined componentwise.

::: Proposition 2
If each component function of $\mathbf{r}(t)=(x_1(t), \ldots, x_n(t))$ is differentiable at $t$, then $\mathbf{r}$ is also differentiable at $t$, and $\mathbf{r}'(t)=(x_1'(t), \ldots, x_n'(t))$.
:::

::: Proof
For the difference quotient $(\mathbf{r}(t+h)-\mathbf{r}(t))/h$, its $i$-th component is precisely $(x_i(t+h)-x_i(t))/h$. Since the limit of each component exists and equals $x_i'(t)$, we have $\mathbf{r}'(t)=(x_1'(t), \ldots, x_n'(t))$.
:::

Moreover, by a similar argument, rules such as the product rule for scalar functions carry over to products of vectors.

::: Proposition 3 (Differentiation rules)
If $\mathbf{u}, \mathbf{v}\colon I \rightarrow \mathbb{R}^n$ are differentiable, $f\colon I \rightarrow \mathbb{R}$ is differentiable, and $\varphi\colon J \rightarrow I$ is a differentiable real-valued function, then

$$(f \mathbf{u})'=f' \mathbf{u}+f \mathbf{u}', \qquad (\mathbf{u} \cdot \mathbf{v})'=\mathbf{u}' \cdot \mathbf{v}+\mathbf{u} \cdot \mathbf{v}', \qquad (\mathbf{u} \circ \varphi)'(t)=\varphi'(t) \mathbf{u}'(\varphi(t))$$

and when $n=3$, the cross product satisfies $(\mathbf{u} \times \mathbf{v})'=\mathbf{u}' \times \mathbf{v}+\mathbf{u} \times \mathbf{v}'$.
:::

::: Proof
Writing everything componentwise reduces all of these to the product rule and chain rule for scalar-valued functions. For instance, since the dot product is $\mathbf{u} \cdot \mathbf{v}=\sum_i u_i v_i$, we have $(\mathbf{u} \cdot \mathbf{v})'=\sum_i (u_i' v_i+u_i v_i')=\mathbf{u}' \cdot \mathbf{v}+\mathbf{u} \cdot \mathbf{v}'$. Since each component of the cross product is a sum of products of the form $u_i v_j$, and scalar multiplication is $f u_i$ componentwise, both can be shown in the same way. For the composition, we apply [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="odgwr" } to each component.
:::

One useful corollary of this proposition is that if $\lVert \mathbf{u}(t)\rVert$ is constant, then $\mathbf{u} \cdot \mathbf{u}=\lVert \mathbf{u}\rVert^2$ is also constant, so $(\mathbf{u} \cdot \mathbf{u})'=2 \mathbf{u} \cdot \mathbf{u}'=0$, i.e., $\mathbf{u} \perp \mathbf{u}'$. Geometrically, this yields the conclusion that the rate of change of a vector of constant length is always perpendicular to the vector itself, and that in circular motion the position vector and velocity are perpendicular.

## Velocity and Acceleration

As we saw above, vector-valued functions are a good tool for describing physical phenomena.

::: Definition 4
For a curve $\mathbf{r}(t)$, we call $\mathbf{r}'(t)$ the *velocity*, its magnitude $\lVert \mathbf{r}'(t)\rVert$ the *speed*, and $\mathbf{r}''(t)$ the *acceleration*. At a point where $\mathbf{r}'(t) \neq 0$, we call

$$\mathbf{T}(t)=\frac{\mathbf{r}'(t)}{\lVert \mathbf{r}'(t)\rVert}$$

the *unit tangent vector*.
:::

The velocity points in the direction of motion along the curve, its magnitude is how fast the point moves, and the unit tangent vector retains only the direction of the velocity. The condition for this to be well-defined is that the parametrized curve $\mathbf{r}$ be a *$C^1$-regular curve*, meaning a curve that satisfies both of the following conditions:

1. $\mathbf{r}$ is *$C^1$*; that is, the velocity vector $\mathbf{r}'(t)$ exists and is continuous.
2. $\mathbf{r}$ is *regular*; that is, $\mathbf{r}'(t)$ is nowhere $0$.

Then, in particular, the second condition ensures that the unit tangent vector $\mathbf{T}$ is well-defined everywhere, and the first condition ensures that $\mathbf{T}(t)$ is continuous. Unless otherwise stated, we work with continuously differentiable regular curves by default in this post.

Given a moving object, one thing we want to know is the distance it travels over time. Just as in one dimension, this can be obtained by integrating the speed; rigorously, we approximate the curve by a polygonal path connecting points on the curve: for a partition

$$a=t_0<\cdots<t_m=b$$

we form the sum of the segment lengths

$$\sum_k \lVert \mathbf{r}(t_k)-\mathbf{r}(t_{k-1})\rVert$$

and refine the partition to show that this converges to a Riemann sum of $\lVert \mathbf{r}'(t)\rVert$.

{% diagram Math/Calculus/Vector_Functions-1.svg width="24.39em" alt="Polygonal approximation of a curve" %}

Writing this as an integral gives the following.

::: Definition 5
The *arc length* of a continuously differentiable curve $\mathbf{r}\colon [a, b] \rightarrow \mathbb{R}^n$ is

$$L=\int_a^b \lVert \mathbf{r}'(t)\rVert \dd{t}$$
:::

Since the integrand $\lVert \mathbf{r}'(t)\rVert$ is continuous, it is integrable ([§Integration, ⁋Theorem 12](/en/math/calculus/integration#thm12){: data-lid="s9kqi" }). Moreover, even if $\varphi(\alpha)=a$, $\varphi(\beta)=b$, and $\varphi'>0$ for a continuously differentiable function $\varphi\colon [\alpha, \beta]\rightarrow [a, b]$ and we reparametrize the same curve with it by setting $\tilde{\mathbf{r}}(\tau)=\mathbf{r}(\varphi(\tau))$, [Proposition 3](#prop3){: data-lid="eqmtb" } and integration by substitution yield

$$\int_\alpha^\beta \lVert \tilde{\mathbf{r}}'(\tau)\rVert \dd{\tau}=\int_\alpha^\beta \lVert \mathbf{r}'(\varphi(\tau))\rVert\varphi'(\tau) \dd{\tau}=\int_a^b \lVert \mathbf{r}'(t)\rVert \dd{t}$$

so the arc length $L$ is a geometric quantity independent of the choice of parametrization. Now, if we consider the arc length measured from the starting point,

$$s(t)=\int_a^t \lVert \mathbf{r}'(\tau)\rVert \dd{\tau}$$

then by [§Fundamental Theorem of Calculus, ⁋Theorem 1](/en/math/calculus/fundamental_theorem_of_calculus#thm1){: data-lid="w1d38" } and the condition $\mathbf{r}'(t)\neq 0$, we have $s'(t)=\lVert \mathbf{r}'(t)\rVert>0$, so $s$ is an increasing function, and we can solve for $t$ in terms of $s$ to reparametrize the curve by arc length.

::: Proposition 6
If a curve is parametrized by arc length $s$, it has unit speed; that is, $\lVert d\mathbf{r}/\dd{s}\rVert=1$.
:::

::: Proof
By the chain rule, $d\mathbf{r}/\dd{t}=(d\mathbf{r}/\dd{s})(\dd{s}/\dd{t})$, and $\dd{s}/\dd{t}=\lVert \mathbf{r}'(t)\rVert=\lVert d\mathbf{r}/\dd{t}\rVert$, so $\lVert d\mathbf{r}/\dd{s}\rVert=\lVert d\mathbf{r}/\dd{t}\rVert / (\dd{s}/\dd{t})=1$.
:::

A parametrization obtained in this way is called an *arc length parametrization*.

## Curvature

How much a curve bends is measured by how rapidly the direction of its unit tangent vector changes as we proceed along it. However, if the curve moves faster, the rate of change will also increase accordingly, so to examine how much the shape of the curve bends, we must make this speed uniform. Also, intuitively, since this is obtained by differentiating the unit tangent vector (which comes from differentiating the original curve) once more, we must now consider *twice continuously differentiable* curves. That is, the acceleration vector $\mathbf{r}''(t)$ also exists and is continuous.

::: Definition 7
The *curvature* of a twice continuously differentiable regular curve is the magnitude of the rate of change of the unit tangent vector with respect to arc length:

$$\kappa=\left\lVert \frac{d\mathbf{T}}{\dd{s}}\right\rVert$$

When $d\mathbf{T}/\dd{s} \neq 0$, the unit vector in its direction

$$\mathbf{N}=\frac{d\mathbf{T}/\dd{s}}{\lVert d\mathbf{T}/\dd{s}\rVert}$$

is called the *unit normal vector*.
:::

Note that by [Proposition 6](#prop6){: data-lid="smni0" }, $\mathbf{T}=d\mathbf{r}/\dd{s}$ is a unit vector. Then, by our earlier observation immediately after [Proposition 3](#prop3){: data-lid="xseen" } that the rate of change of a vector of constant length is orthogonal to the vector itself, we have $d\mathbf{T}/\dd{s} \perp \mathbf{T}$. In other words, the unit normal vector $\mathbf{N}$ is always perpendicular to the tangent and points inward toward the side to which the curve bends.

For instance, on a straight line $\mathbf{r}(t)=\mathbf{p}+t\mathbf{v}$ ($\mathbf{v}\neq 0$), the unit tangent vector $\mathbf{T}$ is constant, so $\kappa=0$. By contrast, a circle of radius $R$

$$\mathbf{r}(t)=(R\cos t, R\sin t)$$

has constant speed $R$, so its arc length parametrization is given by $\mathbf{r}(s)=(R\cos(s/R), R\sin(s/R))$. From

$$\mathbf{T}(s)=(-\sin(s/R), \cos(s/R))$$

we obtain

$$\frac{d\mathbf{T}}{\dd{s}}=\left(-\frac{1}{R}\cos\frac{s}{R}, -\frac{1}{R}\sin\frac{s}{R}\right)$$

so the curvature is $\kappa=\lVert d\mathbf{T}/\dd{s}\rVert=1/R$. Thus, the smaller the radius, the more sharply the circle bends and the larger its curvature; as $R$ grows without bound, the curvature decreases and the circle approaches a straight line.

Although the definition above is for curves in general $n$-dimensional space, in $3$-dimensional space we can compute it more conveniently using the cross product. In particular, the following formula is much more convenient because it can be applied directly without an arc length parametrization.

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

where the second equality follows from $\mathbf{T}\times \mathbf{T}=0$. Now $\mathbf{T}$ is a unit vector, and by the observation immediately after [Proposition 3](#prop3){: data-lid="iz0v0" } that the rate of change of a vector of constant length is orthogonal to the vector itself, we have $\mathbf{T} \perp \mathbf{T}'(t)$, so $\lVert \mathbf{T} \times \mathbf{T}'(t)\rVert=\lVert \mathbf{T}'(t)\rVert=\kappa v$. Hence

$$\lVert \mathbf{r}' \times \mathbf{r}''\rVert=v^3 \kappa=\lVert \mathbf{r}'\rVert^3 \kappa$$

which yields the desired identity. The formula for a plane curve $y=f(x)$ follows by setting $\mathbf{r}(x)=(x, f(x),0)$ and applying the $3$-dimensional formula directly.
:::

In the proof, differentiating $\mathbf{r}'=v\mathbf{T}$ once more gave $\mathbf{r}''=v'\mathbf{T}+v\mathbf{T}'(t)$. At any point where $\kappa \neq 0$, we have $d\mathbf{T}/\dd{s}=\kappa\mathbf{N}$ and hence $\mathbf{T}'(t)=\kappa v\mathbf{N}$, so at such points we can write $\mathbf{r}''=v'\mathbf{T}+\kappa v^2\mathbf{N}$. Interpreted physically, this equation splits the acceleration into tangential and normal components of the object's motion.

::: Proposition 9 (Decomposition of acceleration)
At any point of a twice continuously differentiable regular curve where $\kappa \neq 0$, the acceleration decomposes as

$$\mathbf{r}''=\frac{\dd{v}}{\dd{t}}\mathbf{T}+\kappa v^2\mathbf{N}$$

where $v=\lVert \mathbf{r}'\rVert$ is the speed.
:::

For example, in constant-speed motion we have $\dd{v}/\dd{t}=0$, so the acceleration is purely in the normal direction with magnitude $\kappa v^2$. In particular, for circular motion of radius $R$, we have $\kappa=1/R$, so the magnitude of the centripetal acceleration is $v^2/R$.

{% interactive Math/Calculus/Vector_Functions-2 width="24em" alt="Tangential and normal components of acceleration" %}

::: Example 10 (Helix)
For the helix $\mathbf{r}(t)=(\cos t, \sin t, t)$, we have $\mathbf{r}'(t)=(-\sin t, \cos t, 1)$ and $\mathbf{r}''(t)=(-\cos t, -\sin t, 0)$. The cross product is

$$\mathbf{r}' \times \mathbf{r}''=(\sin t, -\cos t, 1), \qquad \lVert \mathbf{r}' \times \mathbf{r}''\rVert=\sqrt{2}$$

and since $\lVert \mathbf{r}'\rVert=\sqrt{2}$, the curvature is constant with $\kappa=\sqrt{2}/(\sqrt{2})^3=1/2$. Because the speed $v=\sqrt{2}$ is constant, it follows from [Proposition 9](#prop9){: data-lid="oh44e" } that the acceleration has only a normal component, whose magnitude is $\kappa v^2=(1/2)\cdot 2=1$. Indeed, direct computation gives $\lVert \mathbf{r}''(t)\rVert=\lVert(-\cos t, -\sin t, 0)\rVert=1$, confirming that the two agree.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
