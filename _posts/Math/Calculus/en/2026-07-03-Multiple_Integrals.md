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
In [§Multivariable Functions and Partial Derivatives](/en/math/calculus/partial_derivatives){: data-lid="c1cbt" }, we defined multivariable functions and examined their differentiation. Now it is time to examine integration.

## Multiple Integrals

Just as the single-variable definite integral sums function values over an interval, in several variables we sum function values over a region. Let us begin with a closed box in $\mathbb{R}^n$.

::: Definition 1
Given a closed box $R=[a_1,b_1]\times\cdots\times[a_n,b_n]\subseteq \mathbb{R}^n$ and a bounded function $f$ on it, we partition $R$ into small boxes (of volume $\Delta V$) and choose a sample point $\mathbf{x}^\ast$ in each piece to form the Riemann sum

$$\sum f(\mathbf{x}^\ast) \Delta V$$

If this Riemann sum converges to a single value as the partition is refined, we call that value the *multiple integral* of $f$ and write it as

$$\int_R f \dd{V}$$

When we need to display the variables, we also write it as

$$\int\cdots\int_R f(x_1,\ldots,x_n) \dd{x_1}\cdots \dd{x_n}$$
:::

Depending on the dimension, this integral computes different quantities. When $n=1$, it is the familiar definite integral, namely the area under a curve. When $n=2$ and $f\geq 0$, the quantity it computes is the volume of the solid whose base is the region $R$ and whose top is the surface $z=f(x,y)$; the case $n=2$ is specifically called a *double integral*. Although $\dd{V}$ above is notation with $n$-dimensional volume in mind, $2$-dimensional volume (that is, area) is already familiar to us, so to denote it we also conventionally write

$$\iint_R f \dd{A}$$

From this viewpoint the meaning of the integral becomes clearer: each term $f(x_i^\ast, y_j^\ast) \Delta A_{ij}$ of the Riemann sum is the volume of a thin column, given by the base area $\Delta A_{ij}$ multiplied by the height $f$, and the double integral is precisely the limit obtained by assembling these columns to approximate the solid and refining the partition infinitely. Raising the dimension by one more to $n=3$ gives the *triple integral*

$$\iiint_E f \dd{V}$$

Continuous functions are multiply integrable, and the integral over a general region $D$ that is not a box is defined as the integral, over a box containing $D$, of the function extended so that outside $D$ its value is $0$. As long as the boundary of $D$ consists of smooth surfaces and the function is continuous on it, the value of the integral is well-defined, and we can verify that the basic properties of integration hold just as in the single-variable case. In this post, rather than listing them one by one, we briefly summarize only the new ones that appear.

## Fubini's Theorem

Because the definition of a multiple integral is an $n$-dimensional limit, direct computation is difficult. Fortunately, the multiple integral reduces to an *iterated integral*, integrating one variable at a time in turn.

::: Theorem 2 (Fubini)
If $f$ is continuous on the box $R=[a_1,b_1]\times\cdots\times[a_n,b_n]$, then

$$\int_R f \dd{V}=\int_{a_1}^{b_1}\left(\int_{a_2}^{b_2}\cdots\left(\int_{a_n}^{b_n} f(x_1,\ldots,x_n) \dd{x_n}\right)\cdots \dd{x_2}\right)\dd{x_1}$$

and the order of integration may be changed arbitrarily.
:::

A rigorous proof relies essentially on analytic properties of continuous functions, so we omit it here. In any case, the inner integral on the right-hand side of the theorem above is an ordinary definite integral obtained by fixing one variable as a constant and integrating with respect to another variable, so a multiple integral becomes an iteration of single-variable integrals evaluated via [§Fundamental Theorem of Calculus](/en/math/calculus/fundamental_theorem_of_calculus){: data-lid="yzbc5" } and techniques of integration. Going one step further, if the integrand separates as $f(x_1,\ldots,x_n)=g_1(x_1)\cdots g_n(x_n)$ and the region is a box, the multiple integral factors into the product of $n$ single-variable integrals:

$$\left(\int_{a_1}^{b_1} g_1\right)\cdots\left(\int_{a_n}^{b_n} g_n\right)$$

On a general region, the interval of integration may depend on another variable. Taking $n=2$ as an example, if

$$D=\{(x,y) \mid a\leq x\leq b, \quad g_1(x)\leq y\leq g_2(x)\}$$

then

$$\iint_D f \dd{A}=\int_a^b \int_{g_1(x)}^{g_2(x)} f(x,y) \dd{y} \dd{x}$$

and the endpoints of the inner integral become functions of the outer variable. Therefore, to integrate over the same region in the reverse order, we must redescribe the region in terms of $y$. For instance, the triangle with vertices $(0,0), (0,1), (1,1)$ can be written as

