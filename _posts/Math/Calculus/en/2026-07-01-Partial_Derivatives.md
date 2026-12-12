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
In the previous post, we raised the dimension of the codomain and studied functions sending a single real number to several real numbers, that is, parameterized curves $\mathbf{r}:\mathbb{R}\rightarrow\mathbb{R}^n$. Now we raise the dimension of the domain instead and study multivariable functions $f:\mathbb{R}^m\rightarrow\mathbb{R}$ sending several real numbers to a single real number. Differentiation still retains its essence as a linear approximation near a point, but as the domain becomes a vector space, there are infinitely many directions of approach, making direction important, and the linear approximation is given not by a single number but by a linear map. Since we covered vector spaces, inner products, and norms in [§Curves and Vector Functions](/en/math/calculus/vector_functions){: data-lid="pto3d" }, in this post we briefly review linear maps, matrices, and determinants, the core tools of multivariable differentiation, and then cover partial derivatives and gradients, differentiability, the multivariable chain rule, and extrema.

## Linear Maps and Matrices

The essence of differentiation is linear approximation near a point. When the domain is the vector space $\mathbb{R}^m$, the linear approximation at a point is given not by a single number but by a linear map from $\mathbb{R}^m$ to $\mathbb{R}$, and this is what distinguishes multivariable differentiation from single-variable differentiation. Therefore, before formalizing differentiation, we briefly review linear maps, their matrix representations, and determinants.

A function $T:\mathbb{R}^m\rightarrow\mathbb{R}^n$ between vector spaces is called a *linear map* if, for all vectors $\mathbf{v},\mathbf{w}\in\mathbb{R}^m$ and all real numbers $c\in\mathbb{R}$,

$$T(\mathbf{v}+\mathbf{w})=T(\mathbf{v})+T(\mathbf{w}),\qquad T(c \mathbf{v})=cT(\mathbf{v})$$

hold. In other words, a linear map is a function that preserves addition and scalar multiplication. A linear map from $\mathbb{R}^m$ to $\mathbb{R}^n$ can be expressed in the form of a *matrix* explicitly listing $n\times m$ coordinates,

$$A=\begin{pmatrix} a_{11} & \cdots & a_{1m} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nm} \end{pmatrix}$$

though we leave a detailed treatment of this to linear algebra. All we need to remember is that a linear map is simply a matrix, and in our case, a value called the *determinant*, defined for each square matrix (that is, each $n\times n$ matrix), is especially important. Intuitively, this is a value indicating how much a linear map stretches or shrinks volume, and in low dimensions it is given by

$$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix}=ad-bc$$

and

$$\det\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$$

## Limits and Continuity of Multivariable Functions

Before defining differentiation, we must examine limits and continuity of multivariable functions. For limits of a single-variable function, it sufficed to look only at both sides of a point $a$, namely the left and right directions. However, when the domain becomes $\mathbb{R}^m$, there are infinitely many paths approaching a point $\mathbf{a}$, so some care is required.

::: Definition 1
For a multivariable function $f: \mathbb{R}^m \rightarrow \mathbb{R}$ and a point $\mathbf{a}$, we say that it has *limit* $L$ there if for every $\epsilon>0$ there exists some $\delta>0$ such that

$$0<\lVert \mathbf{x}-\mathbf{a}\rVert<\delta \quad\implies\quad \lvert f(\mathbf{x})-L\rvert<\epsilon$$

holds for all $\mathbf{x}$. We write this as $\lim_{\mathbf{x}\rightarrow\mathbf{a}} f(\mathbf{x})=L$, and in particular, when $\lim_{\mathbf{x}\rightarrow\mathbf{a}} f(\mathbf{x})=f(\mathbf{a})$, we say that $f$ is *continuous* at $\mathbf{a}$.
:::

The form of this definition is essentially the same as in the single-variable case; the only difference is that the $1$-dimensional distance $\lvert x-a\rvert$ is replaced by the $m$-dimensional distance $\lVert\mathbf{x}-\mathbf{a}\rVert$. However, to verify that a given function has limit $L$, for example, it is *not* enough to check only that for every direction $\mathbf{v}=(v_1, \ldots, v_m)$,

