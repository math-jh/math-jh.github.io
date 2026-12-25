---
title: "Differentiation and Derivatives"
description: "We define the derivative of a function at a point, its instantaneous rate of change, as a limit, and show that differentiability implies continuity. We also discuss derivative functions and higher-order derivatives, the derivative as a linear approximation, and the hierarchy of differentiability and smoothness."
excerpt: "The definition of the derivative, differentiability and continuity, derivative functions, and higher-order derivatives"

categories: [Math / Calculus]
permalink: /en/math/calculus/derivatives
sidebar: 
    nav: "calculus-en"

date: 2026-06-02
weight: 6
translated_at: 2026-11-27T19:17:17+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-27T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Continuous Functions](/en/math/calculus/continuity){: data-lid="jv8y8" }, we reformulated the continuity of a function in the $\epsilon$-$\delta$ language introduced earlier. The natural next step is to define the derivative of a function.

## Definition of the Derivative

Differentiability, too, is defined just as in high school. The slope of the line joining the two points $(a,f(a))$ and $(x,f(x))$ is the average rate of change $\frac{f(x)-f(a)}{x-a}$, and its limit as $x$ approaches $a$ is the derivative. The only difference from high school is that this limit now has an actual mathematical definition.

::: Definition 1
A function $f$ is *differentiable* at a point $a$ if the limit

$$\lim_{x\rightarrow a} \frac{f(x)-f(a)}{x-a}=\lim_{h\rightarrow 0} \frac{f(a+h)-f(a)}{h}$$

exists. In this case, this value is called the *derivative* of $f$ at $a$ and is denoted by $f'(a)$. If $f$ is differentiable at every point in its domain, the function $f'$ defined by $x \mapsto f'(x)$ is called the *derivative function* of $f$.
:::

{% interactive Math/Calculus/Derivatives-1 width="22em" alt="Secant lines approaching the tangent line" %}

The two expressions in the definition are, of course, the same upon setting $x=a+h$. By the discussion of the average rate of change above, the derivative $f'(a)$ is, geometrically, the slope of the tangent line to the graph at the point $(a, f(a))$. A line is completely determined by its slope and a point on it, and this tangent line passes through $(a,f(a))$, so the tangent line to a function differentiable at $a$ is given by

$$y=f(a)+f'(a)(x-a)$$

This linear function is the best linear approximation to $f$ near $a$, and for small $h$ we write $f(a+h) \approx f(a)+f'(a)h$. In Leibniz notation, the derivative is also written as

$$\frac{\dd{f}}{\dd{x}},\qquad \frac{d}{\dd{x}}f$$

and so on, though in calculus the notation $f'$ is often sufficient.

We will study the derivatives of a wider variety of functions in the next post. The following example collects derivatives that can be computed directly from the definition.

::: Example 2 (Differentiation of functions of the form $x^\alpha$)
Since the average rate of change of a constant function is always $0$, its derivative is also $0$. For $f(x)=x^2$, simplifying the average rate of change as

$$\frac{(a+h)^2-a^2}{h}=2a+h$$

gives $f'(a)=2a$. More generally, for a positive integer $n$, factoring the difference of powers yields

$$\frac{(a+h)^n-a^n}{h}=\sum_{j=0}^{n-1}(a+h)^{n-1-j}a^j$$

Each of the $n$ terms on the right-hand side converges to $a^{n-1}$ as $h\rightarrow 0$, so $(x^n)'=nx^{n-1}$.

For a negative integer exponent $-m$, the function $x^{-m}$ is defined only away from the origin. At a point $a$ in its domain, putting the average rate of change over a common denominator gives

$$\frac{(a+h)^{-m}-a^{-m}}{h}=-\frac{(a+h)^m-a^m}{h}\cdot\frac{1}{(a+h)^ma^m}$$

As $h\rightarrow 0$, the two fractions converge to $ma^{m-1}$ and $1/a^{2m}$, respectively, so the derivative at $a$ is $-ma^{-m-1}$.

Now consider the derivative of $x^{p/q}$, where the exponent $p/q$ is rational. Any rational number can be written in this form with $p$ an integer and $q$ a positive integer. Since the domain is in general an issue when dealing with roots (that is, $1/q$-th powers), we regard this function as defined only for $x>0$. For any point $a$ in the domain, set $u=\sqrt[q]{a+h}$ and $v=\sqrt[q]{a}$. Then $h=u^q-v^q$, so

