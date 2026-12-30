---
title: "Multivariable Functions and Partial Derivatives"
description: "Defines partial derivatives, gradients, and directional derivatives for multivariable functions, and formulates differentiability through linear approximation. Covers the multivariable chain rule, Clairaut's theorem on mixed partial derivatives, tangent planes, extrema, and Lagrange multipliers with examples."
excerpt: "Multivariable differentiability, partial derivatives, gradients, the multivariable chain rule, and extrema"

categories: [Math / Calculus]
permalink: /en/math/calculus/partial_derivatives
sidebar: 
    nav: "calculus-en"

date: 2026-07-01
weight: 14
translated_at: 2026-12-10T07:23:30+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-12T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we raised the dimension of the codomain and studied functions sending a single real number to several real numbers, that is, parameterized curves $\mathbf{r}:\mathbb{R}\rightarrow\mathbb{R}^n$. We now raise the dimension of the domain instead and study multivariable functions $f:\mathbb{R}^m\rightarrow\mathbb{R}$, which send several real numbers to a single one. Differentiation is still, in essence, linear approximation near a point. But once the domain is a vector space, a point can be approached from infinitely many directions, so direction matters, and the linear approximation is given by a linear map rather than a single number. Vector spaces, inner products, and norms were covered in [§Curves and Vector Functions](/en/math/calculus/vector_functions){: data-lid="pto3d" }, so in this post we briefly review linear maps, matrices, and determinants, the core tools of multivariable differentiation, and then turn to partial derivatives and gradients, differentiability, the multivariable chain rule, and extrema.

## Linear Maps and Matrices

The essence of differentiation is linear approximation near a point. When the domain is the vector space $\mathbb{R}^m$, the linear approximation at a point is given not by a single number but by a linear map from $\mathbb{R}^m$ to $\mathbb{R}$, and this is what sets multivariable differentiation apart from the single-variable case. So before formalizing the derivative, we briefly review linear maps, their matrix representations, and determinants.

A function $T:\mathbb{R}^m\rightarrow\mathbb{R}^n$ between vector spaces is called a *linear map* if, for all vectors $\mathbf{v},\mathbf{w}\in\mathbb{R}^m$ and all real numbers $c\in\mathbb{R}$,

$$T(\mathbf{v}+\mathbf{w})=T(\mathbf{v})+T(\mathbf{w}),\qquad T(c \mathbf{v})=cT(\mathbf{v})$$

In other words, a linear map is a function that preserves addition and scalar multiplication. A linear map from $\mathbb{R}^m$ to $\mathbb{R}^n$ can be written as a *matrix*, which lists its $n\times m$ coordinates explicitly,

$$A=\begin{pmatrix} a_{11} & \cdots & a_{1m} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nm} \end{pmatrix}$$

though we leave the details to linear algebra. All we need to remember is that a linear map is the same thing as a matrix. Especially important for us is the *determinant*, a number defined for each square matrix, that is, each $n\times n$ matrix. Intuitively, it measures how much the linear map stretches or shrinks volume, and in low dimensions it is given by

$$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix}=ad-bc$$

and

$$\det\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$$

## Limits and Continuity of Multivariable Functions

Before defining derivatives, we need to discuss limits and continuity of multivariable functions. For a single-variable function, it was enough to look at the two sides of a point $a$, left and right. When the domain is $\mathbb{R}^m$, however, there are infinitely many paths approaching a point $\mathbf{a}$, so some care is required.

::: Definition 1
A multivariable function $f: \mathbb{R}^m \rightarrow \mathbb{R}$ has *limit* $L$ at a point $\mathbf{a}$ if for every $\epsilon>0$ there exists $\delta>0$ such that

$$0<\lVert \mathbf{x}-\mathbf{a}\rVert<\delta \quad\implies\quad \lvert f(\mathbf{x})-L\rvert<\epsilon$$

holds for all $\mathbf{x}$. We write this as $\lim_{\mathbf{x}\rightarrow\mathbf{a}} f(\mathbf{x})=L$. If $\lim_{\mathbf{x}\rightarrow\mathbf{a}} f(\mathbf{x})=f(\mathbf{a})$, we say that $f$ is *continuous* at $\mathbf{a}$.
:::

