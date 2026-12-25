---
title: "Taylor's Theorem"
description: "We define Taylor polynomials, which approximate a function by polynomials, and prove Taylor's theorem with the Lagrange remainder using Cauchy's mean value theorem. We also cover the Maclaurin polynomials of elementary functions and applications to computing limits and approximations."
excerpt: "Taylor polynomials, the Lagrange remainder, Maclaurin polynomials, and a proof of Taylor's theorem"

categories: [Math / Calculus]
permalink: /en/math/calculus/taylor_theorem
sidebar: 
    nav: "calculus-en"

date: 2026-06-25
weight: 9
translated_at: 2026-12-05T23:15:07+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-06T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Differentiation and Derivatives](/en/math/calculus/derivatives){: data-lid="uf9ok" }, we saw that differentiating a function once gives its tangent line

$$f(x) \approx f(a)+f'(a)(x-a)$$

From another point of view, this approximates the function by a linear polynomial, and differentiating repeatedly lets us refine the approximation.

## Taylor Polynomials

If a function $f$ is $n$ times differentiable at a point $a$, we can construct a polynomial of degree at most $n$ whose value and first $n$ derivatives at $a$ agree with those of $f$.

::: Definition 1
Let $f$ be $n$ times differentiable at a point $a$. The *$n$-th Taylor polynomial* of $f$ at $a$ is

$$P_n(x)=\sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\cdots+\frac{f^{(n)}(a)}{n!}(x-a)^n$$

When the center is $a=0$, it is called the *Maclaurin polynomial*.
:::

In practice, we can always translate a function to the origin, compute there, and translate back, so there is little harm in taking the case $a=0$ as the definition.

## Taylor's Theorem

As claimed in the introduction, the Taylor expansion is a way of approximating a given function by a polynomial of degree $n$.

{% interactive Math/Calculus/Taylor_Theorem-1 width="23.68em" alt="The sin function and its Taylor polynomial approximations" %}

The figure above shows the first few Taylor expansions of the $\sin$ function, which do get closer and closer to $\sin$. To prove that the error really does shrink, however, we need the following theorem.

::: Theorem 2 (Lagrange remainder)
If a function $f$ is $n+1$ times differentiable on an interval containing $a$ and $x$, then there exists some $c$ between $a$ and $x$ such that

$$f(x)=\sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x), \qquad R_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$
:::
::: Proof
If $x=a$, both sides equal $f(a)$, so there is nothing to check. Fix $x \neq a$, and consider the two functions of a variable $t$ between $a$ and $x$ given by

$$g(t)=f(x)-\sum_{k=0}^{n}\frac{f^{(k)}(t)}{k!}(x-t)^k, \qquad h(t)=(x-t)^{n+1}$$

Since $f$ is $n+1$ times differentiable, $g$ and $h$ are differentiable on the closed interval with endpoints $a$ and $x$, and their values at the endpoints are

$$g(x)=0,\quad g(a)=f(x)-P_n(x)=R_n(x),\qquad h(x)=0, \quad h(a)=(x-a)^{n+1}$$

We now differentiate $g$ and $h$. Applying the product rule to each term of the sum gives

