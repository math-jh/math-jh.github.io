---
title: "Improper Integrals"
description: "We define improper integrals, where the interval is infinite or the integrand diverges, as limits, and test their convergence using p-integrals, the comparison and limit comparison tests, and absolute convergence. We define the gamma function as a convergent improper integral."
excerpt: "Improper integrals over infinite intervals, singular integrals, the comparison test, absolute convergence, and the gamma function"

categories: [Math / Calculus]
permalink: /en/math/calculus/improper_integrals
sidebar: 
    nav: "calculus-en"

date: 2026-06-26
weight: 12
translated_at: 2026-12-09T23:19:19+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-11T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The integrals we have considered so far were defined for functions with finite values on finite intervals. Often, however, we also want to talk about the area when the interval extends to infinity or the integrand becomes infinitely large at a point. In this post, we define such integrals as limits of integrals over finite intervals.

## Definition of Improper Integrals

We begin with the following definition.

::: Definition 1
If $f$ is integrable on $[a, t]$ for every $t>a$, we define the *improper integral* over the infinite interval by

$$\int_a^{\infty} f(x) \dd{x}=\lim_{t \rightarrow \infty}\int_a^t f(x) \dd{x}$$

and say that it *converges* if this limit exists and is finite. Similarly, if $f$ is integrable on $[t,b]$ for every $t<b$, we say that the improper integral

$$\int_{-\infty}^b f(x)\dd{x}=\lim_{t \rightarrow -\infty}\int_t^b f(x) \dd{x}$$

converges if this limit exists and is finite. If for some $c$ the two improper integrals

$$\int_{-\infty}^c f(x) \dd{x},\qquad \int_c^{\infty} f(x) \dd{x}$$

both converge, we write their sum

$$\int_{-\infty}^c f(x) \dd{x}+\int_c^{\infty} f(x) \dd{x}$$

simply as

$$\int_{-\infty}^{\infty} f(x) \dd{x}$$
:::

The definitions of the two improper integrals

$$\int_a^\infty f(x)\dd{x},\qquad \int_{-\infty}^b f(x)\dd{x}$$

are fairly clear. The case that needs some care is the one where both limits of integration are infinite. First, we must check that the value of this integral, if defined, does not depend on the choice of the splitting point $c$. If we choose another point $c'$, then

$$\begin{aligned}\int_{-\infty}^c f(x)\dd{x}+\int_c^\infty f(x)\dd{x}&=\lim_{s\rightarrow-\infty}\int_s^c f(x)\dd{x}+\lim_{t\rightarrow \infty}\int_c^t f(x)\dd{x}\\&=\lim_{s\rightarrow-\infty}\left(\int_s^c f(x)\dd{x}+\int_c^{c'} f(x)\dd{x}\right)+\lim_{t\rightarrow \infty}\left(\int_c^t f(x)\dd{x}-\int_c^{c'} f(x)\dd{x}\right)\\&=\lim_{s\rightarrow-\infty}\int_s^{c'} f(x)\dd{x}+\lim_{t\rightarrow \infty}\int_{c'}^t f(x)\dd{x}\\&=\int_{-\infty}^{c'} f(x)\dd{x}+\int_{c'}^\infty f(x)\dd{x}\end{aligned}$$

so the value is indeed the same. Note that the two limits are taken *independently*. For example, if we define the sign function by

$$\sgn(x)=\begin{cases}1&\text{if $x>0$}\\0&\text{if $x=0$}\\-1&\text{if $x<0$}\end{cases}$$

then the integral of this function from $-t$ to $t$ is $0$ for every fixed $t>0$, and hence

$$\lim_{t\rightarrow\infty}\int_{-t}^t \sgn(x)\dd{x}=0$$

Under the definition above, however, the improper integral of $\sgn$ is not defined. This restriction is essential: had we integrated from $-t$ to $2t$ instead and let $t\rightarrow\infty$, the limit would have diverged.

In a similar way, we define the integral of a function that diverges at a point as a limit.

::: Definition 2
If $f$ is unbounded near $c$ but integrable on $[a, t]$ for every $a \leq t<c$, we define the *singular integral* by

$$\int_a^c f(x) \dd{x}=\lim_{t \rightarrow c^-}\int_a^t f(x) \dd{x}$$

and say that it *converges* if this limit exists and is finite. Similarly, if $f$ is unbounded near $c$ but integrable on $[t, b]$ for every $c<t \leq b$, we define the singular integral by

$$\int_c^b f(x) \dd{x}=\lim_{t \rightarrow c^+}\int_t^b f(x) \dd{x}$$

and define convergence in the same way. If $f$ is unbounded near an interior point $c$ of $[a,b]$, we define the singular integral by

$$\int_a^b f(x)\dd{x}=\lim_{t\rightarrow c^-}\int_a^t f(x)\dd{x}+\lim_{s\rightarrow c^+} \int_s^b f(x)\dd{x}$$

