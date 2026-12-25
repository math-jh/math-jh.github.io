---
title: "Integration"
description: "We define indefinite integrals (antiderivatives) as the inverse of differentiation and introduce definite integrals as limits of Riemann sums over partitions. We cover integration by substitution and by parts, the mean value theorem for integrals, and the interpretation of the integral as signed area."
excerpt: "Antiderivatives and indefinite integrals, Riemann sums and definite integrals, properties of the integral, and the mean value theorem for integrals"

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
So far, we have defined the limit of a function and used the limit of the average rate of change to define the derivative. In this post, we introduce the inverse operation, integration, and examine its properties.

## Antiderivatives

::: Definition 1
Let $f$ be a function defined on an interval $I$. A differentiable function $F$ satisfying $F'(x)=f(x)$ at every point of $I$ is called an *antiderivative* of $f$.
:::

For example, $F(x)=x^2$ is an antiderivative of $f(x)=2x$. Antiderivatives are not unique, however: adding a constant gives functions such as $x^2+1$ and $x^2+2$, all of which have derivative $2x$. The following proposition shows that the converse of this observation also holds. That is, if a function has an antiderivative, then any other antiderivative differs from it by a constant.

::: Proposition 2
If $F$ is an antiderivative of $f$ on an interval $I$, then every antiderivative of $f$ is of the form $F(x)+C$ for some constant $C$.
:::
::: Proof
If $G$ is also an antiderivative of $f$, then $(G-F)'=f-f=0$. By [§Mean Value Theorem, ⁋Corollary 5](/en/math/calculus/mean_value_theorem#cor5){: data-lid="urwiw" }, a function whose derivative is identically $0$ on an interval is constant, so $G-F$ is constant. Hence $G=F+C$ for some constant $C$.
:::

In view of this proposition, we write all the antiderivatives of $f$ as a single expression

$$\int f(x)\dd{x}=F(x)+C$$

