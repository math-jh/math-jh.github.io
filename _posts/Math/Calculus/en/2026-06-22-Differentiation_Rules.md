---
title: "Differentiation Rules"
description: "We obtain the derivative of the exponential function through term-by-term differentiation of power series, and summarize the derivatives of trigonometric functions together with the product, chain, quotient, and inverse function rules. This makes it possible to systematically differentiate functions formed from elementary functions."
excerpt: "Termwise power series differentiation, elementary function derivatives, product, quotient, and chain rules"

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

In [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="4405y" }, we saw that differentiation preserves addition. In general, however, differentiation does *not* behave well with infinite sums, so unlike for polynomials, the differentiation of power series does not follow directly from that proposition, and the following proposition is important.

::: Proposition 1 (Term-by-term differentiation of power series)
If a power series $f(x)=\sum_{n=0}^\infty c_n x^n$ has radius of convergence $R>0$, then $f$ is differentiable on $\lvert x\rvert<R$ with

$$f'(x)=\sum_{n=1}^\infty n c_n x^{n-1}$$

and this series also has radius of convergence $R$.
:::

The proof of this proposition also belongs to the realm of analysis (even though we could do it now), so we will accept it as a fact and move on. Since the derivative series still has radius of convergence $R$, applying this proposition repeatedly immediately shows that a power series is infinitely differentiable on $\lvert x\rvert<R$. However, we must note that convergence at the boundary points $\lvert x\rvert=R$ is not necessarily preserved under differentiation; for example, the series $\sum_{n=1}^\infty x^n/n$ considered right after [§Power Series, ⁋Theorem 2](/en/math/calculus/power_series#thm2){: data-lid="0vs7e" } has domain of convergence $[-1,1)$, whereas its term-by-term derivative $\sum_{n=1}^\infty x^{n-1}$ diverges at $x=-1$, shrinking the domain of convergence to $(-1,1)$.

## Derivatives of trigonometric and exponential functions

Before examining the differentiation rules in earnest, we derive the derivatives of the functions we have already seen. The simplest case is polynomials, whose derivatives we already computed right after [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="kpn80" }, and since we verified in [Proposition 1](#prop1){: data-lid="d3yu1" } above that power series can also be differentiated term by term, we can differentiate functions defined by power series as well.

First, the exponential function was defined in [§Power Series, ⁋Example 3](/en/math/calculus/power_series#ex3){: data-lid="00w8x" } by $e^x=\sum_{n\geq 0} x^n/n!$. Applying [Proposition 1](#prop1){: data-lid="z8pkw" } gives its derivative as the sum of the term-by-term derivatives

$$(e^x)'=\sum_{n=1}^\infty n \frac{x^{n-1}}{n!}=\sum_{n=1}^\infty \frac{x^{n-1}}{(n-1)!}=\sum_{m=0}^\infty \frac{x^m}{m!}=e^x$$

so we see that the exponential function $e^x$ returns itself no matter how many times it is differentiated. In high school, this result was obtained from the following limit:

$$\lim_{h\rightarrow 0}(e^h-1)/h=1$$

We will soon express the trigonometric functions as power series as well, but to do so we must in any case obtain their derivatives by a separate route. We already obtained the limit

$$\lim_{h \rightarrow 0} \frac{\sin h}{h}=1$$

in [§Limits of Functions, ⁋Example 10](/en/math/calculus/functions_and_limits#ex10){: data-lid="gvxns" }, and from the inequality $\lvert 1-\cos h\rvert \leq h^2/2$ established in the same example we have $\lvert(1-\cos h)/h\rvert \leq \lvert h\rvert/2$, so we know the analogous limit

$$\lim_{h \rightarrow 0} \frac{1-\cos h}{h}=0$$

as well. Then, using these, we can prove the following.

::: Proposition 2 (Derivatives of trigonometric functions)
At every point, $(\sin x)'=\cos x$ and $(\cos x)'=-\sin x$.
:::

::: Proof
By the addition formula $\sin(x+h)=\sin x\cos h+\cos x \sin h$, we have

$$\frac{\sin(x+h)-\sin x}{h}=\sin x \cdot \frac{\cos h-1}{h}+\cos x \cdot \frac{\sin h}{h}$$

and as $h \rightarrow 0$, its value converges by the two limits above to $\sin x \cdot 0+\cos x \cdot 1=\cos x$. The derivative of $\cos x$ is obtained in the same way.
:::

## Differentiation rules

We now define the differentiation rules that apply to general forms. In [§Differentiation and Derivatives, ⁋Proposition 5](/en/math/calculus/derivatives#prop5){: data-lid="ogd67" }, we saw that differentiation behaves well with respect to scalar multiplication and addition, but it does not simply distribute over products.

::: Proposition 3 (Product rule)
If $f, g$ are differentiable at $a$, then $fg$ is also differentiable at $a$ with

$$(fg)'(a)=f'(a) g(a)+f(a) g'(a)$$
:::
::: Proof
Adding and subtracting the same term in the difference quotient, we obtain

$$\frac{f(a+h)g(a+h)-f(a)g(a)}{h}=\frac{f(a+h)-f(a)}{h} g(a+h)+f(a) \frac{g(a+h)-g(a)}{h}$$

We know that as $h \rightarrow 0$, the difference quotient in the first term converges to $f'(a)$, and $g(a+h)$ converges to $g(a)$ by the continuity of $g$ ([§Differentiation and Derivatives, ⁋Proposition 3](/en/math/calculus/derivatives#prop3){: data-lid="hzft9" }). Similarly, the difference quotient in the second term converges to $g'(a)$, and therefore by [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="edoso" }, the sum converges to $f'(a)g(a)+f(a)g'(a)$.
:::

Another useful result is the chain rule, which concerns differentiating composite functions as follows.

::: Theorem 4 (Chain rule)
If $f$ is differentiable at $a$ and $g$ is differentiable at $b=f(a)$, then the composition $g \circ f$ is also differentiable at $a$, and

$$(g \circ f)'(a)=g'(f(a)) f'(a)$$

holds.
:::
::: Proof
Consider the function

$$G(y)=\begin{cases} \frac{g(y)-g(b)}{y-b}, & y \neq b,\\g'(b), & y=b \end{cases}$$

Then, since $g$ is differentiable, $G$ is continuous at $b$, and for all $y$ we can verify the identity

$$g(y)-g(b)=G(y)(y-b)$$

Now, substituting $y=f(a+h)$ into this equation and dividing both sides by $h$, we have

$$\frac{g(f(a+h))-g(f(a))}{h}=G(f(a+h)) \frac{f(a+h)-f(a)}{h}$$

Taking the limit of this equality as $h \rightarrow 0$, the first factor on the right-hand side converges as $G(f(a+h)) \rightarrow G(b)=g'(b)$ by the continuity of $f$, and the second factor converges to $f'(a)$ by definition, so the limit is $g'(f(a))f'(a)$. ([§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="gm0v4" })
:::

Now the quotient rule follows as a corollary of the product rule and the chain rule.

::: Corollary 5 (Quotient rule)
If $f, g$ are differentiable at $a$ and $g(a) \neq 0$, then $f/g$ is also differentiable at $a$, and

$$\left(\frac{f}{g}\right)'(a)=\frac{f'(a) g(a)-f(a) g'(a)}{g(a)^2}$$

holds.
:::
::: Proof
If we define the function $h(t)=1/t$, then $1/g =h \circ g$, and by [§Differentiation and Derivatives, ⁋Example 2](/en/math/calculus/derivatives#ex2){: data-lid="1hzrt" } we have $h'(t)=-1/t^2$. Thus, by [Theorem 4](#thm4){: data-lid="xpo63" },

$$\left(\frac{1}{g}\right)'(a)=-\frac{g'(a)}{g(a)^2}$$

Now, applying the product rule to $f/g=f\cdot(1/g)$, we obtain

$$\left(\frac{f}{g}\right)'(a)=\frac{f'(a)}{g(a)}-\frac{f(a)g'(a)}{g(a)^2}=\frac{f'(a)g(a)-f(a)g'(a)}{g(a)^2}$$
:::

For instance, since $\tan x=\frac{\sin x}{\cos x}$, we have

$$(\tan x)'=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}=\sec^2 x$$

and by the same method, $(\cot x)'=-\csc^2 x$.

Finally, if a function is strictly monotone, the derivative of its inverse function is also obtained directly without needing a separate calculation.

::: Proposition 6 (Derivative of the inverse function)
Let $f$ be a continuous, strictly monotone function on an interval $I$, and let $f^{-1}$ be its inverse function. If $f$ is differentiable at $a \in I$ with $f'(a) \neq 0$, then the inverse function $f^{-1}$ is also differentiable at $b=f(a)$ and

$$(f^{-1})'(b)=\frac{1}{f'(a)}=\frac{1}{f'(f^{-1}(b))}$$

holds.
:::
::: Proof
Let $J=f(I)$ be the image of the given function $f$. By [§Continuous Functions, ⁋Proposition 7](/en/math/calculus/continuity#prop7){: data-lid="t16wr" }, $J$ is also an interval and the inverse function $f^{-1} : J \rightarrow I$ exists and is continuous. In particular, since $f$ is differentiable at $a$, $a$ lies in the interior of $I$[^1], and from the fact that $f$ is strictly monotone and $J$ is an interval, a neighborhood of $b=f(a)$ is also contained in $J$, so we see that the limit as $y \rightarrow b$ is well-defined.

Now, for $y\in J$ with $y\neq b$, $x=f^{-1}(y)$ and $a=f^{-1}(b)$ are distinct, so we can rewrite the difference quotient of $f^{-1}$ as

$$\frac{f^{-1}(y)-f^{-1}(b)}{y-b}=\frac{x-a}{f(x)-f(a)}=\left(\frac{f(x)-f(a)}{x-a}\right)^{-1}$$

Then, by the continuity of $f^{-1}$, we have $x \rightarrow a$ as $y\rightarrow b$, and the expression inside the parentheses on the right-hand side converges to $f'(a)$. Hence, by the fourth result of [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="bpd9d" }, the difference quotient above converges to $1/f'(a)$. That is, $f^{-1}$ is differentiable at $b$ and $(f^{-1})'(b)=1/f'(a)$.
:::

{% diagram Math/Calculus/Differentiation_Rules-1.svg width="22.59em" alt="Graph and tangent line of an inverse function" %}

With this, we can also differentiate the inverses of the functions we examined earlier. For example, for the *logarithmic function* $\ln x$, the inverse of $e^x$, we verified above that $(e^x)'=e^x$, so we can deduce that

$$(\ln y)'=\frac{1}{e^{\ln y}}=\frac{1}{y}$$

Using this, we can extend the power rule to any real exponent $r$. Indeed, since $x^r=e^{r\ln x}$ for $x>0$, [Theorem 4](#thm4){: data-lid="9kebn" } gives

$$(x^r)'=e^{r\ln x}\cdot\frac{r}{x}=rx^{r-1}$$

Similarly, writing an exponential function with base $b>0$ as $b^x=e^{x\ln b}$ and differentiating via the chain rule, we can verify that

$$(b^x)'=b^x\ln b$$

and when $b\neq 1$, for the inverse of $b^x$, namely $\log_b x$, (using the inverse function rule directly or) using the change-of-base formula $\log_b x=(\ln x)/(\ln b)$, we obtain

$$(\log_b x)'=\frac{1}{x\ln b}$$

Meanwhile, for trigonometric functions, if we take the entire real line as the domain, the function is not a bijection, so we must restrict the domain appropriately. For example, if we restrict $\sin$ to $(-\pi/2, \pi/2)$, then for its inverse $\arcsin$ we have $f'(x)=\cos x$; since $\cos x$ is positive on this interval, we can write it as $\sqrt{1-\sin^2 x}$, which gives

$$(\arcsin y)'=\frac{1}{\sqrt{1-y^2}} \qquad (\lvert y\rvert<1)$$

Similarly, restricting the domain of $\cos x$ to $(0,\pi)$ yields the inverse $\arccos$, and using $\sin x=\sqrt{1-\cos^2 x}$ on this interval, we can also show that

$$(\arccos y)'=-\frac{1}{\sqrt{1-y^2}} \qquad (\lvert y\rvert<1)$$

and restricting the domain of $\tan x$ to $(-\pi/2,\pi/2)$ yields $\arctan$, for which we can show from the derivative above and the identity $1+\tan^2 x=\sec^2 x$ that

$$(\arctan y)'=\frac{1}{1+y^2}$$

The following counterexample easily corrects a misconception about differentiability.

::: Example 7
Define the function $f$ for $x\neq 0$ by

$$f(x)=x^2\sin\frac{1}{x}$$

and set $f(0)=0$. Then the difference quotient at $0$ is

$$\frac{f(h)-f(0)}{h}=h\sin\frac{1}{h}$$

and by [§Limits of Functions, ⁋Example 11](/en/math/calculus/functions_and_limits#ex11){: data-lid="i73q8" }, this converges to $0$ as $h\rightarrow 0$, so $f'(0)=0$.

However, for $x\neq 0$, by [Proposition 3](#prop3){: data-lid="y57o8" } and [Theorem 4](#thm4){: data-lid="fbtpr" }, we have

$$f'(x)=2x\sin\frac{1}{x}-\cos\frac{1}{x}$$

and hence, in the limit $x\rightarrow 0$, $f'(x)$ has no limit because of the second term on the right-hand side, so it is discontinuous at $0$. Thus $f$ is differentiable everywhere, yet its derivative is discontinuous at $0$, so it is not $C^1$. ([§Differentiation and Derivatives, ⁋Definition 6](/en/math/calculus/derivatives#def6){: data-lid="gd3pp" })

{% diagram Math/Calculus/Differentiation_Rules-2.svg width="36.19em" alt="x^2 sin(1/x) and its derivative" %}
:::

In other words, being differentiable at every point does not guarantee the continuity of the derivative, and therefore the derivative $f'(a)$ at a point $a$ and the limit of the derivative $f'(x)$ as $x\rightarrow a$ may differ.

## Applications of Differentiation

Finally, we conclude this post by seeing how to apply the rules we have examined so far. First, [Proposition 1](#prop1){: data-lid="ms3m5" } can be used, somewhat in the reverse direction, to find the value of a series.

::: Example 8 (Sum of an Infinite Series)
Let us differentiate both sides of the geometric series ([§Infinite Series, ⁋Example 2](/en/math/calculus/series#ex2){: data-lid="we10a" })

$$\frac{1}{1-x}=\sum_{n=0}^\infty x^n \qquad (\lvert x\rvert<1)$$

By [Theorem 4](#thm4){: data-lid="jve2i" }, the left-hand side gives

$$\left(\frac{1}{1-x}\right)'=1/(1-x)^2$$

and applying [Proposition 1](#prop1){: data-lid="p7bvq" } to the right-hand side yields $\sum_{n\geq 1} n x^{n-1}$, so

$$\sum_{n=1}^\infty n x^{n-1}=\frac{1}{(1-x)^2} \qquad (\lvert x\rvert<1)$$

Multiplying both sides by $x$, we obtain

$$\sum_{n\geq 1} n x^n=\frac{x}{(1-x)^2}$$

For instance, substituting $x=1/2$, we can also compute the sum of the series $\sum_{n\geq 1} n/2^n=2$.
:::

The second application is a result somewhat better suited to this category of calculus, giving rules for actually differentiating a given function.

::: Example 9 (Various Differentiation Techniques)
Consider finding the slope of the tangent line at a point on the unit circle $x^2+y^2=1$. To find this without any trick, one would first have to set $y=\sqrt{1-x^2}$ or $y=-\sqrt{1-x^2}$ depending on the location of the given point, apply [Theorem 4](#thm4){: data-lid="bwzm5" }, and carry out the calculation directly.

What we can use in such a situation is *implicit differentiation*: without solving the equation relating $x$ and $y$ explicitly for $y$, we regard $y$ as a differentiable function of $x$ in a neighborhood of the point at which we want to find the derivative, differentiate both sides with respect to $x$, and solve for $y'$. For example, when differentiating both sides of $x^2+y^2=1$ with respect to $x$, applying [Theorem 4](#thm4){: data-lid="1ba1e" } to $y^2$ gives

$$2x+2y y'=0$$

so at a point where $y \neq 0$ we obtain $y'=-x/y$, and hence we can find the slope of the tangent line at such a point $(x_0,y_0)$.

On the other hand, for a function with a variable in the exponent, it is convenient to use *logarithmic differentiation*, in which we take the logarithm of both sides before differentiating. For example, for the function $y=x^x$ defined for $x>0$, taking the logarithm gives $\ln y=x\ln x$; differentiating both sides using $(\ln y)'=y'/y$ and the product rule, we obtain

$$\frac{y'}{y}=\ln x+1 \quad\implies\quad y'=x^x(\ln x+1)$$
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.

---

[^1]: Even when $a$ is an endpoint of $I$, so that only the right-hand or left-hand derivative from [§Differentiation and Derivatives, ⁋Definition 7](/en/math/calculus/derivatives#def7){: data-lid="ubge1" } exists (that is, when the function is differentiable only on one side), the exact same argument holds. In this case, $b=f(a)$ becomes an endpoint of $J$, and we simply consider the one-sided derivative at that point.
