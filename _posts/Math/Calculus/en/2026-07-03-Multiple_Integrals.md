---
title: "Multiple Integrals"
description: "Defines multiple integrals of multivariable functions via Riemann sums and covers Fubini's theorem for reducing them to iterated integrals. Examines change of variables via the Jacobian determinant, along with polar, cylindrical, and spherical coordinates and the Gaussian integral as examples of double and triple integrals."
excerpt: "Multiple integrals, Fubini's theorem, change of variables, and the Jacobian determinant"

categories: [Math / Calculus]
permalink: /en/math/calculus/multiple_integrals
sidebar: 
    nav: "calculus-en"

date: 2026-07-03
weight: 15
translated_at: 2026-12-10T11:19:34+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-12T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Multivariable Functions and Partial Derivatives](/en/math/calculus/partial_derivatives){: data-lid="c1cbt" }, we defined multivariable functions and studied their derivatives. We now turn to integration.

## Multiple Integrals

Just as the single-variable definite integral adds up the values of a function over an interval, in several variables we add up its values over a region. We begin with a closed box in $\mathbb{R}^n$.

::: Definition 1
Let $f$ be a bounded function on a closed box $R=[a_1,b_1]\times\cdots\times[a_n,b_n]\subseteq \mathbb{R}^n$. Partition $R$ into small boxes (of volume $\Delta V$) and choose a sample point $\mathbf{x}^\ast$ in each piece to form the Riemann sum

$$\sum f(\mathbf{x}^\ast) \Delta V$$

If these sums converge to a single value as the partition is refined, we call that value the *multiple integral* of $f$ and write it as

$$\int_R f \dd{V}$$

When we need to display the variables, we also write it as

$$\int\cdots\int_R f(x_1,\ldots,x_n) \dd{x_1}\cdots \dd{x_n}$$
:::

What this integral computes depends on the dimension. When $n=1$, it is the familiar definite integral, namely the area under a curve. When $n=2$, it is called a *double integral*, and if $f\geq 0$ it computes the volume of the solid whose base is the region $R$ and whose top is the surface $z=f(x,y)$. The notation $\dd{V}$ is meant to suggest $n$-dimensional volume, but $2$-dimensional volume is just area, which is already familiar, so in the case $n=2$ it is also customary to write

$$\iint_R f \dd{A}$$

The meaning of the integral is clearer here. Each term $f(x_i^\ast, y_j^\ast) \Delta A_{ij}$ of the Riemann sum is the volume of a thin column with base area $\Delta A_{ij}$ and height $f$. Together these columns approximate the solid, and the double integral is precisely the limit as the partition is refined indefinitely. Going up one more dimension to $n=3$ gives the *triple integral*

$$\iiint_E f \dd{V}$$

Continuous functions are integrable in this sense. If $D$ is a general region that is not a box, we take a box containing $D$, extend the function by $0$ outside $D$, and define the integral over $D$ to be the integral of this extension over the box. As long as the boundary of $D$ consists of smooth surfaces and the function is continuous on $D$, the integral is well-defined, and one can check that the basic properties of integration hold just as in the single-variable case. Rather than list them all, in this post we briefly go over only what is new.

## Fubini's Theorem

A multiple integral is defined as an $n$-dimensional limit, so it is hard to compute directly. Fortunately, it reduces to an *iterated integral*, in which we integrate with respect to one variable at a time.

::: Theorem 2 (Fubini)
If $f$ is continuous on the box $R=[a_1,b_1]\times\cdots\times[a_n,b_n]$, then

$$\int_R f \dd{V}=\int_{a_1}^{b_1}\left(\int_{a_2}^{b_2}\cdots\left(\int_{a_n}^{b_n} f(x_1,\ldots,x_n) \dd{x_n}\right)\cdots \dd{x_2}\right)\dd{x_1}$$

and the order of integration may be changed arbitrarily.
:::

A rigorous proof relies essentially on analytic properties of continuous functions, so we omit it here. In any case, each inner integral on the right-hand side is an ordinary definite integral, taken in one variable with the others held constant. A multiple integral thus becomes a succession of single-variable integrals, which we evaluate using [§Fundamental Theorem of Calculus](/en/math/calculus/fundamental_theorem_of_calculus){: data-lid="yzbc5" } and techniques of integration. If moreover the integrand separates as $f(x_1,\ldots,x_n)=g_1(x_1)\cdots g_n(x_n)$ and the region is a box, the multiple integral factors into the product of $n$ single-variable integrals

$$\left(\int_{a_1}^{b_1} g_1\right)\cdots\left(\int_{a_n}^{b_n} g_n\right)$$

On a general region, the interval of integration may depend on the other variables. For example, when $n=2$, if

$$D=\{(x,y) \mid a\leq x\leq b, \quad g_1(x)\leq y\leq g_2(x)\}$$

