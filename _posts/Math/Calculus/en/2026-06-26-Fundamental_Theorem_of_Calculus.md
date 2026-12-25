---
title: "Fundamental Theorem of Calculus"
description: "We prove the Fundamental Theorem of Calculus, which says that differentiation and integration are inverse operations, in two forms. We show that an integral with a variable upper limit is an antiderivative, and cover the evaluation theorem, which computes a definite integral as a difference of values of an antiderivative, and term-by-term integration of power series."
excerpt: "The fundamental theorem, existence of antiderivatives, the Leibniz rule, and term-by-term integration of power series"

categories: [Math / Calculus]
permalink: /en/math/calculus/fundamental_theorem_of_calculus
sidebar: 
    nav: "calculus-en"

date: 2026-06-26
weight: 11
translated_at: 2026-12-09T19:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-11T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we defined two different kinds of integrals, the indefinite integral and the definite integral. The indefinite integral is meaningful as the reverse of differentiation, while the definite integral has a geometric meaning of its own as the area under a curve. The Fundamental Theorem of Calculus asserts that, in a suitable sense, the two are exactly the same process. In a way, calculus as a subject can be said to begin with this theorem.

## Fundamental Theorem of Calculus

The indefinite integral reverses differentiation by definition, so the real content of this claim is that the definite integral behaves like the reverse of differentiation as well. But a definite integral produces a number, not a function. To state the claim correctly, we must let the upper limit of the definite integral vary and consider the function

$$\int_a^x f(t)\dd{t}$$

Here $t$ is just a dummy variable, introduced to avoid confusion with the $x$ already used in the upper limit.

::: Theorem 1 (Fundamental Theorem of Calculus)
Let $f$ be continuous on $[a,b]$, and define $F(x)=\int_a^x f(t)\dd{t}$. Then $F$ is differentiable on $[a,b]$, and

$$F'(x)=f(x)$$

