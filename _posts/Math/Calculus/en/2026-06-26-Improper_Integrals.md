---
title: "Improper Integrals"
description: "Improper integrals over infinite intervals or with unbounded integrands are defined as limits, and their convergence is tested using p-integrals, comparison and limit comparison tests, and absolute convergence. The gamma function is then defined through a convergent improper integral."
excerpt: "Infinite-interval improper integrals, singular integrals, comparison tests, absolute convergence, gamma function"

categories: [Math / Calculus]
permalink: /en/math/calculus/improper_integrals
sidebar: 
    nav: "calculus-en"

date: 2026-06-26
weight: 12
translated_at: 2026-12-01T19:18:21+00:00
translation_source: antigravity-gemini-3.8-flash-high
---
The integrals we have considered so far were defined for bounded functions on finite intervals. However, we often want to discuss area even when the interval extends to infinity or the integrand grows without bound at a point. In this post, we define such integrals as limits of integrals over finite intervals.

## Definition of Improper Integrals

First, we make the following definition.

::: Definition 1
When $f$ is integrable for every $t > a$ on $[a, t]$, we define the *improper integral* over an infinite interval by

$$\int_a^{\infty} f(x) \dd{x} = \lim_{t \rightarrow \infty}\int_a^t f(x) \dd{x}$$

and if this limit exists as a finite value, we say that the improper integral *converges*. Similarly, if $f$ is integrable for every $t<b$ on $[t,b]$, and the expression

$$\int_{-\infty}^b f(x)\dd{x}=\lim_{t \rightarrow -\infty}\int_t^b f(x) \dd{x}$$

exists as a finite value, we say that the improper integral converges. If for some $c$ both improper integrals

$$\int_{-\infty}^c f(x) \dd{x},\qquad \int_c^{\infty} f(x) \dd{x}$$

converge individually, we denote their sum

$$\int_{-\infty}^c f(x) \dd{x} + \int_c^{\infty} f(x) \dd{x}$$

concisely by

$$\int_{-\infty}^{\infty} f(x) \dd{x}$$
:::

In the definition above, the definitions of the two improper integrals

$$\int_a^\infty f(x)\dd{x},\qquad \int_{-\infty}^b f(x)\dd{x}$$

are relatively clear. The part that may seem somewhat subtle is the improper integral where both endpoints are infinite; first, we can see that whenever this integral is defined, its value does not depend on the choice of the splitting point $c$. Indeed, even if we choose another point $c'$, we obtain

$$\begin{aligned}\int_{-\infty}^c f(x)\dd{x}+\int_c^\infty f(x)\dd{x}&=\lim_{s\rightarrow-\infty}\int_s^c f(x)\dd{x}+\lim_{t\rightarrow \infty}\int_c^t f(x)\dd{x}\\&=\lim_{s\rightarrow-\infty}\left(\int_s^c f(x)\dd{x}+\int_c^{c'} f(x)\dd{x}\right)+\lim_{t\rightarrow \infty}\left(\int_c^t f(x)\dd{x}-\int_c^{c'} f(x)\dd{x}\right)\\&=\lim_{s\rightarrow-\infty}\int_s^{c'} f(x)\dd{x}+\lim_{t\rightarrow \infty}\int_{c'}^t f(x)\dd{x}\\&=\int_{-\infty}^{c'} f(x)\dd{x}+\int_{c'}^\infty f(x)\dd{x}\end{aligned}$$

so the value is the same. What deserves greater attention is that the two limits are taken *independently*. For example, if we define the sign function by

$$\sgn(x)=\begin{cases}1&\text{if $x>0$}\\0&\text{if $x=0$}\\-1&\text{if $x<0$}\end{cases}$$

then for any fixed $t>0$, the integral of this function from $-t$ to $t$ is $0$, and hence

$$\lim_{t\rightarrow\infty}\int_{-t}^t \sgn(x)\dd{x}=0$$

yet according to the definition above, the improper integral of $\sgn$ is not defined. This restriction is essential, because if we instead took the interval of integration from $-t$ to $2t$ and let $t\rightarrow\infty$, the limit would diverge.

Similarly, we also define the integral of a function that diverges at a point as a limit.

::: Definition 2
When $f$ is unbounded near $c$ but is integrable for every $a \leq t < c$ on $[a, t]$, we define the *singular integral* by

