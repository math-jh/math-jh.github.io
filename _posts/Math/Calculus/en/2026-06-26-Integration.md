---
title: "Integration"
description: "Defines indefinite integrals (antiderivatives) as the inverse operation of differentiation and introduces definite integrals as limits of Riemann sums over partitions. Covers integration by substitution and by parts, the mean value theorem for integrals, and the interpretation of the integral as signed area."
excerpt: "Antiderivatives, indefinite integrals, Riemann sums, definite integrals, integral properties, mean value theorem"

categories: [Math / Calculus]
permalink: /en/math/calculus/integration
sidebar: 
    nav: "calculus-en"

date: 2026-06-26
weight: 10
translated_at: 2026-12-10T03:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-11T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
So far, we have defined the limit of a function and used the limit of the average rate of change to define differentiation. In this post, we present its inverse operation, integration, and examine its various properties.

## Antiderivatives

::: Definition 1
Given an interval $I$ and a function $f$ defined on it, if at every point of $I$ we have $F'(x)=f(x)$ for a differentiable function $F$, then we call this function an *antiderivative* of $f$.
:::

For example, $F(x)=x^2$ is an antiderivative of $f(x)=2x$. However, this is not uniquely determined, because adding a constant term to an antiderivative yields functions such as $x^2+1$ or $x^2+2$, all of which have derivative $2x$. The following proposition shows that the converse of this observation also holds: if a function has an antiderivative, then any other antiderivative must differ from it by a constant function.

::: Proposition 2
If $F$ is a function on an interval $I$ that is an antiderivative of $f$, then every antiderivative of $f$ is, for some constant $C$, of the form $F(x)+C$.
:::
::: Proof
Suppose $G$ is also an antiderivative of $f$; then $(G-F)'=f-f=0$. By [§Mean Value Theorem, ⁋Corollary 5](/en/math/calculus/mean_value_theorem#cor5){: data-lid="urwiw" }, a function whose derivative is identically $0$ on an interval is constant, so $G-F$ is a constant function. That is, for some constant $C$, we have $G=F+C$.
:::

By this proposition, we collect all antiderivatives of $f$ into a single expression, writing

$$\int f(x)\dd{x}=F(x)+C$$