$$\lim_{t\rightarrow 0}f(\mathbf{a}+t\mathbf{v})=L$$

holds. For instance, if we define the function $f:\mathbb{R}^2\rightarrow \mathbb{R}$ by

$$f(x,y)=\begin{cases}1&\text{if $y=x^2$,}\\ 0&\text{otherwise}\end{cases}$$

then the limit of this function at the origin along every straight-line direction is $0$, whereas along the curve $y=x^2$ approaching the origin, the limit is $1$. We must pay particular attention to this caveat throughout the rest of this post when discussing differentiation of multivariable functions after defining partial derivatives.

{% interactive Math/Calculus/Partial_Derivatives-1 width="22em" alt="Straight-line paths and a parabola approaching the origin" %}

## Differentiation of Multivariable Functions

Now, as promised, we consider the case of multivariable functions, that is, functions that assign a value to each point of $\mathbb{R}^m$. In this case, beyond just left-hand or right-hand limits, one can approach a point from all sorts of directions, so direction becomes important when defining differentiation.

The simplest rate of change is the one obtained when moving only in the direction of a single coordinate axis.

::: Definition 2
The *partial derivative* of a multivariable function $f(x_1, \ldots, x_m)$ at a point $\mathbf{a}$ with respect to the variable $x_i$ is obtained by differentiating with respect to $x_i$ alone while holding the remaining variables fixed. That is, it is given by

$$\frac{\partial f}{\partial x_i}(\mathbf{a})=\lim_{h\rightarrow 0}\frac{f(\mathbf{a} + h \mathbf{e}_i)-f(\mathbf{a})}{h}$$

where $\mathbf{e}_i$ is the standard basis vector whose $i$-th component is $1$ and whose remaining components are $0$. The vector collecting all partial derivatives

$$\nabla f(\mathbf{a})=\left(\frac{\partial f}{\partial x_1}(\mathbf{a}), \ldots, \frac{\partial f}{\partial x_m}(\mathbf{a})\right)$$

is called the *gradient* of $f$.
:::

For convenience, we also write $\partial f/\partial x$, $\partial f/\partial y$, and so on as $f_x$, $f_y$, and so on. Computing partial derivatives is identical to single-variable differentiation except that the remaining variables are treated as constants, so the differentiation rules for single-variable functions apply directly.

On the other hand, differentiability requires some care. To see this, recall that the existence of the limit

$$\lim_{h\rightarrow 0} \frac{f(a+h)-f(a)}{h}$$

means considering the limit from both directions. In this case, the limit above yields *a single number*, which is precisely the slope of the tangent line to the curve.

To generalize this, we must be careful about two things: first, $h$ is now an element of a vector space and can approach $0$ from all directions; second, a linear approximation can no longer be represented by a single number. For example, if we consider a plane tangent to a surface, parameterizing this plane requires two variables in addition to the point of tangency.

To resolve this, let us rewrite the familiar equation of a line in the form of a dot product. In the plane, the line passing through a point $\mathbf{a}=(a_1,a_2)$ and perpendicular to a vector $\mathbf{n}=(n_1,n_2)$ is given by the condition that an arbitrary point $\mathbf{x}=(x,y)$ on it satisfies the equation

$$\mathbf{n}\cdot(\mathbf{x}-\mathbf{a})=0$$

and substituting everything in yields

$$n_1(x-a_1)+n_2(y-a_2)=0,$$

that is, our familiar equation of a line. Similarly, for the *hyperplane* in $\mathbb{R}^m$ passing through a point $\mathbf{a}=(a_1,\ldots, a_m)$ and perpendicular to a vector $\mathbf{n}=(n_1,\ldots, n_m)$, a point $\mathbf{x}=(x_1,\ldots, x_m)$ on it is given by the same equation

$$\mathbf{n}\cdot(\mathbf{x}-\mathbf{a})=0$$

and expanding this gives

$$n_1(x_1-a_1)+\cdots+n_m(x_m-a_m)=0$$

