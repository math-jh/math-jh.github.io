---
title: "Connection"
description: "We define connections on vector bundles to introduce covariant differentiation, and discuss its key properties, which rest on the Leibniz rule and the local behavior of vector fields."
excerpt: "Covariant differentiation on a vector bundle"

categories: [Math / Riemannian Geometry]
permalink: /en/math/riemannian_geometry/connection
sidebar: 
    nav: "riemannian_geometry-en"

date: 2022-12-16
weight: 2
translated_at: 2026-06-01T21:30:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-25T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Connections and Covariant Differentiation

The Lie derivative lets us differentiate vector fields and differential forms, but it cannot be extended to the sections $\Gamma(E)$ of an arbitrary vector bundle $\pi:E\rightarrow M$. On the tangent bundle $TM$, two points $p,q$ on an integral flow $\phi$ come with a natural isomorphism $\dd{\phi}^{-t}$ between the tangent spaces $T_pM$ and $T_qM$, whereas no such map exists between two fibers $E_p$ and $E_q$ of an arbitrary vector bundle $E$. We therefore introduce an additional piece of structure, a *connection*, that *connects* these fibers.

::: Definition 1
Let $E\rightarrow M$ be a vector bundle over a manifold $M$. A *connection* on $E$ is a map $\nabla:\mathfrak{X}(M)\times\Gamma(E)\rightarrow\Gamma(E)$ satisfying the following conditions.

1. (Tensoriality) $\nabla_XY$ is $C^\infty$-linear in the first argument.
2. (Linearity) $\nabla_XY$ is $\mathbb{R}$-linear in the second argument.
3. For any $f\in C^\infty(M)$, $\nabla$ satisfies the Leibniz rule
    
    $$\nabla_X(fY)=f\nabla_XY+(Xf)Y$$
:::

We also call $\nabla_XY$ the *covariant derivative* of $Y$ in the direction of $X$. The following proposition shows that to compute $(\nabla_XY)_p$, it suffices to know $X$ and $Y$ near $p$.

::: Proposition 2
Let $E\rightarrow M$ be a vector bundle over a manifold $M$ with a connection $\nabla$, and let $X\in\mathfrak{X}(M)$, $Y\in\Gamma(E)$. For any point $p\in M$, $(\nabla_XY)_p$ depends only on

