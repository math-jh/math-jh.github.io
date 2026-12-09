---
title: "Multivariable Functions and Partial Derivatives"
description: "Defines partial derivatives, gradients, and directional derivatives for multivariable functions, and formulates differentiability via linear approximation. Covers the multivariable chain rule, Clairaut's theorem on mixed partials, tangent planes, extrema, and Lagrange multipliers with examples."
excerpt: "Differentiability of multivariable functions, partial derivatives and gradients, multivariable chain rule, extrema"

categories: [Math / Calculus]
permalink: /en/math/calculus/partial_derivatives
sidebar: 
    nav: "calculus-en"

date: 2026-07-01
weight: 14
translated_at: 2026-12-01T23:23:21+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-02T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we raised the dimension of the codomain and studied functions sending a single real number to several real numbers, namely parametrized curves $\mathbf{r}:\mathbb{R}\rightarrow\mathbb{R}^n$. Now we go the other way and raise the dimension of the domain, studying multivariable functions $f:\mathbb{R}^m\rightarrow\mathbb{R}$ that send several real numbers to a single real number. Differentiation still retains its essence as linear approximation near a point, but because the domain is a vector space, there are infinitely many directions of approach, making direction essential, and the linear approximation is given by a linear map rather than a single number. Since we have already covered vector spaces, inner products, and norms in [§Curves and Vector-Valued Functions](/en/math/calculus/vector_functions){: data-lid="pto3d" }, in this post we briefly review linear maps, matrices, and determinants (the key tools of multivariable differentiation) before turning to partial derivatives, the gradient, differentiability, the multivariable chain rule, and extrema.

## Linear Maps and Matrices

The essence of differentiation is linear approximation near a point. When the domain is the vector space $\mathbb{R}^m$, the linear approximation at a point is given not by a single number, but by a linear map from $\mathbb{R}^m$ to $\mathbb{R}$, and this is what makes multivariable differentiation fundamentally different from single-variable differentiation. Therefore, before formulating differentiation, we briefly review linear maps, their matrix representations, and determinants.

A function $T:\mathbb{R}^m\rightarrow\mathbb{R}^n$ between vector spaces is called a *linear map* if, for all vectors $\mathbf{v},\mathbf{w}\in\mathbb{R}^m$ and all real numbers $c\in\mathbb{R}$,

$$T(\mathbf{v}+\mathbf{w})=T(\mathbf{v})+T(\mathbf{w}),\qquad T(c \mathbf{v})=cT(\mathbf{v})$$

hold. That is, a linear map is a function that preserves addition and scalar multiplication. A linear map from $\mathbb{R}^m$ to $\mathbb{R}^n$ can be represented in the form of a *matrix* explicitly listing $n\times m$ entries,

$$A=\begin{pmatrix} a_{11} & \cdots & a_{1m} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nm} \end{pmatrix}$$

though we leave a detailed treatment of this to linear algebra. All we need to remember is that linear maps are simply matrices, and in our setting a quantity defined for each square matrix (that is, each $n\times n$ matrix) called the *determinant* is especially important. Intuitively, it indicates how much a linear map stretches or shrinks volume; in low dimensions, it is given by

$$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix}=ad-bc$$

and

$$\det\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix}=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$$

## Limits and Continuity of Multivariable Functions

Before defining differentiation, we must first examine limits and continuity for multivariable functions. For a single-variable function, it sufficed to look only at both sides of a point $a$, namely the two directions from the left and the right. However, once the domain becomes $\mathbb{R}^m$, there are infinitely many paths approaching a point $\mathbf{a}$, so some care is needed.

::: Definition 1
We say that a multivariable function $f: \mathbb{R}^m \rightarrow \mathbb{R}$ has *limit* $L$ at a point $\mathbf{a}$ if for every $\epsilon > 0$, there exists some $\delta > 0$ such that

$$0 < \lVert \mathbf{x} - \mathbf{a}\rVert < \delta \quad\implies\quad \lvert f(\mathbf{x}) - L\rvert < \epsilon$$