which has the form of a linear expression as we expected. Now finally, if we move the right-hand side of the limit for a linear expression

$$\lim_{h\rightarrow 0}\frac{f(a+h)-f(a)}{h}=k$$

to the left and write it in the form

$$\lim_{h\rightarrow 0}\frac{f(a+h)-(f(a)+kh)}{h}=0$$

this means that near the point $a$, the function value $f(a+h)$ is linearly approximated by the line $y=f(a)+kh$. Since we have seen above how to write a linear expression in $\mathbb{R}^m$, the following definition is now clear.

::: Definition 3
A multivariable function $f$ is said to be *differentiable* at a point $\mathbf{a}$ if there exists a vector $\mathbf{n}$ such that

$$\lim_{\mathbf{h} \rightarrow 0}\frac{f(\mathbf{a} + \mathbf{h})-f(\mathbf{a})-\mathbf{n}\cdot \mathbf{h}}{\lVert \mathbf{h}\rVert}=0$$

holds.
:::

Then the most remarkable fact is that the vector $\mathbf{n}$ defined in this way actually coincides with the gradient vector $\nabla f(\mathbf{a})$ seen in [Definition 2](#def2){: data-lid="h8abw" } above.

::: Proposition 4
If $f$ is differentiable at $\mathbf{a}$, then all partial derivatives exist and the vector $\mathbf{n}$ in [Definition 3](#def3){: data-lid="g56tf" } is uniquely given by $\mathbf{n}=\nabla f(\mathbf{a})$.
:::
::: Proof
Setting $\mathbf{h}=t \mathbf{e}_i$ in the limit of [Definition 3](#def3){: data-lid="l6zln" }, we have $\lVert \mathbf{h}\rVert=\lvert t\rvert$, and therefore

$$\lim_{t \rightarrow 0}\frac{f(\mathbf{a} + t \mathbf{e}_i)-f(\mathbf{a})-\mathbf{n}\cdot (t \mathbf{e}_i)}{\lvert t\rvert}=0$$

holds. Since $\mathbf{n}\cdot (t \mathbf{e}_i)=t n_i$, when $t>0$ we have $\lvert t\rvert=t$, so the fraction in the limit above equals

$$\frac{f(\mathbf{a} + t \mathbf{e}_i)-f(\mathbf{a})}{t}-n_i$$

and when $t<0$ we have $\lvert t\rvert=-t$, so the fraction is simply this expression with its sign reversed. Thus, in either case, the limit above being $0$ means that

$$\lim_{t\rightarrow 0}\frac{f(\mathbf{a} + t \mathbf{e}_i)-f(\mathbf{a})}{t}=n_i$$

and since the existence of the limit on the left-hand side is itself the definition of the partial derivative, $\frac{\partial f}{\partial x_i}(\mathbf{a})$ exists and equals $n_i$. Collecting this for all $i$, we see that $\nabla f(\mathbf{a})$ is well-defined and $\mathbf{n}=\nabla f(\mathbf{a})$.
:::

Therefore, the linear approximation of a differentiable function $f$ near $\mathbf{a}$ is given by $f(\mathbf{a}+\mathbf{h}) \approx f(\mathbf{a}) + \nabla f(\mathbf{a})\cdot \mathbf{h}$. In particular, on the surface formed by the graph of a two-variable function $z=f(x,y)$, the equation of the *tangent plane* at the point $(a,b,f(a,b))$ is

$$z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$$

Notice here that we clearly separated the statements of [Definition 3](#def3){: data-lid="skf2q" } and [Proposition 4](#prop4){: data-lid="g60rs" }. [Proposition 4](#prop4){: data-lid="ddrsx" } says that *if* a function $f$ is differentiable, then the vector $\mathbf{n}$ satisfying the condition is $\nabla f$; one *must not* interpret this in reverse to mean that if all partial derivatives exist so that $\nabla f$ is well-defined, then the function $f$ is differentiable. For example, the function

$$f(x,y)=\begin{cases}\frac{xy}{x^2+y^2}&\text{if $(x,y)\neq (0,0)$,}\\ 0&\text{if $(x,y)=(0,0)$}\end{cases}$$

is identically $0$ on the $x$-axis and the $y$-axis, so $f_x(0,0)=f_y(0,0)=0$ both exist; however, as we approach the origin along the line $y=x$, the value of the function remains $1/2$, so it is not even continuous and hence is not differentiable at the origin. Instead, the following condition shows that if each partial derivative is continuous, then $f$ is differentiable.

::: Proposition 5
If all partial derivatives of $f$ exist in a neighborhood of $\mathbf{a}$ and are all continuous at $\mathbf{a}$, then $f$ is differentiable at $\mathbf{a}$.
:::
::: Proof
For notational simplicity, we prove this for a two-variable function $f(x,y)$ at a point $(a,b)$. The general-dimensional case follows by repeating the same argument coordinate by coordinate. Moving by the vector $(h,k)$ one coordinate at a time, we split the difference as

$$f(a+h, b+k)-f(a,b)=\bigl(f(a+h, b+k)-f(a, b+k)\bigr) + \bigl(f(a, b+k)-f(a,b)\bigr)$$

Since only one variable changes inside each pair of parentheses, by the mean value theorem there exist $\theta_1, \theta_2 \in (0,1)$ such that

$$f(a+h,b+k)-f(a,b)=f_x(a+\theta_1 h, b+k) h + f_y(a, b+\theta_2 k) k$$

Subtracting $\nabla f(a,b)\cdot(h,k)=f_x(a,b)h + f_y(a,b)k$ from both sides yields

$$f(a+h,b+k)-f(a,b)-\nabla f(a,b)\cdot(h,k)=\bigl(f_x(a+\theta_1 h, b+k)-f_x(a,b)\bigr)h + \bigl(f_y(a, b+\theta_2 k)-f_y(a,b)\bigr)k$$

Then, since $f_x, f_y$ are continuous at $(a,b)$, as $(h,k)\rightarrow(0,0)$ both parenthesized expressions tend to $0$, and since $\lvert h\rvert, \lvert k\rvert \le \lVert(h,k)\rVert$, the limit in [Definition 3](#def3){: data-lid="0xf99" } holds. That is, $f$ is differentiable at $(a,b)$ and its gradient is $\nabla f(a,b)$.
:::

Since situations requiring both the existence and continuity of partial derivatives will appear repeatedly in what follows, we carry over the terminology from [§Differentiation and Derivatives, ⁋Definition 6](/en/math/calculus/derivatives#def6){: data-lid="oi7c7" } to the multivariable setting. That is, if all partial derivatives of order at most $k$ exist and are continuous on a region, we say that $f$ is *of class $C^k$* on that region; rephrased in this terminology, [Proposition 5](#prop5){: data-lid="fk8dx" } states that a function of class $C^1$ is differentiable.

## Chain Rule and Mixed Partial Derivatives

We now examine the chain rule for multivariable functions. If only one of the input variables of a multivariable function is given by composition with another function, we can apply the chain rule in the same way as in single-variable differentiation using the partial derivative with respect to that variable; however, the issue arises when several of the input variables of a multivariable function are defined through other functions.

For this purpose, we need a curve parameterized by a single parameter $t$, given by $\mathbf{x}(t)=(x_1(t), \ldots, x_m(t))$; as defined in [§Curves and Vector Functions, ⁋Proposition 2](/en/math/calculus/vector_functions#prop2){: data-lid="9y7pd" }, it is differentiable when each component $x_i(t)$ is differentiable as a single-variable function, and its tangent vector $\mathbf{x}'(t)=(x_1'(t), \ldots, x_m'(t))$ is well-defined. In this setting, the following holds.

::: Theorem 6 (Multivariable chain rule)
If $f$ is differentiable and $\mathbf{x}(t)=(x_1(t), \ldots, x_m(t))$ is a differentiable curve, then the composite $t \mapsto f(\mathbf{x}(t))$ is also differentiable, and

$$\frac{d}{\dd{t}} f(\mathbf{x}(t))=\nabla f(\mathbf{x}(t)) \cdot \mathbf{x}'(t)=\sum_{i=1}^m \frac{\partial f}{\partial x_i} \frac{\dd{x_i}}{\dd{t}}$$

holds.
:::

::: Proof
At the point $\mathbf{a}=\mathbf{x}(t)$, if we define the error function $\varepsilon(\mathbf{h})$ by

$$\varepsilon(\mathbf{h})=\begin{cases}\frac{f(\mathbf{a}+\mathbf{h})-f(\mathbf{a})-\nabla f(\mathbf{a})\cdot\mathbf{h}}{\lVert\mathbf{h}\rVert}&\text{if $\mathbf{h}\neq 0$,}\\ 0&\text{if $\mathbf{h}=0$}\end{cases}$$

then by [Definition 3](#def3){: data-lid="u9it2" } and [Proposition 4](#prop4){: data-lid="82fgy" }, as $\mathbf{h}\rightarrow 0$ we have $\varepsilon(\mathbf{h})\rightarrow 0$. Now, if we set $\Delta\mathbf{x}=\mathbf{x}(t+\Delta t)-\mathbf{x}(t)$, then, including the case $\Delta\mathbf{x}=0$,

$$f(\mathbf{x}(t+\Delta t))-f(\mathbf{x}(t))=\nabla f(\mathbf{x}(t))\cdot\Delta\mathbf{x}+\varepsilon(\Delta\mathbf{x})\lVert\Delta\mathbf{x}\rVert$$

always holds. Dividing both sides by $\Delta t$ yields the sum of the first-order term $\nabla f(\mathbf{x}(t))\cdot(\Delta\mathbf{x}/\Delta t)$ and the remainder term $\varepsilon(\Delta\mathbf{x})(\lVert\Delta\mathbf{x}\rVert/\Delta t)$. By the differentiability of the curve, as $\Delta t\rightarrow 0$ we have $\Delta\mathbf{x}\rightarrow 0$ and $\Delta\mathbf{x}/\Delta t\rightarrow\mathbf{x}'(t)$; hence $\varepsilon(\Delta\mathbf{x})\rightarrow 0$ while $\lVert\Delta\mathbf{x}\rVert/\lvert\Delta t\rvert$ is bounded, so the remainder term also tends to $0$, giving the formula.
:::

[Theorem 6](#thm6){: data-lid="nsihh" } means that when one variable depends on several others, partial derivatives link together like a chain; in practice, it is used mainly for changes of coordinates. For instance, changing $z=f(x,y)$ to polar coordinates $x=r\cos\theta$, $y=r\sin\theta$ immediately gives $\partial z/\partial r=f_x\cos\theta + f_y\sin\theta$.

On the other hand, for second-order partial derivatives, the order of differentiation does not matter (under suitable continuity assumptions).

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

If we divide both equations by $hk$ and take the limit as $(h,k)\rightarrow(0,0)$, then since both mixed partial derivatives are continuous at $(a,b)$, the right-hand sides converge to $\frac{\partial^2 f}{\partial y\partial x}(a,b)$ and $\frac{\partial^2 f}{\partial x\partial y}(a,b)$, respectively, so they are equal.
:::

## Directional Derivatives and the Gradient

The rate of change when moving along a unit vector $\mathbf{u}$, the *directional derivative* $D_{\mathbf{u}} f(\mathbf{a})$, is by definition the derivative of the single-variable function $g(t)=f(\mathbf{a} + t\mathbf{u})$ at $t=0$. Applying [Theorem 6](#thm6){: data-lid="66i6s" } to $\mathbf{x}(t)=\mathbf{a} + t\mathbf{u}$ immediately yields $D_{\mathbf{u}} f(\mathbf{a})=g'(0)=\nabla f(\mathbf{a})\cdot \mathbf{u}$. Then the following holds.

::: Proposition 8
If $f$ is differentiable at $\mathbf{a}$ and $\nabla f(\mathbf{a}) \neq 0$, then the directional derivative $D_{\mathbf{u}} f(\mathbf{a})$ in the direction of a unit vector attains its maximum when $\mathbf{u}=\nabla f(\mathbf{a})/\lVert\nabla f(\mathbf{a})\rVert$, and this maximum value is $\lVert\nabla f(\mathbf{a})\rVert$.
:::

::: Proof
By differentiability, for any unit vector $\mathbf{u}$ we have $D_{\mathbf{u}} f(\mathbf{a})=\nabla f(\mathbf{a})\cdot \mathbf{u}$. If we denote the angle between $\nabla f(\mathbf{a})$ and $\mathbf{u}$ by $\theta$, then since $\lVert \mathbf{u}\rVert=1$, we have

$$D_{\mathbf{u}} f(\mathbf{a})=\nabla f(\mathbf{a})\cdot \mathbf{u}=\lVert\nabla f(\mathbf{a})\rVert \lVert \mathbf{u}\rVert \cos\theta=\lVert\nabla f(\mathbf{a})\rVert \cos\theta$$

Since $-1 \leq \cos\theta \leq 1$, when $\cos\theta=1$ (that is, when $\mathbf{u}$ points in the same direction as $\nabla f(\mathbf{a})$, namely $\mathbf{u}=\nabla f(\mathbf{a})/\lVert\nabla f(\mathbf{a})\rVert$), this value attains the maximum value $\lVert\nabla f(\mathbf{a})\rVert$. Likewise, in the opposite direction where $\cos\theta=-1$, it attains the minimum value $-\lVert\nabla f(\mathbf{a})\rVert$, so $-\nabla f$ is the direction of steepest descent.
:::

[Proposition 8](#prop8){: data-lid="x9iiy" } provides the geometric basis for gradient descent, which searches for a minimum by descending along the gradient. Meanwhile, the gradient is perpendicular to the level surface $f(\mathbf{x})=c$. Indeed, for a curve $\mathbf{x}(t)$ on the level surface, $f(\mathbf{x}(t))=c$ is constant, so by [Theorem 6](#thm6){: data-lid="a6tup" } we have $\nabla f\cdot \mathbf{x}'(t)=0$, meaning that the gradient is orthogonal to every tangent vector. Consequently, the equation of the tangent plane at a point $\mathbf{a}$ on the level surface is given by $\nabla f(\mathbf{a})\cdot(\mathbf{x}-\mathbf{a})=0$.

{% interactive Math/Calculus/Partial_Derivatives-2 width="24em" alt="Gradient and tangent line at a point on a level curve" %}

## Extrema and the Hessian Matrix

Just as extrema occur at critical points in one variable, at an extremum of a differentiable multivariable function each partial derivative must be $0$, so extrema occur only at *critical points* where $\nabla f=0$. For single-variable functions, we could determine whether this critical point is a local maximum or a local minimum using the second derivative ([§Mean Value Theorem, ⁋Proposition 17](/en/math/calculus/mean_value_theorem#prop17){: data-lid="zvi8i" }), and a similar situation occurs for multivariable functions.

One caveat, however, is that because there are now multiple directions along which we can differentiate, there may exist a point that is a local minimum in one direction and a local maximum in another. Such a point is called a *saddle point*. In this section, we will determine when a critical point is a local maximum, a local minimum, or a saddle point; for computational convenience, we restrict our attention to multivariable functions defined on $\mathbb{R}^2$.

When we take the Taylor expansion of a $C^2$ function of two variables near a critical point, the linear term vanishes since $\nabla f(\mathbf{a})=0$, and the remaining quadratic term gives

$$f(\mathbf{a}+\mathbf{h}) \approx f(\mathbf{a}) + \frac{1}{2}\bigl(f_{xx}(\mathbf{a})h_1^2 + 2f_{xy}(\mathbf{a})h_1 h_2 + f_{yy}(\mathbf{a})h_2^2\bigr)$$

Collecting the coefficients of this quadratic form into a square matrix yields the *Hessian* at the critical point $\mathbf{a}$, given by

$$H=\begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy}\end{pmatrix}$$

and by [Theorem 7](#thm7){: data-lid="j7mtv" }, we have $f_{xy}=f_{yx}$, so $\det H=f_{xx}f_{yy}-f_{xy}^2$. Whether the function increases or decreases near the critical point is determined by the sign of this quadratic form; adapted to our setting and expressed in terms of the discriminant, this reads as follows.

::: Proposition 9 (Second derivative test)
Suppose $f$ is of class $C^2$ and $\mathbf{a}$ is a critical point ($\nabla f(\mathbf{a})=0$), and consider the discriminant $D=f_{xx}f_{yy}-f_{xy}^2=\det H$ of the Hessian matrix above.

1. If $D>0$ and $f_{xx}>0$, then $\mathbf{a}$ is a local minimum.
2. If $D>0$ and $f_{xx}<0$, then this point is a local maximum.
3. If $D<0$, then this point is a saddle point.
:::

::: Proof
Consider the quadratic term $f_{xx}h_1^2 + 2f_{xy}h_1 h_2 + f_{yy}h_2^2$ remaining in the expansion near the critical point. First, when $f_{xx} \neq 0$, completing the square in $h_1$ gives

$$\begin{aligned}
f_{xx}h_1^2 + 2f_{xy}h_1 h_2 + f_{yy}h_2^2
&= f_{xx} \left(h_1 + \frac{f_{xy}}{f_{xx}}h_2\right)^2 + \frac{f_{xx}f_{yy}-f_{xy}^2}{f_{xx}} h_2^2 \\
&= f_{xx} \left(h_1 + \frac{f_{xy}}{f_{xx}}h_2\right)^2 + \frac{D}{f_{xx}} h_2^2
\end{aligned}$$

and therefore the sign of the first term follows that of $f_{xx}$, while the sign of the second term follows that of $D/f_{xx}$. In particular, if $D>0$, then $D/f_{xx}$ has the same sign as $f_{xx}$, so the two terms agree in sign. For sufficiently small $\mathbf{h}$, this quadratic term dominates the higher-order remainder; hence, if additionally $f_{xx}>0$, the quadratic term is always positive whenever it is not $0$, so the function takes larger values near $\mathbf{a}$ and this point is a local minimum, whereas conversely, if $f_{xx}<0$, it is always negative and the point is a local maximum. On the other hand, if $D<0$, the two terms have opposite signs, so depending on the ratio of $h_1, h_2$, the quadratic term takes both positive and negative values, and $\mathbf{a}$ is a saddle point.

It remains to consider the case $f_{xx}=0$, in which $D=-f_{xy}^2 \leq 0$, so we only need to consider the third of the three cases above. If $D<0$, then $f_{xy} \neq 0$ and the quadratic term is

$$2f_{xy}h_1 h_2 + f_{yy}h_2^2=h_2\bigl(2f_{xy}h_1 + f_{yy}h_2\bigr)$$

so if we fix $h_2$ to a value different from $0$ and take $\lvert h_1\rvert$ sufficiently large, the sign inside the parentheses follows that of $f_{xy}h_1$, and thus merely changing the sign of $h_1$ causes the quadratic term to take both positive and negative values. Since scaling $(h_1,h_2)$ down by a common factor does not change the sign of a quadratic form, this occurs arbitrarily close to $\mathbf{a}$, and in this case as well $\mathbf{a}$ is a saddle point.
:::

The saddle point that arises when the discriminant is negative can be thought of as the simplest critical point at which the function rises or falls depending on the direction.

::: Example 10 (Saddle point)
For $f(x,y)=x^2-y^2$, solving $\nabla f=(2x, -2y)=0$ yields the critical point $(0,0)$. Its Hessian matrix is $\begin{pmatrix} 2 & 0 \\ 0 & -2\end{pmatrix}$ with $\det H=-4<0$, so this point is a saddle point. Indeed, moving along the $x$-axis gives $f=x^2$ (a local minimum), whereas moving along the $y$-axis gives $f=-y^2$ (a local maximum), forming a saddle shape that rises or falls depending on the direction. The figure below shows this surface $z=x^2-y^2$, with the origin (black dot) as its saddle point.

{% diagram Math/Calculus/Partial_Derivatives-3.svg width="21.37em" alt="saddle_surface" %}
:::

Note, however, that when $D=0$, the test above provides no information. In such cases, we must use an appropriate method suited to each situation.

## Method of Lagrange Multipliers

One useful application of differentiation was finding the extrema of a function on a given interval $[a,b]$. We consider this problem for multivariable functions. The difference is that the variables no longer range over a simple interval; for instance, we also consider situations where the variables must satisfy some constraint $g(\mathbf{x})=c$. Examples include finding the point on a given surface closest to the origin, or minimizing cost under fixed resources.

::: Proposition 11 (Lagrange multiplier)
Suppose that $f, g:\mathbb{R}^m\rightarrow\mathbb{R}$ are of class $C^1$, that at a point $\mathbf{a}$, among the points satisfying the constraint $g(\mathbf{x})=c$, the function $f$ attains an extremum, and that $\nabla g(\mathbf{a}) \neq 0$. Then for some real number $\lambda$,

$$\nabla f(\mathbf{a})=\lambda \nabla g(\mathbf{a})$$

holds.
:::
::: Proof
Take any differentiable curve on the constraint surface $\{g=c\}$ passing through $\mathbf{a}$, say $\mathbf{x}(t)$ ($\mathbf{x}(0)=\mathbf{a}$). Since $g(\mathbf{x}(t))=c$ is constant, differentiating by [Theorem 6](#thm6){: data-lid="glr5z" } gives $\nabla g(\mathbf{a}) \cdot \mathbf{x}'(0)=0$. On the other hand, since $\mathbf{a}$ gives an extremum of $f$ under the constraint, the function $t \mapsto f(\mathbf{x}(t))$ also has an extremum at $t=0$, and hence $\nabla f(\mathbf{a}) \cdot \mathbf{x}'(0)=0$. That is, both vectors $\nabla f(\mathbf{a})$ and $\nabla g(\mathbf{a})$ are orthogonal to the tangent space of the constraint surface. However, the ambient space has dimension $m$, and since $g$ is of class $C^1$ and $\nabla g(\mathbf{a})\neq 0$, by the implicit function theorem the tangent space of the constraint surface has dimension $m-1$, so there is only one such direction. Since $\nabla g(\mathbf{a})$ is a vector different from $0$ in this direction, $\nabla f(\mathbf{a})=\lambda \nabla g(\mathbf{a})$ holds for some real number $\lambda$.
:::

In actual computations, we add the newly introduced real number $\lambda$ as an unknown and solve $\nabla f=\lambda \nabla g$ simultaneously with the constraint equation $g=c$; this $\lambda$ is called a *Lagrange multiplier*.

::: Example 12 (Lagrange multiplier)
Under the constraint $g(x,y)=x^2 + y^2=1$, let us find the extrema of $f(x,y)=xy$. Since $\nabla f=(y, x)$ and $\nabla g=(2x, 2y)$, the equation $\nabla f=\lambda \nabla g$ is

$$\begin{aligned}
y &= 2\lambda x, \\
x &= 2\lambda y
\end{aligned}$$

Multiplying the two equations gives $xy=4\lambda^2 xy$, so either $xy=0$ or $\lambda^2=1/4$. If $xy=0$, the two equations force $x=y=0$, which cannot satisfy the constraint, so this case is excluded. If $\lambda=\pm 1/2$, then $y=\pm x$, and from the constraint $2x^2=1$ we obtain $x=\pm 1/\sqrt{2}$, yielding $f=xy=\pm 1/2$. Since the values of $f$ on the unit circle are those of the continuous function $t\mapsto f(\cos t,\sin t)$ on the closed interval $[0,2\pi]$, by [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="5rt7c" } $f$ attains a maximum and a minimum on the unit circle, and since $\nabla g=(2x,2y)\neq 0$ at every point on the unit circle, by [Proposition 11](#prop11){: data-lid="efcc0" } they are among the candidates above. Therefore, on the unit circle, the maximum of $f=xy$ is $1/2$ and the minimum is $-1/2$.

{% interactive Math/Calculus/Partial_Derivatives-4 width="22em" alt="Unit circle and level curves xy=c, with two parallel gradients at tangency" %}
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