for all $x$. At the endpoints $a, b$, differentiability is understood in terms of the right-hand and left-hand derivatives of [§Differentiation and Derivatives, ⁋Definition 7](/en/math/calculus/derivatives#def7){: data-lid="jmcp1" }.
:::

::: Proof
Let $h>0$. By the second part of [§Integration, ⁋Proposition 13](/en/math/calculus/integration#prop13){: data-lid="x9zzm" },

$$F(x+h)-F(x)=\int_a^{x+h} f-\int_a^x f=\int_x^{x+h} f(t)\dd{t}$$

Since $f$ is continuous on $[x, x+h]$, it attains a minimum $m_h$ and a maximum $M_h$ on this interval by [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="glzzv" }, and the third part of [§Integration, ⁋Proposition 13](/en/math/calculus/integration#prop13){: data-lid="tug1a" } gives

$$m_h \leq \frac{F(x+h)-F(x)}{h} \leq M_h$$

{% diagram Math/Calculus/Fundamental_Theorem_of_Calculus-1.svg width="27.72em" alt="Bounding the area of a strip between two rectangles" %}

As $h \rightarrow 0$, the interval $[x, x+h]$ shrinks to the single point $x$, and $m_h, M_h \rightarrow f(x)$ by the continuity of $f$. Hence the average rate of change converges to $f(x)$ by [§Limits of Functions, ⁋Proposition 8](/en/math/calculus/functions_and_limits#prop8){: data-lid="uw3oh" }. The case $h<0$ is similar.
:::

This theorem makes precise the intuition that *the rate at which area accumulates is the height*. The rate $F'(x)$ at which the function $F(x)$, defined by an integral, grows at a point is exactly the value $f(x)$ of the integrand at that point.

{% interactive Math/Calculus/Fundamental_Theorem_of_Calculus-2 width="36em" alt="Accumulating area F and its slope f" %}

::: Corollary 2
Every continuous function on $[a,b]$ has an antiderivative. Specifically, $F(x)=\int_a^x f(t)\dd{t}$ is one.
:::

The function $F(x)$ corresponds to one particular choice of the constant of integration $C$, namely the one for which $F(a)=0$.

The corollary does not say that the integral of an arbitrary function can be expressed in terms of elementary functions. It says only that $\int_a^x f(t)\dd{t}$, as defined by the formula above, is *itself* an antiderivative of $f$. Consider the following example.

::: Example 3 (Derivatives of special functions)
The *error function* is defined by

$$\erf(x)=\frac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\dd{t}$$

Since no antiderivative of $e^{-t^2}$ can be written in terms of elementary functions, this integral has no closed form. ([Wikipedia, Nonelementary antiderivative](https://en.wikipedia.org/wiki/Nonelementary_antiderivative)) Nevertheless, by [Theorem 1](#thm1){: data-lid="adlov" }, $\erf$ is differentiable and

$$\erf'(x)=\frac{2}{\sqrt{\pi}}e^{-x^2}$$

Similarly, the *logarithmic integral* $\mathrm{Li}(x)=\int_2^x \dd{t}/\ln t$ immediately has derivative $\mathrm{Li}'(x)=1/\ln x$ for $x>1$. In this way, functions defined by integrals become objects of calculus in their own right.
:::

We will return to this function with a slightly better expression after discussing the integration of power series in [Proposition 7](#prop7){: data-lid="lqmnw" }.

Combining [Theorem 1](#thm1){: data-lid="n0gpw" } with the fact that only constant functions have derivative $0$, we obtain a powerful tool for computing a definite integral as a difference of values of an antiderivative.

::: Theorem 4
If $f$ is continuous on $[a,b]$ and $G$ is any antiderivative of $f$, then

$$\int_a^b f(x)\dd{x}=G(b)-G(a)$$
:::

::: Proof
Let $F(x)=\int_a^x f$. By [Theorem 1](#thm1){: data-lid="ilegl" }, $F$ is also an antiderivative of $f$. Since two antiderivatives differ only by a constant ([§Mean Value Theorem, ⁋Corollary 5](/en/math/calculus/mean_value_theorem#cor5){: data-lid="zn57a" }), we have $F=G+C$ for some constant $C$. Since $F(a)=\int_a^a f=0$, we have $C=-G(a)$, and therefore

$$\int_a^b f=F(b)=G(b)+C=G(b)-G(a)$$
:::

The difference $G(b)-G(a)$ is commonly written $\bigl[G(x)\bigr]_a^b$. This theorem reduces the computation of a definite integral from taking a limit of Riemann sums to finding an antiderivative. For example, $\int_0^1 x^2\dd{x}=\bigl[x^3/3\bigr]_0^1=1/3$ agrees with the value we laboriously computed from Riemann sums in [§Integration](/en/math/calculus/integration){: data-lid="uh4ol" }, but it comes from an entirely different calculation, namely evaluating an antiderivative at the two endpoints.

Caution is needed when the integrand is undefined or discontinuous on the interval of integration. Consider the following example.

::: Example 5
If we formally evaluate the integral

$$\int_{-1}^{1} \frac{\dd{x}}{x^2}$$

as

$$\bigl[-x^{-1}\bigr]_{-1}^{1}=-1-1=-2$$

we get a negative number, which is clearly wrong since the integrand $1/x^2$ is always positive. The problem is that the integrand diverges at $x=0$ and is therefore not continuous on $[-1,1]$. The hypothesis of [Theorem 4](#thm4){: data-lid="epnbq" } fails, so the theorem does not apply, and in fact this integral diverges.
:::

When the limits of integration depend on a variable, we can combine [Theorem 1](#thm1){: data-lid="sd06j" } with [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="pg7nd" }. For example, if the upper limit is a function $g(x)$, setting $F(u)=\int_a^u f$ gives $\int_a^{g(x)} f=F(g(x))$, which is a composite function. Since $F'(u)=f(u)$, we have

$$\frac{d}{\dd{x}}\int_a^{g(x)} f(t)\dd{t}=f(g(x))g'(x)$$

If both limits are variable, we can split the interval in two and apply this to each part, which gives the following result.

::: Proposition 6 (Leibniz rule)
If $f$ is continuous on an interval $I$, and $g, h$ are differentiable functions taking values in $I$, then

$$\frac{d}{\dd{x}}\int_{h(x)}^{g(x)} f(t)\dd{t}=f(g(x))g'(x)-f(h(x))h'(x)$$
:::

## Term-by-Term Integration of Power Series

Integration also works well with power series. The proof of the next proposition requires some analysis, so we simply accept it as a fact.

::: Proposition 7 (Term-by-term integration of power series)
If $f(x)=\sum_{n=0}^\infty c_n x^n$ has radius of convergence $R>0$, then for $\lvert x\rvert<R$,

$$\int_0^x f(t)\dd{t}=\sum_{n=0}^\infty \frac{c_n}{n+1} x^{n+1}$$

and this series also has radius of convergence $R$.
:::

We can now see how to treat the function $e^{-x^2}$ from [Example 3](#ex3){: data-lid="054bj" }.

::: Example 8
Let us return to the error function in [Example 3](#ex3){: data-lid="cya3g" }. The power series of the exponential function gives

$$e^{-t^2}=\sum_{n=0}^\infty \frac{(-1)^n}{n!}t^{2n}$$

with radius of convergence $\infty$. Integrating term by term using [Proposition 7](#prop7){: data-lid="z3dz8" }, we get

$$\int_0^x e^{-t^2}\dd{t}=\sum_{n=0}^\infty \frac{(-1)^n}{n!(2n+1)}x^{2n+1}$$

and hence

$$\erf(x)=\frac{2}{\sqrt{\pi}}\sum_{n=0}^\infty \frac{(-1)^n}{n!(2n+1)}x^{2n+1}$$

The antiderivative still cannot be written as an elementary function, but we can write it explicitly as a power series in this way.

Similarly, integrating $1/(1+x^2)$ and $1/(1+x)$ term by term yields, within their respective radii of convergence,

$$\arctan x=\sum_{n=0}^\infty \frac{(-1)^n}{2n+1} x^{2n+1}$$

and

$$\ln(1+x)=\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n$$
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
