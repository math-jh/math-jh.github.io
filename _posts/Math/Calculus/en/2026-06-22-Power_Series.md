---
title: "Power Series"
description: "Covers power series formed from powers of a variable, together with their radius of convergence and its value. Explores power series expansions of elementary functions, sums and products of power series, and the definition of analytic functions."
excerpt: "Radius of convergence, expansions of elementary functions, and analytic functions"

categories: [Math / Calculus]
permalink: /en/math/calculus/power_series
sidebar: 
    nav: "calculus-en"

date: 2026-06-22
weight: 5
translated_at: 2026-12-01T15:19:32+00:00
translation_source: antigravity-gemini-3.8-flash-high
---
There are two main reasons why we defined limits of sequences and infinite series right after defining limits and continuity of functions. The first is that we will need to work with infinite series anyway for the Riemann sums used in definite integration, and handling them early ensures that limits of sequences do not interrupt the flow from differentiation to integration. The second, and more central, reason is to introduce power series in this post before defining differentiation.

A power series provides another way to represent functions, making it much easier to handle functions that could not be treated rigorously in high school. For example, when defining the exponential function $2^x$ in high school, we did not rigorously define its values at irrational numbers; doing so rigorously requires the completeness of the real numbers anyway, just as we used in [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="kwqwl" } and [§Limits of Sequences, ⁋Proposition 7](/en/math/calculus/sequences#prop7){: data-lid="vowtm" }. Moreover, even after defining exponential functions, defining Euler's number from [§Limits of Sequences, ⁋Example 8](/en/math/calculus/sequences#ex8){: data-lid="ysw6b" } forced us to rely on somewhat imprecise characterizations such as *the exponential function that equals its own derivative*. By contrast, defining the exponential function $e^x$ via a power series avoids these complications and also lets us cleanly express functions that cannot be written in terms of elementary functions, such as the integral of $e^{-x^2}$.

## Power Series and Radius of Convergence

::: Definition 1
A *power series* centered at $a$ is, for a given sequence $(c_n)_{n\geq 0}$, a series of the form

$$\sum_{n=0}^{\infty} c_n (x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\cdots$$

The set of all $x$ for which this series converges is called the *domain of convergence*, and on this set the sum of the series defines a function of $x$.
:::

To simplify the discussion, we will mostly consider the case $a=0$, that is, $\sum c_n x^n$. Since the general case is obtained by replacing $x$ with $x-a$, this assumption causes no significant loss of generality.

By definition, at $x=0$ only the first term $c_0$ remains, so the domain of convergence is at least nonempty. Moreover, if a power series converges at some $x_0 \neq 0$, then whenever $\lvert x\rvert<\lvert x_0\rvert$, this power series converges absolutely at $x$. Indeed, if $\sum c_n x_0^n$ converges, its general term tends to $0$, so $\lvert c_n x_0^n\rvert \leq M$ for some $M$; setting $r=\lvert x/x_0\rvert<1$, we have

$$\lvert c_n x^n\rvert=\lvert c_n x_0^n\rvert \cdot r^n \leq M r^n$$

and since the right-hand side is a convergent geometric series with common ratio $r<1$, we can apply [§Infinite Series, ⁋Theorem 6](/en/math/calculus/series#thm6){: data-lid="h1w9n" }. Now let the supremum of the absolute values of all $x$ at which the series converges be $R$,[^1] and if no such supremum exists, set $R=\infty$ formally. Then if $\lvert x\rvert<R$, the inequality $\lvert x\rvert<\lvert x_0\rvert$ holds for some $x_0$ at which the series converges, so it converges absolutely by what we just showed; if $\lvert x\rvert>R$, it diverges by the definition of the supremum. We thus obtain the following theorem.

::: Theorem 2 (Radius of convergence)
For each power series $\sum c_n x^n$, there exists a quantity $0 \leq R \leq \infty$, called the *radius of convergence* $R$, such that the series converges absolutely if $\lvert x\rvert<R$ and diverges if $\lvert x\rvert>R$.
:::

Here the case $R=0$ is interpreted as meaning that the given power series converges only at $x=0$, and is therefore not of interest to us. An example of this is obtained by choosing $c_n$ to be a sequence that grows faster than any exponential function, such as $n!$. At the opposite extreme, the case $R=\infty$ is interpreted as meaning that the given power series converges on all of the real numbers; most power series of interest to us take this form, so we will see many examples of it in the remainder of this post. Aside from these two cases, the radius of convergence does not determine convergence when $\lvert x\rvert=R$, and in fact every combination of endpoint behaviors is possible depending on the power series. For instance, taking $c_n=1$ gives the domain of convergence $(-1,1)$, taking $c_n=1/n$ gives $[-1,1)$, taking $c_n=(-1)^n/n$ gives $(-1,1]$, and taking $c_n=1/n^2$ gives $[-1,1]$, yet all of these functions share the same radius of convergence $1$. ([§Infinite Series, ⁋Example 2](/en/math/calculus/series#ex2){: data-lid="rzba9" })

Because of its form, the radius of convergence of a power series is usually computed using the ratio test or [§Infinite Series, ⁋Proposition 8](/en/math/calculus/series#prop8){: data-lid="qvh2f" }. For example, if for all sufficiently large $n$ we have $c_n \neq 0$, then applying the ratio test shows that when $\left\lvert c_{n+1}/c_n\right\rvert \rightarrow L$, the ratio of consecutive terms approaches $L\lvert x\rvert$, so we can set $R=1/L$; more generally,

$$\frac{1}{R}=\limsup_{n\rightarrow\infty} \lvert c_n\rvert^{1/n}$$

always holds. For instance, applying the ratio test to $\sum_n x^n/n!$ shows that the ratio of consecutive terms satisfies $\lvert x\rvert/(n+1) \rightarrow 0$, so $R=\infty$, meaning that this power series converges on the entire real line.

## Expansion of Elementary Functions

One advantage of introducing power series early is that we can define the exponential function in a more solid way. As we saw above, defining the radius of convergence of a power series clearly requires the completeness of the real numbers; however, rigorously defining values with irrational exponents requires the completeness of the real numbers anyway, so nothing becomes more complicated on that account.

::: Example 3 (Exponential function)
We denote the power series seen earlier that converges on all of the real numbers by

$$e^x=\sum_{n=0}^\infty \frac{x^n}{n!}$$

In particular, substituting $x=1$ gives $e=\sum 1/n!$, and this number coincides with Euler's number defined in [§Limits of Sequences, ⁋Example 8](/en/math/calculus/sequences#ex8){: data-lid="9zvbn" } as the limit $\lim(1+1/n)^n$.

The proof is as follows. Let $L=\lim(1+1/n)^n$ be the value of that limit and $s_m=\sum 1/k!$ be the partial sum of the series. In [§Limits of Sequences, ⁋Example 8](/en/math/calculus/sequences#ex8){: data-lid="2rcxn" } above, we already showed via the binomial theorem that

$$\left(1+\frac{1}{n}\right)^n=\sum_{k=0}^n \binom{n}{k}\frac{1}{n^k}=\sum_{k=0}^n \frac{1}{k!}\prod_{j=0}^{k-1}\left(1-\frac{j}{n}\right)$$

and moreover that this sequence is increasing, so its limit $L$ is the supremum of its terms.

Now, each factor $1-j/n$ in the products on the right-hand side is at most $1$, and hence so is each product. Therefore, the sum above is at most $\sum_{k=0}^n 1/k!=s_n$, and the partial sum is in turn at most its limit $s=\sum_{n=0}^\infty 1/n!$. That is, for every $n$, we have $(1+1/n)^n \leq s$. Since $L$ is the supremum of the terms and we have just shown that $s$ is always greater than or equal to the general term of this sequence, we obtain $L\leq s$. Conversely, fixing $m$ and considering only indices with $n \geq m$, for any such $n$ we drop the nonnegative trailing terms in the sum above to obtain

$$\left(1+\frac{1}{n}\right)^n \geq \sum_{k=0}^m \frac{1}{k!}\prod_{j=0}^{k-1}\left(1-\frac{j}{n}\right)$$

Here, since the left-hand side is at most $L$, the right-hand side is also at most $L$. Keeping $m$ fixed and letting $n \rightarrow \infty$, the sum and products on the right-hand side involve only finitely many terms, so we may pass the limit inside; as each factor in the product satisfies $1-j/n \rightarrow 1$, the right-hand side converges to $s_m$, yielding $s_m\leq L$. Taking the limit $m \rightarrow \infty$ again, [§Limits of Functions, ⁋Proposition 9](/en/math/calculus/functions_and_limits#prop9){: data-lid="oozug" } gives $s \leq L$.

It follows that $L=s$, so the two definitions of $e$ give the same number.
:::

## Operations on Power Series

Functions defined by power series can be added and multiplied. Addition can be defined in the obvious way, whereas multiplication *cannot* be defined in the same manner; this is not an issue unique to power series, but rather the exact same phenomenon as the fact that multiplying two polynomials $f,g$ does not yield the polynomial obtained by multiplying their coefficients degree by degree. Motivated by this, the Cauchy product defined in the next proposition extends the process of multiplying two polynomials and collecting terms of the same degree to infinite degree. For instance, if we multiply $1/(1-x)=\sum_n x^n$ by itself, the terms contributing to the coefficient of the degree-$n$ term $x^n$ are

$$1\cdot x^n,\quad x\cdot x^{n-1},\quad \ldots, x^{n-1}\cdot x, \quad x^n\cdot 1$$

which gives $n+1$ terms in total. Since each contributes $1$ to the coefficient, the coefficient of $x^n$ is $\sum_{k=0}^n 1\cdot 1=n+1$, and thus we obtain $1/(1-x)^2=\sum_n (n+1)x^n$.

::: Proposition 4
If the power series $f(x)=\sum a_n x^n$ and $g(x)=\sum b_n x^n$ have radii of convergence $R_f, R_g$, respectively, then for $\lvert x\rvert<\min(R_f, R_g)$,

$$f(x)+g(x)=\sum_{n=0}^\infty (a_n+b_n)x^n, \qquad f(x)g(x)=\sum_{n=0}^\infty \left(\sum_{k=0}^n a_k b_{n-k}\right) x^n$$

The coefficients of the product form the *Cauchy product* of the two coefficient sequences.
:::

Applying this computation to $\sum_n x^n/n!$ and $\sum_n y^n/n!$, the $n$-th term becomes $\sum_{k=0}^n x^ky^{n-k}/(k!(n-k)!)=(x+y)^n/n!$ by the binomial theorem, yielding the law of exponents $e^{x+y}=e^xe^y$, which justifies the notation $e^x$ for the series in [Example 3](#ex3){: data-lid="tn2hl" }.

The only reason we omit the proof of this proposition is that dealing with the radius of convergence is not very meaningful at our current level; essentially, the entire computation (omitting addition, which is trivial) is already captured by the meaning of the Cauchy product discussed above.

## Analytic Functions

::: Definition 5
If a function $f$ agrees in a neighborhood of a point $a$ with a power series centered there, we say that $f$ is *analytic* at $a$. If it is analytic at every point of its domain, we call $f$ an *analytic function*.
:::

Once we introduce differentiation, given an arbitrary (infinitely differentiable) function, we can use it to define a power series representation of the function called its *Taylor series*. However, whether the resulting power series representation actually equals the function must be shown separately. For example, for the function defined by

$$f(x)=\begin{cases}e^{-1/x^2}&x\neq 0,\\0&x=0\end{cases}$$

its Taylor series at $x=0$ is $0$, making it an example of a function that is infinitely differentiable yet not analytic.

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.

---

[^1]: In general, the fact that the supremum $R$ of a nonempty set bounded above exists as a real number is guaranteed by the completeness of the real numbers.
