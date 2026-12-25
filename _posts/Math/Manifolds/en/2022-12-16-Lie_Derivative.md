---
title: "Lie Derivative"
description: "We define the Lie derivative of functions, vector fields, and differential forms on a manifold, and explain its geometric meaning by relating it to directional derivatives computed along curves."
excerpt: "The Lie derivative and the Lie bracket"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/Lie_derivative
sidebar: 
    nav: "manifolds-en"

date: 2022-12-16
weight: 13
translated_at: 2026-06-01T09:30:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-21T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Directional Derivative of a Function and the Lie Derivative

Consider a function $f$ defined on a manifold $M$. By definition, the directional derivative of $f$ at a point $p\in M$ in the direction $v\in T_pM$ is $v(f)$. The main reason we cannot use the *ordinary* derivative

$$\lim_{t \rightarrow0}\frac{f(p+tv)-f(p)}{t}$$

on $M$ is that $p+tv$ is not defined. However, given a $C^\infty$ curve $\gamma$ on $M$ with $\gamma(0)=p$ and $\gamma'(0)=v$, we know that the directional derivative can be computed as

$$\lim_{h\rightarrow 0}\frac{f(\gamma(h))-f(p)}{h}\tag{1}$$

([§Examples of Differentials, ⁋Definition 1](/en/math/manifolds/examples_of_differentials#def1){: data-lid="4gvw6" }) 

Now let $X$ be a vector field on $M$, and consider the problem of finding, at each point $p$, the directional derivative $X_pf$ in the direction $X_p$. Geometrically, this amounts to choosing for every point $p$ a curve $\gamma_p$ satisfying $\gamma(0)=p$ and $\gamma'(0)=X_p$, and applying formula (1). We already know that such curves always exist. ([§Vector Fields, ⁋Theorem 6](/en/math/manifolds/vector_fields#thm6){: data-lid="xfxlz" })

::: Definition 1
Fix a manifold $M$ and a vector field $X$ on it, and let $\phi^t$ be the map defined by the integral flows of $X$. The *Lie derivative* $\mathcal{L}_Xf$ of a function $f\in C^\infty(M)$ is the function defined by

$$(\mathcal{L}_Xf)(p)=\lim_{t\rightarrow 0}\frac{f(\phi^t(p))-f(\phi^0(p))}{t}=\lim_{t\rightarrow 0}\frac{f(\phi^t(p))-f(p)}{t}$$
:::

By the preceding argument, this is of course nothing other than the directional derivative $X_pf$. However, the $\phi^t$ used here is more than just a function, as it gives us a way to differentiate everything else defined on $M$.

## Lie Derivative of Vector Fields

The simplest example is the derivative of a vector field. Since a vector field $Y$ is a function from $M$ to $TM$, we might try to differentiate it in the same way as in [Definition 1](#def1){: data-lid="axa3b" }, but this is not so easy. The problem here is more fundamental than in the case of functions. Since $Y(\phi^t(p))$ is an element of $T_{\phi^t(p)}M$ while $Y(p)$ is an element of $T_pM$, the difference $Y_{\phi^t(p)}-Y_p$ does not even make sense. 

Nevertheless, in our setting it is possible to differentiate $Y$. By [§Vector Fields, ⁋Theorem 6](/en/math/manifolds/vector_fields#thm6){: data-lid="0es5w" }, $\phi^t$ is a diffeomorphism, so $\dd{\phi}^t$ induces an isomorphism from $T_pM$ to $T_{\phi^t(p)}M$, and by the same theorem the inverse of this isomorphism is $\dd{\phi}^{-t}$. We can therefore bring $Y_{\phi^t(p)}$ back to $T_pM$ via $\dd{\phi}^{-t}$ and make the following definition.

::: Definition 2
Fix a manifold $M$ and a vector field $X$ on it. The *Lie derivative* $\mathcal{L}_XY$ of another vector field $Y:M\rightarrow TM$ is the vector field defined by

$$(\mathcal{L}_XY)_p=\lim_{t\rightarrow 0}\frac{(\dd{\phi}^{-t})_{\phi^t(p)}(Y_{\phi^t(p)})-Y_p}{t}$$
:::

## Lie Derivative of Differential Forms

We can of course continue in the same manner. For example, a differential form is differentiated with respect to a vector field $X$ as follows.

::: Definition 3
Fix a manifold $M$ and a vector field $X$ on it. The *Lie derivative* $\mathcal{L}_X\omega$ of a differential form $\omega\in\Omega^\ast(M)$ is the differential form defined by

$$(\mathcal{L}_X\omega)_p=\frac{d}{\dd{t}}\bigg\vert_{t=0}(\phi^t)^\ast\omega_{\phi^t(p)}=\lim_{t\rightarrow 0}\frac{(\phi^t)^\ast\omega_{\phi^t(p)}-\omega_p}{t}$$
:::

It is not difficult to extend this definition to arbitrary tensor fields, but we will not need this right away, so we omit it.

Parts of the following proposition have already been proved and others are new, but we omit the proof, as it would take too long to write out in full. (For the proof, see **[War]**.)

::: Proposition 4
For any $X\in\mathfrak{X}(M)$, the following hold.

1. For any $f\in C^\infty(M)$, $\mathcal{L}_Xf=X(f)$.
2. For any $Y\in \mathfrak{X}(M)$, $\mathcal{L}_XY=[X,Y]$.
3. $\mathcal{L}_X$ is a derivation from $\Omega^\ast(M)$ to $\Omega^\ast(M)$ and commutes with $d$.
4. $\mathcal{L}_X=\iota_X\circ d+d\circ\iota_X$.
5. For any $\omega\in\Omega^k(M)$ and $X_0, X_1,\ldots, X_k\in\mathfrak{X}(M)$,
    
    $$\mathcal{L}_{X_0}(\omega(X_1,\ldots, X_k))=(\mathcal{L}_{X_0}\omega)(X_1,\ldots, X_k)+\sum_{i=1}^k\omega(X_1,\ldots, X_{i-1}, \mathcal{L}_{X_0}X_i,X_{i+1},\ldots, X_k)$$

6. For any $\omega\in\Omega^k(M)$ and $X_0, X_1,\ldots, X_k\in\mathfrak{X}(M)$,

    $$\begin{aligned}\dd{\omega}(X_0,\ldots, X_k)&=\sum_{i=0}^k(-1)^iX_i\omega(X_0,\ldots, \hat{X}_i,\ldots, X_k)\\&\phantom{==}+\sum_{i<j}(-1)^{i+j}\omega([X_i, X_j], X_0,\ldots, \hat{X}_i,\ldots, \hat{X}_j,\ldots, X_k)\end{aligned}$$

In 5 and 6, a hat indicates that the corresponding component is omitted.
:::

We have already verified the first item of this proposition. The $[-,-]$ in the second and sixth items is an operation on vector fields called the *Lie bracket*, which we only touch on in this post and treat in detail in the next. In any case, the point of the second, fifth, and sixth items is that $\mathcal{L}_X$ can be computed by relatively simple algebra alone, without going back to the original definition. The fourth item is known as Cartan's formula.

## Lie Bracket

In general, $\mathfrak{X}(M)$ is not a $C^\infty(M)$-algebra. Computing $(XY)(fg)$ directly, we find that

$$(XY)(fg)=X(f(Yg)+g(Yf))=(Xf)(Yg)+f(XY)g+(Xg)(Yf)+g(XY)f\tag{2}$$

In other words, it is the two terms $(Xf)(Yg)$ and $(Xg)(Yf)$ that keep $XY$ from satisfying the Leibniz rule. This leads to the following definition.

::: Definition 5
For $X,Y\in\mathfrak{X}(M)$, we define $[X,Y]\in\mathfrak{X}(M)$ by

$$[X,Y]f=X(Yf)-Y(Xf)$$
:::

For this definition to make sense, we must of course verify that the right-hand side actually gives an element of $\mathfrak{X}(M)$. To do so, we interchange $X$ and $Y$ in formula (2) to obtain $(YX)(fg)$, and subtract. The definition was designed from the outset to cancel the two problematic terms, so the Leibniz rule naturally holds. That $[X,Y]$ is a $C^\infty$ vector field follows by substituting $X(Yf)-Y(Xf)$ into the third condition of [§Vector Fields, ⁋Proposition 2](/en/math/manifolds/vector_fields#prop2){: data-lid="ha3ux" }.

The vector field $[X,Y]$ is called the *Lie bracket* of $X$ and $Y$. Since it will be very important later, we collect a few results about it in advance.

Let $F:M\rightarrow N$ be a $C^\infty$ map between two manifolds $M,N$. Then $\dd{F_p}:T_pM\rightarrow T_{F(p)}N$ sends a tangent vector $v$ at a point $p$ of $M$ to the tangent vector $\dd{F_p}(v)$ at the point $F(p)$ of $N$. In general, however, this need not work for vector fields. That is, given a vector field $X$ on $M$, we cannot in general use the maps $\dd{F_p}$ to produce a vector field on $N$.

For instance, if $F$ is not surjective, there is no natural way to assign a tangent vector to a point $q\in N$ outside the image of $F$. Even if we get around this, say by restricting the codomain, $F$ may fail to be injective. If $F(p_1)=F(p_2)=q\in N$, we must then decide which of $\dd{F_{p_1}} v_1$ and $\dd{F_{p_2}} v_2$ to take as the tangent vector at the common point $q$.

Therefore, rather than trying to move $X\in\mathfrak{X}(M)$ along $F$, it is wiser to consider when a given $Y\in\mathfrak{X}(N)$ has the desired property.

::: Definition 6
Let $F:M\rightarrow N$ be a $C^\infty$ map. We say that $X\in\mathfrak{X}(M)$ and $Y\in\mathfrak{X}(N)$ are *$F$-related* if

$$\dd{F_p}(X_p)=Y_{F(p)}$$

for all $p\in M$.
:::

In other words, $X$ and $Y$ are $F$-related if the following diagram commutes.

{% diagram Math/Manifolds/Lie_Derivative-1.svg width="7.60em" alt="F-related" %}

Just as [§Vector Fields, ⁋Proposition 2](/en/math/manifolds/vector_fields#prop2){: data-lid="eu3wt" } lets us test whether $X$ is $C^\infty$ by applying it to functions $f$, we can test whether $X$ and $Y$ are $F$-related by applying them to functions.

::: Proposition 7
Let $F:M\rightarrow N$ be a $C^\infty$ map, and let $X\in\mathfrak{X}(M)$ and $Y\in\mathfrak{X}(N)$. Then $X,Y$ are $F$-related if and only if

$$X(f\circ F)=(Yf)\circ F$$

for any open set $V\subseteq N$ and any $f\in C^\infty(V)$.
:::
::: Proof
For any point $p\in M$,

$$X(f\circ F)(p)=X_p(f\circ F)=\dd{F_p}(X_p)f$$

and

$$((Yf)\circ F)(p)=(Yf)(F(p))=Y_{F(p)}f$$

Therefore the two conditions are equivalent.
:::

We pointed out above that if $F$ is neither surjective nor injective, there is no natural way to use $F$ to find a $Y\in\mathfrak{X}(N)$ that is $F$-related to $X\in\mathfrak{X}(M)$. If $F$ is a diffeomorphism, however, there is a natural choice.

::: Proposition 8
If $F:M\rightarrow N$ is a diffeomorphism, then for each $X\in\mathfrak{X}(M)$, there exists a unique $Y\in\mathfrak{X}(N)$ such that $X,Y$ are $F$-related.
:::
::: Proof
For each $q\in N$, there exists a unique $p\in M$ such that $F(p)=q$. We can therefore define $Y$ at each point $q\in N$ by

$$Y_q=\dd{F_p}(X_p)\qquad (F(p)=q)$$

This formula must hold for $Y$ to be $F$-related to $X$, so such a $Y$ is clearly unique. Moreover, $Y:N\rightarrow TN$ is the composition of the $C^\infty$ maps

$$N\overset{F^{-1}}{\rightarrow}M\overset{X}{\rightarrow}TM\overset{\dd{F}}{\rightarrow}TN$$

and is therefore $C^\infty$.
:::

::: Proposition 9
Let $F:M\rightarrow N$ be $C^\infty$. If $X_i\in\mathfrak{X}(M)$ and $Y_i\in\mathfrak{X}(N)$ are $F$-related for $i=1,2$, then $[X_1,X_2]$ is $F$-related to $[Y_1,Y_2]$.
:::
::: Proof
We must show that

$$\dd{F_p}([X_1,X_2]_p)=[Y_1,Y_2]_{F(p)}$$

for all $p$. For any function $f$ defined in a neighborhood of $F(p)$,

$$\begin{aligned}\dd{F_p}([X_1,X_2]_p)f&=[X_1,X_2]_p(f\circ F)\\
&=(X_1)_p(X_2(f\circ F))-(X_2)_p(X_1(f\circ F))\\
&=(X_1)_p((Y_2f)\circ F)-(X_2)_p((Y_1f)\circ F)\\
&=\dd{F_p}\bigl((X_1)_p\bigr)(Y_2f)-\dd{F_p}\bigl((X_2)_p\bigr)(Y_1f)\\
&=(Y_1)_{F(p)}(Y_2f)-(Y_2)_{F(p)}(Y_1f)\\
&=[Y_1,Y_2]_{F(p)}f\end{aligned}$$

which gives the desired conclusion.
:::

---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