$$0 \leq x \leq 1,\quad x \leq y \leq 1$$

but to reverse the order, it can also be written as

$$0 \leq y \leq 1,\quad 0 \leq x \leq y$$

The choice of order does not change the answer, yet it is common for the inner integral to be evaluable in terms of elementary functions in one order while not in the other.

::: Example 3 (Reversing the order of integration)
The double integral

$$\int_0^1 \int_x^1 e^{y^2} \dd{y} \dd{x}$$

cannot be evaluated from the inside because the antiderivative of $e^{y^2}$ is not an elementary function. However, since the region of integration is $\{0 \leq x \leq y \leq 1\}$, reversing the order brings the outer variable into the endpoint of the region and introduces a new factor of $y$, so it is evaluated as

$$\int_0^1 \int_0^y e^{y^2} \dd{x} \dd{y}=\int_0^1 y e^{y^2} \dd{y}=\frac{1}{2}(e-1)$$

{% diagram Math/Calculus/Multiple_Integrals-1.svg width="31.52em" alt="Vertical and horizontal strips of the triangular region" %}
:::

## Change of Variables

The multivariable analogue of single-variable integration by substitution is the change of variables, and the *Jacobian determinant* takes the place of the length ratio $g'$.

::: Theorem 4 (Change of variables)
If a $C^1$ map $\mathbf{x}=\mathbf{T}(\mathbf{u})$ maps a region $D'\subseteq \mathbb{R}^n$ onto $D$, is one-to-one on the interior of $D'$, and has Jacobian determinant not equal to $0$, then on $D$, any continuous function $f$ satisfies

$$\int_D f(\mathbf{x}) \dd{V}=\int_{D'} f(\mathbf{T}(\mathbf{u})) \lvert \det J_{\mathbf{T}}(\mathbf{u})\rvert \dd{V'}$$

Here $J_{\mathbf{T}}$ is the *Jacobian matrix* collecting the partial derivatives of $\mathbf{T}$:

$$J_{\mathbf{T}}=\begin{pmatrix} \partial x_1/\partial u_1 & \cdots & \partial x_1/\partial u_n \\ \vdots & \ddots & \vdots \\ \partial x_n/\partial u_1 & \cdots & \partial x_n/\partial u_n\end{pmatrix}$$
:::
Here again, since we have chosen to treat linear algebra as a black box, we defer its proof to analysis. What matters, in any case, is the intuition: the absolute value of the Jacobian determinant $\lvert\det J_{\mathbf{T}}\rvert$ is the local factor by which $\mathbf{T}$ scales volume. That is, a small box in $\mathbf{u}$-space is mapped by $\mathbf{T}$ to a small parallelepiped in $\mathbf{x}$-space whose volume is that of the original box multiplied by $\lvert\det J_{\mathbf{T}}\rvert$, so the volume element transforms as $\dd{V}=\lvert\det J_{\mathbf{T}}(\mathbf{u})\rvert \dd{V'}$. Substituting this relation into the Riemann sum and taking the limit yields [Theorem 4](#thm4){: data-lid="mx10j" }, and the absolute value is included because volume is always positive.

{% diagram Math/Calculus/Multiple_Integrals-2.svg width="31.45em" alt="A small rectangle and the parallelogram approximation of its image" %}

The most common use of change of variables is switching coordinate systems, and since we have only introduced determinants of $2\times 2$ and $3\times 3$ matrices, these are all of our examples.

::: Example 5 (Change of variables in double integrals: polar coordinates)
The most common transformation in double integrals is polar coordinates $x=r\cos\theta$, $y=r\sin\theta$ ($r\geq 0$). Then its Jacobian determinant is

$$\det J=\det\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix}=r$$

so $\dd{A}=r \dd{r} \dd{\theta}$. This extra factor of $r$ can unlock integrals that are intractable in Cartesian coordinates. For instance, on the unit disk $D$, the double integral is

$$\iint_D e^{-(x^2+y^2)} \dd{A}=\int_0^{2\pi} \int_0^1 e^{-r^2} r \dd{r}\dd{\theta}=2\pi\left[-\frac{1}{2}e^{-r^2}\right]_0^1=\pi(1-e^{-1})$$

where attaching the $r$ produced by the change of variables yields $re^{-r^2}$, a function whose antiderivative can be found.
:::

Using the example above, we can evaluate the Gaussian integral, which could not be solved in a single variable.

