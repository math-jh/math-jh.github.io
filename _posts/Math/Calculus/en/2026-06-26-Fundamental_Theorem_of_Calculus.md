---
title: "Fundamental Theorem of Calculus"
description: "This post proves the Fundamental Theorem of Calculus in two forms, establishing that differentiation and integration are inverse operations. It shows that an integral with a variable upper limit is an antiderivative, and covers the evaluation theorem for computing definite integrals as differences of antiderivatives along with termwise integration of power series."
excerpt: "Fundamental theorem, antiderivative existence, Leibniz rule, and termwise power series integration"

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
In the preceding posts, we defined two different kinds of integrals: the indefinite integral and the definite integral. The indefinite integral derives its meaning from being the reverse process of differentiation, whereas the definite integral has an intrinsic geometric meaning as the area under a curve. The Fundamental Theorem of Calculus asserts that, in a suitable sense, these two are completely identical processes; in a way, this theorem can be seen as the beginning of calculus as a discipline.

## Fundamental Theorem of Calculus

Since the indefinite integral is by definition the reverse process of differentiation, what is meaningful in the assertion above is that the definite integral actually yields a result analogous to reversing differentiation. However, because a definite integral ultimately produces a value, its output is not a function. To formulate a proper statement, we must let the upper limit of the definite integral vary and consider the function

$$\int_a^x f(t)\dd{t}$$

where $t$ is simply a dummy variable introduced to avoid confusion with $x$, which already appears in the upper limit.

::: Theorem 1 (Fundamental Theorem of Calculus)
If $f$ is continuous on $[a,b]$ and we define $F(x)=\int_a^x f(t)\dd{t}$, then $F$ is differentiable on $[a,b]$ and for all $x$,

$$F'(x)=f(x)$$

