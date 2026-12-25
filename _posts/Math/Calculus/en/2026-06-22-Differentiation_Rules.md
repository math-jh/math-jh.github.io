---
title: "Differentiation Rules"
description: "We obtain the derivative of the exponential function by differentiating its power series term by term, and then cover the derivatives of the trigonometric functions, the product and chain rules, the quotient rule, and the derivative of an inverse function. This lets us systematically differentiate functions built from elementary functions."
excerpt: "Term-by-term differentiation of power series, derivatives of elementary functions, and the product, quotient, and chain rules"

categories: [Math / Calculus]
permalink: /en/math/calculus/differentiation_rules
sidebar: 
    nav: "calculus-en"

date: 2026-06-22
weight: 7
translated_at: 2026-12-05T11:18:59+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-05T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Differentiation and Derivatives](/en/math/calculus/derivatives){: data-lid="65feo" }, we covered the definition of the derivative and its basic properties. In this post, we study the derivatives of specific functions and the differentiation rules that apply to general functions.

## Term-by-term differentiation of power series

In [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="4405y" }, we saw that differentiation preserves addition. In general, however, differentiation does *not* behave well with infinite sums. Unlike the case of polynomials, then, the differentiation of power series does not follow directly from that proposition, which is why the following proposition is important.

::: Proposition 1 (Term-by-term differentiation of power series)
If a power series $f(x)=\sum_{n=0}^\infty c_n x^n$ has radius of convergence $R>0$, then $f$ is differentiable on $\lvert x\rvert<R$ with

$$f'(x)=\sum_{n=1}^\infty n c_n x^{n-1}$$

and this series also has radius of convergence $R$.
:::

