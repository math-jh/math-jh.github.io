---
title: "Classical Mechanics"
description: "We explore the physical background of symplectic geometry through phase space and examples of conservation of energy. We also discuss the principle of least action and the symplectic form, and trace how symplectic manifolds emerged from nineteenth-century physics."
excerpt: "Classical mechanics and phase space, conservation of energy, and the principle of least action"

categories: [Math / Symplectic Geometry]
permalink: /en/math/symplectic_geometry/classical_mechanics
sidebar: 
    nav: "symplectic_geometry-en"

date: 2022-12-15
weight: 1
translated_at: 2026-06-02T23:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-07T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we look at the historical (that is, physical) background of symplectic manifolds, the objects studied in symplectic geometry. I am a student of mathematics and have compiled this from things picked up here and there, so there may be a few errors in the physics.

## Conservation of Energy

Physics, and mechanics in particular, has various formulas describing the motion of objects. Newton's law of motion $F=ma$, for example, is probably familiar even to those who have never studied physics.

One fact that became clear to physicists in the 19th century is that the motion of an object is determined not by these formulas but by a single function. In a sense, this fact is related to the *law of conservation of energy*.

To see this, consider the *phase space*, in which one axis represents the position of an object and the other its momentum. For example, the phase space of a 1-dimensional space is a 2-dimensional space with one position axis and one momentum axis. In general, the phase space of an $n$-dimensional space is a $2n$-dimensional space with $n$ position coordinates and $n$ momentum coordinates.

{% diagram Math/Symplectic_Geometry/Classical_Mechanics-1.svg width="13.24em" alt="phase_space" %}

In this setting, quantities such as the kinetic energy $K=\frac{1}{2}mv^2$ and the potential energy $P=mgh$ can be described in terms of position and velocity coordinates, apart from the constants $m$ and $g$. That is, these energies are functions from phase space to $\mathbb{R}$. The law of conservation of energy then says that when the motion of an object is drawn in phase space, its trajectory lies entirely within a level set of the energy function.

For example, consider an object moving in one dimension with no force acting on it. The only energy it has is kinetic energy, so we may take the energy function $E:\mathbb{R}^2\rightarrow\mathbb{R}$ to be $E(x,v)=v^2$. The level sets of $E$ are then line segments parallel to the position axis.

{% diagram Math/Symplectic_Geometry/Classical_Mechanics-2.svg width="13.24em" alt="kinetic_energy" %}

By conservation of energy, an object that starts at a point of phase space can never leave the level set through that point, no matter how much time elapses. Physically, this says that the object has acceleration 0 when no external force acts on it.

The law of conservation of mechanical energy taught in high school generally states that the sum of kinetic and potential energy does not change. If we draw a picture as above, the level sets of the energy function look roughly as follows.

{% diagram Math/Symplectic_Geometry/Classical_Mechanics-3.svg width="12.13em" alt="mechanical_energy" %}

Again by conservation of energy, the motion of the object must always stay on such a level set.

Finally, consider an object attached to a spring. By Hooke's law, the spring gives the object a potential energy of $\frac{1}{2}kx^2$. Since the kinetic energy of the object is $\frac{1}{2}mv^2$, we define the energy function $E$ by $E(x,v)=\frac{1}{2}kx^2+\frac{1}{2}mv^2$. In phase space, its level sets are ellipses, as in the following picture.

{% diagram Math/Symplectic_Geometry/Classical_Mechanics-4.svg width="19.92em" alt="harmonic_oscillator" %}

This suggests that the motion of the object will be periodic.

These pictures work when the object moves in 1 dimension. As soon as it moves in 2 dimensions, however, phase space is 4-dimensional and the energy level sets are 3-dimensional, so we need additional tools to explain which curve inside a level set the object actually follows.

## Principle of Least Action

An important role here is played by the following *principle of least action*.