and calling this the *indefinite integral* of $f$. Here $C$ is called the *constant of integration*, $f$ is called the *integrand*, and the symbol $\dd{x}$ is regarded as indicating the variable of integration. Thanks to the fact guaranteed by [Proposition 2](#prop2){: data-lid="p0x8b" } that antiderivatives *differ only by a constant*, a single constant of integration $C$ suffices to represent all antiderivatives at once.

Restricting the domain of an antiderivative to an interval $I$ in the preceding definition is not merely for convenience; [Proposition 2](#prop2){: data-lid="s967n" } holds only on a connected domain, namely an interval. This is because if the domain is disconnected, the constant may differ on each piece. For instance, the domain of $1/x$ splits into two intervals, $x<0$ and $x>0$; adding different constants to $F(x)=\ln\lvert x\rvert$ on the two pieces also yields antiderivatives of $1/x$, so the statement that antiderivatives *differ only by a constant* does not apply literally across the entire domain. On the other hand, if the domain is a single interval, once the value of an antiderivative at a single point is specified, the constant $C$ is determined and the entire antiderivative is uniquely fixed.

## Properties and Examples of Indefinite Integrals

We examined the derivatives of various functions in [§Differentiation Rules](/en/math/calculus/differentiation_rules){: data-lid="vu214" }, and since indefinite integration is the reverse of differentiation, we can derive integration formulas from them. Before doing so, let us first show the linearity of the indefinite integral.

::: Proposition 3 (Linearity)
If $f, g$ have antiderivatives and $a, b$ are constants, then

$$\int \bigl(a f(x)+b g(x)\bigr)\dd{x}=a\int f(x)\dd{x}+b\int g(x)\dd{x}$$
:::
::: Proof
Let $F, G$ be antiderivatives of $f, g$, respectively. By [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="3pj9t" },

$$(aF+bG)'=aF'+bG'=af+bg$$

so $aF+bG$ is an antiderivative of $af+bg$.
:::

Now, reversing the derivative formulas for various functions from [§Differentiation Rules](/en/math/calculus/differentiation_rules){: data-lid="drxbj" }, we obtain the following basic formulas. That is, differentiating the right-hand side of each formula yields the integrand.

$$\int x^r\dd{x}=\frac{x^{r+1}}{r+1}+C \quad (r \neq -1), \qquad \int \frac{1}{x}\dd{x}=\ln\lvert x\rvert+C,$$

$$\int e^x\dd{x}=e^x+C, \qquad \int \cos x\dd{x}=\sin x+C, \qquad \int \sin x\dd{x}=-\cos x+C,\qquad \int \sec^2 x\dd{x}=\tan x+C,$$

$$\int \frac{\dd{x}}{1+x^2}=\arctan x+C, \qquad \int \frac{\dd{x}}{\sqrt{1-x^2}}=\arcsin x+C.$$

Combining linearity with these formulas, we can also integrate any sum of basic functions term by term. When the integrand is not in standard form, we first transform it using other tools, for example, applying the trigonometric identity

$$\tan^2 x=\sec^2 x-1$$

or splitting the fraction $(x^2+1)/x$ into $x+1/x$ so that each term matches the formulas above.

Integration by substitution and integration by parts, which are particularly useful, are obtained by reading [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="vhmth" } and [§Differentiation Rules, ⁋Proposition 3](/en/math/calculus/differentiation_rules#prop3){: data-lid="4c97f" } in reverse, respectively.

::: Theorem 4 (Integration by substitution)
If $f$ has an antiderivative on an interval $I$, $g$ is differentiable, and for all $x$ we have $g(x) \in I$, then

$$\int f(g(x)) g'(x) \dd{x}=\int f(u) \dd{u} \quad (u=g(x))$$
:::
::: Proof
Let $F$ be an antiderivative of $f$. By [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="lftt1" },

$$\frac{d}{\dd{x}}F(g(x))=F'(g(x))g'(x)=f(g(x))g'(x)$$

so $F(g(x))$ is an antiderivative of the integrand on the left-hand side. Hence $\int f(g(x))g'(x)\dd{x}=F(g(x))+C=F(u)+C=\int f(u)\dd{u}$.
:::

In practice, we set $u=g(x)$ and $\dd{u}=g'(x) \dd{x}$, rewrite the expression entirely in terms of $u$, integrate, and then substitute back. For example, setting $u=\cos x$ gives $\dd{u}=-\sin x \dd{x}$, so

$$\int \tan x \dd{x}=\int \frac{\sin x}{\cos x} \dd{x}=-\int \frac{\dd{u}}{u}=-\ln\lvert\cos x\rvert+C$$

and in the same way, substituting $u=x^2+1$ gives $\dd{u}=2x\dd{x}$, from which we obtain

$$\int \frac{x}{x^2+1} \dd{x}=\frac{1}{2}\int\frac{\dd{u}}{u}=\frac{1}{2}\ln(x^2+1)+C$$

::: Theorem 5 (Integration by parts)
If $u, v$ are differentiable and their derivatives are continuous, then

$$\int uv' \dd{x}=uv-\int u'v \dd{x}$$
:::
::: Proof
By [§Differentiation Rules, ⁋Proposition 3](/en/math/calculus/differentiation_rules#prop3){: data-lid="wys3l" }, we have $(uv)'=u'v+uv'$, so $uv'=(uv)'-u'v$, and integrating both sides yields the desired conclusion.
:::

The key to applying this is to choose $u$ to be the factor that simplifies upon differentiation and $v'$ to be the factor that can be integrated. For instance, in $\int x e^x \dd{x}$, setting $u=x$ and $v'=e^x$ gives $u'=1$ and $v=e^x$, so

$$\int x e^x \dd{x}=xe^x-\int e^x \dd{x}=xe^x-e^x+C$$

Similarly, for functions that become simpler when differentiated, such as logarithmic or inverse trigonometric functions, taking $v'=1$ and choosing the entire function as $u$ often makes the computation easier. For example, in the case of the logarithmic function, setting $u=\ln x$ and $v'=1$ gives $u'=1/x$ and $v=x$, so we obtain

$$\int \ln x \dd{x}=x\ln x-\int \frac{1}{x}\cdot x \dd{x}=x\ln x-\int 1 \dd{x}=x\ln x-x+C$$

On the other hand, there are cases in which integration by parts does not simplify the integrand but instead returns to the original integral; in such cases, we can treat the original integral as an unknown and solve for it algebraically.

::: Example 6
The integral $I=\int e^x\cos x \dd{x}$ returns to itself after applying integration by parts twice, which allows us to compute this indefinite integral. First, for integration by parts, setting $u=e^x$ and $v'=\cos x$ gives $u'=e^x$ and $v=\sin x$, so

$$I=e^x\sin x-\int e^x\sin x \dd{x}$$

Again, applying the same method to $\int e^x\sin x \dd{x}$ on the right-hand side by setting $u=e^x$ and $v'=\sin x$ gives $u'=e^x$ and $v=-\cos x$, so we obtain

$$\int e^x\sin x \dd{x}=-e^x\cos x+\int e^x\cos x \dd{x}=-e^x\cos x+I$$

Substituting this into the preceding equation yields

$$I=e^x(\sin x+\cos x)-I$$

so $2I=e^x(\sin x+\cos x)$, and therefore

$$I=\frac{e^x(\sin x+\cos x)}{2}+C$$
:::

Along the same lines, repeatedly applying integration by parts allows us to construct a recurrence relation that lowers the degree step by step.

::: Example 7 (Recurrence relation)
Integrating $I_n=\int x^n e^x \dd{x}$ by parts with $u=x^n$ and $v'=e^x$ gives

$$I_n=x^n e^x-\int nx^{n-1}e^x \dd{x}=x^n e^x-n I_{n-1}$$

so starting from $I_0=e^x$, we obtain, omitting the constant of integration,

$$I_1=(x-1)e^x, \quad I_2=(x^2-2x+2)e^x$$

by lowering the degree. In the same way, for $n\geq 2$, let $J_n=\int \sin^n x \dd{x}$ and set $u=\sin^{n-1}x$ and $v'=\sin x$. Then $u'=(n-1)\sin^{n-2}x\cos x$ and $v=-\cos x$, so integration by parts and the identity $\cos^2 x=1-\sin^2 x$ give

$$\begin{aligned}
J_n &= -\sin^{n-1}x\cos x+(n-1)\int \sin^{n-2}x\cos^2 x \dd{x}\\
&= -\sin^{n-1}x\cos x+(n-1)\int \sin^{n-2}x(1-\sin^2 x)\dd{x}\\
&= -\sin^{n-1}x\cos x+(n-1)J_{n-2}-(n-1)J_n
\end{aligned}$$

Solving this for $J_n$ yields the recurrence relation

$$J_n=-\frac{1}{n}\sin^{n-1}x\cos x+\frac{n-1}{n}J_{n-2}$$

and from $J_0=x$ and $J_1=-\cos x$, we can also compute powers of trigonometric functions one by one, as in

$$\int \sin^2 x \dd{x}=-\frac{1}{2}\sin x\cos x+\frac{1}{2}x+C=\frac{x}{2}-\frac{\sin 2x}{4}+C,$$

$$\int \sin^3 x \dd{x}=-\frac{1}{3}\sin^2 x\cos x-\frac{2}{3}\cos x+C=-\cos x+\frac{1}{3}\cos^3 x+C$$
:::

For a rational function whose denominator factors, decomposing it into partial fractions allows us to integrate it using the logarithmic function and inverse tangent seen earlier; in the case of a quadratic that does not factor, we can complete the square in the denominator and then use the integral of $\arctan$.

::: Example 8
First, using the decomposition

$$\frac{1}{x^2-1}=\frac{1}{2}\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$$

gives

$$\int \frac{\dd{x}}{x^2-1}=\frac{1}{2}\bigl(\ln\lvert x-1\rvert-\ln\lvert x+1\rvert\bigr)+C=\frac{1}{2}\ln\left\lvert\frac{x-1}{x+1}\right\rvert+C$$

Alternatively, if the denominator is a quadratic that does not factor, as in

$$\int \frac{\dd{x}}{x^2+2x+5}$$

we complete the square in the denominator to write $x^2+2x+5=(x+1)^2+4$ and substitute $u=(x+1)/2$. Since $\dd{x}=2\dd{u}$, we obtain

$$\int \frac{\dd{x}}{x^2+2x+5}=\int \frac{\dd{x}}{(x+1)^2+4}=\frac{1}{4}\int \frac{\dd{x}}{\left(\frac{x+1}{2}\right)^2+1}=\frac{1}{4}\int \frac{2\dd{u}}{u^2+1}=\frac{1}{2}\arctan u+C=\frac{1}{2}\arctan\frac{x+1}{2}+C$$
:::

Finally, integrals involving radical expressions such as $\sqrt{a^2-x^2}$ or $\sqrt{a^2+x^2}$ can be evaluated by substituting an appropriate trigonometric function to eliminate the radical.

::: Example 9
For instance, consider $\int \sqrt{1-u^2} \dd{u}$. Here $-1 \leq u \leq 1$, and for integration by substitution, taking $-\pi/2 \leq x \leq \pi/2$ as the range of $x$, we substitute $u=\sin x$. On this range, $\sin x$ is a bijection and $\cos x \geq 0$, so $\sqrt{1-u^2}=\cos x$. Then $\dd{u}=\cos x \dd{x}$, so applying [Theorem 4](#thm4){: data-lid="sw3lr" } and the double-angle formula $\cos^2 x=(1+\cos 2x)/2$ yields

$$\begin{aligned}
\int \sqrt{1-u^2} \dd{u}&=\int \cos^2 x \dd{x}=\int \frac{1+\cos 2x}{2} \dd{x}\\
&=\frac{x}{2}+\frac{\sin 2x}{4}+C=\frac{1}{2}(\arcsin u+u\sqrt{1-u^2})+C
\end{aligned}$$
:::

## Partitions and Riemann Sums

Although the integral examined above is defined as the inverse operation of differentiation, historically integration originated from the problem of finding the total amount of an accumulated quantity. For example, measuring the area under a curve $y=f(x)$ over an interval $[a,b]$ is such a problem. Approximating the area over this interval by finely subdividing it into rectangles and making the subdivision arbitrarily fine is the idea behind the next definition.

::: Definition 10
For a closed interval $[a, b]$, a *partition* $P$ is a finite set of points $a=x_0<x_1<\cdots<x_n=b$. We denote the length of each subinterval $[x_{i-1}, x_i]$ by $\Delta x_i=x_i-x_{i-1}$, and call the length of the longest subinterval the *mesh* $\lVert P\rVert=\max_i \Delta x_i$ of the partition. Choosing a sample point $c_i \in [x_{i-1}, x_i]$ in each subinterval, we call

$$S(P, f)=\sum_{i=1}^{n} f(c_i)\Delta x_i$$

a *Riemann sum* of the function $f$.
:::

A Riemann sum is the area obtained by approximating the region under a curve with rectangles of width $\Delta x_i$ and height $f(c_i)$. Taking the sample points $c_i$ to be the left endpoints, the right endpoints, or the points where the function attains its minimum and maximum on each subinterval yields the left and right Riemann sums, and the lower and upper sums, respectively.

{% interactive Math/Calculus/Integration-1 width="26em" alt="Riemann sum depending on the number of subdivisions and sample points" %}

Intuitively, we expect that as we make the partition arbitrarily fine, this approximation converges to a single value independent of the choice of sample points.

::: Definition 11
If there exists a real number $S$ with the property that for every $\epsilon>0$ there is a $\delta>0$ such that for every partition with $\lVert P\rVert<\delta$ and every choice of sample points we have $\lvert S(P, f)-S\rvert<\epsilon$, then we say that $f$ is *integrable* on $[a,b]$, call $S$ the *definite integral*, and write

$$\int_a^b f(x)\dd{x}=S$$

Here $a$ and $b$ are called the lower and upper limits of integration, respectively.
:::

By [Theorem 12](#thm12){: data-lid="inmcs" }, which we will see shortly, $x$ and $x^2$ are integrable on $[0,1]$, so we can compute their definite integrals by applying this definition directly. If we divide $[0,1]$ into $n$ equal subintervals and choose the right endpoints $c_i=i/n$, then the Riemann sum for

$$\int_0^1 x\dd{x}$$

is

$$\sum_{i=1}^n \frac{i}{n}\cdot\frac{1}{n}=\frac{1}{n^2}\cdot\frac{n(n+1)}{2}=\frac{n+1}{2n} \rightarrow \frac{1}{2}$$

and in the same way

$$\int_0^1 x^2\dd{x}=\lim_{n\rightarrow\infty}\sum_{i=1}^n \frac{i^2}{n^3}=\lim_{n\rightarrow\infty}\frac{n(n+1)(2n+1)}{6n^3}=\frac{1}{3}$$

In particular, the first result can also be trivially verified from the formula for the area of a triangle. Moreover, in general, any continuous function is integrable.

::: Theorem 12
Any function continuous on $[a, b]$ is integrable.
:::

However, the proof of this theorem is also beyond our current scope, so we must accept it and move on. The following three facts concerning integrability are at the same level, and we will likewise accept and use them.

- A function integrable on $[a,b]$ is also integrable on any subinterval.
- If $f$ is integrable, then $\lvert f\rvert$ is also integrable.
- The product of two integrable functions is also integrable.

## Properties of the Definite Integral

Now, since Riemann sums are defined in terms of sums and limits, the definite integral inherits the following properties.

::: Proposition 13
If $f, g$ are integrable on $[a,b]$, then the following hold.

1. For constants $\alpha, \beta$, $\int_a^b (\alpha f(x)+\beta g(x))\dd{x}=\alpha\int_a^b f(x)\dd{x}+\beta\int_a^b g(x)\dd{x}$.
2. For $a<c<b$, $\int_a^b f(x)\dd{x}=\int_a^c f(x)\dd{x}+\int_c^b f(x)\dd{x}$.
3. If for all $x$ we have $f(x) \leq g(x)$, then $\int_a^b f(x)\dd{x} \leq \int_a^b g(x)\dd{x}$.
:::

::: Proof
All three properties hold at the level of Riemann sums and are preserved in the limit. Linearity follows from

$$S(P, \alpha f+\beta g)=\alpha S(P, f)+\beta S(P, g)$$

and the third result follows from the fact that if $f(c_i) \leq g(c_i)$, then $S(P, f) \leq S(P, g)$. The second result is obtained by considering only partitions that include $c$ as a partition point, for which the Riemann sum splits into the Riemann sums over the two intervals.
:::

If we set $\int_a^a f(x)\dd{x}=0$ and $\int_b^a f(x)\dd{x}=-\int_a^b f(x)\dd{x}$ by convention, then the second result holds regardless of the ordering of $a, b, c$. Two useful calculations follow from the third result: first, if $m \leq f \leq M$, then

$$m(b-a) \leq \int_a^b f(x)\dd{x} \leq M(b-a)$$

and applying the third result to $-\lvert f\rvert \leq f \leq \lvert f\rvert$ and using the first result yields the integral version of the triangle inequality,

$$\left\lvert \int_a^b f(x)\dd{x}\right\rvert  \leq \int_a^b \lvert f(x)\rvert \dd{x}$$

Applying the first inequality to a continuous function, we can show that the value of the integral is attained exactly by the value of the function at some point.

::: Proposition 14 (Mean Value Theorem for Integrals)
If $f$ is continuous on $[a,b]$, then

$$\int_a^b f(x)\dd{x}=f(c)(b-a)$$

holds for some $c \in [a,b]$.
:::

::: Proof
By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="zio3w" }, $f$ attains on $[a,b]$ a minimum $m$ and a maximum $M$. From the calculation above, the average value

$$\frac{1}{b-a}\int_a^b f(x)\dd{x}$$

lies in $[m, M]$. If this value equals $m$ or $M$, we may take $c$ to be a point where the minimum or maximum is attained (this includes the case where $f$ is constant so that $m=M$). Otherwise, applying [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="4qkel" } to the interval between two points where the minimum and maximum are attained yields a point $c$ where that value is taken, that is, $f(c)=\frac{1}{b-a}\int_a^b f(x)\dd{x}$ for this $c$.
:::

Here we call

$$\frac{1}{b-a}\int_a^b f(x)\dd{x}$$

the *average value* of $f$ on $[a,b]$, and [Proposition 14](#prop14){: data-lid="t4k2u" } states that a continuous function actually attains its average value at at least one point.

## Area and Applications

It is most intuitive to understand the definite integral as *signed* area. For instance, on an interval where $f<0$, the terms $f(c_i)\Delta x_i$ in the Riemann sum are negative, so $\int_a^b f(x)\dd{x}$ gives the area of the region enclosed by the $x$-axis and $f$ with a minus sign attached. This perspective becomes especially clear when the function changes sign over the interval of integration.

::: Example 15
The reason $\int_{-1}^{1} x\dd{x}=0$ is that the negative area on $[-1,0]$ and the positive area on $[0,1]$ cancel out exactly. Each piece is a right triangle of base and height $1$, hence of area $\frac{1}{2}$, and splitting the integral using the second result of [Proposition 13](#prop13){: data-lid="p6uew" } gives

$$\int_{-1}^{1} x\dd{x}=\int_{-1}^{0} x\dd{x}+\int_{0}^{1} x\dd{x}=-\frac{1}{2}+\frac{1}{2}=0$$

If we want the *actual* area enclosed by the curve and the $x$-axis, we must remove the sign and integrate $\lvert x\rvert$, yielding

$$\int_{-1}^{1} \lvert x\rvert \dd{x}=\int_{-1}^{0} (-x)\dd{x}+\int_{0}^{1} x\dd{x}=\frac{1}{2}+\frac{1}{2}=1$$

and the triangle inequality holds as a strict inequality rather than an equality.
:::

The same theorem holds for weighted integrals as well, as long as the weight has constant sign.

::: Proposition 16 (Weighted Mean Value Theorem)
If $f$ is continuous on $[a,b]$ and $\mu$ is integrable on $[a,b]$ with $\mu \geq 0$, then there exists some $c \in [a,b]$ such that

$$\int_a^b f(x)\mu(x)\dd{x}=f(c)\int_a^b \mu(x)\dd{x}$$
:::
::: Proof
By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="utufw" }, $f$ attains a minimum $m$ and a maximum $M$. Since $\mu \geq 0$, we have $m\mu(x) \leq f(x)\mu(x) \leq M\mu(x)$, and integrating using monotonicity and linearity yields

$$m\int_a^b \mu(x)\dd{x} \leq \int_a^b f(x)\mu(x) \dd{x}\leq M\int_a^b \mu(x) \dd{x}$$

If $\int_a^b \mu(x)\dd{x}=0$, then the middle integral is also $0$, so the equality holds for any $c$. If $\int_a^b \mu(x)\dd{x}>0$, dividing the above inequality by this value gives

$$\frac{\int_a^b f(x)\mu(x) \dd{x}}{\int_a^b \mu(x)\dd{x}} \in [m, M]$$

If this value is $m$ or $M$, we may choose $c$ to be a point where the minimum or maximum is attained; otherwise, applying [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="ryo7o" } on the interval between a point attaining the minimum and a point attaining the maximum yields a $c$ at which this value is attained. Therefore, multiplying both sides by $\int_a^b \mu(x)\dd{x}$ yields the claimed equality.
:::

Setting $\mu \equiv 1$ in the proposition above reduces the weighted mean value theorem to [Proposition 14](#prop14){: data-lid="2y8p5" }. In terms of physical intuition, $\mu$ in [Proposition 16](#prop16){: data-lid="wvmxj" } can be thought of as adding a kind of density.

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
