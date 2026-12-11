---
title: "Improper Integrals"
description: "Defines improper integrals over infinite intervals or with diverging integrands via limits, and determines convergence using p-integrals, the comparison test, limit comparison, and absolute convergence. Defines the gamma function as a convergent improper integral."
excerpt: "Infinite-interval improper integral definition, singular integrals, comparison test, absolute convergence, gamma function"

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
The integrals we have considered so far were defined for functions that take finite values on finite intervals. Often, however, we want to discuss the area even when the interval extends infinitely or the integrand grows infinitely large at a point. In this post, we define such integrals through limits of integrals over finite intervals.

## Definition of Improper Integrals

We begin with the following definition.

::: Definition 1
When $f$ is, for every $t>a$, integrable on $[a, t]$, we define the infinite-interval *improper integral* by

$$\int_a^{\infty} f(x) \dd{x}=\lim_{t \rightarrow \infty}\int_a^t f(x) \dd{x}$$

and say that the improper integral *converges* if this limit exists as a finite value. Similarly, if $f$ is, for every $t<b$, integrable on $[t,b]$, we say that the improper integral converges if the following expression

$$\int_{-\infty}^b f(x)\dd{x}=\lim_{t \rightarrow -\infty}\int_t^b f(x) \dd{x}$$

exists as a finite value. If, for some $c$, the two improper integrals

$$\int_{-\infty}^c f(x) \dd{x},\qquad \int_c^{\infty} f(x) \dd{x}$$

each converge, we write their sum

$$\int_{-\infty}^c f(x) \dd{x}+\int_c^{\infty} f(x) \dd{x}$$

as

$$\int_{-\infty}^{\infty} f(x) \dd{x}$$

for short.
:::

In the definition above, the definitions of the two improper integrals

$$\int_a^\infty f(x)\dd{x},\qquad \int_{-\infty}^b f(x)\dd{x}$$

are relatively clear. What may be somewhat ambiguous is the improper integral with both endpoints at infinity: first, we must verify that if this integral is defined, its value does not depend on the choice of the splitting point $c$. The proof of this follows from the fact that, even if we choose another $c'$,

$$\begin{aligned}\int_{-\infty}^c f(x)\dd{x}+\int_c^\infty f(x)\dd{x}&=\lim_{s\rightarrow-\infty}\int_s^c f(x)\dd{x}+\lim_{t\rightarrow \infty}\int_c^t f(x)\dd{x}\\&=\lim_{s\rightarrow-\infty}\left(\int_s^c f(x)\dd{x}+\int_c^{c'} f(x)\dd{x}\right)+\lim_{t\rightarrow \infty}\left(\int_c^t f(x)\dd{x}-\int_c^{c'} f(x)\dd{x}\right)\\&=\lim_{s\rightarrow-\infty}\int_s^{c'} f(x)\dd{x}+\lim_{t\rightarrow \infty}\int_{c'}^t f(x)\dd{x}\\&=\int_{-\infty}^{c'} f(x)\dd{x}+\int_{c'}^\infty f(x)\dd{x}\end{aligned}$$

holds. A point worth paying attention to here is that these two limits are taken *independently*. For example, if we define the sign function by

$$\sgn(x)=\begin{cases}1&\text{if $x>0$}\\0&\text{if $x=0$}\\-1&\text{if $x<0$}\end{cases}$$

then for a fixed $t>0$, integrating this function from $-t$ to $t$ yields $0$, and hence

$$\lim_{t\rightarrow\infty}\int_{-t}^t \sgn(x)\dd{x}=0$$

yet according to the definition above, the improper integral of $\sgn$ is not defined. For instance, had we taken the interval of integration from $-t$ to $2t$ and then taken the limit as $t\rightarrow\infty$, this limit would have diverged, so this restriction is essential.

Similarly, we also define the integral of a function that diverges at a point as a limit.

::: Definition 2
When $f$ is unbounded near $c$ but, for every $a \leq t<c$, is integrable on $[a, t]$, we define the *singular integral* by

$$\int_a^c f(x) \dd{x}=\lim_{t \rightarrow c^-}\int_a^t f(x) \dd{x}$$

and say that it *converges* if this limit exists as a finite value. Similarly, if $f$ is unbounded near $c$ but, for every $c<t \leq b$, is integrable on $[t, b]$, we define its singular integral by

$$\int_c^b f(x) \dd{x}=\lim_{t \rightarrow c^+}\int_t^b f(x) \dd{x}$$

and define convergence in the same way. If $[a,b]$ has an interior point $c$ near which $f$ is unbounded, then when both limits on the right-hand side converge individually, we define this singular integral by

$$\int_a^b f(x)\dd{x}=\lim_{t\rightarrow c^-}\int_a^t f(x)\dd{x}+\lim_{s\rightarrow c^+} \int_s^b f(x)\dd{x}$$
:::