when both limits on the right-hand side converge.
:::

When $c$ lies in the interior of the interval, there is the same subtlety as in [Definition 1](#def1){: data-lid="bof2y" }. For instance, neither limit in

$$\lim_{t\rightarrow 0^-}\int_{-1}^t \frac{\dd{x}}{x}+\lim_{s\rightarrow 0^+}\int_s^1\frac{\dd{x}}{x}$$

exists, but if we had combined them as

$$\lim_{t\rightarrow 0^+}\left(\int_{-1}^{-t} \frac{\dd{x}}{x}+\int_t^1\frac{\dd{x}}{x}\right)$$

we would have run into the problem that the value becomes $0$.

## Convergence Tests for Improper Integrals

Many improper integrals are difficult to compute directly because no antiderivative can be found explicitly. If we only want to know whether the integral converges, however, we can compare the integrand with a function that is easier to handle. When the integrand is nonnegative, the integral increases monotonically with the interval of integration, so a comparison test holds just as for series.

::: Proposition 3 (Comparison test)
Let $f, g$ be functions that are integrable on $[a,t]$ for every $t>a$, and suppose that $0 \leq f(x) \leq g(x)$ for $x \geq a$. If $\int_a^\infty g(x) \dd{x}$ converges, then $\int_a^\infty f(x) \dd{x}$ also converges, and if $\int_a^\infty f(x) \dd{x}$ diverges, then $\int_a^\infty g(x) \dd{x}$ also diverges.
:::

::: Proof
Since $f \geq 0$, the function $F(t)=\int_a^t f(x) \dd{x}$ is increasing in $t$, and by the third part of [§Integration, ⁋Proposition 13](/en/math/calculus/integration#prop13){: data-lid="uz0b9" },

$$F(t) \leq \int_a^t g(x) \dd{x} \leq \int_a^\infty g(x) \dd{x}$$

Just as in [§Limits of Sequences, ⁋Proposition 7](/en/math/calculus/sequences#prop7){: data-lid="502ov" }, an increasing function that is bounded above has a limit as $t \rightarrow \infty$, so $\int_a^\infty f(x) \dd{x}$ converges. The second claim is the contrapositive.
:::

When it is hard to establish the inequality $0 \leq f \leq g$ directly, we can use the limit comparison test, just as for series. If $f(x)>0, g(x)>0$ and the ratio $f(x)/g(x)$ converges to a finite nonzero value, then by the same argument as in [§Infinite Series, ⁋Proposition 7](/en/math/calculus/series#prop7){: data-lid="hpcql" }, the two integrals either both converge or both diverge. It is therefore enough to know which function the integrand behaves like as $x \rightarrow \infty$.

If the integrand changes sign, we can take its absolute value and work with a nonnegative integrand instead.

::: Proposition 4 (Absolute convergence)
If $f$ is integrable on $[a, t]$ for every $t>a$, and $\int_a^\infty \lvert f(x)\rvert \dd{x}$ converges, then $\int_a^\infty f(x) \dd{x}$ also converges.
:::
::: Proof
Since $0 \leq f+\lvert f\rvert \leq 2\lvert f\rvert$, it follows from [Proposition 3](#prop3){: data-lid="xdge1" } that $\int_a^\infty (f(x)+\lvert f(x)\rvert) \dd{x}$ converges. Hence $\int_a^\infty f(x) \dd{x}=\int_a^\infty (f(x)+\lvert f(x)\rvert) \dd{x}-\int_a^\infty \lvert f(x)\rvert \dd{x}$ also converges.
:::

The converse (naturally) does not hold. The integral $\int_0^\infty (\sin x)/x \dd{x}$ converges but $\int_0^\infty \lvert \sin x/x\rvert \dd{x}$ diverges, so the former is *conditionally convergent*, in analogy with conditional convergence of series.

We stated these two tests for integrals over infinite intervals, but after a substitution they apply equally well to singular integrals that diverge at an endpoint. Suppose that $f$ has a singularity at the left endpoint $c$ in $\int_c^b f(x) \dd{x}$. If we set $u=1/(x-c)$, then $x \rightarrow c^+$ corresponds to $u \rightarrow \infty$, and once the orientation of the interval is taken into account, we get

$$\int_c^b f(x) \dd{x}=\int_{1/(b-c)}^\infty \frac{f(c+1/u)}{u^2} \dd{u}$$

which is an integral over an infinite interval. The factor $u^{-2}>0$ preserves inequalities and absolute values, so [Proposition 3](#prop3){: data-lid="2czby" } and [Proposition 4](#prop4){: data-lid="dvtce" } carry over to singular integrals as they stand.

To use these tests in practice, we need standard functions to compare with, and these are almost always power functions or the exponential function $e^{-x}$. Of these, the integrals of power functions exhibit an (almost) sharp boundary between convergence and divergence.

::: Example 5 (p-integrals)
For improper integrals of powers, the boundary behaves in exactly opposite ways on an infinite interval and at a singularity. The integral $\int_1^{\infty} x^{-p} \dd{x}$ over an infinite interval converges for $p>1$ and diverges for $p \leq 1$, whereas $\int_0^1 x^{-p} \dd{x}$, which contains a singularity, converges for $p<1$ and diverges for $p \geq 1$. Both follow from the same antiderivative. For $p \neq 1$, we have

$$\int_1^t x^{-p} \dd{x}=\frac{t^{1-p}-1}{1-p}, \qquad \int_t^1 x^{-p} \dd{x}=\frac{1-t^{1-p}}{1-p}$$

For the improper integral on the left, $t^{1-p}$ tends to $0$ as $t \rightarrow \infty$ when $p>1$, and for the singular integral on the right, $t^{1-p}$ tends to $0$ as $t \rightarrow 0^+$ when $p<1$, so the integrals are finite in these cases. Their values are

$$\int_1^\infty x^{-p} \dd{x}=\frac{1}{p-1} \quad (p>1), \qquad \int_0^1 x^{-p} \dd{x}=\frac{1}{1-p} \quad (p<1)$$

When $p=1$, the antiderivative is $\ln x$, so $\int_1^t x^{-1}\dd{x}=\ln t$ and $\int_t^1 x^{-1}\dd{x}=-\ln t$ diverge as $t\rightarrow\infty$ and $t\rightarrow 0^+$, respectively. Intuitively, on an infinite interval a larger $p$ means faster decay, which helps convergence, whereas near the singularity a larger $p$ means faster growth, which leads to divergence. This can be seen clearly in the following figure, which shows the graph of $x^{-p}$ for varying $p$ together with the reference curve $1/x$.

{% interactive Math/Calculus/Improper_Integrals-1 width="24em" alt="Convergence and divergence of the two p-integrals as a function of p" %}
:::

The boundary $p=1$ is somewhat subtle, however. Substitution works for improper integrals as well, so setting $u=\ln x$ gives

$$\int_2^\infty \frac{\dd{x}}{x(\ln x)^p}=\int_{\ln 2}^\infty u^{-p} \dd{u}$$

which converges when $p>1$. That is, the integral of $1/x$ itself, the case $p=1$, diverges, but including a logarithm raised to a power greater than one brings us back to the convergent side. In other words, $p=1$ is the exact boundary as far as powers alone are concerned, but logarithmic factors divide it more finely. This is why we said earlier that the boundary is *almost* sharp.

::: Example 6 (Convergence of the Gaussian integral)
Consider the improper integral

$$\int_{-\infty}^{\infty} e^{-x^2} \dd{x}$$

of the function $e^{-x^2}$ seen in [§Fundamental Theorem of Calculus, ⁋Example 3](/en/math/calculus/fundamental_theorem_of_calculus#ex3){: data-lid="r9b91" }. The comparison test easily settles whether it converges. For $x \geq 1$, we have $x^2 \geq x$, and hence $0 < e^{-x^2} \leq e^{-x}$. Since

$$\int_1^\infty e^{-x} \dd{x}=\lim_{t\rightarrow\infty}\bigl[-e^{-x}\bigr]_1^t=e^{-1}$$

converges, so does $\int_1^\infty e^{-x^2} \dd{x}$ by [Proposition 3](#prop3){: data-lid="fz5hb" }. The integral $\int_0^1 e^{-x^2} \dd{x}$ over the finite interval $[0,1]$ is also finite, so $\int_0^\infty e^{-x^2} \dd{x}$ converges. Since $e^{-x^2}$ takes the same value at $x$ and $-x$, the integral $\int_{-\infty}^0 e^{-x^2} \dd{x}$ converges as well. Therefore, by [Definition 1](#def1){: data-lid="trsvw" }, $\int_{-\infty}^{\infty} e^{-x^2} \dd{x}$ converges.
:::

Convergent improper integrals can also be used to define new functions.

::: Example 7 (Gamma function)
The improper integral defining the function

$$\Gamma(s)=\int_0^\infty x^{s-1}e^{-x} \dd{x}$$

converges for $s>0$. Near $0$, we have $\int_0^1 x^{s-1}e^{-x}\dd{x} \leq \int_0^1 x^{s-1}\dd{x}$, and the right-hand side converges for $s>0$ ([Example 5](#ex5){: data-lid="oxlfh" }). Near $\infty$, the factor $e^{-x}$ dominates any power. Integration by parts gives

$$\Gamma(s+1)=\bigl[-x^s e^{-x}\bigr]_0^\infty+s\int_0^\infty x^{s-1}e^{-x} \dd{x}=s \Gamma(s)$$

and since $\Gamma(1)=\int_0^\infty e^{-x} \dd{x}=1$, we obtain $\Gamma(n)=(n-1)!$. In other words, the gamma function extends the factorial to the positive real numbers.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