holds for all $\mathbf{x}$. We write $\lim_{\mathbf{x}\rightarrow\mathbf{a}} f(\mathbf{x}) = L$, and in particular, when $\lim_{\mathbf{x}\rightarrow\mathbf{a}} f(\mathbf{x}) = f(\mathbf{a})$, we say that $f$ is *continuous* at $\mathbf{a}$.
:::

The form of this definition is essentially the same as in the single-variable case; the only difference is that the $1$-dimensional distance $\lvert x - a\rvert$ is replaced by the $m$-dimensional distance $\lVert\mathbf{x} - \mathbf{a}\rVert$. However, for example, to verify that a given function has limit $L$, it is *not* enough merely to check that for every direction $\mathbf{v}=(v_1, \ldots, v_m)$ the limit

$$\lim_{t\rightarrow 0}f(\mathbf{a}+t\mathbf{v})=L$$

holds. For instance, if we define the function $f:\mathbb{R}^2\rightarrow \mathbb{R}$ by

$$f(x,y)=\begin{cases}1&\text{if $y=x^2$,}\\ 0&\text{otherwise}\end{cases}$$

then at the origin the limit along every straight-line direction is $0$, whereas along the curve $y=x^2$ approaching the origin the limit is $1$. We must pay particular attention to this caveat in the remainder of this post when we define partial derivatives and discuss the differentiation of multivariable functions.

{% interactive Math/Calculus/Partial_Derivatives-1 width="22em" alt="Straight-line paths and the parabola approaching the origin" %}

## Differentiation of Multivariable Functions

As promised, we now examine the case of multivariable functions, that is, functions that assign a value to each point of $\mathbb{R}^m$. In this case, a function can approach a point not only from the left or the right, but from all possible directions, so direction becomes important when defining differentiation.

The simplest rate of change is the one obtained when moving only along a single coordinate axis.

::: Definition 2
The *partial derivative* of a multivariable function $f(x_1, \ldots, x_m)$ at a point $\mathbf{a}$ with respect to the variable $x_i$ is obtained by differentiating solely with respect to $x_i$ while holding the remaining variables fixed. That is, it is given by

$$\frac{\partial f}{\partial x_i}(  \mathbf{a}) = \lim_{h\rightarrow 0}\frac{f(\mathbf{a} + h \mathbf{e}_i) - f(\mathbf{a})}{h}$$

where $\mathbf{e}_i$ is the standard basis vector whose $i$-th component is $1$ and whose remaining components are $0$. The vector collecting all partial derivatives,

$$\nabla f(\mathbf{a}) = \left(\frac{\partial f}{\partial x_1}(\mathbf{a}), \ldots, \frac{\partial f}{\partial x_m}(\mathbf{a})\right)$$

is called the *gradient* of $f$.
:::

Computing partial derivatives is identical to single-variable differentiation except that the remaining variables are treated as constants, so the differentiation rules for single-variable functions apply directly.

Differentiability, however, requires some care. To see why, recall that the existence of the limit

$$\lim_{h\rightarrow 0} \frac{f(a+h)-f(a)}{h}$$

considers the limit from both directions. In this case, the limit above yields *a single number*, which is precisely the slope of the tangent line to the curve.

To generalize this, we must pay attention to two things: first, $h$ is now an element of a vector space and can approach $0$ from any direction; second, a linear approximation can no longer be expressed by a single number. For instance, if we consider a plane tangent to a surface, we need two variables in addition to the point of tangency to parametrize this plane.

To resolve this, let us rewrite our familiar equation of a line in the form of a dot product. In the plane, the line passing through a point $\mathbf{a}=(a_1,a_2)$ and perpendicular to a vector $\mathbf{n}=(n_1,n_2)$ is given by the condition that an arbitrary point $\mathbf{x}=(x,y)$ on it satisfies the equation

$$\mathbf{n}\cdot(\mathbf{x}-\mathbf{a})=0$$