> An object moving from $x_0$ to $x_1$ follows an extremum $z(t)=(x(t),y(t))$ ($t_0\leq t\leq t_1$) of the following *action*.
> 
> $\mathcal{A}_H(z)=\int_{t_0}^{t_1}\langle y,\dot{x}\rangle-H(z)\dd{t}$

The $H$ in this formula is called the *Hamiltonian*, and for our purposes we may simply think of it as the energy. The principle also holds locally when $H$ depends on time; in that case, we just write $H_t$ in place of $H$. The mathematical treatment of such problems is very well known.

::: Proposition 1
A path $z(t)=(x(t),y(t))$ ($t_0\leq t\leq t_1$) in phase space is an extremum of $\mathcal{A}_H$ among paths satisfying the position conditions $x(t_0)=x_0$, $x(t_1)=x_1$ if and only if $z$ satisfies *Hamilton's equation*

$$\dot{x}=\frac{\partial H_t}{\partial y},\quad \dot{y}=-\frac{\partial H_t}{\partial x}$$
:::
::: Proof
Let $(z_s)=(x_s,y_s)$ be a 1-parameter family of paths satisfying the position conditions $x_s(t_0)=x_0$, $x_s(t_1)=x_1$, with $z_0=z$. Then

$$\begin{aligned}\frac{\partial}{\partial s}\bigg\vert_{s=0}\mathcal{A}_H(z_s)&=\frac{\partial}{\partial s}\bigg\vert_{s=0}\int_{t_0}^{t_1}\langle y_s,\dot{x}_s\rangle-H_t(x_s,y_s)\dd{t}\\&=\int_{t_0}^{t_1}\frac{\partial}{\partial s}\bigg\vert_{s=0}\left(\langle y_s,\dot{x}_s\rangle-H_t(x_s,y_s)\right)\dd{t}\\&=\int_{t_0}^{t_1}\bigl\langle\partial_s y_s\vert_0,\dot{x}\bigr\rangle+\bigl\langle y,\partial_s\dot{x}_s\vert_0\bigr\rangle-\bigl\langle\partial_sx_s\vert_0,\partial_x H_t\bigr\rangle-\bigl\langle\partial_sy_s\vert_0,\partial_yH_t\bigr\rangle\dd{t}\end{aligned}$$

In the integration by parts

$$\int_{t_0}^{t_1}\langle y,\partial_s\dot{x}_s\vert_0\rangle\dd{t}=\bigl[\langle y,\partial_sx_s\vert_0\rangle\bigr]_{t_0}^{t_1}-\int_{t_0}^{t_1}\langle\dot{y},\partial_sx_s\vert_0\rangle\dd{t}$$

the first term on the right-hand side vanishes by the position conditions $x_s(t_0)=x_0$, $x_s(t_1)=x_1$. Substituting this into the preceding equation and rearranging, we obtain

$$\frac{\partial}{\partial s}\bigg\vert_{s=0}\mathcal{A}_H(z_s)=\int_{t_0}^{t_1}\langle\partial_sy_s\vert_0,\dot{x}-\partial_yH_t\rangle\dd{t}-\int_{t_0}^{t_1}\langle\partial_sx_s\vert_0,\dot{y}+\partial_xH_t\rangle\dd{t}$$

Since $\partial_sx_s\vert_0$ and $\partial_sy_s\vert_0$ can vary arbitrarily, $z$ is an extremum of $\mathcal{A}_H$ if and only if it satisfies the two equations

$$\dot{x}-\partial_yH_t=0,\qquad\dot{y}+\partial_xH_t=0$$
:::

Consider the (linear) complex structure[^1] $J_0\in\End(\mathbb{R}^{2n})$ on the vector space $\mathbb{R}^{2n}$. With respect to the basis $\{x_1,\ldots, x_n,y_1,\ldots, y_n\}$, this linear map is given by the matrix

$$J_0=\begin{pmatrix}0&-I\\I&0\end{pmatrix}$$