The proof of this proposition also belongs to analysis (although we could give it now), so we accept it as a fact and move on. Since the differentiated series still has radius of convergence $R$, applying the proposition repeatedly shows at once that a power series is infinitely differentiable on $\lvert x\rvert<R$. Note, however, that convergence at the boundary points $\lvert x\rvert=R$ need not be preserved under differentiation. For example, the series $\sum_{n=1}^\infty x^n/n$ considered right after [§Power Series, ⁋Theorem 2](/en/math/calculus/power_series#thm2){: data-lid="0vs7e" } has domain of convergence $[-1,1)$, but its term-by-term derivative $\sum_{n=1}^\infty x^{n-1}$ diverges at $x=-1$, so the domain of convergence shrinks to $(-1,1)$.

## Derivatives of trigonometric and exponential functions

Before turning to the differentiation rules, we find the derivatives of the functions we have already seen. The simplest are polynomial functions, whose derivatives we computed right after [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="kpn80" }. Since [Proposition 1](#prop1){: data-lid="d3yu1" } above says that power series can also be differentiated term by term, we can differentiate functions defined by power series as well.

First, the exponential function was defined in [§Power Series, ⁋Example 3](/en/math/calculus/power_series#ex3){: data-lid="00w8x" } by $e^x=\sum_{n\geq 0} x^n/n!$. Differentiating term by term using [Proposition 1](#prop1){: data-lid="z8pkw" }, we get

$$(e^x)'=\sum_{n=1}^\infty n \frac{x^{n-1}}{n!}=\sum_{n=1}^\infty \frac{x^{n-1}}{(n-1)!}=\sum_{m=0}^\infty \frac{x^m}{m!}=e^x$$

so the exponential function $e^x$ stays the same no matter how many times it is differentiated. In high school, this result was obtained from the limit

$$\lim_{h\rightarrow 0}(e^h-1)/h=1$$

We will soon write the trigonometric functions as power series as well, but to do so we must first obtain their derivatives by a separate route. In [§Limits of Functions, ⁋Example 10](/en/math/calculus/functions_and_limits#ex10){: data-lid="gvxns" } we already obtained the limit

$$\lim_{h \rightarrow 0} \frac{\sin h}{h}=1$$

The inequality $\lvert 1-\cos h\rvert \leq h^2/2$ established in the same example gives $\lvert(1-\cos h)/h\rvert \leq \lvert h\rvert/2$, so we also have the similar limit

$$\lim_{h \rightarrow 0} \frac{1-\cos h}{h}=0$$

Using these, we can prove the following.

::: Proposition 2 (Derivatives of trigonometric functions)
At every point, $(\sin x)'=\cos x$ and $(\cos x)'=-\sin x$.
:::

::: Proof
By the addition formula $\sin(x+h)=\sin x\cos h+\cos x \sin h$, we have

$$\frac{\sin(x+h)-\sin x}{h}=\sin x \cdot \frac{\cos h-1}{h}+\cos x \cdot \frac{\sin h}{h}$$

By the two limits above, this converges to $\sin x \cdot 0+\cos x \cdot 1=\cos x$ as $h \rightarrow 0$. The derivative of $\cos x$ is obtained in the same way.
:::

## Differentiation rules

We now turn to differentiation rules that apply to functions of a general form. In [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="ogd67" }, we saw that differentiation behaves well with respect to scalar multiplication and addition, but it does not simply distribute over products.

::: Proposition 3 (Product rule)
If $f, g$ are differentiable at $a$, then $fg$ is also differentiable at $a$, and

$$(fg)'(a)=f'(a) g(a)+f(a) g'(a)$$
:::
::: Proof
Adding and subtracting the same term in the average rate of change, we obtain

$$\frac{f(a+h)g(a+h)-f(a)g(a)}{h}=\frac{f(a+h)-f(a)}{h} g(a+h)+f(a) \frac{g(a+h)-g(a)}{h}$$

As $h \rightarrow 0$, the average rate of change in the first term converges to $f'(a)$, and $g(a+h)$ converges to $g(a)$ by the continuity of $g$ ([§Differentiation and Derivatives, ⁋Proposition 3](/en/math/calculus/derivatives#prop3){: data-lid="hzft9" }). Similarly, the average rate of change in the second term converges to $g'(a)$. Therefore the sum converges to $f'(a)g(a)+f(a)g'(a)$ by [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="edoso" }.
:::

Another useful result is the chain rule, which tells us how to differentiate a composite function.

::: Theorem 4 (Chain rule)
If $f$ is differentiable at $a$ and $g$ is differentiable at $b=f(a)$, then the composition $g \circ f$ is also differentiable at $a$, and

$$(g \circ f)'(a)=g'(f(a)) f'(a)$$
:::
::: Proof
Consider the function

$$G(y)=\begin{cases} \frac{g(y)-g(b)}{y-b}, & y \neq b,\\g'(b), & y=b \end{cases}$$

Since $g$ is differentiable at $b$, $G$ is continuous at $b$, and one checks that

$$g(y)-g(b)=G(y)(y-b)$$

for all $y$. Substituting $y=f(a+h)$ and dividing both sides by $h$, we have

$$\frac{g(f(a+h))-g(f(a))}{h}=G(f(a+h)) \frac{f(a+h)-f(a)}{h}$$

Now let $h \rightarrow 0$. By the continuity of $f$, the first factor on the right-hand side satisfies $G(f(a+h)) \rightarrow G(b)=g'(b)$, and the second factor converges to $f'(a)$ by definition, so the limit is $g'(f(a))f'(a)$. ([§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="gm0v4" })
:::

The quotient rule now follows as a corollary of the product rule and the chain rule.

::: Corollary 5 (Quotient rule)
If $f, g$ are differentiable at $a$ and $g(a) \neq 0$, then $f/g$ is also differentiable at $a$, and

$$\left(\frac{f}{g}\right)'(a)=\frac{f'(a) g(a)-f(a) g'(a)}{g(a)^2}$$
:::
::: Proof
Let $h(t)=1/t$. Then $1/g =h \circ g$, and by [§Differentiation and Derivatives, ⁋Example 2](/en/math/calculus/derivatives#ex2){: data-lid="1hzrt" } we have $h'(t)=-1/t^2$. Thus, by [Theorem 4](#thm4){: data-lid="xpo63" },

$$\left(\frac{1}{g}\right)'(a)=-\frac{g'(a)}{g(a)^2}$$

Applying the product rule to $f/g=f\cdot(1/g)$, we obtain

$$\left(\frac{f}{g}\right)'(a)=\frac{f'(a)}{g(a)}-\frac{f(a)g'(a)}{g(a)^2}=\frac{f'(a)g(a)-f(a)g'(a)}{g(a)^2}$$
:::

For instance, since $\tan x=\frac{\sin x}{\cos x}$, we have

$$(\tan x)'=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}=\sec^2 x$$

and similarly $(\cot x)'=-\csc^2 x$.

Finally, if a function is strictly monotone, the derivative of its inverse function can be read off directly, without a separate calculation.

::: Proposition 6 (Derivative of the inverse function)
Let $f$ be a continuous, strictly monotone function on an interval $I$, and let $f^{-1}$ be its inverse function. If $f$ is differentiable at $a \in I$ and $f'(a) \neq 0$, then $f^{-1}$ is also differentiable at $b=f(a)$, and

$$(f^{-1})'(b)=\frac{1}{f'(a)}=\frac{1}{f'(f^{-1}(b))}$$
:::
::: Proof
Let $J=f(I)$ be the image of $f$. By [§Continuous Functions, ⁋Proposition 7](/en/math/calculus/continuity#prop7){: data-lid="t16wr" }, $J$ is also an interval, and the inverse function $f^{-1} : J \rightarrow I$ exists and is continuous. Since $f$ is differentiable at $a$, the point $a$ lies in the interior of $I$[^1]. As $f$ is strictly monotone and $J$ is an interval, $J$ also contains a neighborhood of $b=f(a)$, so it makes sense to take the limit as $y \rightarrow b$.

For $y\in J$ with $y\neq b$, the points $x=f^{-1}(y)$ and $a=f^{-1}(b)$ are distinct, so we can rewrite the average rate of change of $f^{-1}$ as

$$\frac{f^{-1}(y)-f^{-1}(b)}{y-b}=\frac{x-a}{f(x)-f(a)}=\left(\frac{f(x)-f(a)}{x-a}\right)^{-1}$$

By the continuity of $f^{-1}$, we have $x \rightarrow a$ as $y\rightarrow b$, so the expression in parentheses on the right-hand side converges to $f'(a)$. Hence the average rate of change converges to $1/f'(a)$ by part 4 of [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="bpd9d" }. That is, $f^{-1}$ is differentiable at $b$ and $(f^{-1})'(b)=1/f'(a)$.
:::

{% diagram Math/Calculus/Differentiation_Rules-1.svg width="22.59em" alt="Graph and tangent line of an inverse function" %}

With this, we can also differentiate the inverses of the functions we examined earlier. For example, let $\ln x$ be the *logarithmic function*, the inverse of $e^x$. Since $(e^x)'=e^x$, as we saw above,

$$(\ln y)'=\frac{1}{e^{\ln y}}=\frac{1}{y}$$

Using this, we can extend the power rule to any real exponent $r$. Since $x^r=e^{r\ln x}$ for $x>0$, [Theorem 4](#thm4){: data-lid="9kebn" } gives

$$(x^r)'=e^{r\ln x}\cdot\frac{r}{x}=rx^{r-1}$$

Similarly, writing the exponential function with base $b>0$ as $b^x=e^{x\ln b}$ and differentiating by the chain rule, we get

$$(b^x)'=b^x\ln b$$

When $b\neq 1$, the inverse of $b^x$ is $\log_b x$. The change-of-base formula $\log_b x=(\ln x)/(\ln b)$ (or a direct application of the inverse function rule) gives

$$(\log_b x)'=\frac{1}{x\ln b}$$

Trigonometric functions are not bijective on the whole real line, so we must restrict their domains appropriately. For example, let $\arcsin$ be the inverse of the restriction of $\sin$ to $(-\pi/2, \pi/2)$. Here $f'(x)=\cos x$, and since $\cos x$ is positive on this interval, it equals $\sqrt{1-\sin^2 x}$. This gives

$$(\arcsin y)'=\frac{1}{\sqrt{1-y^2}} \qquad (\lvert y\rvert<1)$$

Similarly, let $\arccos$ be the inverse of the restriction of $\cos x$ to $(0,\pi)$. Using $\sin x=\sqrt{1-\cos^2 x}$ on this interval, we can show that

$$(\arccos y)'=-\frac{1}{\sqrt{1-y^2}} \qquad (\lvert y\rvert<1)$$

For $\arctan$, the inverse of the restriction of $\tan x$ to $(-\pi/2,\pi/2)$, the derivative of $\tan x$ found above and the identity $1+\tan^2 x=\sec^2 x$ give

$$(\arctan y)'=\frac{1}{1+y^2}$$

The following counterexample readily dispels a common misconception about differentiability.

::: Example 7
Define the function $f$ for $x\neq 0$ by

$$f(x)=x^2\sin\frac{1}{x}$$

and set $f(0)=0$. Then the average rate of change at $0$ is

$$\frac{f(h)-f(0)}{h}=h\sin\frac{1}{h}$$

which converges to $0$ as $h\rightarrow 0$ by [§Limits of Functions, ⁋Example 11](/en/math/calculus/functions_and_limits#ex11){: data-lid="i73q8" }, so $f'(0)=0$.

For $x\neq 0$, however, [Proposition 3](#prop3){: data-lid="y57o8" } and [Theorem 4](#thm4){: data-lid="fbtpr" } give

$$f'(x)=2x\sin\frac{1}{x}-\cos\frac{1}{x}$$

Because of the second term on the right-hand side, $f'(x)$ has no limit as $x\rightarrow 0$, so $f'$ is discontinuous at $0$. Thus $f$ is differentiable everywhere, yet it is not $C^1$ because its derivative is discontinuous at $0$. ([§Differentiation and Derivatives, ⁋Definition 6](/en/math/calculus/derivatives#def6){: data-lid="gd3pp" })

{% diagram Math/Calculus/Differentiation_Rules-2.svg width="36.19em" alt="x^2 sin(1/x) and its derivative" %}
:::

In other words, differentiability at every point does not guarantee that the derivative is continuous, and so the derivative $f'(a)$ at a point $a$ may differ from the limit of $f'(x)$ as $x\rightarrow a$.

## Applications of Differentiation

We conclude this post by seeing how to apply the rules above. First, [Proposition 1](#prop1){: data-lid="ms3m5" } can be used to find the value of a series, although this somewhat reverses its intended role.

::: Example 8 (Sum of an Infinite Series)
Let us differentiate both sides of the geometric series ([§Infinite Series, ⁋Example 2](/en/math/calculus/series#ex2){: data-lid="we10a" })

$$\frac{1}{1-x}=\sum_{n=0}^\infty x^n \qquad (\lvert x\rvert<1)$$

By [Theorem 4](#thm4){: data-lid="jve2i" }, the left-hand side gives

$$\left(\frac{1}{1-x}\right)'=1/(1-x)^2$$

and by [Proposition 1](#prop1){: data-lid="p7bvq" } the right-hand side gives $\sum_{n\geq 1} n x^{n-1}$, so

$$\sum_{n=1}^\infty n x^{n-1}=\frac{1}{(1-x)^2} \qquad (\lvert x\rvert<1)$$

Multiplying both sides by $x$, we obtain

$$\sum_{n\geq 1} n x^n=\frac{x}{(1-x)^2}$$

For instance, substituting $x=1/2$ gives the sum $\sum_{n\geq 1} n/2^n=2$.
:::

The second application is closer to the subject of calculus itself and gives techniques for actually differentiating a given function.

::: Example 9 (Various Differentiation Techniques)
Suppose we want the slope of the tangent line at a point on the unit circle $x^2+y^2=1$. The straightforward way is to set $y=\sqrt{1-x^2}$ or $y=-\sqrt{1-x^2}$, depending on the location of the point, and compute the derivative directly using [Theorem 4](#thm4){: data-lid="bwzm5" }.

In such a situation we can instead use *implicit differentiation*. Without solving the equation between $x$ and $y$ explicitly for $y$, we regard $y$ as a differentiable function of $x$ near the point in question, differentiate both sides with respect to $x$, and solve for $y'$. For example, differentiating both sides of $x^2+y^2=1$ with respect to $x$ and applying [Theorem 4](#thm4){: data-lid="1ba1e" } to $y^2$, we get

$$2x+2y y'=0$$

so $y'=-x/y$ wherever $y \neq 0$, which gives the slope of the tangent line at any such point $(x_0,y_0)$.

For a function with a variable in the exponent, it is convenient to use *logarithmic differentiation*, in which we take the logarithm of both sides before differentiating. For example, let $y=x^x$ for $x>0$. Taking logarithms gives $\ln y=x\ln x$, and differentiating both sides using $(\ln y)'=y'/y$ and the product rule, we obtain

$$\frac{y'}{y}=\ln x+1 \quad\implies\quad y'=x^x(\ln x+1)$$
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.

---

[^1]: The same argument works when $a$ is an endpoint of $I$ and only the right-hand or left-hand derivative of [§Differentiation and Derivatives, ⁋Definition 7](/en/math/calculus/derivatives#def7){: data-lid="ubge1" } exists, that is, when $f$ is differentiable only from one side. In this case $b=f(a)$ is an endpoint of $J$, and we consider the one-sided derivative there.