The definition has essentially the same form as in the single-variable case; the only difference is that the $1$-dimensional distance $\lvert x-a\rvert$ is replaced by the $m$-dimensional distance $\lVert\mathbf{x}-\mathbf{a}\rVert$. However, to verify that a given function has limit $L$, for example, it is *not* enough to check that

$$\lim_{t\rightarrow 0}f(\mathbf{a}+t\mathbf{v})=L$$

for every direction $\mathbf{v}=(v_1, \ldots, v_m)$. For instance, if we define $f:\mathbb{R}^2\rightarrow \mathbb{R}$ by

$$f(x,y)=\begin{cases}1&\text{if $y=x^2$,}\\ 0&\text{otherwise}\end{cases}$$

then the limit at the origin is $0$ along every straight line, whereas along the curve $y=x^2$ it is $1$. We must keep this in mind for the rest of the post, especially when we discuss derivatives of multivariable functions after defining partial derivatives.

{% interactive Math/Calculus/Partial_Derivatives-1 width="22em" alt="Straight-line paths and a parabola approaching the origin" %}

## Differentiation of Multivariable Functions

As promised, we now consider multivariable functions, that is, functions that assign a value to each point of $\mathbb{R}^m$. Here a point can be approached not only from the left or the right but from all sorts of directions, so direction becomes important in defining the derivative.

The simplest rate of change is the one obtained by moving along a single coordinate axis.

::: Definition 2
The *partial derivative* of a multivariable function $f(x_1, \ldots, x_m)$ at a point $\mathbf{a}$ with respect to the variable $x_i$ is the derivative with respect to $x_i$ alone, with the remaining variables held fixed. That is,

$$\frac{\partial f}{\partial x_i}(\mathbf{a})=\lim_{h\rightarrow 0}\frac{f(\mathbf{a} + h \mathbf{e}_i)-f(\mathbf{a})}{h}$$

where $\mathbf{e}_i$ is the standard basis vector whose $i$-th component is $1$ and whose other components are $0$. The vector of all partial derivatives

$$\nabla f(\mathbf{a})=\left(\frac{\partial f}{\partial x_1}(\mathbf{a}), \ldots, \frac{\partial f}{\partial x_m}(\mathbf{a})\right)$$

is called the *gradient* of $f$.
:::

For convenience, we also write $f_x$, $f_y$, and so on for $\partial f/\partial x$, $\partial f/\partial y$, and so on. Partial derivatives are computed exactly like single-variable derivatives, with the remaining variables treated as constants, so the usual differentiation rules apply directly.

Differentiability, by contrast, requires some care. To see why, recall that the existence of the limit

$$\lim_{h\rightarrow 0} \frac{f(a+h)-f(a)}{h}$$

takes into account the limits from both sides. The limit is then *a single number*, which is precisely the slope of the tangent line to the curve.

In generalizing this, we must be careful about two things. First, $h$ is now an element of a vector space and can approach $0$ from any direction. Second, the linear approximation can no longer be represented by a single number. For example, parameterizing the tangent plane of a surface requires two variables in addition to the point of tangency.

To deal with this, let us rewrite the familiar equation of a line in terms of the dot product. In the plane, the line through a point $\mathbf{a}=(a_1,a_2)$ perpendicular to a vector $\mathbf{n}=(n_1,n_2)$ consists of the points $\mathbf{x}=(x,y)$ satisfying

$$\mathbf{n}\cdot(\mathbf{x}-\mathbf{a})=0$$

Writing this out in coordinates, we get

$$n_1(x-a_1)+n_2(y-a_2)=0,$$

which is the familiar equation of a line. Similarly, the points $\mathbf{x}=(x_1,\ldots, x_m)$ of the *hyperplane* in $\mathbb{R}^m$ through a point $\mathbf{a}=(a_1,\ldots, a_m)$ perpendicular to a vector $\mathbf{n}=(n_1,\ldots, n_m)$ are given by the same equation

$$\mathbf{n}\cdot(\mathbf{x}-\mathbf{a})=0$$

and expanding it gives

$$n_1(x_1-a_1)+\cdots+n_m(x_m-a_m)=0$$

which is a linear equation, as expected. Finally, if in the limit

$$\lim_{h\rightarrow 0}\frac{f(a+h)-f(a)}{h}=k$$