If we identify $\mathbb{R}^{2n}$ with $\mathbb{C}^n$ via $z_j:=x_j+iy_j$, this is multiplication by the imaginary unit $i$. If we regard $\mathbb{R}^{2n}$ as a manifold, with tangent space $T_p\mathbb{R}^{2n}\cong\mathbb{R}^{2n}$ at each point $p\in\mathbb{R}^{2n}$, then the equations

$$J_0\left(\frac{\partial}{\partial x^j}\bigg\vert_p\right)=\frac{\partial}{\partial y^j}\bigg\vert_p,\qquad J_0\left(\frac{\partial}{\partial y^j}\bigg\vert_p\right)=-\frac{\partial}{\partial x^j}\bigg\vert_p\tag{1}$$

define $J_0$ as an element of $\End(T\mathbb{R}^{2n})$. Now, since

$$\nabla H=\begin{pmatrix}\partial H/\partial x\\ \partial H/\partial y\end{pmatrix}$$

Hamilton's equation can be written simply as

$$\dot{z}=-J_0\nabla H(z)$$

Intuitively, the gradient $\nabla H$ points in the direction in which $H$ changes fastest, which is perpendicular to the level surfaces of $H$. Rotating it by 90 degrees via $J_0$ makes it parallel to the level surfaces of $H$, and the result is $\dot{z}$.

{% interactive Math/Symplectic_Geometry/Classical_Mechanics-5 width="24em" alt="The gradient of H at a point of phase space and the velocity obtained by rotating it by 90 degrees" %}

Therefore, finding the path $z$ that the object actually follows in phase space is exactly the problem of finding the integral flow of the *Hamiltonian vector field*

$$X_H=-J_0\nabla H(z)$$

and we know that this is always possible. ([\[Manifolds\] §Vector Fields, ⁋Theorem 6](/en/math/manifolds/vector_fields#thm6){: data-lid="no604" })

## Symplectic form

In summary, the Hamiltonian $H$ describes the motion of the object through the equation

$$\dd{H}=\langle J_0(-J_0\nabla H(z)), -\rangle$$

If we now define a $2$-form on $\mathbb{R}^{2n}$ by

$$\omega_0(-,-):=\langle J_0-, -\rangle$$

then the equation above becomes

$$\dd{H}=\omega_0(X_H, -)$$

in analogy with the equation $\dd{f}=\langle \nabla f,-\rangle$ for the gradient $\nabla f$ of a function $f$. We call $\omega_0$ the *canonical symplectic form* on $\mathbb{R}^{2n}$, and from this point of view $X_H$ is also called the *symplectic gradient*.

In the standard coordinates of $\mathbb{R}^{2n}$, we have

$$\langle-,-\rangle=\sum_{j=1}^n \dd{x}^j\otimes \dd{x}^j+\sum_{j=1}^n \dd{y}^j\otimes \dd{y}^j$$

so equation (1) lets us compute $\omega_0$ on the basis elements $\partial/\partial x^j,\partial/\partial y^j$. For example,

$$(\omega_0)_p\left(\frac{\partial}{\partial x^j}\bigg\vert_p,\frac{\partial}{\partial y^k}\bigg\vert_p\right)=\left\langle\frac{\partial}{\partial y^j}\bigg\vert_p,\frac{\partial}{\partial y^k}\bigg\vert_p\right\rangle_p=\delta_{jk}$$

and computing the remaining cases in the same way, we find that in standard coordinates

$$\omega_0=\sum_{j=1}^n \dd{x}^j\wedge \dd{y}^j$$

We will soon see that the discussion so far carries over to an arbitrary manifold $M$ with its cotangent bundle $T^\ast M$, a Riemannian metric $g$, and an almost complex structure $J$.

---

**References**

**[MS]** D. Mcduff and D. Salamon. *Introduction to symplectic topology*. Oxford graduate texts in mathematics. Oxford University Press, 2017.

---

[^1]: A *linear complex structure* on a vector space $V$ is an element $J\in\End(V)$ satisfying $J^2=-\id$. Given such a $J$, one can verify that the formula $(a+bi)\cdot v:=av+bJv$ makes $V$ into a $\mathbb{C}$-vector space.