::: Example 6 (Gaussian integral)
Let us evaluate the integral $I=\int_{-\infty}^{\infty} e^{-x^2} \dd{x}$. First, by [§Improper Integrals, ⁋Example 6](/en/math/calculus/improper_integrals#ex6){: data-lid="x5by4" }, both $\int_0^\infty e^{-x^2} \dd{x}$ and $\int_{-\infty}^0 e^{-x^2} \dd{x}$ converge, so this improper integral converges. Moreover, on the square $Q_t=[-t,t]\times[-t,t]$, [Theorem 2](#thm2){: data-lid="oqhw3" } gives

$$\left(\int_{-t}^{t} e^{-x^2} \dd{x}\right)^2=\left(\int_{-t}^{t} e^{-x^2} \dd{x}\right)\left(\int_{-t}^{t} e^{-y^2} \dd{y}\right)=\iint_{Q_t} e^{-(x^2+y^2)} \dd{A}$$

and since both improper integrals converge, as $t \rightarrow \infty$, $\int_{-t}^{t} e^{-x^2} \dd{x}$ tends to $I$, and therefore the left-hand side above tends to $I^2$.

On the other hand, since both the square $Q_t$ and the radius-$t$ disk $B_t$, as $t \rightarrow \infty$, cover the entire plane $\mathbb{R}^2$, we may change the region of integration to the disk[^1], and applying the calculation of [Example 5](#ex5){: data-lid="gbvgg" } directly yields

$$I^2=\lim_{t \rightarrow \infty}\iint_{B_t} e^{-(x^2+y^2)} \dd{A}=2\pi\left[-\frac{1}{2}e^{-r^2}\right]_0^\infty=\pi$$

Therefore, since $I>0$, we have $I=\sqrt{\pi}$.
:::

While polar coordinates are the single classical example in $2$ dimensions, in $3$ dimensions there are two substitution methods (spherical coordinates and cylindrical coordinates), and computing with them appropriately is helpful when evaluating many integrals.

::: Example 7 (Cylindrical and spherical coordinate systems)
First, *cylindrical coordinates* $(r, \theta, z)$ are obtained by adding the height $z$ to polar coordinates in the plane, with

$$x=r\cos\theta,\quad y=r\sin\theta, \quad z=z$$

and their Jacobian determinant is

$$\det J=\det\begin{pmatrix}\cos\theta & -r\sin\theta & 0 \\ \sin\theta & r\cos\theta & 0 \\ 0 & 0 & 1\end{pmatrix}=r$$

so $\dd{V}=r \dd{r} \dd{\theta} \dd{z}$. For instance, the volume of a cylinder of radius $R$ and height $h$ is immediately verified to be $\int_0^{2\pi}\int_0^R\int_0^h r\dd{z}\dd{r}\dd{\theta}=\pi R^2 h$.

{% interactive Math/Calculus/Multiple_Integrals-3 width="22em" alt="Cylindrical coordinates" %}

For *spherical coordinates* $(\rho, \phi, \theta)$, we represent a point by its distance $\rho\geq 0$ from the origin, its angle with the positive $z$-axis, $\phi\in[0,\pi]$, and the azimuthal angle $\theta$:

$$x=\rho\sin\phi\cos\theta, \quad y=\rho\sin\phi\sin\theta, \quad z=\rho\cos\phi$$

Computing its Jacobian determinant gives

$$\det J=\det\begin{pmatrix} \sin\phi\cos\theta & \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta \\ \sin\phi\sin\theta & \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta \\ \cos\phi & -\rho\sin\phi & 0 \end{pmatrix}=\rho^2\sin\phi$$

so $\dd{V}=\rho^2\sin\phi \dd{\rho} \dd{\phi} \dd{\theta}$. For instance, in spherical coordinates the three variables separate, allowing us to derive the volume of a ball of radius $R$ as

$$\iiint_{B_R} \dd{V}=\left(\int_0^{2\pi} \dd{\theta}\right)\left(\int_0^\pi \sin\phi \dd{\phi}\right)\left(\int_0^R \rho^2 \dd{\rho}\right)=2\pi\cdot 2\cdot \frac{R^3}{3}=\frac{4\pi R^3}{3}$$

{% interactive Math/Calculus/Multiple_Integrals-4 width="22em" alt="Spherical coordinates" %}
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.

---

[^1]: Strictly speaking, since $B_t\subseteq Q_t\subseteq B_{\sqrt{2}t}$ and the integrand $e^{-(x^2+y^2)}$ is positive, we have $\iint_{B_t} e^{-(x^2+y^2)}\dd{A}\leq\iint_{Q_t} e^{-(x^2+y^2)}\dd{A}\leq\iint_{B_{\sqrt{2}t}} e^{-(x^2+y^2)}\dd{A}$. As $t\rightarrow\infty$, the disk integrals on both ends converge to the same value, so by the squeeze theorem the limit of the integral over the square equals that value as well.