holds. Here, differentiability at the endpoints $a, b$ refers to the right-hand and left-hand derivatives of [§Differentiation and Derivatives, ⁋Definition 7](/en/math/calculus/derivatives#def7){: data-lid="jmcp1" }.
:::

::: Proof
By the second part of [§Integration, ⁋Proposition 13](/en/math/calculus/integration#prop13){: data-lid="x9zzm" }, for $h>0$, we have

$$F(x+h)-F(x)=\int_a^{x+h} f-\int_a^x f=\int_x^{x+h} f(t)\dd{t}$$

Then, since $f$ is continuous on $[x, x+h]$, by [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="glzzv" } it attains a minimum $m_h$ and a maximum $M_h$ on that interval, and by the third part of [§Integration, ⁋Proposition 13](/en/math/calculus/integration#prop13){: data-lid="tug1a" },

$$m_h \leq \frac{F(x+h)-F(x)}{h} \leq M_h$$

holds.

{% diagram Math/Calculus/Fundamental_Theorem_of_Calculus-1.svg width="27.72em" alt="Bounding the area of a strip between two rectangles" %}

Now as $h \rightarrow 0$, the interval $[x, x+h]$ shrinks to the single point $x$, and by the continuity of $f$, we have $m_h, M_h \rightarrow f(x)$; hence by [§Limits of Functions, ⁋Proposition 8](/en/math/calculus/functions_and_limits#prop8){: data-lid="uw3oh" }, the average rate of change converges to $f(x)$. The proof for the case $h<0$ can be completed in a similar manner.
:::

This theorem is a rigorous expression of the intuition that *the rate at which area accumulates is the height itself*. That is, for the function $F(x)$ defined by an integral, its rate of increase $F'(x)$ at a point is precisely the value $f(x)$ of the integrand at that point.

{% interactive Math/Calculus/Fundamental_Theorem_of_Calculus-2 width="36em" alt="Accumulating area F and its slope f" %}

::: Corollary 2
Every function continuous on $[a,b]$ has an antiderivative. Specifically, $F(x)=\int_a^x f(t)\dd{t}$ is one such antiderivative.
:::

The function $F(x)$ defined above can be thought of as fixing the constant of integration $C$ to a single value, specifically choosing the constant of integration so that $F(a)=0$.

On the other hand, the corollary above is a different matter from saying that the integral of an arbitrary function can be expressed in terms of elementary functions; it says only that $\int_a^x f(t)\dd{t}$, defined by the formula above, is *in itself* an antiderivative of $f$. For instance, consider the following example.

::: Example 3 (Derivatives of special functions)
The *error function* is defined by

$$\erf(x)=\frac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\dd{t}$$

Since no antiderivative of $e^{-t^2}$ can be written in terms of elementary functions, this integral has no closed form. ([Wikipedia, Nonelementary antiderivative](https://en.wikipedia.org/wiki/Nonelementary_antiderivative)) Nevertheless, by [Theorem 1](#thm1){: data-lid="adlov" }, $\erf$ is differentiable and

$$\erf'(x)=\frac{2}{\sqrt{\pi}}e^{-x^2}$$

Similarly, for the *logarithmic integral* $\mathrm{Li}(x)=\int_2^x \dd{t}/\ln t$, its derivative for $x>1$ follows immediately as $\mathrm{Li}'(x)=1/\ln x$. In this way, functions defined by integrals become objects of calculus in their own right.
:::

A slightly more developed form of this representation will be introduced again after we examine the integration of power series in [Proposition 7](#prop7){: data-lid="lqmnw" }.

Meanwhile, combining [Theorem 1](#thm1){: data-lid="n0gpw" } with the fact that the only functions with derivative $0$ are constant functions yields a powerful tool for computing definite integrals as differences of antiderivative values.

::: Theorem 4
If $f$ is continuous on $[a,b]$ and $G$ is any antiderivative of $f$, then

$$\int_a^b f(x)\dd{x}=G(b)-G(a)$$
:::

::: Proof
If we set $F(x)=\int_a^x f$, then by [Theorem 1](#thm1){: data-lid="ilegl" }, $F$ is also an antiderivative of $f$. Since two antiderivatives differ only by a constant ([§Mean Value Theorem, ⁋Corollary 5](/en/math/calculus/mean_value_theorem#cor5){: data-lid="zn57a" }), we have $F=G+C$ for some constant $C$. Since $F(a)=\int_a^a f=0$, we have $C=-G(a)$, and therefore

$$\int_a^b f=F(b)=G(b)+C=G(b)-G(a)$$
:::

One commonly writes $G(b)-G(a)$ as $\bigl[G(x)\bigr]_a^b$. Thanks to this theorem, evaluating a definite integral reduces not to taking the limit of Riemann sums, but to finding an antiderivative. For example, $\int_0^1 x^2\dd{x}=\bigl[x^3/3\bigr]_0^1=1/3$ agrees with the value laboriously obtained via Riemann sums in [§Integration](/en/math/calculus/integration){: data-lid="uh4ol" }, yet here it is obtained by a completely different calculation: evaluating an antiderivative at both endpoints.

Caution is needed when the integrand is undefined or discontinuous on the interval of integration. Consider the following example.

::: Example 5
For the integral

$$\int_{-1}^{1} \frac{\dd{x}}{x^2}$$

formally evaluating

$$\bigl[-x^{-1}\bigr]_{-1}^{1}=-1-1=-2$$

yields a negative number, which is clearly wrong since the integrand $1/x^2$ is always positive. The reason this is wrong is that the integrand diverges at $x=0$ and is therefore not continuous on $[-1,1]$. Because the hypothesis of [Theorem 4](#thm4){: data-lid="epnbq" } fails, we cannot apply this theorem directly; in fact, this integral diverges.
:::

Meanwhile, when the upper and lower limits of integration involve a variable, we can combine [Theorem 1](#thm1){: data-lid="sd06j" } with [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="pg7nd" }. For example, if the upper limit is a function $g(x)$, setting $F(u)=\int_a^u f$ gives $\int_a^{g(x)} f=F(g(x))$, which we can view as a composite function; since $F'(u)=f(u)$, we have

$$\frac{d}{\dd{x}}\int_a^{g(x)} f(t)\dd{t}=f(g(x))g'(x)$$

If both the upper and lower limits are variable, we can split the integral into two intervals and apply this to each part, obtaining the following result.

::: Proposition 6 (Leibniz rule)
If $f$ is continuous on an interval $I$, and $g, h$ are differentiable functions taking values in $I$, then

$$\frac{d}{\dd{x}}\int_{h(x)}^{g(x)} f(t)\dd{t}=f(g(x))g'(x)-f(h(x))h'(x)$$
:::

## Term-by-Term Integration of Power Series

Integration also interacts nicely with power series. Because the proof of the next proposition requires knowledge of analysis, we simply accept it as a fact.

::: Proposition 7 (Term-by-term integration of power series)
If $f(x)=\sum_{n=0}^\infty c_n x^n$ has radius of convergence $R>0$, then for $\lvert x\rvert<R$,

$$\int_0^x f(t)\dd{t}=\sum_{n=0}^\infty \frac{c_n}{n+1} x^{n+1}$$

and this series also has radius of convergence $R$.
:::

Then we can see in what form $e^{-x^2}$, which we examined earlier in [Example 3](#ex3){: data-lid="054bj" }, is written.

::: Example 8
Let us return to the error function from [Example 3](#ex3){: data-lid="cya3g" }. From the power series of the exponential function, we have

$$e^{-t^2}=\sum_{n=0}^\infty \frac{(-1)^n}{n!}t^{2n}$$

and its radius of convergence is $\infty$. Now, integrating term by term using [Proposition 7](#prop7){: data-lid="z3dz8" } gives

$$\int_0^x e^{-t^2}\dd{t}=\sum_{n=0}^\infty \frac{(-1)^n}{n!(2n+1)}x^{2n+1}$$

and hence

$$\erf(x)=\frac{2}{\sqrt{\pi}}\sum_{n=0}^\infty \frac{(-1)^n}{n!(2n+1)}x^{2n+1}$$

That is, although the antiderivative still cannot be written as an elementary function, we can write it explicitly as a power series in this way.

In a similar manner, integrating $1/(1+x^2)$ and $1/(1+x)$ term by term yields, within their respective radii of convergence,

$$\arctan x=\sum_{n=0}^\infty \frac{(-1)^n}{2n+1} x^{2n+1}$$

and

$$\ln(1+x)=\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} x^n$$
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