$$\frac{(a+h)^{p/q}-a^{p/q}}{h}=\frac{(u^p-v^p)/(u-v)}{(u^q-v^q)/(u-v)}$$

By [§Limits of Functions, ⁋Corollary 6](/en/math/calculus/functions_and_limits#cor6){: data-lid="bubh4" }, we have $u\rightarrow v$ as $h\rightarrow 0$. By the derivatives of integer powers obtained above, the numerator and denominator on the right-hand side converge to $pv^{p-1}$ and $qv^{q-1}$, respectively. Since $q>0$ and $v>0$, the limit of the denominator is positive. Applying part 4 of [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="chuau" } yields

$$\lim_{h\rightarrow 0}\frac{(a+h)^{p/q}-a^{p/q}}{h}=\frac{pv^{p-1}}{qv^{q-1}}=\frac{p}{q}a^{p/q-1}$$

Therefore $(x^{p/q})'=(p/q)x^{p/q-1}$ for $x>0$.
:::

More generally, for any real number $\alpha$, the derivative of $x^\alpha$ on its domain is $\alpha x^{\alpha-1}$. This can of course be proved using the squeeze theorem and a sequence of rational numbers converging to $\alpha$, but we postpone the calculation to the next post, where we will carry it out as an application of the differentiation rules.

## Differentiability and Continuity

As mentioned above, we leave most computations of derivatives to the next post and focus here on the general properties of differentiation and differentiable functions. The first of these is that a differentiable function is automatically continuous.

::: Proposition 3
If $f$ is differentiable at $a$, then $f$ is continuous at $a$.
:::
::: Proof
For $x \neq a$, we have

$$f(x)-f(a)=\frac{f(x)-f(a)}{x-a}\cdot(x-a)$$

As $x \rightarrow a$, the first factor on the right-hand side converges to $f'(a)$ and the second factor converges to $0$, so by [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="hocyr" },

$$\lim_{x\rightarrow a}\bigl(f(x)-f(a)\bigr)=f'(a)\cdot 0=0$$

Therefore, $f$ is continuous at $a$.
:::

In other words, differentiability is a stronger condition than continuity. The converse, however, does not hold. A standard example is $f(x)=\lvert x\rvert$, which is continuous at $0$ but not differentiable there.

{% diagram Math/Calculus/Derivatives-2.svg width="11.21em" alt="Graph of the absolute value function" %}

Indeed,

$$\frac{f(h)-f(0)}{h}=\frac{\lvert h\rvert}{h}=\begin{cases}1&\text{if $h>0$}\\-1&\text{if $h<0$}\end{cases}$$

so the average rate of change tends to $1$ as $h \rightarrow 0^+$ and to $-1$ as $h \rightarrow 0^-$. Since these differ, the limit does not exist. In the terminology of [§Continuous Functions, ⁋Definition 6](/en/math/calculus/continuity#def6){: data-lid="yv82t" }, the derivative has a jump discontinuity at the origin. For a case where the derivative has an essential singularity, consider $f(x)=\sqrt[3]{x}$. This function has a *vertical tangent* at $0$, where the average rate of change $h^{-2/3} \rightarrow \infty$ diverges, so the derivative has no limit as $x\rightarrow 0$.

{% diagram Math/Calculus/Derivatives-3.svg width="12.46em" alt="Vertical tangent of the cube root function" %}

Similarly, $f(x)=x^{2/3}$ has a *cusp* at $0$, where the average rates of change from the left and from the right diverge to $\mp\infty$.

{% diagram Math/Calculus/Derivatives-4.svg width="13.17em" alt="Cusp of the 2/3-power function" %}

These functions fail to be differentiable at only one or two points, but nondifferentiability can be far more severe. There are even functions that are continuous on all of $\mathbb{R}$ yet have no tangent line at any point. ([Weierstrass function](https://en.wikipedia.org/wiki/Weierstrass_function))

In the other direction, differentiability is a local property that may hold at just a single point, so extreme examples like the following are also possible.

::: Example 4 (A function differentiable at only one point)
Consider the function

$$f(x)=\begin{cases} x^2 & (x \in \mathbb{Q}) \\ 0 & (x \notin \mathbb{Q}) \end{cases}$$

For $a \neq 0$, the values of the function tend to $a^2$ along a rational sequence converging to $a$ and to $0$ along an irrational one. Hence $f$ is discontinuous at $a$, and by the contrapositive of [Proposition 3](#prop3){: data-lid="v5ru4" } it is not differentiable there. At $0$, on the other hand, $f$ is continuous because $\lvert f(x)\rvert \leq x^2$, and the average rate of change satisfies

$$\left\lvert \frac{f(x)-f(0)}{x-0} \right\rvert=\frac{\lvert f(x)\rvert}{\lvert x\rvert} \leq \lvert x\rvert \rightarrow 0$$

so $f'(0)$ exists and $f'(0)=0$. Thus $f$ is differentiable only at $0$.
:::

## Properties of Differentiation

By definition, the derivative is a limit of a function, namely the average rate of change, so [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="4jdpl" } implies that differentiation is also linear.

::: Proposition 5
If $f, g$ are differentiable at $a$ and $c$ is a constant, then $f+g$ and $cf$ are also differentiable at $a$, and

$$(f+g)'(a)=f'(a)+g'(a), \qquad (cf)'(a)=c f'(a)$$
:::
::: Proof
The average rate of change splits as

$$\frac{(f+g)(a+h)-(f+g)(a)}{h}=\frac{f(a+h)-f(a)}{h}+\frac{g(a+h)-g(a)}{h}$$

The two terms converge to $f'(a), g'(a)$, respectively, so their sum also converges by [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="bwos3" }. The result for $cf$ follows in the same way from its average rate of change.
:::

Combining the derivatives of integer powers from [Example 2](#ex2){: data-lid="8l9ug" } with [Proposition 5](#prop5){: data-lid="q0vtg" }, we see that the derivative of any polynomial function $P(x)=\sum_{k=0}^n c_k x^k$ is

$$P'(x)=\sum_{k=1}^n k c_k x^{k-1}$$

That is, the constant term vanishes and the remaining terms are differentiated one by one. For instance, if $P(x)=x^3-2x+1$, then $P'(x)=3x^2-2$.

Since the derivative $f'$ is itself a function, we can differentiate it again if it is differentiable.

::: Definition 6
If the derivative $f'$ of $f$ is differentiable, its derivative $f''=(f')'$ is called the *second derivative* of $f$. Differentiating $n$ times in this way yields the *$n$th derivative* $f^{(n)}$, and we set $f^{(0)}=f$. If $f^{(n)}$ exists and is continuous on an interval, then $f$ is said to be *of class $C^n$* on that interval. If derivatives of all orders exist, $f$ is said to be *of class $C^\infty$* or *smooth*.
:::

The second derivative $f''$ is the rate of change of the rate of change. If $f$ represents position, then $f''$ is acceleration. Moreover, the sign of $f''$ tells us which way the graph bends, that is, whether the function is concave or convex. Differentiating a polynomial function more times than its degree yields $0$, and since $0$ is a constant function, further differentiation still gives $0$. Hence every polynomial function is $C^\infty$.

Since the derivative is itself a function, we can also ask whether it is continuous, and, as we did right after [Proposition 3](#prop3){: data-lid="hr67q" }, apply the classification in [§Continuous Functions, ⁋Definition 6](/en/math/calculus/continuity#def6){: data-lid="vjc5i" }. For such cases, defining the two one-sided limits separately makes it easier to handle differentiability at corners and endpoints.

::: Definition 7
The *right-hand derivative* and *left-hand derivative* of a function $f$ at a point $a$ are defined, respectively, by

$$f'_+(a) := \lim_{h \rightarrow 0^+} \frac{f(a+h)-f(a)}{h}, \qquad f'_-(a) := \lim_{h \rightarrow 0^-} \frac{f(a+h)-f(a)}{h}$$
:::

The names can be confusing, but note that the right-hand derivative $f'_+(a)$ is clearly not the same thing as the right limit of the derivative $f'(x)$ as $x\rightarrow a^+$. The function $f$ is differentiable at $a$ if and only if the right-hand and left-hand derivatives both exist and are equal, in which case their common value is $f'(a)$. This is just the fact that a limit exists only when the two one-sided limits agree, applied to the average rate of change. For example, for the absolute value function $f(x)=\lvert x\rvert$ we have $f'_+(0)=1$ and $f'_-(0)=-1$, so we see at once that it is not differentiable at $0$.

Now consider $f(x)=\sqrt{x}$ with domain $[0,\infty)$. At ordinary points we use the usual average rate of change, while at the endpoint $0$ we can take the limit of the average rate of change from the right. However, for $h>0$,

$$\frac{f(h)-f(0)}{h}=\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$$

which diverges to $+\infty$ as $h\rightarrow 0^+$, so the right-hand derivative does not exist at $0$.

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