1. the value $X_p$ of the vector field $X$ at the point $p$,
2. the section $Y\vert_U$ on an open neighborhood of the point $p$.
:::
::: Proof
We first show that $(\nabla_XY)_p$ depends only on the section over an open neighborhood $U$ of the point $p$. We must show that if two sections $Y_1,Y_2$ agree on an open neighborhood $U$ of $p$, then $(\nabla_XY_1)_p=(\nabla_XY_2)_p$, and for this it suffices to show that if a section $Y$ is identically $0$ on the open neighborhood $U$, then $(\nabla_XY)_p$ is $0$. Let $\varphi$ be a bump function satisfying $\supp(\varphi)\subseteq U$ and $\varphi(p)=1$. Then the section $\varphi Y$ is identically $0$ on all of $M$, so $\nabla_X(\varphi Y)=0$ by the second condition of [Definition 1](#def1){: data-lid="uc3yh" }. On the other hand, the Leibniz rule gives

$$0=\nabla_X(\varphi Y)=\varphi\nabla_XY+(X\varphi)Y$$

and evaluating the right-hand side at the point $p$ yields

$$\varphi(p)(\nabla_XY)_p+(X\varphi)(p)Y_p=(\nabla_XY)_p$$

so $(\nabla_XY)_p=0$.

Next we show that $\nabla_XY$ depends only on the vector $X_p$ at the point $p$. As above, it suffices to assume $X_p=0$ and show that $0=(\nabla_XY)_p$. Take a coordinate chart $(U,(x^i))$ around the point $p$, and write $X$ in these coordinates as

$$X=X^1\frac{\partial}{\partial x^1}+\cdots+X^n\frac{\partial}{\partial x^n}$$

Then

$$(\nabla_XY)_p=(\nabla_{\sum X^i\frac{\partial}{\partial x^i}}Y)_p=\left(\sum_{i=1}^n X^i\nabla_{\partial/\partial x^i} Y\right)_p$$

and the desired result follows because $X^i(p)=0$ for all $i$.
:::

## Covariant Differentiation on the Tangent Bundle

Let us now look specifically at connections on the tangent bundle $TM\rightarrow M$. Here $\nabla$ is a map from $\mathfrak{X}(M)\times\mathfrak{X}(M)$ to $\mathfrak{X}(M)$. Note that although the Lie derivative and a connection are both notions of differentiation, they give different results. For instance, the Lie derivative satisfies

$$\mathcal{L}_{fX}Y=[fX,Y]=fX(Y)-Y(fX)=fX(Y)-(Yf)X-fY(X)=f[X,Y]-(Yf)X=f\mathcal{L}_XY-(Yf)X$$

whereas, by definition,

$$\nabla_{fX}Y=f\nabla_XY$$

so we can always choose $Y$ and $f$ such that $\nabla_{fX}Y\neq\mathcal{L}_{fX}Y$.

In any case, for a connection on $TM$, [Proposition 2](#prop2){: data-lid="hcd2y" } implies that the value of $\nabla_XY$ at the point $p$ is completely determined by a local frame $(E_i)$ near $p$, because

$$(\nabla_XY)_p=\left(\nabla_{\sum X^iE_i}\left(\sum Y^jE_j\right)\right)_p$$

Moreover,

$$\nabla_X\left(\sum_{j=1}^n Y^jE_j\right)=\sum_{j=1}^n \nabla_X(Y^jE_j)=\sum_{j=1}^n\left(Y^j\nabla_XE_j+X(Y^j)E_j\right)=\sum_{i,j=1}^nX^iY^j\nabla_{E_i}E_j+\sum_{j=1}^n X(Y^j)E_j\tag{1}$$

so $\nabla_XY$ is completely determined by the $n^2$ vector fields $\nabla_{E_i}E_j$. Writing the vector fields $\nabla_{E_i}E_j$ in turn as linear combinations of the $E_k$, we obtain $n^3$ $C^\infty$-functions $\Gamma_{ij}^k$ satisfying

$$\nabla_{E_i}E_j=\sum_{k=1}^n\Gamma_{ij}^k E_k$$

Equation (1) above can then be written as

$$\nabla_XY=\sum_{k=1}^n\left(X(Y^k)+\sum_{i,j=1}^nX^iY^j\Gamma_{ij}^k\right)E_k$$

::: Definition 3
The $n^3$ functions $\Gamma_{ij}^k$ defined above are called the *connection coefficients*.
:::

The tangent bundle of any manifold $M$ always admits a connection. To see this, we proceed as we did for Riemannian metrics: take the connection on Euclidean space

$$\nabla_vY:=v(Y^1)\frac{\partial}{\partial x^1}+\cdots+v(Y^n)\frac{\partial}{\partial x^n}$$

and patch these together with a partition of unity.

## Covariant Differentiation on the Cotangent Bundle

We will show that a connection $\nabla$ on the tangent bundle $TM$ extends nicely to arbitrary $(r,s)$-tensor fields $\mathcal{T}^{r,s}(M)$. ([Proposition 5](#prop5){: data-lid="i5g02" }) To do this, we must first specify how $\nabla$ extends to the cotangent bundle $T^\ast M$.

::: Proposition 4
Let $M$ be a manifold and let $\nabla$ be a connection on the tangent bundle $TM$. If we define the map $\nabla^\ast:\mathfrak{X}(M)\times\Gamma(T^\ast M)\rightarrow\Gamma(T^\ast M)$ by

$$(\nabla_X^\ast\alpha)_p(Y)=X\bigl(\alpha(Y)\bigr)-\alpha_p\bigl((\nabla_XY)_p\bigr)$$

then $\nabla^\ast$ is a connection on $T^\ast M$.
:::
::: Proof
First, one can show that the $\nabla^\ast\alpha$ defined by the right-hand side is a $1$-form, so $\nabla^\ast$ does take values in the stated codomain.

The conditions for $\nabla^\ast$ to be a connection are obvious except for the Leibniz rule, and in fact the Leibniz rule is also clear from

$$\begin{aligned}(\nabla_X^\ast(f\alpha))_pY&=X(f\cdot\alpha(Y))-(f\alpha)_p\bigl((\nabla_XY)_p\bigr)\\&=(Xf)(\alpha(Y))+f(p)\bigl(X(\alpha(Y))-\alpha_p\bigl((\nabla_XY)_p\bigr)\bigr)\\&=\bigl((Xf)\alpha+f\nabla_X^\ast\alpha\bigr)Y\end{aligned}$$
:::

By a slight abuse of notation, we also write $\nabla$ for the $\nabla^\ast$ defined above.

## Covariant Differentiation on Tensor Fields

We can now finally extend the connection on $TM$ to $(r,s)$-tensor fields $\mathcal{T}^{r,s}(M)$. As above, we again write $\nabla$ for the resulting connection.

::: Proposition 5
Let $\nabla$ be a connection on the tangent bundle $TM\rightarrow M$. Then $\nabla$ can be extended to all tensor fields $\mathcal{T}^{r,s}(M)$ so as to satisfy the two conditions

$$\nabla_X(F\otimes G)=(\nabla_X F)\otimes G+F\otimes(\nabla_XG),\qquad\nabla_X(F+G)=\nabla_XF+\nabla_XG$$

and the extension is unique if we further require that $\nabla_Xf=Xf$ on $\mathcal{T}^{0,0}M$ and that $\nabla$ coincides with the $\nabla^\ast$ of [Proposition 4](#prop4){: data-lid="83ove" } on $T^\ast M$.
:::

Since an $(r,s)$-tensor $F$ can be identified with a $C^\infty(M)$-multilinear map

$$\underbrace{\Omega^1(M)\times\cdots\times \Omega^1(M)}_\text{\small $r$ times}\times\underbrace{\mathfrak{X}(M)\times\cdots\times \mathfrak{X}(M)}_\text{\small $s$ times}\rightarrow C^\infty(M)$$

$\nabla_XF$ is uniquely determined by its values on $\omega^1,\ldots,\omega^r\in\Omega^1(M)$, $Y_1,\ldots, Y_s\in\mathfrak{X}(M)$. For instance, applying the Leibniz rule to a simple tensor $F=X_1\otimes\cdots\otimes X_r\otimes\alpha^1\otimes\cdots\otimes\alpha^s\in\mathcal{T}^{r,s}(M)$ yields

$$\begin{aligned}\nabla_X(X_1\otimes\cdots\otimes X_r\otimes\alpha^1\otimes\cdots\otimes\alpha^s)&=(\nabla_XX_1)\otimes X_2\otimes\cdots\otimes X_r\otimes\alpha^1\otimes\cdots\alpha^s\\
&\phantom{=aa}+\cdots\\
&\phantom{=aaaa}+X_1\otimes X_2\otimes\cdots\otimes(\nabla_XX_r)\otimes\alpha^1\otimes\cdots\otimes\alpha^s\\
&\phantom{=aaaaaa}+X_1\otimes\cdots X_r\otimes(\nabla_X\alpha^1)\otimes\alpha^2\otimes\cdots\otimes\alpha^s\\
&\phantom{=aaaaaaaa}+\cdots\\
&\phantom{=aaaaaaaaaa}+X_1\otimes\cdots\otimes X_r\otimes\alpha^1\otimes\alpha^2\otimes\cdots\otimes(\nabla_X\alpha^s)\end{aligned}$$

and so the value of $\nabla_XF$ on $\omega^1,\ldots,\omega^r\in\Omega^1(M)$, $Y_1,\ldots, Y_s\in\mathfrak{X}(M)$ is

$$\sum_{i=1}^r\omega^1(X_1)\omega^2(X_2)\cdots\omega^i(\nabla_XX_i)\cdots\omega^r(X_r)\alpha^1(Y_1)\cdots\alpha^s(Y_s)+\sum_{j=1}^s\omega^1(X_1)\cdots\omega^r(X_r)\left(\prod_{l\neq j}\alpha^l(Y_l)\right)\left(X(\alpha^j(Y_j))-\alpha^j(\nabla_XY_j)\right)$$

Rewriting the first sum by means of

$$\omega^i(\nabla_XX_i)=X(\omega^i(X_i))-(\nabla_X\omega^i)(X_i)$$

we obtain

$$\begin{aligned}\nabla_XF(\omega^1,\ldots,\omega^r,Y_1,\ldots, Y_s)&=X(F(\omega^1,\ldots,\omega^r,Y_1,\ldots, Y_s))\\
&\phantom{=aa}-\sum_{i=1}^r F(\omega^1,\ldots,\nabla_X\omega^i,\ldots,\omega^r,Y_1,\ldots, Y_s)\\
&\phantom{=aaaa}-\sum_{j=1}^s F(\omega^1,\ldots, \omega^r,Y_1,\ldots, \nabla_XY_j,\ldots, Y_s)\end{aligned}$$

Since this formula holds for all simple $(r,s)$-tensors, it holds for all $(r,s)$-tensors as well. A simple calculation now shows that the $\nabla$ defined in this way satisfies the desired conditions, and that it is uniquely determined by the condition $\nabla_Xf=Xf$ together with the condition that it coincides with $\nabla^\ast$ on $T^\ast M$.

## Total connection

Consider the connection $\nabla$ on $\mathcal{T}^{r,s}(M)$ defined above. For any $(r,s)$-tensor $F$, we can regard $\nabla F$ as an $(r,s+1)$-tensor that takes $r$ $1$-forms $\omega^1,\ldots,\omega^r$ and $s+1$ vector fields $Y_1,\ldots, Y_s, X$ and returns the $C^\infty(M)$ function

$$(\nabla_XF)(\omega^1,\ldots,\omega^r,Y_1,\ldots, Y_s)$$

In particular, applying $\nabla$ to a $(0,0)$-tensor, that is, to a $C^\infty$ function $f$, yields a $(0,1)$-tensor $\nabla f$. By definition, the covector $\nabla f$ is given by

$$X\mapsto \nabla_Xf=Xf$$

On the other hand, let $M=\mathbb{R}^m$ and, as in [§Riemannian Metrics, §§Musical Isomorphism](/en/math/riemannian_geometry/Riemannian_metric#musical-isomorphism){: data-lid="khi28" }, regard the gradient vector $\operatorname{grad} f$ of a function $f$ as the covector defined by

$$X\mapsto \langle X, \operatorname{grad} f\rangle$$

The properties of the gradient vector then give $\langle X,\operatorname{grad} f\rangle=Xf$. This explains why the gradient vector is sometimes denoted by $\nabla f$. Carrying this over to a general manifold necessarily requires a Riemannian metric, so we leave the details to the next post.

The *second covariant derivative* $\nabla_{X,Y}^2 F$ is now defined as the $(r,s)$-tensor satisfying

$$\nabla_{X,Y}^2F(\ldots)=(\nabla^2 F)(\cdots, Y,X)$$

The tensor $\nabla_{X,Y}^2F$ defined in this way is $C^\infty(M)$-linear in $Y$, whereas $\nabla_X\nabla_Y$ is not $C^\infty$-linear in $Y$, so in general $\nabla_{X,Y}^2\neq\nabla_X\nabla_Y$. However, the following holds.

::: Proposition 6
For any $(r,s)$-tensor $F$,

$$\nabla_{X,Y}^2F=\nabla_X(\nabla_YF)-\nabla_{\nabla_XY}F$$
:::
::: Proof
It suffices to evaluate the right-hand side at $(\omega^1,\ldots,\omega^r,Z_1,\ldots,Z_s)$.
:::

In particular, applying this to a $(0,0)$-tensor in $C^\infty(M)$ yields the *covariant Hessian* $\nabla^2 u$. 

---

**References**

**[Lee]** John M. Lee. *Introduction to Riemannian Manifolds*, Graduate texts in mathematics, Springer, 2019  

---