then

$$\iint_D f \dd{A}=\int_a^b \int_{g_1(x)}^{g_2(x)} f(x,y) \dd{y} \dd{x}$$

so the limits of the inner integral are functions of the outer variable. Therefore, to integrate over the same region in the opposite order, we must describe the region again in terms of $y$. For instance, the triangle with vertices $(0,0), (0,1), (1,1)$ can be written as

$$0 \leq x \leq 1,\quad x \leq y \leq 1$$

but to reverse the order, we write it instead as

$$0 \leq y \leq 1,\quad 0 \leq x \leq y$$

The choice of order does not affect the answer, but it often happens that the inner integral can be evaluated in terms of elementary functions in one order and not in the other.

::: Example 3 (Reversing the order of integration)
The double integral

$$\int_0^1 \int_x^1 e^{y^2} \dd{y} \dd{x}$$

cannot be evaluated from the inside out, because the antiderivative of $e^{y^2}$ is not an elementary function. However, the region of integration is $\{0 \leq x \leq y \leq 1\}$, so if we reverse the order, the outer variable appears as a limit of the inner integral and produces an extra factor of $y$, giving

$$\int_0^1 \int_0^y e^{y^2} \dd{x} \dd{y}=\int_0^1 y e^{y^2} \dd{y}=\frac{1}{2}(e-1)$$

{% diagram Math/Calculus/Multiple_Integrals-1.svg width="31.52em" alt="Vertical and horizontal strips of the triangular region" %}
:::

## Change of Variables

The multivariable analogue of integration by substitution is the change of variables, in which the *Jacobian determinant* takes the place of the length ratio $g'$.

::: Theorem 4 (Change of variables)
Suppose that a $C^1$ map $\mathbf{x}=\mathbf{T}(\mathbf{u})$ sends a region $D'\subseteq \mathbb{R}^n$ onto $D$, and that on the interior of $D'$ it is one-to-one and its Jacobian determinant is not $0$. Then for any continuous function $f$ on $D$,

$$\int_D f(\mathbf{x}) \dd{V}=\int_{D'} f(\mathbf{T}(\mathbf{u})) \lvert \det J_{\mathbf{T}}(\mathbf{u})\rvert \dd{V'}$$

Here $J_{\mathbf{T}}$ is the *Jacobian matrix* of partial derivatives of $\mathbf{T}$,

$$J_{\mathbf{T}}=\begin{pmatrix} \partial x_1/\partial u_1 & \cdots & \partial x_1/\partial u_n \\ \vdots & \ddots & \vdots \\ \partial x_n/\partial u_1 & \cdots & \partial x_n/\partial u_n\end{pmatrix}$$
:::
Since we are treating linear algebra as a black box, we again leave the proof to analysis. What matters is the intuition: the absolute value $\lvert\det J_{\mathbf{T}}\rvert$ of the Jacobian determinant is the local factor by which $\mathbf{T}$ scales volume. That is, $\mathbf{T}$ carries a small box in $\mathbf{u}$-space to a small parallelepiped in $\mathbf{x}$-space whose volume is $\lvert\det J_{\mathbf{T}}\rvert$ times that of the original box, so the volume element transforms as $\dd{V}=\lvert\det J_{\mathbf{T}}(\mathbf{u})\rvert \dd{V'}$. Substituting this into the Riemann sum and taking the limit yields [Theorem 4](#thm4){: data-lid="mx10j" }. The absolute value is there because volume is always positive.

{% diagram Math/Calculus/Multiple_Integrals-2.svg width="31.45em" alt="A small rectangle and the parallelogram approximation of its image" %}

The most common use of a change of variables is to switch coordinate systems. Since we have introduced determinants only for $2\times 2$ and $3\times 3$ matrices, all our examples are of these sizes.

::: Example 5 (Change of variables in double integrals: polar coordinates)
The most common change of variables in double integrals is to polar coordinates $x=r\cos\theta$, $y=r\sin\theta$ ($r\geq 0$). The Jacobian determinant is

$$\det J=\det\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix}=r$$

so $\dd{A}=r \dd{r} \dd{\theta}$. This extra factor of $r$ can make it possible to evaluate integrals that are intractable in Cartesian coordinates. For instance, on the unit disk $D$ we have

$$\iint_D e^{-(x^2+y^2)} \dd{A}=\int_0^{2\pi} \int_0^1 e^{-r^2} r \dd{r}\dd{\theta}=2\pi\left[-\frac{1}{2}e^{-r^2}\right]_0^1=\pi(1-e^{-1})$$

since the factor $r$ from the change of variables turns the integrand into $re^{-r^2}$, whose antiderivative we can find.
:::

Using this example, we can evaluate the Gaussian integral, which was out of reach with a single variable.