$$g'(t)=-f'(t)+\bigl(f'(t)-f''(t)(x-t)\bigr)+\cdots+\left(\frac{f^{(n)}(t)}{(n-1)!}(x-t)^{n-1}-\frac{f^{(n+1)}(t)}{n!}(x-t)^n\right)=-\frac{f^{(n+1)}(t)}{n!}(x-t)^n$$

and $h'(t)=-(n+1)(x-t)^n$. Applying [§Mean Value Theorem, ⁋Theorem 6](/en/math/calculus/mean_value_theorem#thm6){: data-lid="j4wzu" } to $g$ and $h$ on this interval, we get

$$\bigl(g(x)-g(a)\bigr)h'(c)=\bigl(h(x)-h(a)\bigr)g'(c)$$

for some $c$ between $a$ and $x$. Substituting the values found above yields

$$\bigl(-R_n(x)\bigr)\bigl(-(n+1)(x-c)^n\bigr)=\bigl(-(x-a)^{n+1}\bigr)\left(-\frac{f^{(n+1)}(c)}{n!}(x-c)^n\right)$$

and dividing both sides by $(n+1)(x-c)^n$, we obtain

$$R_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$
:::

Therefore, if we compute the remainder term in this theorem and show that $R_n(x) \rightarrow 0$ as $n \rightarrow \infty$, it follows that the function equals the corresponding infinite series. This series is called the *Taylor series* of $f$, or the *Maclaurin series* when the center is $0$.

Let us carry out this computation in a few examples.

::: Example 3
We saw in [§Differentiation Rules, §§Derivatives of trigonometric and exponential functions](/en/math/calculus/differentiation_rules#derivatives-of-trigonometric-and-exponential-functions){: data-lid="0zmhp" } that every derivative of $f(x)=e^x$ is $f$ itself, so $f^{(k)}(0)=1$ for every $k$. Thus the Taylor polynomial is

$$P_n(x)=\sum_{k=0}^n \frac{x^k}{k!}$$

The remainder is

$$R_n(x)=\frac{e^c x^{n+1}}{(n+1)!}$$

for some $c$ between $0$ and $x$, and for fixed $x$ it satisfies

$$\lvert R_n(x)\rvert \leq \frac{e^{\lvert x\rvert}\lvert x\rvert^{n+1}}{(n+1)!} \rightarrow 0 \qquad (n \rightarrow \infty)$$

by [§Limits of Sequences, ⁋Example 6](/en/math/calculus/sequences#ex6){: data-lid="4l0s1" }. Hence

$$e^x=\sum_{k=0}^{\infty}\frac{x^k}{k!}$$

for every real $x$. In particular, setting $x=1$ gives $e=\sum_{k=0}^\infty 1/k!$.

{% interactive Math/Calculus/Taylor_Theorem-2 width="24em" alt="e^x and its Taylor polynomials" %}
:::

A similar result holds for the familiar trigonometric functions.

::: Example 4 (Trigonometric functions)
Since the derivatives of $\sin x$ cycle through $\cos x, -\sin x, -\cos x, \sin x$, the values $f^{(k)}(0)$ repeat $0, 1, 0, -1$. All the derivatives are bounded, with $\lvert f^{(n+1)}\rvert \leq 1$, so the argument of [Example 3](#ex3){: data-lid="i8ddn" } shows that the remainder tends to $0$. Hence, for all $x$,

$$\sin x=\sum_{k=0}^\infty \frac{(-1)^k x^{2k+1}}{(2k+1)!}, \qquad \cos x=\sum_{k=0}^\infty \frac{(-1)^k x^{2k}}{(2k)!}$$

{% interactive Math/Calculus/Taylor_Theorem-3 width="24em" alt="sin x, cos x and their Taylor polynomials" %}
:::

In the next example, the radius of convergence is finite.

::: Example 5
Consider the function $f(x)=\ln(1+x)$ defined for $x>-1$. Since $(\ln y)'=1/y$ by [§Differentiation Rules, ⁋Proposition 6](/en/math/calculus/differentiation_rules#prop6){: data-lid="dh53x" }, we have $f'(x)=(1+x)^{-1}$ by [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="z5otu" }, and repeatedly differentiating this power gives

$$f^{(k)}(x)=(-1)^{k-1}(k-1)!(1+x)^{-k} \qquad (k \geq 1)$$

In particular, since $f(0)=0$ and $f^{(k)}(0)=(-1)^{k-1}(k-1)!$, the Taylor series of $f$ is

$$\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k} x^k$$

The ratio of consecutive coefficients has absolute value $k/(k+1) \rightarrow 1$, so the radius of convergence is $1$. We now show that this series equals $\ln(1+x)$ for $-1<x \leq 1$.

First, let $g(x)$ be the value of this series for $\lvert x\rvert<1$. By [§Differentiation Rules, ⁋Proposition 1](/en/math/calculus/differentiation_rules#prop1){: data-lid="bvyms" }, $g$ is differentiable, and its derivative is the geometric series with common ratio $-x$,

$$g'(x)=\sum_{k=0}^\infty (-1)^{k}x^k=\frac{1}{1+x} \qquad (\lvert x\rvert<1)$$

([§Infinite Series, ⁋Example 2](/en/math/calculus/series#ex2){: data-lid="1b83v" }). Thus $g'=f'$ on $(-1, 1)$, so by [§Mean Value Theorem, ⁋Corollary 5](/en/math/calculus/mean_value_theorem#cor5){: data-lid="6kuy3" }, $g-f$ is constant, and since $g(0)=f(0)=0$, we have $g=f$. At the remaining point $x=1$, we use [Theorem 2](#thm2){: data-lid="ywkw2" }. For some $c$ between $0$ and $1$,

$$\lvert R_n(1)\rvert=\frac{\lvert f^{(n+1)}(c)\rvert}{(n+1)!}=\frac{1}{(n+1)(1+c)^{n+1}} \leq \frac{1}{n+1}$$

so $R_n(1) \rightarrow 0$ as $n \rightarrow \infty$. Therefore,

$$\ln(1+x)=\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k} x^k \qquad (-1<x \leq 1)$$

{% interactive Math/Calculus/Taylor_Theorem-4 width="24em" alt="ln(1+x) and its Taylor polynomials" %}

The formula $1/(1+x)=\sum_{k=0}^\infty (-1)^k x^k$ above is the case $\alpha=-1$ of the generalized binomial series

$$(1+x)^\alpha=\sum_{k=0}^\infty \binom{\alpha}{k} x^k, \qquad \binom{\alpha}{k}=\frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!} \qquad (\lvert x\rvert<1)$$

defined for real $\alpha$. As another example, $\alpha=1/2$ gives

$$\sqrt{1+x}=1+\frac{x}{2}-\frac{x^2}{8}+\cdots$$
:::

When all the derivatives of a function are bounded by a single constant, as in [Example 4](#ex4){: data-lid="7jlla" }, the function equals its Taylor series. The formal statement is as follows.

::: Proposition 6
If $f$ is infinitely differentiable on an interval $I$ containing $a$, and there exists a constant $M$ such that $\lvert f^{(n)}(x)\rvert \leq M$ for all $n$ and all $x \in I$, then $f$ agrees with its Taylor series on $I$.
:::
::: Proof
The remainder in Taylor's theorem satisfies

$$\lvert R_n(x)\rvert=\frac{\lvert f^{(n+1)}(c)\rvert}{(n+1)!}\lvert x-a\rvert^{n+1} \leq \frac{M\lvert x-a\rvert^{n+1}}{(n+1)!}$$

For fixed $x$, the right-hand side tends to $0$ as $n \rightarrow \infty$, since $r^n/n! \rightarrow 0$ by [§Limits of Sequences, ⁋Example 6](/en/math/calculus/sequences#ex6){: data-lid="zmb5i" }. Hence $R_n(x) \rightarrow 0$, and the partial sums converge to $f(x)$.
:::

[Theorem 2](#thm2){: data-lid="12v03" } is essentially a numerical statement, and it lets us estimate by hand how accurate an approximation is.

::: Example 7
Let us approximate $\sin(0.1)$ using the cubic polynomial $P_3(x)=x-x^3/6$. Since the fourth derivative of $\sin$ is again $\sin$, by [Theorem 2](#thm2){: data-lid="pzeti" } there exists some $c$ between $0$ and $0.1$ such that

$$\lvert R_3(0.1)\rvert=\frac{\sin c}{4!}(0.1)^4 \leq \frac{c}{4!}(0.1)^4 < \frac{(0.1)^5}{4!} \approx 4.2\times 10^{-7}$$

([§Limits of Functions, ⁋Example 10](/en/math/calculus/functions_and_limits#ex10){: data-lid="z9gr2" }), so this approximation is accurate to six decimal places. Similarly, the error in truncating $e=\sum_k 1/k!$ after the first $n+1$ terms is

$$\lvert R_n(1)\rvert=\frac{e^c}{(n+1)!} < \frac{3}{(n+1)!}$$

for some $c$ between $0$ and $1$, where we used $e^c<e<3$.
:::

A Taylor expansion also remembers more than just the highest-order or lowest-order term, which makes it a powerful tool for computing limits of the form $0/0$.

::: Example 8
Let us evaluate the limit

$$\lim_{x\rightarrow 0}\frac{e^x-1-x}{x^2}$$

By [Example 3](#ex3){: data-lid="l8bo0" },

$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\cdots$$

and hence

$$\frac{e^x-1-x}{x^2}=\frac{x^2/2+x^3/6+\cdots}{x^2}=\frac{1}{2}+\frac{x}{6}+\cdots \rightarrow \frac{1}{2}$$

This can also be verified by applying [§Mean Value Theorem, ⁋Theorem 19](/en/math/calculus/mean_value_theorem#thm19){: data-lid="o1adk" } twice. The Taylor expansion works here because it retains the higher-order terms, so some information remains even after we cancel common factors from the numerator and the denominator.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