and call it the *indefinite integral* of $f$. Here $C$ is called the *constant of integration* and $f$ the *integrand*, and the symbol $\dd{x}$ indicates the variable of integration. Because antiderivatives *differ only by a constant*, as [Proposition 2](#prop2){: data-lid="p0x8b" } guarantees, a single constant $C$ suffices to represent all of them at once.

The restriction to an interval $I$ in the definition is not merely a matter of convenience. [Proposition 2](#prop2){: data-lid="s967n" } holds only on a connected domain, that is, an interval, since on a disconnected domain the constant may differ from piece to piece. For instance, the domain of $1/x$ splits into the two intervals $x<0$ and $x>0$. Adding different constants to $F(x)=\ln\lvert x\rvert$ on the two pieces still gives an antiderivative of $1/x$, so the statement that antiderivatives *differ only by a constant* does not hold literally on the whole domain. If the domain is a single interval, on the other hand, the value of an antiderivative at one point determines the constant $C$, and hence the entire antiderivative.

## Properties and Examples of Indefinite Integrals

In [§Differentiation Rules](/en/math/calculus/differentiation_rules){: data-lid="vu214" }, we computed the derivatives of various functions. Since indefinite integration reverses differentiation, these computations give us integration formulas. Before deriving them, we show that the indefinite integral is linear.

::: Proposition 3 (Linearity)
If $f, g$ have antiderivatives and $a, b$ are constants, then

$$\int \bigl(a f(x)+b g(x)\bigr)\dd{x}=a\int f(x)\dd{x}+b\int g(x)\dd{x}$$
:::
::: Proof
Let $F, G$ be antiderivatives of $f, g$, respectively. By [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="3pj9t" },

$$(aF+bG)'=aF'+bG'=af+bg$$

so $aF+bG$ is an antiderivative of $af+bg$.
:::

Reversing the derivative formulas in [§Differentiation Rules](/en/math/calculus/differentiation_rules){: data-lid="drxbj" }, we obtain the following basic formulas. In each of them, differentiating the right-hand side gives the integrand.

$$\int x^r\dd{x}=\frac{x^{r+1}}{r+1}+C \quad (r \neq -1), \qquad \int \frac{1}{x}\dd{x}=\ln\lvert x\rvert+C,$$

$$\int e^x\dd{x}=e^x+C, \qquad \int \cos x\dd{x}=\sin x+C, \qquad \int \sin x\dd{x}=-\cos x+C,\qquad \int \sec^2 x\dd{x}=\tan x+C,$$

$$\int \frac{\dd{x}}{1+x^2}=\arctan x+C, \qquad \int \frac{\dd{x}}{\sqrt{1-x^2}}=\arcsin x+C.$$

Combining these formulas with linearity, we can integrate any sum of basic functions term by term. If the integrand is not in standard form, we first rewrite it by other means, for example by using the trigonometric identity

$$\tan^2 x=\sec^2 x-1$$

or by splitting the fraction $(x^2+1)/x$ into $x+1/x$ so that each term matches one of the formulas above.

Two particularly useful techniques, integration by substitution and integration by parts, are obtained by reading [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="vhmth" } and [§Differentiation Rules, ⁋Proposition 3](/en/math/calculus/differentiation_rules#prop3){: data-lid="4c97f" }, respectively, in reverse.

::: Theorem 4 (Integration by substitution)
If $f$ has an antiderivative on an interval $I$, and $g$ is differentiable with $g(x) \in I$ for all $x$, then

$$\int f(g(x)) g'(x) \dd{x}=\int f(u) \dd{u} \quad (u=g(x))$$
:::
::: Proof
Let $F$ be an antiderivative of $f$. By [§Differentiation Rules, ⁋Theorem 4](/en/math/calculus/differentiation_rules#thm4){: data-lid="lftt1" },

$$\frac{d}{\dd{x}}F(g(x))=F'(g(x))g'(x)=f(g(x))g'(x)$$

so $F(g(x))$ is an antiderivative of the integrand on the left-hand side. Hence $\int f(g(x))g'(x)\dd{x}=F(g(x))+C=F(u)+C=\int f(u)\dd{u}$.
:::

In practice, we set $u=g(x)$ and $\dd{u}=g'(x) \dd{x}$, rewrite the expression entirely in terms of $u$, integrate, and then substitute back. For example, setting $u=\cos x$ gives $\dd{u}=-\sin x \dd{x}$, so

$$\int \tan x \dd{x}=\int \frac{\sin x}{\cos x} \dd{x}=-\int \frac{\dd{u}}{u}=-\ln\lvert\cos x\rvert+C$$

In the same way, substituting $u=x^2+1$ gives $\dd{u}=2x\dd{x}$, and hence

$$\int \frac{x}{x^2+1} \dd{x}=\frac{1}{2}\int\frac{\dd{u}}{u}=\frac{1}{2}\ln(x^2+1)+C$$

::: Theorem 5 (Integration by parts)
If $u, v$ are differentiable and their derivatives are continuous, then

$$\int uv' \dd{x}=uv-\int u'v \dd{x}$$
:::
::: Proof
By [§Differentiation Rules, ⁋Proposition 3](/en/math/calculus/differentiation_rules#prop3){: data-lid="wys3l" }, we have $(uv)'=u'v+uv'$, so $uv'=(uv)'-u'v$, and integrating both sides gives the claim.
:::

The key to applying this formula is to choose $u$ to be a factor that becomes simpler when differentiated and $v'$ to be a factor that we can integrate. For instance, in $\int x e^x \dd{x}$, setting $u=x$ and $v'=e^x$ gives $u'=1$ and $v=e^x$, so

$$\int x e^x \dd{x}=xe^x-\int e^x \dd{x}=xe^x-e^x+C$$

Similarly, for functions that become simpler when differentiated, such as logarithmic or inverse trigonometric functions, it is often convenient to take the entire function as $u$ and set $v'=1$. For the logarithm, setting $u=\ln x$ and $v'=1$ gives $u'=1/x$ and $v=x$, so

$$\int \ln x \dd{x}=x\ln x-\int \frac{1}{x}\cdot x \dd{x}=x\ln x-\int 1 \dd{x}=x\ln x-x+C$$

Sometimes integration by parts does not simplify the integrand but leads back to the original integral. In that case, we can treat the original integral as an unknown and solve for it algebraically.

::: Example 6
Integrating $I=\int e^x\cos x \dd{x}$ by parts twice leads back to $I$ itself, and this allows us to compute it. First, setting $u=e^x$ and $v'=\cos x$ gives $u'=e^x$ and $v=\sin x$, so

$$I=e^x\sin x-\int e^x\sin x \dd{x}$$

Next, in the integral $\int e^x\sin x \dd{x}$ on the right-hand side, setting $u=e^x$ and $v'=\sin x$ gives $u'=e^x$ and $v=-\cos x$, so

$$\int e^x\sin x \dd{x}=-e^x\cos x+\int e^x\cos x \dd{x}=-e^x\cos x+I$$

Substituting this into the previous equation yields

$$I=e^x(\sin x+\cos x)-I$$

so $2I=e^x(\sin x+\cos x)$, and therefore

$$I=\frac{e^x(\sin x+\cos x)}{2}+C$$
:::

Along the same lines, repeated integration by parts can produce a recurrence relation that lowers the degree one step at a time.

::: Example 7 (Recurrence relation)
Integrating $I_n=\int x^n e^x \dd{x}$ by parts with $u=x^n$ and $v'=e^x$ gives

$$I_n=x^n e^x-\int nx^{n-1}e^x \dd{x}=x^n e^x-n I_{n-1}$$

so, starting from $I_0=e^x$ and omitting the constant of integration, we obtain

$$I_1=(x-1)e^x, \quad I_2=(x^2-2x+2)e^x$$

and so on. In the same way, for $n\geq 2$, let $J_n=\int \sin^n x \dd{x}$ and set $u=\sin^{n-1}x$ and $v'=\sin x$. Then $u'=(n-1)\sin^{n-2}x\cos x$ and $v=-\cos x$, so integration by parts and the identity $\cos^2 x=1-\sin^2 x$ give

$$\begin{aligned}
J_n &= -\sin^{n-1}x\cos x+(n-1)\int \sin^{n-2}x\cos^2 x \dd{x}\\
&= -\sin^{n-1}x\cos x+(n-1)\int \sin^{n-2}x(1-\sin^2 x)\dd{x}\\
&= -\sin^{n-1}x\cos x+(n-1)J_{n-2}-(n-1)J_n
\end{aligned}$$

Solving this for $J_n$ yields the recurrence relation

$$J_n=-\frac{1}{n}\sin^{n-1}x\cos x+\frac{n-1}{n}J_{n-2}$$

and starting from $J_0=x$ and $J_1=-\cos x$, we can integrate powers of trigonometric functions one after another, as in

$$\int \sin^2 x \dd{x}=-\frac{1}{2}\sin x\cos x+\frac{1}{2}x+C=\frac{x}{2}-\frac{\sin 2x}{4}+C,$$

$$\int \sin^3 x \dd{x}=-\frac{1}{3}\sin^2 x\cos x-\frac{2}{3}\cos x+C=-\cos x+\frac{1}{3}\cos^3 x+C$$
:::

A rational function whose denominator factors can be decomposed into partial fractions and then integrated using the logarithm and inverse tangent seen above. If the denominator is a quadratic that does not factor, we complete the square and use the integral that gives $\arctan$.

::: Example 8
First, the decomposition

$$\frac{1}{x^2-1}=\frac{1}{2}\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$$

gives

$$\int \frac{\dd{x}}{x^2-1}=\frac{1}{2}\bigl(\ln\lvert x-1\rvert-\ln\lvert x+1\rvert\bigr)+C=\frac{1}{2}\ln\left\lvert\frac{x-1}{x+1}\right\rvert+C$$

If instead the denominator is a quadratic that does not factor, as in

$$\int \frac{\dd{x}}{x^2+2x+5}$$

we complete the square to write $x^2+2x+5=(x+1)^2+4$ and substitute $u=(x+1)/2$. Since $\dd{x}=2\dd{u}$, we obtain

$$\int \frac{\dd{x}}{x^2+2x+5}=\int \frac{\dd{x}}{(x+1)^2+4}=\frac{1}{4}\int \frac{\dd{x}}{\left(\frac{x+1}{2}\right)^2+1}=\frac{1}{4}\int \frac{2\dd{u}}{u^2+1}=\frac{1}{2}\arctan u+C=\frac{1}{2}\arctan\frac{x+1}{2}+C$$
:::

Finally, integrals involving radicals such as $\sqrt{a^2-x^2}$ or $\sqrt{a^2+x^2}$ can be computed by a suitable trigonometric substitution that removes the radical.

::: Example 9
Consider $\int \sqrt{1-u^2} \dd{u}$, where $-1 \leq u \leq 1$. We substitute $u=\sin x$ with $-\pi/2 \leq x \leq \pi/2$. On this range, $\sin x$ is a bijection and $\cos x \geq 0$, so $\sqrt{1-u^2}=\cos x$. Since $\dd{u}=\cos x \dd{x}$, applying [Theorem 4](#thm4){: data-lid="sw3lr" } and the double-angle formula $\cos^2 x=(1+\cos 2x)/2$ yields

$$\begin{aligned}
\int \sqrt{1-u^2} \dd{u}&=\int \cos^2 x \dd{x}=\int \frac{1+\cos 2x}{2} \dd{x}\\
&=\frac{x}{2}+\frac{\sin 2x}{4}+C=\frac{1}{2}(\arcsin u+u\sqrt{1-u^2})+C
\end{aligned}$$
:::

## Partitions and Riemann Sums

Although the integral above is defined as the inverse of differentiation, integration arose historically from the problem of finding the total amount of an accumulated quantity. Measuring the area under a curve $y=f(x)$ over an interval $[a,b]$ is one such problem. The idea behind the next definition is to approximate this area by thin rectangles and then make the subdivision finer and finer.

::: Definition 10
A *partition* $P$ of a closed interval $[a, b]$ is a finite set of points $a=x_0<x_1<\cdots<x_n=b$. We write $\Delta x_i=x_i-x_{i-1}$ for the length of the subinterval $[x_{i-1}, x_i]$, and call the length $\lVert P\rVert=\max_i \Delta x_i$ of the longest subinterval the *mesh* of the partition. Given a choice of sample points $c_i \in [x_{i-1}, x_i]$, one in each subinterval, we call

$$S(P, f)=\sum_{i=1}^{n} f(c_i)\Delta x_i$$

a *Riemann sum* of the function $f$.
:::

A Riemann sum is the area we get by approximating the region under the curve with rectangles of width $\Delta x_i$ and height $f(c_i)$. Taking each sample point $c_i$ to be the left or right endpoint of its subinterval gives the left and right Riemann sums, and taking it to be a point where the function attains its minimum or maximum there gives the lower and upper sums.

{% interactive Math/Calculus/Integration-1 width="26em" alt="Riemann sum depending on the number of subdivisions and sample points" %}

Intuitively, we expect that as the partition becomes arbitrarily fine, this approximation converges to a single value independent of the choice of sample points.

::: Definition 11
Suppose there is a real number $S$ such that for every $\epsilon>0$ there exists $\delta>0$ for which $\lvert S(P, f)-S\rvert<\epsilon$ holds for every partition with $\lVert P\rVert<\delta$ and every choice of sample points. Then we say that $f$ is *integrable* on $[a,b]$, call $S$ the *definite integral*, and write

$$\int_a^b f(x)\dd{x}=S$$

Here $a$ and $b$ are called the lower and upper limits of integration, respectively.
:::

By [Theorem 12](#thm12){: data-lid="inmcs" } below, $x$ and $x^2$ are integrable on $[0,1]$, so we can compute their definite integrals directly from this definition. If we divide $[0,1]$ into $n$ equal subintervals and choose the right endpoints $c_i=i/n$, then the Riemann sum for

$$\int_0^1 x\dd{x}$$

is

$$\sum_{i=1}^n \frac{i}{n}\cdot\frac{1}{n}=\frac{1}{n^2}\cdot\frac{n(n+1)}{2}=\frac{n+1}{2n} \rightarrow \frac{1}{2}$$

and in the same way

$$\int_0^1 x^2\dd{x}=\lim_{n\rightarrow\infty}\sum_{i=1}^n \frac{i^2}{n^3}=\lim_{n\rightarrow\infty}\frac{n(n+1)(2n+1)}{6n^3}=\frac{1}{3}$$

The first result can also be checked immediately using the formula for the area of a triangle. In fact, every continuous function is integrable.

::: Theorem 12
Every continuous function on $[a, b]$ is integrable.
:::

The proof of this theorem is also beyond our current scope, so we accept it without proof. The following three facts about integrability are of the same nature, and we will use them without proof as well.

- A function integrable on $[a,b]$ is also integrable on any subinterval.
- If $f$ is integrable, then $\lvert f\rvert$ is also integrable.
- The product of two integrable functions is also integrable.

## Properties of the Definite Integral

Since it is defined through sums and limits, the definite integral inherits the following properties.

::: Proposition 13
If $f, g$ are integrable on $[a,b]$, then the following hold.

1. For constants $\alpha, \beta$, $\int_a^b (\alpha f(x)+\beta g(x))\dd{x}=\alpha\int_a^b f(x)\dd{x}+\beta\int_a^b g(x)\dd{x}$.
2. For $a<c<b$, $\int_a^b f(x)\dd{x}=\int_a^c f(x)\dd{x}+\int_c^b f(x)\dd{x}$.
3. If $f(x) \leq g(x)$ for all $x$, then $\int_a^b f(x)\dd{x} \leq \int_a^b g(x)\dd{x}$.
:::

::: Proof
All three properties hold at the level of Riemann sums and are preserved in the limit. Linearity follows from

$$S(P, \alpha f+\beta g)=\alpha S(P, f)+\beta S(P, g)$$

and the third property holds because $f(c_i) \leq g(c_i)$ implies $S(P, f) \leq S(P, g)$. For the second, we consider only partitions that contain $c$, for which the Riemann sum splits into Riemann sums over the two subintervals.
:::

With the conventions $\int_a^a f(x)\dd{x}=0$ and $\int_b^a f(x)\dd{x}=-\int_a^b f(x)\dd{x}$, the second property holds regardless of the order of $a, b, c$. The third property has two useful consequences. First, if $m \leq f \leq M$, then

$$m(b-a) \leq \int_a^b f(x)\dd{x} \leq M(b-a)$$

Second, applying the third property to $-\lvert f\rvert \leq f \leq \lvert f\rvert$ and using the first property yields the triangle inequality for integrals,

$$\left\lvert \int_a^b f(x)\dd{x}\right\rvert  \leq \int_a^b \lvert f(x)\rvert \dd{x}$$

Applying the first inequality to a continuous function, we can show that the integral is given exactly by the value of the function at some point.

::: Proposition 14 (Mean Value Theorem for Integrals)
If $f$ is continuous on $[a,b]$, then

$$\int_a^b f(x)\dd{x}=f(c)(b-a)$$

holds for some $c \in [a,b]$.
:::

::: Proof
By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="zio3w" }, $f$ attains a minimum $m$ and a maximum $M$ on $[a,b]$. By the inequality above, the average value

$$\frac{1}{b-a}\int_a^b f(x)\dd{x}$$

lies in $[m, M]$. If this value equals $m$ or $M$, we may take $c$ to be a point where the minimum or maximum is attained (this includes the case where $f$ is constant and $m=M$). Otherwise, we apply [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="4qkel" } to the interval between a point where the minimum is attained and a point where the maximum is attained. This gives a point $c$ at which $f$ takes this value, that is, $f(c)=\frac{1}{b-a}\int_a^b f(x)\dd{x}$.
:::

We call

$$\frac{1}{b-a}\int_a^b f(x)\dd{x}$$

the *average value* of $f$ on $[a,b]$, and [Proposition 14](#prop14){: data-lid="t4k2u" } says that a continuous function actually takes its average value at one or more points.

## Area and Applications

The most intuitive way to understand the definite integral is as *signed* area. On an interval where $f<0$, for instance, the terms $f(c_i)\Delta x_i$ of the Riemann sum are negative, so $\int_a^b f(x)\dd{x}$ is the area of the region enclosed by the $x$-axis and the graph of $f$, with a minus sign attached. This becomes especially clear when the function changes sign on the interval of integration.

::: Example 15
We have $\int_{-1}^{1} x\dd{x}=0$ because the negative area on $[-1,0]$ and the positive area on $[0,1]$ cancel exactly. Each piece is a right triangle with base and height $1$, hence of area $\frac{1}{2}$, and splitting the integral by the second property in [Proposition 13](#prop13){: data-lid="p6uew" } gives

$$\int_{-1}^{1} x\dd{x}=\int_{-1}^{0} x\dd{x}+\int_{0}^{1} x\dd{x}=-\frac{1}{2}+\frac{1}{2}=0$$

If we want the *actual* area enclosed by the curve and the $x$-axis, we must drop the sign and integrate $\lvert x\rvert$, which gives

$$\int_{-1}^{1} \lvert x\rvert \dd{x}=\int_{-1}^{0} (-x)\dd{x}+\int_{0}^{1} x\dd{x}=\frac{1}{2}+\frac{1}{2}=1$$

In this case the triangle inequality is strict.
:::

An analogous theorem holds for weighted integrals, as long as the weight has constant sign.

::: Proposition 16 (Weighted Mean Value Theorem)
If $f$ is continuous on $[a,b]$ and $\mu$ is integrable on $[a,b]$ with $\mu \geq 0$, then there exists some $c \in [a,b]$ such that

$$\int_a^b f(x)\mu(x)\dd{x}=f(c)\int_a^b \mu(x)\dd{x}$$
:::
::: Proof
By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="utufw" }, $f$ attains a minimum $m$ and a maximum $M$. Since $\mu \geq 0$, we have $m\mu(x) \leq f(x)\mu(x) \leq M\mu(x)$, and integrating, by monotonicity and linearity, yields

$$m\int_a^b \mu(x)\dd{x} \leq \int_a^b f(x)\mu(x) \dd{x}\leq M\int_a^b \mu(x) \dd{x}$$

If $\int_a^b \mu(x)\dd{x}=0$, then the middle integral is also $0$, so the equality holds for any $c$. If $\int_a^b \mu(x)\dd{x}>0$, dividing the inequality above by this number gives

$$\frac{\int_a^b f(x)\mu(x) \dd{x}}{\int_a^b \mu(x)\dd{x}} \in [m, M]$$

If this value is $m$ or $M$, we may choose $c$ to be a point where the minimum or maximum is attained. Otherwise, applying [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="ryo7o" } to the interval between a point where the minimum is attained and a point where the maximum is attained gives a point $c$ at which $f$ takes this value. Multiplying both sides by $\int_a^b \mu(x)\dd{x}$ yields the claimed equality.
:::

When $\mu \equiv 1$, the weighted mean value theorem reduces to [Proposition 14](#prop14){: data-lid="2y8p5" }. Physically, $\mu$ in [Proposition 16](#prop16){: data-lid="wvmxj" } can be thought of as adding a kind of density.

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
