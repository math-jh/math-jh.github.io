---
title: "Power Series"
description: "We discuss power series, that is, series in powers of a variable, and how to find their radius of convergence. We also look at power series expansions of elementary functions, sums and products of power series, and the definition of an analytic function."
excerpt: "The radius of convergence of a power series, expansions of elementary functions, and analytic functions"

categories: [Math / Calculus]
permalink: /en/math/calculus/power_series
sidebar: 
    nav: "calculus-en"

date: 2026-06-22
weight: 5
translated_at: 2026-12-01T15:19:32+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-02T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
There are two main reasons why we turned to limits of sequences and infinite series right after defining limits and continuity of functions. The first is that the Riemann sums used in definite integration require infinite series anyway, and we did not want limits of sequences to interrupt the flow from differentiation to integration. The second, and more important, reason is that it lets us define power series in this post, before defining differentiation.

A power series is another way of writing a function, and it makes it easier to handle functions that could not be treated in high school. For example, when we defined the exponential function $2^x$ in high school, we did not rigorously define its values at irrational numbers. Doing so would require the completeness of the real numbers, which we already used in [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="kwqwl" } and [§Limits of Sequences, ⁋Proposition 7](/en/math/calculus/sequences#prop7){: data-lid="vowtm" }. Even with exponential functions in hand, Euler's number, which appears in [§Limits of Sequences, ⁋Example 8](/en/math/calculus/sequences#ex8){: data-lid="ysw6b" }, had to be defined in a somewhat imprecise way, such as through *the exponential function that equals its own derivative*. Defining the exponential function $e^x$ by a power series avoids these complications. Power series also give clean expressions for functions that are not elementary, such as the integral of $e^{-x^2}$.

## Power Series and Radius of Convergence

::: Definition 1
Let $(c_n)_{n\geq 0}$ be a sequence. A *power series* centered at $a$ is a series of the form

$$\sum_{n=0}^{\infty} c_n (x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\cdots$$

The set of $x$ for which this series converges is called the *domain of convergence*, and on this set the sum of the series defines a function of $x$.
:::

To simplify the discussion, from now on we mostly consider the case $a=0$, that is, $\sum c_n x^n$. The general case is obtained by replacing $x$ with $x-a$, so little generality is lost.

At $x=0$ only the first term $c_0$ remains, so the domain of convergence is never empty. Moreover, if a power series converges at some $x_0 \neq 0$, then it converges absolutely for all $x$ with $\lvert x\rvert<\lvert x_0\rvert$. Indeed, if $\sum c_n x_0^n$ converges, its general term tends to $0$, so there exists $M$ with $\lvert c_n x_0^n\rvert \leq M$. Setting $r=\lvert x/x_0\rvert<1$, we have

$$\lvert c_n x^n\rvert=\lvert c_n x_0^n\rvert \cdot r^n \leq M r^n$$

and since the right-hand side gives a convergent geometric series with common ratio $r<1$, we can apply [§Infinite Series, ⁋Theorem 6](/en/math/calculus/series#thm6){: data-lid="h1w9n" }. Now let $R$ be the supremum of the absolute values of the $x$ at which the series converges,[^1] and set $R=\infty$ formally if no such supremum exists. If $\lvert x\rvert<R$, there exists $x_0$ with $\lvert x\rvert<\lvert x_0\rvert$ at which the series converges, so the series converges absolutely at $x$ by what we just showed. If $\lvert x\rvert>R$, it diverges by the definition of the supremum. We thus obtain the following theorem.

::: Theorem 2 (Radius of convergence)
For each power series $\sum c_n x^n$, there exists $0 \leq R \leq \infty$, called the *radius of convergence*, such that the series converges absolutely if $\lvert x\rvert<R$ and diverges if $\lvert x\rvert>R$.
:::

The case $R=0$ means that the power series converges only at $x=0$, so it is not of interest to us. We get an example by taking $c_n$ to be a sequence that grows faster than any exponential function, such as $n!$. At the opposite extreme, $R=\infty$ means that the power series converges on all of the real numbers. Most power series of interest to us are of this kind, and we will see many examples in the rest of this post. Apart from these two cases, the radius of convergence does not determine whether the series converges when $\lvert x\rvert=R$, and in fact every combination occurs. For instance, the domain of convergence is $(-1,1)$ for $c_n=1$, $[-1,1)$ for $c_n=1/n$, $(-1,1]$ for $c_n=(-1)^n/n$, and $[-1,1]$ for $c_n=1/n^2$, yet the radius of convergence is $1$ in every case. ([§Infinite Series, ⁋Example 2](/en/math/calculus/series#ex2){: data-lid="rzba9" })

Because of the form of a power series, its radius of convergence is usually computed using the ratio test or [§Infinite Series, ⁋Proposition 8](/en/math/calculus/series#prop8){: data-lid="qvh2f" }. For example, suppose that $c_n \neq 0$ for sufficiently large $n$ and that $\left\lvert c_{n+1}/c_n\right\rvert \rightarrow L$. Then the ratio of consecutive terms approaches $L\lvert x\rvert$, so the ratio test gives $R=1/L$. More generally,

$$\frac{1}{R}=\limsup_{n\rightarrow\infty} \lvert c_n\rvert^{1/n}$$

always holds. For instance, for $\sum_n x^n/n!$ the ratio of consecutive terms is $\lvert x\rvert/(n+1) \rightarrow 0$, so the ratio test gives $R=\infty$, that is, this power series converges on all of the real numbers.

## Expansion of Elementary Functions

One advantage of introducing power series early is that we can define the exponential function on firmer ground. As we saw above, a precise definition of the radius of convergence requires the completeness of the real numbers. But a rigorous definition of irrational powers requires completeness anyway, so this adds no further complication.

::: Example 3 (Exponential function)
We denote the power series above, which converges on all of the real numbers, by

$$e^x=\sum_{n=0}^\infty \frac{x^n}{n!}$$

In particular, substituting $x=1$ gives $e=\sum 1/n!$, and this number coincides with Euler's number, defined in [§Limits of Sequences, ⁋Example 8](/en/math/calculus/sequences#ex8){: data-lid="9zvbn" } as the limit $\lim(1+1/n)^n$.

The proof is as follows. Let $L=\lim(1+1/n)^n$ be this limit, and let $s_m=\sum 1/k!$ be the partial sums of the series. In [§Limits of Sequences, ⁋Example 8](/en/math/calculus/sequences#ex8){: data-lid="2rcxn" }, we already showed using the binomial theorem that

$$\left(1+\frac{1}{n}\right)^n=\sum_{k=0}^n \binom{n}{k}\frac{1}{n^k}=\sum_{k=0}^n \frac{1}{k!}\prod_{j=0}^{k-1}\left(1-\frac{j}{n}\right)$$

and that this sequence is increasing, so that its limit $L$ is the supremum of its terms.

Each factor $1-j/n$ in the products on the right-hand side is at most $1$, and hence so is each product. Therefore the sum above is at most $\sum_{k=0}^n 1/k!=s_n$, which in turn is at most the limit $s=\sum_{n=0}^\infty 1/n!$ of the partial sums. That is, $(1+1/n)^n \leq s$ for every $n$. Since $L$ is the supremum of these terms, we obtain $L\leq s$. Conversely, fix $m$ and consider only $n$ with $n \geq m$. Dropping the later terms of the sum above, which are nonnegative, we obtain

$$\left(1+\frac{1}{n}\right)^n \geq \sum_{k=0}^m \frac{1}{k!}\prod_{j=0}^{k-1}\left(1-\frac{j}{n}\right)$$

The left-hand side is at most $L$, so the right-hand side is also at most $L$. Now keep $m$ fixed and let $n \rightarrow \infty$. The sum and products on the right-hand side involve only finitely many terms, so we may pass the limit inside. Each factor satisfies $1-j/n \rightarrow 1$, so the right-hand side tends to $s_m$, which gives $s_m\leq L$. Finally, letting $m \rightarrow \infty$, we obtain $s \leq L$ by [§Limits of Functions, ⁋Proposition 9](/en/math/calculus/functions_and_limits#prop9){: data-lid="oozug" }.

Hence $L=s$, and the two posts define the same number $e$.
:::

## Operations on Power Series

Functions defined by power series can be added and multiplied. Addition is defined in the obvious way, but multiplication *cannot* be defined in the same manner. This is not peculiar to power series. In exactly the same way, the product of two polynomials $f,g$ is not the polynomial obtained by multiplying their coefficients degree by degree. Accordingly, the Cauchy product defined in the next proposition extends to infinite degree the process of multiplying two polynomials and collecting terms of the same degree. For instance, if we multiply $1/(1-x)=\sum_n x^n$ by itself, the products contributing to the coefficient of $x^n$ in degree $n$ are the $n+1$ products

$$1\cdot x^n,\quad x\cdot x^{n-1},\quad \ldots, x^{n-1}\cdot x, \quad x^n\cdot 1$$

Each contributes $1$ to the coefficient, so the coefficient of $x^n$ is $\sum_{k=0}^n 1\cdot 1=n+1$, and we obtain $1/(1-x)^2=\sum_n (n+1)x^n$.

::: Proposition 4
Let $f(x)=\sum a_n x^n$ and $g(x)=\sum b_n x^n$ be power series with radii of convergence $R_f, R_g$, respectively. Then for $\lvert x\rvert<\min(R_f, R_g)$,

$$f(x)+g(x)=\sum_{n=0}^\infty (a_n+b_n)x^n, \qquad f(x)g(x)=\sum_{n=0}^\infty \left(\sum_{k=0}^n a_k b_{n-k}\right) x^n$$

The coefficient sequence of the product is the *Cauchy product* of the two coefficient sequences.
:::

Applying this computation to $\sum_n x^n/n!$ and $\sum_n y^n/n!$, we find by the binomial theorem that the $n$-th term is $\sum_{k=0}^n x^ky^{n-k}/(k!(n-k)!)=(x+y)^n/n!$. This gives the law of exponents $e^{x+y}=e^xe^y$, which justifies writing the series as $e^x$ in [Example 3](#ex3){: data-lid="tn2hl" }.

We omit the proof of this proposition only because dealing with the radius of convergence is not very meaningful at our current level. Apart from addition, which is trivial, the essential computation is already contained in the meaning of the Cauchy product discussed above.

## Analytic Functions

::: Definition 5
If a function $f$ agrees near a point $a$ with a power series centered there, we say that $f$ is *analytic* at $a$. If $f$ is analytic at every point of its domain, we call $f$ an *analytic function*.
:::

Once we have introduced differentiation, we can associate to any (infinitely differentiable) function a power series representation called its *Taylor series*. Whether this power series actually equals the function, however, must be shown separately. For example, the function defined by

$$f(x)=\begin{cases}e^{-1/x^2}&x\neq 0,\\0&x=0\end{cases}$$

has Taylor series $0$ at $x=0$, so it is infinitely differentiable but not analytic.

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.

---

[^1]: In general, the completeness of the real numbers guarantees that a nonempty set that is bounded above has a supremum $R$ in the real numbers.