Here too, when $c$ lies in the interior of the interval, the same subtlety as in [Definition 1](#def1){: data-lid="bof2y" } above remains. For instance, in

$$\lim_{t\rightarrow 0^-}\int_{-1}^t \frac{\dd{x}}{x}+\lim_{s\rightarrow 0^+}\int_s^1\frac{\dd{x}}{x}$$

neither limit is defined individually, whereas if we had combined them as

$$\lim_{t\rightarrow 0^+}\left(\int_{-1}^{-t} \frac{\dd{x}}{x}+\int_t^1\frac{\dd{x}}{x}\right)$$

we would have run into the problem of this value becoming $0$.

## Convergence Tests for Improper Integrals

For many improper integrals, an antiderivative cannot be found explicitly, making it difficult to compute their values directly. However, if we only wish to determine whether an integral converges, we can test this by comparison with a more tractable function. When the integrand is nonnegative, the value of the integral is monotonically increasing with respect to the interval of integration, so a comparison test analogous to that for series holds.

::: Proposition 3 (Comparison test)
Let $f, g$ be two functions such that for every $t>a$ they are integrable on the interval $[a,t]$, and for $x \geq a$ we have $0 \leq f(x) \leq g(x)$. If $\int_a^\infty g(x) \dd{x}$ converges, then $\int_a^\infty f(x) \dd{x}$ also converges, and if $\int_a^\infty f(x) \dd{x}$ diverges, then $\int_a^\infty g(x) \dd{x}$ also diverges.
:::

::: Proof
For $F(t)=\int_a^t f(x) \dd{x}$, since $f \geq 0$, it is increasing in $t$, and by the third assertion of [§Integration, ⁋Proposition 13](/en/math/calculus/integration#prop13){: data-lid="uz0b9" },

$$F(t) \leq \int_a^t g(x) \dd{x} \leq \int_a^\infty g(x) \dd{x}$$

holds. Now, just as in [§Limits of Sequences, ⁋Proposition 7](/en/math/calculus/sequences#prop7){: data-lid="502ov" }, an increasing function that is bounded above has a limit as $t \rightarrow \infty$, so $\int_a^\infty f(x) \dd{x}$ converges. The second assertion is the contrapositive.
:::

When it is difficult to establish the inequality $0 \leq f \leq g$ directly, we can use the limit comparison test just as for series. Namely, if for two functions satisfying $f(x)>0, g(x)>0$ the ratio $f(x)/g(x)$ converges to a finite value other than $0$, then by the same argument as in [§Infinite Series, ⁋Proposition 7](/en/math/calculus/series#prop7){: data-lid="hpcql" } the two integrals either both converge or both diverge; thus, it suffices to know what function the integrand behaves like as $x \rightarrow \infty$.

Meanwhile, for an integrand that changes sign, we can test it by taking its absolute value and working with a nonnegative integrand.

::: Proposition 4 (Absolute convergence)
If $f$ is, for every $t>a$, integrable on $[a, t]$, and $\int_a^\infty \lvert f(x)\rvert \dd{x}$ converges, then $\int_a^\infty f(x) \dd{x}$ also converges.
:::
::: Proof
Since $0 \leq f+\lvert f\rvert \leq 2\lvert f\rvert$, it follows from [Proposition 3](#prop3){: data-lid="xdge1" } that $\int_a^\infty (f(x)+\lvert f(x)\rvert) \dd{x}$ converges, and $\int_a^\infty f(x) \dd{x}=\int_a^\infty (f(x)+\lvert f(x)\rvert) \dd{x}-\int_a^\infty \lvert f(x)\rvert \dd{x}$ also converges.
:::

However, the converse (naturally) does not hold. The integral $\int_0^\infty (\sin x)/x \dd{x}$ converges while $\int_0^\infty \lvert \sin x/x\rvert \dd{x}$ diverges, so it is *conditionally convergent*, which corresponds to conditional convergence of series.

Although the two tests above were stated for integrals over infinite intervals, via substitution they also apply directly to singular integrals that diverge at an endpoint. In an integral where $f$ has a singularity at the left endpoint $c$, namely $\int_c^b f(x) \dd{x}$, setting $u=1/(x-c)$ makes $x \rightarrow c^+$ correspond to $u \rightarrow \infty$, and matching the orientation of the integration interval as well gives

$$\int_c^b f(x) \dd{x}=\int_{1/(b-c)}^\infty \frac{f(c+1/u)}{u^2} \dd{u}$$

turning it into an integral over an infinite interval. Since the factor $u^{-2}>0$ preserves inequalities and absolute values, [Proposition 3](#prop3){: data-lid="2czby" } and [Proposition 4](#prop4){: data-lid="dvtce" } hold just as well for testing the convergence of singular integrals.

For these tests to be useful in practice, we need standard functions for comparison, and that role is almost always played by power functions or the exponential function $e^{-x}$. Among these, the integrals of power functions show an (almost) sharp boundary separating convergence from divergence.

::: Example 5 (p-integrals)
Improper integrals of powers exhibit exactly opposite boundaries on infinite intervals and at singularities. On an infinite interval, $\int_1^{\infty} x^{-p} \dd{x}$ converges for $p>1$ and diverges for $p \leq 1$, whereas $\int_0^1 x^{-p} \dd{x}$, which includes a singularity, conversely converges for $p<1$ and diverges for $p \geq 1$. Both calculations come from the same antiderivative: for $p \neq 1$, we have

$$\int_1^t x^{-p} \dd{x}=\frac{t^{1-p}-1}{1-p}, \qquad \int_t^1 x^{-p} \dd{x}=\frac{1-t^{1-p}}{1-p}$$

and for the improper integral on the left, as $t \rightarrow \infty$ when $p>1$, the term $t^{1-p}$ tends to $0$, while for the singular integral on the right, as $t \rightarrow 0^+$ when $p<1$, the term $t^{1-p}$ converges to $0$, making the integral finite. In these cases, the convergent values are

$$\int_1^\infty x^{-p} \dd{x}=\frac{1}{p-1} \quad (p>1), \qquad \int_0^1 x^{-p} \dd{x}=\frac{1}{1-p} \quad (p<1)$$

respectively. On the other hand, when $p=1$, the antiderivative is $\ln x$, so $\int_1^t x^{-1}\dd{x}=\ln t$ and $\int_t^1 x^{-1}\dd{x}=-\ln t$ diverge as $t\rightarrow\infty$ and $t\rightarrow 0^+$, respectively. Intuitively, on an infinite interval a larger $p$ causes faster decay and aids convergence, whereas near the singularity a larger $p$ causes faster growth and leads to divergence; this can be seen clearly in the following figure, which plots the reference curve $1/x$ together with the $p$-dependent graph of $x^{-p}$.

{% interactive Math/Calculus/Improper_Integrals-1 width="24em" alt="Convergence and divergence of the two p-integrals as a function of p" %}
:::

However, this boundary $p=1$ is somewhat subtle. Since integration by substitution applies to improper integrals as well, setting $u=\ln x$ gives

$$\int_2^\infty \frac{\dd{x}}{x(\ln x)^p}=\int_{\ln 2}^\infty u^{-p} \dd{u}$$

which converges when $p>1$. That is, although the $p=1$ function $1/x$ itself diverges, attaching a logarithm raised to a power greater than one shifts the boundary back toward convergence. In other words, looking only at powers, $p=1$ is the exact boundary, but inserting logarithmic factors divides it more finely; this is why we said earlier that this boundary is *almost* sharp.

::: Example 6 (Convergence of the Gaussian integral)
Whether the improper integral of $e^{-x^2}$ seen in [§Fundamental Theorem of Calculus, ⁋Example 3](/en/math/calculus/fundamental_theorem_of_calculus#ex3){: data-lid="r9b91" },

$$\int_{-\infty}^{\infty} e^{-x^2} \dd{x}$$

converges can be easily checked by the comparison test. For $x \geq 1$, we have $x^2 \geq x$, and hence $0 < e^{-x^2} \leq e^{-x}$. Since

$$\int_1^\infty e^{-x} \dd{x}=\lim_{t\rightarrow\infty}\bigl[-e^{-x}\bigr]_1^t=e^{-1}$$

converges, it follows from [Proposition 3](#prop3){: data-lid="fz5hb" } that $\int_1^\infty e^{-x^2} \dd{x}$ converges. Meanwhile, on the finite interval $[0,1]$, the integral $\int_0^1 e^{-x^2} \dd{x}$ is also finite, so $\int_0^\infty e^{-x^2} \dd{x}$ converges; and since $e^{-x^2}$ takes the same value at $x$ and $-x$, the integral $\int_{-\infty}^0 e^{-x^2} \dd{x}$ also converges. Therefore, by [Definition 1](#def1){: data-lid="trsvw" }, $\int_{-\infty}^{\infty} e^{-x^2} \dd{x}$ converges.
:::

Meanwhile, convergent improper integrals can also be used to define new functions.

::: Example 7 (Gamma function)
The function defined by the improper integral

$$\Gamma(s)=\int_0^\infty x^{s-1}e^{-x} \dd{x}$$

converges for $s>0$. This is because near $0$, we have $\int_0^1 x^{s-1}e^{-x}\dd{x} \leq \int_0^1 x^{s-1}\dd{x}$, which converges for $s>0$ ([Example 5](#ex5){: data-lid="oxlfh" }), while near $\infty$, $e^{-x}$ dominates any power. Integration by parts gives

$$\Gamma(s+1)=\bigl[-x^s e^{-x}\bigr]_0^\infty+s\int_0^\infty x^{s-1}e^{-x} \dd{x}=s \Gamma(s)$$

and since $\Gamma(1)=\int_0^\infty e^{-x} \dd{x}=1$, we obtain $\Gamma(n)=(n-1)!$. In other words, the gamma function extends the factorial to the positive real numbers.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