::: Example 6 (Gaussian integral)
Let us evaluate the integral $I=\int_{-\infty}^{\infty} e^{-x^2} \dd{x}$. First, by [§Improper Integrals, ⁋Example 6](/en/math/calculus/improper_integrals#ex6){: data-lid="x5by4" }, both $\int_0^\infty e^{-x^2} \dd{x}$ and $\int_{-\infty}^0 e^{-x^2} \dd{x}$ converge, so this improper integral converges. Moreover, on the square $Q_t=[-t,t]\times[-t,t]$, [Theorem 2](#thm2){: data-lid="oqhw3" } gives

$$\left(\int_{-t}^{t} e^{-x^2} \dd{x}\right)^2=\left(\int_{-t}^{t} e^{-x^2} \dd{x}\right)\left(\int_{-t}^{t} e^{-y^2} \dd{y}\right)=\iint_{Q_t} e^{-(x^2+y^2)} \dd{A}$$

Since both improper integrals converge, $\int_{-t}^{t} e^{-x^2} \dd{x}$ tends to $I$ as $t \rightarrow \infty$, so the left-hand side tends to $I^2$.

Now both the square $Q_t$ and the disk $B_t$ of radius $t$ grow to cover the entire plane $\mathbb{R}^2$ as $t \rightarrow \infty$, so we may replace the region of integration by the disk.[^1] The calculation in [Example 5](#ex5){: data-lid="gbvgg" } then applies directly and gives

$$I^2=\lim_{t \rightarrow \infty}\iint_{B_t} e^{-(x^2+y^2)} \dd{A}=2\pi\left[-\frac{1}{2}e^{-r^2}\right]_0^\infty=\pi$$

Since $I>0$, we have $I=\sqrt{\pi}$.
:::

In $2$ dimensions, polar coordinates are the only classical example. In $3$ dimensions there are two, spherical and cylindrical coordinates, and many integrals become easier with the appropriate choice.

::: Example 7 (Cylindrical and spherical coordinate systems)
First, *cylindrical coordinates* $(r, \theta, z)$ are obtained by adding the height $z$ to polar coordinates in the plane, so that

$$x=r\cos\theta,\quad y=r\sin\theta, \quad z=z$$

The Jacobian determinant is

$$\det J=\det\begin{pmatrix}\cos\theta & -r\sin\theta & 0 \\ \sin\theta & r\cos\theta & 0 \\ 0 & 0 & 1\end{pmatrix}=r$$

so $\dd{V}=r \dd{r} \dd{\theta} \dd{z}$. For instance, we immediately recover the volume of a cylinder of radius $R$ and height $h$ as $\int_0^{2\pi}\int_0^R\int_0^h r\dd{z}\dd{r}\dd{\theta}=\pi R^2 h$.

{% interactive Math/Calculus/Multiple_Integrals-3 width="22em" alt="Cylindrical coordinates" %}

In *spherical coordinates* $(\rho, \phi, \theta)$, a point is represented by its distance $\rho\geq 0$ from the origin, its angle $\phi\in[0,\pi]$ from the positive $z$-axis, and its azimuthal angle $\theta$, so that

$$x=\rho\sin\phi\cos\theta, \quad y=\rho\sin\phi\sin\theta, \quad z=\rho\cos\phi$$

Computing the Jacobian determinant, we get

$$\det J=\det\begin{pmatrix} \sin\phi\cos\theta & \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta \\ \sin\phi\sin\theta & \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta \\ \cos\phi & -\rho\sin\phi & 0 \end{pmatrix}=\rho^2\sin\phi$$

so $\dd{V}=\rho^2\sin\phi \dd{\rho} \dd{\phi} \dd{\theta}$. For instance, for a ball of radius $R$ the three variables separate in spherical coordinates, and its volume is

$$\iiint_{B_R} \dd{V}=\left(\int_0^{2\pi} \dd{\theta}\right)\left(\int_0^\pi \sin\phi \dd{\phi}\right)\left(\int_0^R \rho^2 \dd{\rho}\right)=2\pi\cdot 2\cdot \frac{R^3}{3}=\frac{4\pi R^3}{3}$$

{% interactive Math/Calculus/Multiple_Integrals-4 width="22em" alt="Spherical coordinates" %}
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.

---

[^1]: Strictly speaking, since $B_t\subseteq Q_t\subseteq B_{\sqrt{2}t}$ and the integrand $e^{-(x^2+y^2)}$ is positive, we have $\iint_{B_t} e^{-(x^2+y^2)}\dd{A}\leq\iint_{Q_t} e^{-(x^2+y^2)}\dd{A}\leq\iint_{B_{\sqrt{2}t}} e^{-(x^2+y^2)}\dd{A}$. As $t\rightarrow\infty$, the disk integrals at both ends converge to the same value, so by the squeeze theorem the integral over the square converges to that value as well.