and substituting everything in gives

$$n_1(x-a_1)+n_2(y-a_2)=0,$$

which is our familiar equation of a line. Similarly, a point $\mathbf{x}=(x_1,\ldots, x_m)$ on the *hyperplane* in $\mathbb{R}^m$ passing through a point $\mathbf{a}=(a_1,\ldots, a_m)$ and perpendicular to a vector $\mathbf{n}=(n_1,\ldots, n_m)$ is given by the same equation

$$\mathbf{n}\cdot(\mathbf{x}-\mathbf{a})=0$$

which, when expanded, becomes

$$n_1(x_1-a_1)+\cdots+n_m(x_m-a_m)=0$$

giving the form of a linear expression that we expected. Finally, if we move the right-hand side of the limit for the linear expression

$$\lim_{h\rightarrow 0}\frac{f(a+h)-f(a)}{h}=k$$

to the left and write it in the form

$$\lim_{h\rightarrow 0}\frac{f(a+h)-(f(a)+kh)}{h}=0$$

this equation means that near the point $a$, the function value $f(a+h)$ is linearly approximated by the line $y=f(a)+kh$. Since we saw above how to write linear expressions in $\mathbb{R}^m$, the following definition is now clear.

::: Definition 3
A multivariable function $f$ is *differentiable* at a point $\mathbf{a}$ if there exists a vector $\mathbf{n}$ such that

$$\lim_{\mathbf{h} \rightarrow 0}\frac{f(\mathbf{a} + \mathbf{h}) - f(\mathbf{a}) - \mathbf{n}\cdot \mathbf{h}}{\lVert \mathbf{h}\rVert} = 0$$

holds.
:::