$$\int_a^c f(x) \dd{x} = \lim_{t \rightarrow c^-}\int_a^t f(x) \dd{x}$$

Similarly, if $f$ is unbounded near $c$ but is integrable for every $c < t \leq b$ on $[t, b]$, we define its singular integral by

$$\int_c^b f(x) \dd{x} = \lim_{t \rightarrow c^+}\int_t^b f(x) \dd{x}$$

If inside $[a,b]$ there is a point $c$ near which $f$ is unbounded, we define this singular integral by

$$\int_a^b f(x)\dd{x}=\lim_{t\rightarrow c^-}\int_a^t f(x)\dd{x}+\lim_{s\rightarrow c^+} \int_s^b f(x)\dd{x}$$
:::

Again, when $c$ lies in the interior of the interval, the same subtlety as in [Definition 1](#def1){: data-lid="bof2y" } above remains. For instance, neither limit in

$$\lim_{t\rightarrow 0^-}\int_{-1}^t \frac{\dd{x}}{x}+\lim_{s\rightarrow 0^+}\int_s^1\frac{\dd{x}}{x}$$

is defined individually, whereas if we had grouped them together as

$$\lim_{t\rightarrow 0^+}\left(\int_{-1}^{-t} \frac{\dd{x}}{x}+\int_t^1\frac{\dd{x}}{x}\right)$$

we would run into the problem that this limit evaluates to $0$.

## Convergence Tests for Improper Integrals

For many improper integrals, an antiderivative cannot be found explicitly, making it difficult to compute their values directly. However, if we only want to determine convergence, we can do so by comparing the integrand with a more tractable function. When the integrand is nonnegative, the value of the integral increases monotonically with the interval of integration, so a comparison test analogous to that for series holds.

::: Proposition 3 (Comparison test)
Suppose $f$ is integrable for every $t>a$ on the interval $[a,t]$, and that for $x \geq a$ we have $0 \leq f(x) \leq g(x)$. If $\int_a^\infty g(x) \dd{x}$ converges, then $\int_a^\infty f(x) \dd{x}$ also converges; if $\int_a^\infty f(x) \dd{x}$ diverges, then $\int_a^\infty g(x) \dd{x}$ also diverges.
:::

::: Proof
The function $F(t) = \int_a^t f(x) \dd{x}$, since $f \geq 0$, is increasing in $t$, and by the monotonicity in [§Integration, ⁋Proposition 11](/en/math/calculus/integration#prop11){: data-lid="uz0b9" }, it is bounded above by

$$F(t) \leq \int_a^t g(x) \dd{x} \leq \int_a^\infty g(x) \dd{x}$$

Since an increasing function that is bounded above has a limit as $t \rightarrow \infty$, the integral $\int_a^\infty f(x) \dd{x}$ converges. The second assertion is the contrapositive.
:::

When it is difficult to establish the inequality $0 \leq f \leq g$ directly, we use limit comparison as in the case of series. That is, if two positive functions satisfy $f(x)/g(x) \rightarrow c$ ($0 < c < \infty$), then by the same argument as in [§Infinite Series, ⁋Proposition 7](/en/math/calculus/series#prop7){: data-lid="hpcql" }, the two integrals either both converge or both diverge; thus it suffices to know what function the integrand behaves like as $x \rightarrow \infty$.

When the integrand changes sign, we reduce to the nonnegative case by taking its absolute value.

::: Proposition 4 (Absolute convergence)
If $f$ is, for every $t > a$, integrable on $[a, t]$, and $\int_a^\infty \lvert f(x)\rvert \dd{x}$ converges, then $\int_a^\infty f(x) \dd{x}$ also converges.
:::

::: Proof
Since $0 \leq f + \lvert f\rvert \leq 2\lvert f\rvert$, it follows from [Proposition 3](#prop3){: data-lid="xdge1" } that $\int_a^\infty (f(x) + \lvert f(x)\rvert) \dd{x}$ converges, and hence $\int_a^\infty f(x) \dd{x} = \int_a^\infty (f(x) + \lvert f(x)\rvert) \dd{x} - \int_a^\infty \lvert f(x)\rvert \dd{x}$ also converges.
:::

The converse does not hold. The integral $\int_0^\infty \frac{\sin x}{x} \dd{x}$ converges whereas $\int_0^\infty \lvert \sin x/x\rvert \dd{x}$ diverges, so it is *conditionally convergent*, analogous to the conditional convergence of series.

Although the two tests above are stated for integrals over infinite intervals, a change of variables transfers them verbatim to singular integrals that diverge at an endpoint. If $f$ is singular at the left endpoint $c$ of $\int_c^b f(x) \dd{x}$, then letting $u = 1/(x - c)$ sends $x \rightarrow c^+$ to $u \rightarrow \infty$, and adjusting the orientation of the interval of integration transforms it into

$$\int_c^b f(x) \dd{x} = \int_{1/(b-c)}^\infty \frac{f(c + 1/u)}{u^2} \dd{u}$$

an integral over an infinite interval. Since the factor $u^{-2} > 0$ preserves inequalities and absolute values, [Proposition 3](#prop3){: data-lid="2czby" } and [Proposition 4](#prop4){: data-lid="dvtce" } remain valid as convergence tests for singular integrals.

For these tests to be useful in practice, we need standard comparison functions, a role almost always played by power functions or the exponential function $e^{-x}$. Among these, the integrals of power functions exhibit an (almost) sharp boundary separating convergence from divergence.

::: Example 5 (p-integral)
Improper integrals of power functions exhibit exact opposite thresholds on infinite intervals and at singularities. On an infinite interval, $\int_1^{\infty} x^{-p} \dd{x}$ converges for $p > 1$ and diverges for $p \leq 1$, whereas $\int_0^1 x^{-p} \dd{x}$, which contains a singularity, conversely converges for $p < 1$ and diverges for $p \geq 1$. Both computations come from the same antiderivative: for $p \neq 1$,

$$\int_1^t x^{-p} \dd{x} = \frac{t^{1-p} - 1}{1 - p}, \qquad \int_t^1 x^{-p} \dd{x} = \frac{1 - t^{1-p}}{1 - p}$$

so for the improper integral on the left, as $t \rightarrow \infty$ with $p > 1$, the term $t^{1-p}$ tends to $0$, while for the singular integral on the right, as $t \rightarrow 0^+$ with $p < 1$, the term $t^{1-p}$ converges to $0$, making the integral finite. In each case, the value of the convergent integral is

$$\int_1^\infty x^{-p} \dd{x} = \frac{1}{p - 1} \quad (p > 1), \qquad \int_0^1 x^{-p} \dd{x} = \frac{1}{1 - p} \quad (p < 1)$$

respectively. Intuitively, on an infinite interval a larger $p$ gives faster decay and helps convergence, whereas near the singularity a larger $p$ causes faster growth and leads to divergence; this can be seen clearly in the following figure plotting $1/x$ and $1/x^2$.

{% diagram Math/Calculus/Improper_Integrals-1.svg width="12.69em" alt="Graphs of 1/x and 1/x²" %}
:::

This threshold $p = 1$, however, is somewhat subtle. Since integration by substitution carries over to improper integrals, setting $u = \ln x$ gives

$$\int_2^\infty \frac{\dd{x}}{x(\ln x)^p} = \int_{\ln 2}^\infty u^{-p} \dd{u}$$

which converges for $p > 1$. That is, although $p = 1$ gives $1/x$, which itself diverges, attaching a logarithmic factor raised to any power greater than one shifts the behavior back to convergence. In other words, among powers alone, $p = 1$ is the exact boundary, but inserting logarithmic factors refines the dividing line further; this is why we described the boundary above as *almost* sharp.

Meanwhile, convergent improper integrals are also used to define new functions.

::: Example 6 (Gamma function)
The function defined by the improper integral

$$\Gamma(s) = \int_0^\infty x^{s-1}e^{-x} \dd{x}$$

converges for $s > 0$. Indeed, near $0$ the singular integral of $x^{s-1}$ converges for $s > 0$ ([Example 5](#ex5){: data-lid="oxlfh" }), while near $\infty$ the factor $e^{-x}$ dominates any power. Integrating by parts yields

$$\Gamma(s+1) = \bigl[-x^s e^{-x}\bigr]_0^\infty + s\int_0^\infty x^{s-1}e^{-x} \dd{x} = s \Gamma(s)$$

and since $\Gamma(1) = \int_0^\infty e^{-x} \dd{x} = 1$, we obtain $\Gamma(n) = (n-1)!$. Thus the gamma function extends the factorial to the real numbers.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