we move the right-hand side to the left and write

$$\lim_{h\rightarrow 0}\frac{f(a+h)-(f(a)+kh)}{h}=0$$

then this says that near $a$ the value $f(a+h)$ is linearly approximated by the line $y=f(a)+kh$. Since we have just seen how to write linear expressions in $\mathbb{R}^m$, the following definition is now clear.

::: Definition 3
A multivariable function $f$ is said to be *differentiable* at a point $\mathbf{a}$ if there exists a vector $\mathbf{n}$ such that

$$\lim_{\mathbf{h} \rightarrow 0}\frac{f(\mathbf{a} + \mathbf{h})-f(\mathbf{a})-\mathbf{n}\cdot \mathbf{h}}{\lVert \mathbf{h}\rVert}=0$$
:::

The most remarkable fact is that the vector $\mathbf{n}$ defined in this way is actually the gradient vector $\nabla f(\mathbf{a})$ of [Definition 2](#def2){: data-lid="h8abw" } above.

::: Proposition 4
If $f$ is differentiable at $\mathbf{a}$, then all partial derivatives exist and the vector $\mathbf{n}$ in [Definition 3](#def3){: data-lid="g56tf" } is uniquely given by $\mathbf{n}=\nabla f(\mathbf{a})$.
:::
::: Proof
Setting $\mathbf{h}=t \mathbf{e}_i$ in the limit of [Definition 3](#def3){: data-lid="l6zln" }, we have $\lVert \mathbf{h}\rVert=\lvert t\rvert$, so

$$\lim_{t \rightarrow 0}\frac{f(\mathbf{a} + t \mathbf{e}_i)-f(\mathbf{a})-\mathbf{n}\cdot (t \mathbf{e}_i)}{\lvert t\rvert}=0$$

Since $\mathbf{n}\cdot (t \mathbf{e}_i)=t n_i$, when $t>0$ we have $\lvert t\rvert=t$, so the fraction in the limit above equals

$$\frac{f(\mathbf{a} + t \mathbf{e}_i)-f(\mathbf{a})}{t}-n_i$$

and when $t<0$ we have $\lvert t\rvert=-t$, so the fraction is simply this expression with its sign reversed. In either case, then, the vanishing of the limit above means that

$$\lim_{t\rightarrow 0}\frac{f(\mathbf{a} + t \mathbf{e}_i)-f(\mathbf{a})}{t}=n_i$$

Since the limit on the left-hand side is by definition the partial derivative, $\frac{\partial f}{\partial x_i}(\mathbf{a})$ exists and equals $n_i$. As this holds for all $i$, the gradient $\nabla f(\mathbf{a})$ is well-defined and $\mathbf{n}=\nabla f(\mathbf{a})$.
:::

Therefore, the linear approximation of a differentiable function $f$ near $\mathbf{a}$ is given by $f(\mathbf{a}+\mathbf{h}) \approx f(\mathbf{a}) + \nabla f(\mathbf{a})\cdot \mathbf{h}$. In particular, for a function of two variables, the *tangent plane* to the graph $z=f(x,y)$ at the point $(a,b,f(a,b))$ has the equation

$$z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$$

{% interactive Math/Calculus/Partial_Derivatives-2 width="24em" alt="The tangent plane at a point of a surface" %}

Note that we have clearly separated [Definition 3](#def3){: data-lid="skf2q" } from [Proposition 4](#prop4){: data-lid="g60rs" }. [Proposition 4](#prop4){: data-lid="ddrsx" } says that *if* $f$ is differentiable, then the vector $\mathbf{n}$ satisfying the condition is $\nabla f$. It does *not* say, conversely, that $f$ is differentiable whenever all partial derivatives exist and $\nabla f$ is well-defined. For example, the function

$$f(x,y)=\begin{cases}\frac{xy}{x^2+y^2}&\text{if $(x,y)\neq (0,0)$,}\\ 0&\text{if $(x,y)=(0,0)$}\end{cases}$$

is identically $0$ on the $x$-axis and the $y$-axis, so both partial derivatives exist and $f_x(0,0)=f_y(0,0)=0$. Along the line $y=x$, however, its value stays at $1/2$ as we approach the origin, so $f$ is not even continuous there, let alone differentiable. What does hold is that $f$ is differentiable if each partial derivative is continuous.

::: Proposition 5
If all partial derivatives of $f$ exist in a neighborhood of $\mathbf{a}$ and are all continuous at $\mathbf{a}$, then $f$ is differentiable at $\mathbf{a}$.
:::
::: Proof
For simplicity of notation, we prove this for a function $f(x,y)$ of two variables at a point $(a,b)$. The general case follows by repeating the same argument coordinate by coordinate. Moving by the vector $(h,k)$ one coordinate at a time, we split the difference as

$$f(a+h, b+k)-f(a,b)=\bigl(f(a+h, b+k)-f(a, b+k)\bigr) + \bigl(f(a, b+k)-f(a,b)\bigr)$$

Only one variable changes inside each pair of parentheses, so by the mean value theorem there exist $\theta_1, \theta_2 \in (0,1)$ such that

$$f(a+h,b+k)-f(a,b)=f_x(a+\theta_1 h, b+k) h + f_y(a, b+\theta_2 k) k$$

Subtracting $\nabla f(a,b)\cdot(h,k)=f_x(a,b)h + f_y(a,b)k$ from both sides yields

$$f(a+h,b+k)-f(a,b)-\nabla f(a,b)\cdot(h,k)=\bigl(f_x(a+\theta_1 h, b+k)-f_x(a,b)\bigr)h + \bigl(f_y(a, b+\theta_2 k)-f_y(a,b)\bigr)k$$

Since $f_x, f_y$ are continuous at $(a,b)$, both parenthesized expressions tend to $0$ as $(h,k)\rightarrow(0,0)$, and since $\lvert h\rvert, \lvert k\rvert \le \lVert(h,k)\rVert$, the limit in [Definition 3](#def3){: data-lid="0xf99" } holds. That is, $f$ is differentiable at $(a,b)$ and its gradient is $\nabla f(a,b)$.
:::

We will repeatedly need partial derivatives to both exist and be continuous, so we carry the terminology of [§Differentiation and Derivatives, ⁋Definition 6](/en/math/calculus/derivatives#def6){: data-lid="oi7c7" } over to the multivariable setting. That is, if all partial derivatives of order at most $k$ exist and are continuous on a region, we say that $f$ is *of class $C^k$* on that region. In these terms, [Proposition 5](#prop5){: data-lid="fk8dx" } states that a function of class $C^1$ is differentiable.

## Chain Rule and Mixed Partial Derivatives

We now turn to the chain rule for multivariable functions. If only one of the input variables is itself a function of something else, we can apply the single-variable chain rule, using the partial derivative with respect to that variable. The problem arises when several of the input variables are defined through other functions.

To treat this case, we consider a curve $\mathbf{x}(t)=(x_1(t), \ldots, x_m(t))$ parameterized by a single parameter $t$. As in [§Curves and Vector Functions, ⁋Proposition 2](/en/math/calculus/vector_functions#prop2){: data-lid="9y7pd" }, it is differentiable when each component $x_i(t)$ is differentiable as a single-variable function, and its tangent vector $\mathbf{x}'(t)=(x_1'(t), \ldots, x_m'(t))$ is then well-defined. In this setting, the following holds.

::: Theorem 6 (Multivariable chain rule)
If $f$ is differentiable and $\mathbf{x}(t)=(x_1(t), \ldots, x_m(t))$ is a differentiable curve, then the composite $t \mapsto f(\mathbf{x}(t))$ is also differentiable, and

$$\frac{d}{\dd{t}} f(\mathbf{x}(t))=\nabla f(\mathbf{x}(t)) \cdot \mathbf{x}'(t)=\sum_{i=1}^m \frac{\partial f}{\partial x_i} \frac{\dd{x_i}}{\dd{t}}$$
:::

::: Proof
At the point $\mathbf{a}=\mathbf{x}(t)$, define the error function $\varepsilon(\mathbf{h})$ by

$$\varepsilon(\mathbf{h})=\begin{cases}\frac{f(\mathbf{a}+\mathbf{h})-f(\mathbf{a})-\nabla f(\mathbf{a})\cdot\mathbf{h}}{\lVert\mathbf{h}\rVert}&\text{if $\mathbf{h}\neq 0$,}\\ 0&\text{if $\mathbf{h}=0$}\end{cases}$$

By [Definition 3](#def3){: data-lid="u9it2" } and [Proposition 4](#prop4){: data-lid="82fgy" }, $\varepsilon(\mathbf{h})\rightarrow 0$ as $\mathbf{h}\rightarrow 0$. Now set $\Delta\mathbf{x}=\mathbf{x}(t+\Delta t)-\mathbf{x}(t)$. Then the equation

$$f(\mathbf{x}(t+\Delta t))-f(\mathbf{x}(t))=\nabla f(\mathbf{x}(t))\cdot\Delta\mathbf{x}+\varepsilon(\Delta\mathbf{x})\lVert\Delta\mathbf{x}\rVert$$

always holds, even when $\Delta\mathbf{x}=0$. Dividing by $\Delta t$ turns the right-hand side into the sum of the first-order term $\nabla f(\mathbf{x}(t))\cdot(\Delta\mathbf{x}/\Delta t)$ and the remainder term $\varepsilon(\Delta\mathbf{x})(\lVert\Delta\mathbf{x}\rVert/\Delta t)$. Since the curve is differentiable, as $\Delta t\rightarrow 0$ we have $\Delta\mathbf{x}\rightarrow 0$ and $\Delta\mathbf{x}/\Delta t\rightarrow\mathbf{x}'(t)$. Hence $\varepsilon(\Delta\mathbf{x})\rightarrow 0$ while $\lVert\Delta\mathbf{x}\rVert/\lvert\Delta t\rvert$ stays bounded, so the remainder term tends to $0$ and the formula follows.
:::

[Theorem 6](#thm6){: data-lid="nsihh" } says that when one variable depends on several others, the partial derivatives link together like a chain. In practice, it is used mainly for changes of coordinates. For instance, passing to polar coordinates $x=r\cos\theta$, $y=r\sin\theta$ in $z=f(x,y)$ immediately gives $\partial z/\partial r=f_x\cos\theta + f_y\sin\theta$.

For second-order partial derivatives, the order of differentiation does not matter (under suitable continuity assumptions).

::: Theorem 7 (Clairaut)
If both mixed partial derivatives $\frac{\partial^2 f}{\partial x \partial y}$ and $\frac{\partial^2 f}{\partial y \partial x}$ exist and are continuous in a neighborhood of a point, then they are equal at that point.
:::
::: Proof
Let the point be $(a,b)$, and consider the second-order difference

$$\Delta=f(a+h, b+k)-f(a+h, b)-f(a, b+k) + f(a, b)$$

Setting $\varphi(x)=f(x, b+k)-f(x, b)$, we have $\Delta=\varphi(a+h)-\varphi(a)$, and by the mean value theorem there exists some $\theta_1\in(0,1)$ such that $\Delta=\varphi'(a+\theta_1 h)h=\bigl(f_x(a+\theta_1 h, b+k)-f_x(a+\theta_1 h, b)\bigr)h$. Applying the mean value theorem again with respect to $y$ to the inner difference yields, for some $\theta_2\in(0,1)$,

$$\Delta=\frac{\partial^2 f}{\partial y \partial x}(a+\theta_1 h, b+\theta_2 k) hk$$

Symmetrically, setting $\psi(y)=f(a+h, y)-f(a, y)$ and interchanging the roles of $x$ and $y$, we have, for some $\theta_3, \theta_4\in(0,1)$,

$$\Delta=\frac{\partial^2 f}{\partial x \partial y}(a+\theta_3 h, b+\theta_4 k) hk$$

Now divide both equations by $hk$ and let $(h,k)\rightarrow(0,0)$. Since both mixed partial derivatives are continuous at $(a,b)$, the right-hand sides converge to $\frac{\partial^2 f}{\partial y\partial x}(a,b)$ and $\frac{\partial^2 f}{\partial x\partial y}(a,b)$, respectively, so they are equal.
:::

## Directional Derivatives and the Gradient

The *directional derivative* $D_{\mathbf{u}} f(\mathbf{a})$ is the rate of change of $f$ along a unit vector $\mathbf{u}$. By definition it is the derivative at $t=0$ of the single-variable function $g(t)=f(\mathbf{a} + t\mathbf{u})$, and applying [Theorem 6](#thm6){: data-lid="66i6s" } to $\mathbf{x}(t)=\mathbf{a} + t\mathbf{u}$ immediately yields $D_{\mathbf{u}} f(\mathbf{a})=g'(0)=\nabla f(\mathbf{a})\cdot \mathbf{u}$. The following then holds.

::: Proposition 8
If $f$ is differentiable at $\mathbf{a}$ and $\nabla f(\mathbf{a}) \neq 0$, then among unit vectors the directional derivative $D_{\mathbf{u}} f(\mathbf{a})$ is largest when $\mathbf{u}=\nabla f(\mathbf{a})/\lVert\nabla f(\mathbf{a})\rVert$, and its maximum value is $\lVert\nabla f(\mathbf{a})\rVert$.
:::

::: Proof
By differentiability, for any unit vector $\mathbf{u}$ we have $D_{\mathbf{u}} f(\mathbf{a})=\nabla f(\mathbf{a})\cdot \mathbf{u}$. Let $\theta$ be the angle between $\nabla f(\mathbf{a})$ and $\mathbf{u}$. Since $\lVert \mathbf{u}\rVert=1$, we have

$$D_{\mathbf{u}} f(\mathbf{a})=\nabla f(\mathbf{a})\cdot \mathbf{u}=\lVert\nabla f(\mathbf{a})\rVert \lVert \mathbf{u}\rVert \cos\theta=\lVert\nabla f(\mathbf{a})\rVert \cos\theta$$

Since $-1 \leq \cos\theta \leq 1$, this attains its maximum value $\lVert\nabla f(\mathbf{a})\rVert$ when $\cos\theta=1$, that is, when $\mathbf{u}$ points in the same direction as $\nabla f(\mathbf{a})$, so that $\mathbf{u}=\nabla f(\mathbf{a})/\lVert\nabla f(\mathbf{a})\rVert$. Likewise, it attains its minimum value $-\lVert\nabla f(\mathbf{a})\rVert$ in the opposite direction, where $\cos\theta=-1$, so $-\nabla f$ is the direction of steepest descent.
:::

[Proposition 8](#prop8){: data-lid="x9iiy" } is the geometric basis for gradient descent, which searches for a minimum by following the gradient downhill. The gradient is also perpendicular to the level surface $f(\mathbf{x})=c$. Indeed, for a curve $\mathbf{x}(t)$ on the level surface, $f(\mathbf{x}(t))=c$ is constant, so [Theorem 6](#thm6){: data-lid="a6tup" } gives $\nabla f\cdot \mathbf{x}'(t)=0$, and the gradient is orthogonal to every tangent vector. Consequently, the tangent plane at a point $\mathbf{a}$ of the level surface is given by the equation $\nabla f(\mathbf{a})\cdot(\mathbf{x}-\mathbf{a})=0$.

{% interactive Math/Calculus/Partial_Derivatives-3 width="24em" alt="Gradient and tangent line at a point on a level curve" %}

## Extrema and the Hessian Matrix

In one variable, extrema occur at critical points. Likewise, at an extremum of a differentiable multivariable function each partial derivative must be $0$, so extrema occur only at *critical points*, where $\nabla f=0$. For single-variable functions, we could use the second derivative to decide whether a critical point is a local maximum or a local minimum ([§Mean Value Theorem, ⁋Proposition 17](/en/math/calculus/mean_value_theorem#prop17){: data-lid="zvi8i" }), and something similar works for multivariable functions.

However, since we can now differentiate in several directions, a point may be a local minimum in one direction and a local maximum in another. Such a point is called a *saddle point*. In this section, we determine when a critical point is a local maximum, a local minimum, or a saddle point. For computational convenience, we restrict our attention to functions defined on $\mathbb{R}^2$.

In the Taylor expansion of a $C^2$ function of two variables near a critical point, the linear term vanishes since $\nabla f(\mathbf{a})=0$ and the quadratic term remains, giving

$$f(\mathbf{a}+\mathbf{h}) \approx f(\mathbf{a}) + \frac{1}{2}\bigl(f_{xx}(\mathbf{a})h_1^2 + 2f_{xy}(\mathbf{a})h_1 h_2 + f_{yy}(\mathbf{a})h_2^2\bigr)$$

Collecting the coefficients of this quadratic form into a square matrix yields the *Hessian* at the critical point $\mathbf{a}$, given by

$$H=\begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy}\end{pmatrix}$$

By [Theorem 7](#thm7){: data-lid="j7mtv" }, we have $f_{xy}=f_{yx}$, so $\det H=f_{xx}f_{yy}-f_{xy}^2$. Whether the function increases or decreases near the critical point is determined by the sign of this quadratic form. In our setting, this can be stated in terms of the discriminant as follows.

::: Proposition 9 (Second derivative test)
Suppose $f$ is of class $C^2$ and $\mathbf{a}$ is a critical point ($\nabla f(\mathbf{a})=0$), and consider the discriminant $D=f_{xx}f_{yy}-f_{xy}^2=\det H$ of the Hessian matrix above.

1. If $D>0$ and $f_{xx}>0$, then $\mathbf{a}$ is a local minimum.
2. If $D>0$ and $f_{xx}<0$, then it is a local maximum.
3. If $D<0$, then it is a saddle point.
:::

::: Proof
Consider the quadratic term $f_{xx}h_1^2 + 2f_{xy}h_1 h_2 + f_{yy}h_2^2$ remaining in the expansion near the critical point. First suppose $f_{xx} \neq 0$. Completing the square in $h_1$ gives

$$\begin{aligned}
f_{xx}h_1^2 + 2f_{xy}h_1 h_2 + f_{yy}h_2^2
&= f_{xx} \left(h_1 + \frac{f_{xy}}{f_{xx}}h_2\right)^2 + \frac{f_{xx}f_{yy}-f_{xy}^2}{f_{xx}} h_2^2 \\
&= f_{xx} \left(h_1 + \frac{f_{xy}}{f_{xx}}h_2\right)^2 + \frac{D}{f_{xx}} h_2^2
\end{aligned}$$

so the first term has the sign of $f_{xx}$ and the second has the sign of $D/f_{xx}$. In particular, if $D>0$, then $D/f_{xx}$ has the same sign as $f_{xx}$, so the two terms agree in sign. For sufficiently small $\mathbf{h}$, this quadratic term dominates the higher-order remainder. Hence, if also $f_{xx}>0$, the quadratic term is positive whenever it is not $0$, so $f$ takes larger values near $\mathbf{a}$ and the point is a local minimum. If instead $f_{xx}<0$, the quadratic term is always negative and the point is a local maximum. If $D<0$, on the other hand, the two terms have opposite signs, so the quadratic term takes both positive and negative values depending on the ratio of $h_1, h_2$, and $\mathbf{a}$ is a saddle point.

It remains to treat the case $f_{xx}=0$. Here $D=-f_{xy}^2 \leq 0$, so only the third of the three cases above can occur. If $D<0$, then $f_{xy} \neq 0$ and the quadratic term is

$$2f_{xy}h_1 h_2 + f_{yy}h_2^2=h_2\bigl(2f_{xy}h_1 + f_{yy}h_2\bigr)$$

If we fix a value of $h_2$ other than $0$ and take $\lvert h_1\rvert$ sufficiently large, the expression in parentheses has the sign of $f_{xy}h_1$, so merely changing the sign of $h_1$ makes the quadratic term take both positive and negative values. Since scaling $(h_1,h_2)$ down by a common factor does not change the sign of a quadratic form, this happens arbitrarily close to $\mathbf{a}$, and $\mathbf{a}$ is a saddle point in this case as well.
:::

A saddle point, which arises when the discriminant is negative, can be regarded as the simplest kind of critical point at which the function rises or falls depending on the direction.

::: Example 10 (Saddle point)
For $f(x,y)=x^2-y^2$, solving $\nabla f=(2x, -2y)=0$ yields the critical point $(0,0)$. Its Hessian matrix is $\begin{pmatrix} 2 & 0 \\ 0 & -2\end{pmatrix}$ with $\det H=-4<0$, so this is a saddle point. Indeed, along the $x$-axis we have $f=x^2$, which has a local minimum, and along the $y$-axis we have $f=-y^2$, which has a local maximum, so the graph is shaped like a saddle, rising or falling depending on the direction. The figure below shows the surface $z=x^2-y^2$, with the saddle point marked.

{% interactive Math/Calculus/Partial_Derivatives-4 width="21.48em" alt="saddle_surface" %}
:::

Note, however, that the test above gives no information when $D=0$. Such cases must be handled by whatever method suits the situation.

## Method of Lagrange Multipliers

One useful application of differentiation was finding the extrema of a function on a given interval $[a,b]$. We now consider this problem for multivariable functions. The difference is that the variables no longer simply range over an interval. For instance, they may have to satisfy some constraint $g(\mathbf{x})=c$. Examples include finding the point on a given surface closest to the origin, or minimizing cost under fixed resources.

::: Proposition 11 (Lagrange multiplier)
Suppose that $f, g:\mathbb{R}^m\rightarrow\mathbb{R}$ are of class $C^1$, that $f$ restricted to the points satisfying the constraint $g(\mathbf{x})=c$ has an extremum at $\mathbf{a}$, and that $\nabla g(\mathbf{a}) \neq 0$. Then for some real number $\lambda$,

$$\nabla f(\mathbf{a})=\lambda \nabla g(\mathbf{a})$$
:::
::: Proof
Take any differentiable curve $\mathbf{x}(t)$ on the constraint surface $\{g=c\}$ passing through $\mathbf{a}$ ($\mathbf{x}(0)=\mathbf{a}$). Since $g(\mathbf{x}(t))=c$ is constant, differentiating by [Theorem 6](#thm6){: data-lid="glr5z" } gives $\nabla g(\mathbf{a}) \cdot \mathbf{x}'(0)=0$. Moreover, since $f$ has an extremum at $\mathbf{a}$ under the constraint, the function $t \mapsto f(\mathbf{x}(t))$ also has an extremum at $t=0$, and hence $\nabla f(\mathbf{a}) \cdot \mathbf{x}'(0)=0$. That is, both $\nabla f(\mathbf{a})$ and $\nabla g(\mathbf{a})$ are orthogonal to the tangent space of the constraint surface. Now the ambient space has dimension $m$, and since $g$ is of class $C^1$ and $\nabla g(\mathbf{a})\neq 0$, the implicit function theorem shows that the tangent space of the constraint surface has dimension $m-1$, so there is only one such direction. Since $\nabla g(\mathbf{a})$ is a nonzero vector in this direction, $\nabla f(\mathbf{a})=\lambda \nabla g(\mathbf{a})$ for some real number $\lambda$.
:::

In actual computations, we treat $\lambda$ as an additional unknown and solve $\nabla f=\lambda \nabla g$ together with the constraint $g=c$. This $\lambda$ is called a *Lagrange multiplier*.

::: Example 12 (Lagrange multiplier)
Let us find the extrema of $f(x,y)=xy$ under the constraint $g(x,y)=x^2 + y^2=1$. Since $\nabla f=(y, x)$ and $\nabla g=(2x, 2y)$, the equation $\nabla f=\lambda \nabla g$ becomes

$$\begin{aligned}
y &= 2\lambda x, \\
x &= 2\lambda y
\end{aligned}$$

Multiplying the two equations gives $xy=4\lambda^2 xy$, so either $xy=0$ or $\lambda^2=1/4$. If $xy=0$, the two equations force $x=y=0$, which violates the constraint, so this case is excluded. If $\lambda=\pm 1/2$, then $y=\pm x$, and the constraint $2x^2=1$ gives $x=\pm 1/\sqrt{2}$, so $f=xy=\pm 1/2$. The values of $f$ on the unit circle are those of the continuous function $t\mapsto f(\cos t,\sin t)$ on the closed interval $[0,2\pi]$, so by [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="5rt7c" } $f$ attains a maximum and a minimum on the unit circle. Since $\nabla g=(2x,2y)\neq 0$ at every point of the unit circle, [Proposition 11](#prop11){: data-lid="efcc0" } shows that these are among the candidates above. Therefore, on the unit circle, the maximum of $f=xy$ is $1/2$ and the minimum is $-1/2$.

{% interactive Math/Calculus/Partial_Derivatives-5 width="22em" alt="Unit circle and level curves xy=c, with two parallel gradients at tangency" %}
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