Then the most remarkable point is that the vector $\mathbf{n}$ defined in this way actually coincides with the gradient vector $\nabla f(\mathbf{a})$ seen in [Definition 2](#def2){: data-lid="h8abw" } above.

::: Proposition 4
If $f$ is differentiable at a point $\mathbf{a}$, then the vector $\mathbf{n}$ in [Definition 3](#def3){: data-lid="g56tf" } is $\mathbf{n} = \nabla f(\mathbf{a})$, and $f(\mathbf{a}+\mathbf{h}) \approx f(\mathbf{a}) + \nabla f(\mathbf{a})\cdot \mathbf{h}$ is the best linear approximation.
:::

::: Proof
Setting $\mathbf{h} = t \mathbf{e}_i$ in the limit of [Definition 3](#def3){: data-lid="l6zln" }, we have $\lVert \mathbf{h}\rVert = \lvert t\rvert$, and hence

$$\lim_{t \rightarrow 0}\frac{f(\mathbf{a} + t \mathbf{e}_i) - f(\mathbf{a}) - \mathbf{n}\cdot (t \mathbf{e}_i)}{\lvert t\rvert} = 0$$

holds. Since $\mathbf{n}\cdot (t \mathbf{e}_i) = t n_i$, when $t>0$ we have $\lvert t\rvert = t$, so the fraction in the limit above equals $\frac{f(\mathbf{a} + t \mathbf{e}_i) - f(\mathbf{a})}{t} - n_i$, while when $t<0$ we have $\lvert t\rvert = -t$, which simply reverses the sign of this expression. Therefore, in either case, the fact that the limit above is $0$ means that

$$\lim_{t\rightarrow 0}\frac{f(\mathbf{a} + t \mathbf{e}_i) - f(\mathbf{a})}{t} = n_i$$

and since the existence of the limit on the left-hand side is by definition the partial derivative, $\frac{\partial f}{\partial x_i}(\mathbf{a})$ exists and equals $n_i$. Collecting this over all $i$, we see that $\nabla f(\mathbf{a})$ is well-defined and $\mathbf{n} = \nabla f(\mathbf{a})$.
:::

Note that we have explicitly separated [Definition 3](#def3){: data-lid="skf2q" } and [Proposition 4](#prop4){: data-lid="g60rs" } here. [Proposition 4](#prop4){: data-lid="ddrsx" } states that *if* the function $f$ is differentiable, then the vector $\mathbf{n}$ satisfying that condition is $\nabla f$; we must *not* read this in reverse and assume that whenever all partial derivatives exist so that $\nabla f$ is well-defined, the function $f$ is differentiable. Instead, the following condition shows that if each partial derivative is continuous, then $f$ is differentiable.

::: Proposition 5
If all partial derivatives of $f$ exist in a neighborhood of $\mathbf{a}$ and are all continuous at $\mathbf{a}$, then $f$ is differentiable at $\mathbf{a}$.
:::
::: Proof
For notational simplicity, we prove this for a function of two variables $f(x,y)$ at a point $(a,b)$; the general-dimensional case follows by repeating the same argument coordinate by coordinate. If we move the vector $(h,k)$ one coordinate at a time and split

$$f(a+h, b+k) - f(a,b) = \bigl(f(a+h, b+k) - f(a, b+k)\bigr) + \bigl(f(a, b+k) - f(a,b)\bigr)$$

then each parenthesized term varies in only one variable, so by the mean value theorem there exist $\theta_1, \theta_2 \in (0,1)$ such that

$$f(a+h,b+k) - f(a,b) = f_x(a+\theta_1 h, b+k) h + f_y(a, b+\theta_2 k) k$$

Subtracting $\nabla f(a,b)\cdot(h,k) = f_x(a,b)h + f_y(a,b)k$ from this yields

$$f(a+h,b+k) - f(a,b) - \nabla f(a,b)\cdot(h,k) = \bigl(f_x(a+\theta_1 h, b+k) - f_x(a,b)\bigr)h + \bigl(f_y(a, b+\theta_2 k) - f_y(a,b)\bigr)k$$

Then, since $f_x, f_y$ are continuous at $(a,b)$, as $(h,k)\rightarrow(0,0)$ both parenthesized expressions tend to $0$, and since $\lvert h\rvert, \lvert k\rvert \le \lVert(h,k)\rVert$, the limit in [Definition 3](#def3){: data-lid="0xf99" } holds. That is, $f$ is differentiable at $(a,b)$ and its gradient is $\nabla f(a,b)$.
:::

Since situations requiring both the existence and continuity of partial derivatives appear repeatedly in what follows, we carry over the terminology of [§Differentiation and Derivatives, ⁋Definition 6](/en/math/calculus/derivatives#def6){: data-lid="oi7c7" } to the multivariable setting. That is, if all partial derivatives of order up to $k$ exist and are continuous on a region, we say that $f$ is *of class $C^k$* on that region; phrased this way, [Proposition 5](#prop5){: data-lid="fk8dx" } states that a $C^1$ function is differentiable.

## Chain Rule and Mixed Partial Derivatives

We now examine the chain rule for multivariable functions. If only one of the input variables of a multivariable function appears as a composition with another function, we can apply the chain rule in the same way as in single-variable differentiation using the partial derivative with respect to that variable; the issue arises when several input variables of a multivariable function are defined through other functions.

For this we need a curve parametrized by a single parameter $t$, namely $\mathbf{x}(t) = (x_1(t), \ldots, x_m(t))$, which, as defined in [§Curves and Vector-Valued Functions, ⁋Proposition 2](/en/math/calculus/vector_functions#prop2){: data-lid="9y7pd" }, is differentiable when each component $x_i(t)$ is differentiable as a single-variable function, with its tangent vector $\mathbf{x}'(t) = (x_1'(t), \ldots, x_m'(t))$ well-defined. In this setting, the following holds.

::: Theorem 6 (Multivariable chain rule)
If $f$ is differentiable and $\mathbf{x}(t) = (x_1(t), \ldots, x_m(t))$ is a differentiable curve, then the composition $t \mapsto f(\mathbf{x}(t))$ is also differentiable, and

$$\frac{d}{\dd{t}} f(\mathbf{x}(t)) = \nabla f(\mathbf{x}(t)) \cdot \mathbf{x}'(t) = \sum_{i=1}^m \frac{\partial f}{\partial x_i} \frac{\dd{x_i}}{\dd{t}}$$
:::

::: Proof
Applying [Definition 3](#def3){: data-lid="u9it2" } to the point $\mathbf{x}(t)$ and the increment $\Delta\mathbf{x}=\mathbf{x}(t+\Delta t)-\mathbf{x}(t)$, we have as $\Delta t\rightarrow 0$ that

$$\frac{f(\mathbf{x}(t+\Delta t))-f(\mathbf{x}(t))-\nabla f(\mathbf{x}(t))\cdot\Delta\mathbf{x}}{\lVert\Delta\mathbf{x}\rVert}\rightarrow 0$$

Now, dividing the difference in function values $f(\mathbf{x}(t+\Delta t))-f(\mathbf{x}(t))$ by $\Delta t$ splits it into the linear term $\nabla f(\mathbf{x}(t))\cdot\frac{\Delta\mathbf{x}}{\Delta t}$ and a remainder term, which is the quantity above tending to $0$ multiplied by $\lVert\Delta\mathbf{x}\rVert/\lvert\Delta t\rvert$. By differentiability of the curve, $\Delta\mathbf{x}/\Delta t\rightarrow\mathbf{x}'(t)$, so $\lVert\Delta\mathbf{x}\rVert/\lvert\Delta t\rvert$ is bounded; hence the remainder term also goes to $0$ as $\Delta t\rightarrow 0$, yielding the formula.
:::

[Theorem 6](#thm6){: data-lid="nsihh" } states that when a variable depends on several variables, partial derivatives link together like a chain, and it is primarily used in changes of coordinates. For instance, if we switch $z = f(x,y)$ to polar coordinates $x = r\cos\theta$, $y = r\sin\theta$, we immediately obtain $\partial z/\partial r = f_x\cos\theta + f_y\sin\theta$.

Meanwhile, for second-order partial derivatives, the order of differentiation does not matter (under suitable continuity conditions).

::: Theorem 7 (Clairaut)
If both mixed partial derivatives $\frac{\partial^2 f}{\partial x \partial y}$ and $\frac{\partial^2 f}{\partial y \partial x}$ exist and are continuous in a neighborhood of a point, then they are equal at that point.
:::
::: Proof
Let the point be $(a,b)$, and consider the second difference

$$\Delta = f(a+h, b+k) - f(a+h, b) - f(a, b+k) + f(a, b)$$

Setting $\varphi(x) = f(x, b+k) - f(x, b)$, we have $\Delta = \varphi(a+h) - \varphi(a)$, and by the Mean Value Theorem there exists $\theta_1\in(0,1)$ such that $\Delta = \varphi'(a+\theta_1 h)h = \bigl(f_x(a+\theta_1 h, b+k) - f_x(a+\theta_1 h, b)\bigr)h$. Applying the Mean Value Theorem with respect to $y$ to the inner difference, we find that there exists $\theta_2\in(0,1)$ such that

$$\Delta = \frac{\partial^2 f}{\partial y \partial x}(a+\theta_1 h, b+\theta_2 k) hk$$

Symmetrically, setting $\psi(y) = f(a+h, y) - f(a, y)$ and reversing the roles of $x$ and $y$, there exist $\theta_3, \theta_4\in(0,1)$ such that

$$\Delta = \frac{\partial^2 f}{\partial x \partial y}(a+\theta_3 h, b+\theta_4 k) hk$$

If we divide both equations by $hk$ and take the limit as $(h,k)\rightarrow(0,0)$, then since both mixed partial derivatives are continuous at $(a,b)$, the right-hand sides converge to $\frac{\partial^2 f}{\partial y\partial x}(a,b)$ and $\frac{\partial^2 f}{\partial x\partial y}(a,b)$, respectively, so the two are equal.
:::

## Directional Derivatives and the Gradient

The rate of change when moving along a unit vector $\mathbf{u}$, called the *directional derivative* $D_{\mathbf{u}} f(\mathbf{a})$, is by definition the derivative of the single-variable function $g(t) = f(\mathbf{a} + t\mathbf{u})$ at $t = 0$; applying the chain rule of [Theorem 6](#thm6){: data-lid="66i6s" } to $\mathbf{x}(t) = \mathbf{a} + t\mathbf{u}$ immediately yields $D_{\mathbf{u}} f(\mathbf{a}) = g'(0) = \nabla f(\mathbf{a})\cdot \mathbf{u}$. Then the following holds.

::: Proposition 8 (Direction of steepest ascent)
If $f$ is differentiable at $\mathbf{a}$ and $\nabla f(\mathbf{a}) \neq 0$, then the directional derivative $D_{\mathbf{u}} f(\mathbf{a})$ in the direction of a unit vector is maximized when $\mathbf{u} = \nabla f(\mathbf{a})/\lVert\nabla f(\mathbf{a})\rVert$, and its maximum value is $\lVert\nabla f(\mathbf{a})\rVert$.
:::

::: Proof
By differentiability, for every unit vector $\mathbf{u}$ we have $D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})\cdot \mathbf{u}$. By the Cauchy–Schwarz inequality,

$$\begin{aligned}
D_{\mathbf{u}} f(\mathbf{a}) = \nabla f(\mathbf{a})\cdot \mathbf{u} &\leq \lVert\nabla f(\mathbf{a})\rVert \lVert \mathbf{u}\rVert \\
&= \lVert\nabla f(\mathbf{a})\rVert
\end{aligned}$$

with equality when $\mathbf{u}$ points in the same direction as $\nabla f(\mathbf{a})$, that is, when $\mathbf{u} = \nabla f(\mathbf{a})/\lVert\nabla f(\mathbf{a})\rVert$. Hence at this $\mathbf{u}$, the directional derivative attains its maximum value $\lVert\nabla f(\mathbf{a})\rVert$. By the same reasoning, it attains its minimum value $-\lVert\nabla f(\mathbf{a})\rVert$ in the opposite direction, so $-\nabla f$ is the direction of steepest descent.
:::

[Proposition 8](#prop8){: data-lid="x9iiy" } provides the geometric foundation for gradient descent, which finds minima by moving down along the gradient. Meanwhile, the gradient is perpendicular to the level surface $f = c$: for a curve $\mathbf{x}(t)$ on the level surface, $f(\mathbf{x}(t)) = c$ is constant, so the chain rule gives $\nabla f\cdot \mathbf{x}'(t) = 0$, meaning that the gradient is orthogonal to every tangent vector.

{% interactive Math/Calculus/Partial_Derivatives-2 width="24em" alt="Gradient and tangent line at a point on a level curve" %}

## Extrema and the Hessian Matrix

Just as extrema in one variable occur at critical points, extrema of a differentiable multivariable function require each partial derivative to be $0$, and thus occur only at *critical points* where $\nabla f = 0$. For single-variable functions, we could determine whether a critical point is a local maximum or a local minimum using the second derivative ([§Mean Value Theorem, ⁋Proposition 17](/en/math/calculus/mean_value_theorem#prop17){: data-lid="zvi8i" }), and a similar situation arises for multivariable functions.

One caveat, however, is that there are now multiple directions along which we can differentiate, so there may exist a point that is a local minimum in one direction and a local maximum in another. Such a point is called a *saddle point*. In this section, we will determine when a critical point is a local maximum, a local minimum, or a saddle point; for computational convenience, we restrict our attention to multivariable functions defined on $\mathbb{R}^2$.

Taking the Taylor expansion of a differentiable function of two variables near a critical point, the first-order terms vanish since $\nabla f(\mathbf{a}) = 0$, and the remaining quadratic term is

$$f(\mathbf{a}+\mathbf{h}) \approx f(\mathbf{a}) + \frac{1}{2}\bigl(f_{xx}(\mathbf{a})h_1^2 + 2f_{xy}(\mathbf{a})h_1 h_2 + f_{yy}(\mathbf{a})h_2^2\bigr)$$

Collecting the coefficients of this quadratic form into a square matrix yields the *Hessian* at the critical point $\mathbf{a}$, given by

$$H = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy}\end{pmatrix}$$

Whether the function increases or decreases near the critical point is determined by the sign of this quadratic form; adapted to our setting, this is explained in terms of the discriminant as follows.

::: Proposition 9 (Second derivative test)
Suppose $f$ is of class $C^2$ and $\mathbf{a}$ is a critical point ($\nabla f(\mathbf{a}) = 0$), and consider the discriminant $D = f_{xx}f_{yy} - f_{xy}^2 = \det H$ of the Hessian matrix above.

1. If $D > 0$ and $f_{xx} > 0$, then $\mathbf{a}$ is a local minimum.
2. If $D > 0$ and $f_{xx} < 0$, then this point is a local maximum.
3. If $D < 0$, then this point is a saddle point.
:::

::: Proof
Consider the quadratic term $f_{xx}h_1^2 + 2f_{xy}h_1 h_2 + f_{yy}h_2^2$ remaining in the expansion near the critical point. First, when $f_{xx} \neq 0$, completing the square with respect to $h_1$ yields

$$\begin{aligned}
f_{xx}h_1^2 + 2f_{xy}h_1 h_2 + f_{yy}h_2^2
&= f_{xx} \left(h_1 + \frac{f_{xy}}{f_{xx}}h_2\right)^2 + \frac{f_{xx}f_{yy} - f_{xy}^2}{f_{xx}} h_2^2 \\
&= f_{xx} \left(h_1 + \frac{f_{xy}}{f_{xx}}h_2\right)^2 + \frac{D}{f_{xx}} h_2^2
\end{aligned}$$

so the sign of the first term follows $f_{xx}$, and the sign of the second term follows $D/f_{xx}$. In particular, if $D > 0$, then $D/f_{xx}$ has the same sign as $f_{xx}$, so the two terms have the same sign. If additionally $f_{xx} > 0$, then the quadratic terms are always positive whenever they are not $0$, so the function values are larger near $\mathbf{a}$, making this point a local minimum; conversely, if $f_{xx} < 0$, they are always negative, giving a local maximum. On the other hand, if $D < 0$, the two terms have opposite signs, so depending on the ratio of $h_1, h_2$ the quadratic term takes both positive and negative values, and $\mathbf{a}$ is a saddle point.

The remaining case is $f_{xx} = 0$, in which $D = -f_{xy}^2 \leq 0$, so among the three cases above we only need to consider the third. If $D<0$, then $f_{xy} \neq 0$ and the quadratic term is

$$2f_{xy}h_1 h_2 + f_{yy}h_2^2 = h_2\bigl(2f_{xy}h_1 + f_{yy}h_2\bigr)$$

so fixing $h_2$ at a value other than $0$ and taking $\lvert h_1\rvert$ sufficiently large makes the sign inside the parentheses follow $f_{xy}h_1$, and thus merely changing the sign of $h_1$ causes the quadratic term to take both positive and negative values. Since scaling $(h_1,h_2)$ down by the same factor does not change the sign of a quadratic form, this occurs arbitrarily close to $\mathbf{a}$, and in this case as well $\mathbf{a}$ is a saddle point.
:::

A saddle point, which occurs when the discriminant is negative, can be regarded as the simplest kind of critical point where the function rises and falls depending on the direction.

::: Example 10 (Saddle point)
For $f(x,y) = x^2 - y^2$, the equation $\nabla f = (2x, -2y) = 0$ gives the critical point $(0,0)$. Its Hessian matrix is $\begin{pmatrix} 2 & 0 \\ 0 & -2\end{pmatrix}$, with $\det H = -4 < 0$, so it is a saddle point. Indeed, along the $x$-axis we have $f = x^2$ (a local minimum), while along the $y$-axis we have $f = -y^2$ (a local maximum), forming a saddle shape that rises and falls depending on the direction. The figure below shows this surface $z = x^2 - y^2$, where the origin (the black dot) is the saddle point.

{% diagram Math/Calculus/Partial_Derivatives-3.svg width="21.37em" alt="saddle_surface" %}
:::

Note, however, that when $D=0$, the test above gives no information at all. In such cases, we must apply an appropriate method tailored to each situation.

## Method of Lagrange Multipliers

One good application of differentiation was finding extrema of a function on a given interval $[a,b]$. We now consider this for multivariable functions. The difference is that the variables are no longer confined to a simple interval; for example, we also consider situations where the variables must satisfy some constraint $g(\mathbf{x}) = c$. Examples include finding the point on a given surface closest to the origin, or minimizing cost within fixed resources. The standard tool for finding such a *constrained extremum* is the method of Lagrange multipliers.

::: Proposition 11 (Lagrange multipliers)
Suppose $f, g:\mathbb{R}^m\rightarrow\mathbb{R}$ are of class $C^1$, and a point $\mathbf{a}$ gives an extremum of $f$ among the points satisfying the constraint $g(\mathbf{x}) = c$, with $\nabla g(\mathbf{a}) \neq 0$. Then for some real number $\lambda$,

$$\nabla f(\mathbf{a}) = \lambda \nabla g(\mathbf{a})$$

holds.
:::
::: Proof
Take an arbitrary smooth curve $\mathbf{x}(t)$ ($\mathbf{x}(0) = \mathbf{a}$) on the constraint surface $\{g = c\}$ passing through $\mathbf{a}$. Since $g(\mathbf{x}(t)) = c$ is constant, differentiating by [Theorem 6](#thm6){: data-lid="glr5z" } yields $\nabla g(\mathbf{a}) \cdot \mathbf{x}'(0) = 0$; meanwhile, since $\mathbf{a}$ gives an extremum of $f$ under the constraint, $t \mapsto f(\mathbf{x}(t))$ also has an extremum at $t = 0$, and hence $\nabla f(\mathbf{a}) \cdot \mathbf{x}'(0) = 0$. That is, both vectors $\nabla f(\mathbf{a})$ and $\nabla g(\mathbf{a})$ are orthogonal to the tangent space of the constraint surface. Now, since the ambient space has dimension $m$ and the tangent space of the constraint surface has dimension $m-1$, there is only one such direction, and therefore there exists a real number $\lambda$ such that $\nabla f(\mathbf{a}) = \lambda \nabla g(\mathbf{a})$.
:::

In actual calculations, we add the newly introduced real number $\lambda$ as an unknown and solve the system consisting of $\nabla f = \lambda \nabla g$ together with the constraint $g = c$; this $\lambda$ is called a *Lagrange multiplier*.

::: Example 12 (Lagrange multipliers)
Under the constraint $g(x,y) = x^2 + y^2 = 1$, let us find the extrema of $f(x,y) = xy$. Since $\nabla f = (y, x)$ and $\nabla g = (2x, 2y)$, the equation $\nabla f = \lambda \nabla g$ becomes

$$\begin{aligned}
y &= 2\lambda x, \\
x &= 2\lambda y
\end{aligned}$$

Multiplying the two equations gives $xy = 4\lambda^2 xy$, so either $xy = 0$ or $\lambda^2 = 1/4$. If $xy = 0$, the two equations force $x = y = 0$, which cannot satisfy the constraint, so this case is excluded. If $\lambda = \pm 1/2$, then $y = \pm x$, and the constraint $2x^2 = 1$ gives $x = \pm 1/\sqrt{2}$, so $f = xy = \pm 1/2$. Therefore, on the unit circle, the maximum value of $f = xy$ is $1/2$ and the minimum value is $-1/2$.

{% interactive Math/Calculus/Partial_Derivatives-4 width="22em" alt="The unit circle and the level curve xy=c, with parallel gradients at tangency" %}
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
