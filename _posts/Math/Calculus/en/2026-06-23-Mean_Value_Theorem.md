---
title: "Mean Value Theorem"
description: "We prove Rolle's theorem, the Mean Value Theorem, and Cauchy's mean value theorem, and use them to develop the main applications of the derivative: tests for monotonicity, extrema, and convexity, L'Hôpital's rule, and optimization."
excerpt: "A proof of the Mean Value Theorem, tests for monotonicity, extrema, and convexity, L'Hôpital's rule, and optimization"

categories: [Math / Calculus]
permalink: /en/math/calculus/mean_value_theorem
sidebar: 
    nav: "calculus-en"

date: 2026-06-23
weight: 8
translated_at: 2026-12-05T19:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-06T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We know what the derivative of a function is and how to differentiate a fairly wide range of functions. We now turn to the question of how the derivative encodes information about the original function.

## Rolle's Theorem and the Mean Value Theorem

We begin with the following definition.

::: Definition 1
A function $f$ has a *local maximum* at a point $c$ if $f(x) \leq f(c)$ for all $x$ in some open interval containing $c$. A *local minimum* is defined symmetrically, and either one is called a *local extremum*.
:::

Intuitively, $f$ has a local maximum or minimum at $c$ if, once we restrict attention to a sufficiently small neighborhood of $c$, the value at $c$ looks like the maximum or minimum of the function. The most basic result about local extrema is the following.

::: Theorem 2 (Fermat)
If a function $f$ defined on an interval $I$ has a local extremum at an interior point $c$ and is differentiable at $c$, then $f'(c)=0$.
:::
::: Proof
It suffices to consider the case where $f$ has a local maximum at $c$, since a local minimum of $f$ is a local maximum of $-f$.

Since $f(x) \leq f(c)$ for all $x$ near $c$, the numerator of the difference quotient

$$\frac{f(c+h)-f(c)}{h}$$

is at most $0$ whenever $\lvert h\rvert$ is sufficiently small. For such $h$, the quotient is therefore at most $0$ when $h>0$ and at least $0$ when $h<0$, so $f'_+(c)\leq 0$ and $f'_-(c)\geq 0$. But $f$ is differentiable at $c$, so

$$f'(c)=f'_+(c)=f'_-(c)$$

and the only possibility is $f'(c)=f'_+(c)=f'_-(c)=0$. ([§Differentiation and Derivatives, ⁋Definition 7](/en/math/calculus/derivatives#def7){: data-lid="o34dh" })
:::

A point where the derivative is $0$ or does not exist is called a *critical point*. In these terms, [Theorem 2](#thm2){: data-lid="v3cwz" } says that the (interior) local extrema of a differentiable function occur at critical points. The converse is false in general: the function $f(x)=x^3$ satisfies $f'(0)=0$ but has no local extremum at $x=0$.

We can now prove the Mean Value Theorem, which is the goal of this post. We begin with Rolle's theorem, a special case that is nevertheless almost equivalent to the Mean Value Theorem.

::: Theorem 3 (Rolle)
If $f$ is continuous on the closed interval $[a,b]$, differentiable on the open interval $(a,b)$, and $f(a)=f(b)$, then there exists $c \in (a,b)$ such that $f'(c)=0$.
:::
::: Proof
Since $f$ is continuous on $[a,b]$, it attains a maximum and a minimum on $[a,b]$ by [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="m699v" }. If both are attained only at the endpoints, then since $f(a)=f(b)$, the maximum and minimum are equal, so $f$ is constant and $f'=0$ at every interior point. Otherwise, at least one of them is attained at an interior point $c$. Then $f$ has a local extremum at $c$, and hence $f'(c)=0$ by [Theorem 2](#thm2){: data-lid="n724d" }.
:::

The Mean Value Theorem drops the assumption in [Theorem 3](#thm3){: data-lid="z8bzb" } that the function takes equal values at the two endpoints. Intuitively, we *tilt* the horizontal line through the two endpoints into a sloped one.

{% interactive Math/Calculus/Mean_Value_Theorem-1 width="24em" alt="Tangent line parallel to the secant" %}

In the figure above, the line joining the two endpoints has slope $(f(b)-f(a))/(b-a)$, and the Mean Value Theorem states that the derivative equals this slope at some interior point of the interval. This picture also makes it clear how to deduce the theorem from [Theorem 3](#thm3){: data-lid="517sj" }.

::: Theorem 4 (Mean Value Theorem)
If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then

$$f'(c)=\frac{f(b)-f(a)}{b-a}$$

holds for some $c \in (a,b)$.
:::
::: Proof
We subtract the line joining the two endpoints and apply [Theorem 3](#thm3){: data-lid="2vsww" }. The auxiliary function

$$g(x)=f(x)-\left[ f(a)+\frac{f(b)-f(a)}{b-a}(x-a) \right]$$

is continuous on $[a,b]$ and differentiable on $(a,b)$, and $g(a)=g(b)=0$. By [Theorem 3](#thm3){: data-lid="mzwsj" }, $g'(c)=0$ for some $c \in (a,b)$, and since $g'(c)=f'(c)-(f(b)-f(a))/(b-a)$, the theorem follows.
:::

## Applications of the Mean Value Theorem

We now examine in earnest how [Theorem 4](#thm4){: data-lid="1cmzw" } determines the shape of a function. The simplest example is that a function whose derivative is $0$ everywhere is constant.

::: Corollary 5
If $f$ is differentiable on an interval $I$ and $f'(x)=0$ at every point, then $f$ is constant on $I$. Therefore, if $f'=g'$, then $f-g$ is constant.
:::

::: Proof
For any two points $x_1<x_2$ in $I$, applying [Theorem 4](#thm4){: data-lid="5mly6" } to $[x_1, x_2]$ gives $f(x_2)-f(x_1)=f'(c)(x_2-x_1)=0$ for some $c$, since $f'(c)=0$ by assumption. Thus $f(x_1)=f(x_2)$, and $f$ is constant. The second claim follows immediately from the first because the derivative of $f-g$ is $0$.
:::

The next result generalizes [Theorem 4](#thm4){: data-lid="ynuvk" }. The right-hand side in [Theorem 4](#thm4){: data-lid="gygau" } can be read as the ratio of the increase $f(b)-f(a)$ of $f$ to the increase $g(b)-g(a)=b-a$ of the function $g(x)=x$, and we now allow $g(x)$ to be a general function.

::: Theorem 6 (Cauchy)
If $f, g$ are continuous on $[a,b]$ and differentiable on $(a,b)$, then the equality

$$\bigl(f(b)-f(a)\bigr)g'(c)=\bigl(g(b)-g(a)\bigr)f'(c)$$

holds for some $c \in (a,b)$. In particular, if $g(a) \neq g(b)$ and $g' \neq 0$, then $(f(b)-f(a))/(g(b)-g(a))=f'(c)/g'(c)$.
:::
::: Proof
Define the auxiliary function $h(x)=\bigl(f(b)-f(a)\bigr)g(x)-\bigl(g(b)-g(a)\bigr)f(x)$. Then $h(a)=h(b)=f(b)g(a)-f(a)g(b)$. By [Theorem 3](#thm3){: data-lid="dq0sk" }, $h'(c)=0$ for some $c \in (a,b)$, which is precisely the claimed equality.
:::

In particular, setting $g(x)=x$ in [Theorem 6](#thm6){: data-lid="omdku" } gives $g'(c)=1$ and $g(b)-g(a)=b-a$, recovering [Theorem 4](#thm4){: data-lid="h1271" }.

Theorems of this form are most often used to read off from the sign of the derivative whether a function is increasing or decreasing. Once the difference $f(x_2)-f(x_1)$ is written as $f'(c)(x_2-x_1)$, its sign is determined by the sign of the derivative.

::: Proposition 7
Let $f$ be continuous on an interval $I$ and differentiable on the interior of $I$. If $f'(x)>0$ at every interior point of $I$, then $f$ is strictly increasing on $I$, and if $f'(x)<0$, it is strictly decreasing. More weakly, if $f'(x) \geq 0$ at every interior point, then $f$ is non-decreasing.
:::

::: Proof
Pick any two points $x_1<x_2$ in $I$. Then $[x_1, x_2]$ is contained in $I$ and $(x_1, x_2)$ lies in the interior of $I$, so applying [Theorem 4](#thm4){: data-lid="8h96y" } to $[x_1, x_2]$ gives

$$f(x_2)-f(x_1)=f'(c)(x_2-x_1), \qquad c \in (x_1, x_2)$$

for some $c$. Since $x_2-x_1>0$, the right-hand side has the same sign as $f'(c)$. Thus, if $f'>0$ everywhere, then $f(x_2)-f(x_1)>0$, i.e., $f(x_1)<f(x_2)$, so $f$ is strictly increasing; if $f'<0$, the same argument shows that $f$ is strictly decreasing; and if $f'\geq 0$, then $f(x_2)-f(x_1)\geq 0$, so $f$ is non-decreasing.
:::

This criterion is one of the most practical ways in which the derivative controls the function. Note, however, that a strictly increasing function need *not* satisfy $f'>0$ at every point. For instance, $f(x)=x^3$ is strictly increasing on $\mathbb{R}$, yet $f'(0)=0$. The first part of [Proposition 7](#prop7){: data-lid="x8cfq" } thus gives a sufficient condition, not a necessary one.

::: Example 8
As an application of the result above, let us show that $\ln(1+x)\leq x$ for all $x>-1$. Setting $f(x)=x-\ln(1+x)$, we have $f(0)=0$ and

$$f'(x)=1-\frac{1}{1+x}=\frac{x}{1+x}$$

so $f'$ is negative for $-1<x<0$ and positive for $x>0$. By [Proposition 7](#prop7){: data-lid="11ha4" }, $f$ is strictly decreasing on $(-1, 0]$ and strictly increasing on $[0, \infty)$, so if $-1<x<0$ then $f(x)>f(0)=0$, and if $x>0$ then $f(x)>f(0)=0$. Thus, in both cases, $x>\ln(1+x)$.

{% diagram Math/Calculus/Mean_Value_Theorem-2.svg width="28.68em" alt="Comparison of ln(1+x) and x" %}
:::

Looking at the identity $f(b)-f(a)=f'(c)(b-a)$ in [Theorem 4](#thm4){: data-lid="0aups" } from a slightly different angle, we obtain a more quantitative result: the minimum and maximum of $f'(x)$ on $[a,b]$ control the difference in function values.

::: Proposition 9
If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $m \leq f'(x) \leq M$ for all $x$, then

$$m(b-a) \leq f(b)-f(a) \leq M(b-a)$$

In particular, if $\lvert f'(x)\rvert \leq L$, then $\lvert f(b)-f(a)\rvert \leq L\lvert b-a\rvert$.
:::
::: Proof
By [Theorem 4](#thm4){: data-lid="wcl4r" }, there is $c \in (a,b)$ such that $f(b)-f(a)=f'(c)(b-a)$. Since $m \leq f'(c) \leq M$ by assumption and $b-a>0$, multiplying through by $b-a$ gives

$$m(b-a) \leq f'(c)(b-a) \leq M(b-a)$$

and the middle term is $f(b)-f(a)$. The second claim is the case $m=-L$, $M=L$.
:::

[Theorem 3](#thm3){: data-lid="crjto" } can also be used to bound the number of roots of a function in terms of the number of roots of its derivative, since between any two distinct roots of a function there must lie at least one root of its derivative.

{% diagram Math/Calculus/Mean_Value_Theorem-3.svg width="14.76em" alt="Parabola and tangent lines for root separation" %}

Intuitively, after passing through one root, the function must *turn around* for its value to return to $0$ at the next, and the derivative vanishes where it turns. The precise statement is as follows.

::: Proposition 10
If a function $f$ is differentiable on an interval $I$ and $f'$ has at most $k$ roots in $I$, then $f$ has at most $k+1$ roots in $I$.
:::

::: Proof
Suppose to the contrary that $f$ has $k+2$ distinct roots $x_0<x_1<\cdots<x_k<x_{k+1}$ in $I$. On each interval $[x_{i-1}, x_i]$ between consecutive roots, we have $f(x_{i-1})=f(x_i)=0$, so by [Theorem 3](#thm3){: data-lid="27rz2" },

$$f'(c_i)=0, \qquad c_i \in (x_{i-1}, x_i)$$

for some $c_i$. The points $c_1<c_2<\cdots<c_{k+1}$ obtained in this way are $k+1$ distinct roots of $f'$, contradicting the assumption that $f'$ has at most $k$ roots. Therefore, $f$ has at most $k+1$ roots.
:::

This principle is especially useful for counting the roots of functions that are not polynomials. The roots of a low-degree polynomial can sometimes be found with powerful tools such as factorization and root formulas, but this is far from trivial for more complicated polynomials, let alone for arbitrary functions. The next example illustrates the principle with a polynomial that does not factor.

::: Example 11
Let us show that the equation $x^3+x-1=0$ has exactly one real root. Setting $f(x)=x^3+x-1$, we have $f(0)=-1<0$ and $f(1)=1>0$, so by [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="f44rx" }, there is at least one root in $(0, 1)$. On the other hand,

$$f'(x)=3x^2+1>0$$

so $f'$ has no roots. Taking $k=0$ in [Proposition 10](#prop10){: data-lid="v03on" }, we see that $f$ has at most one root, and therefore *exactly* one real root.

{% diagram Math/Calculus/Mean_Value_Theorem-4.svg width="23.36em" alt="Graph of x^3+x-1" %}
:::

Recall from [Theorem 2](#thm2){: data-lid="nc9bw" } that local extrema occur only at critical points. To find the local extrema, we therefore first locate the critical points, which is relatively easy, and then determine which of them actually give local extrema. The next proposition helps with the second step.

::: Proposition 12
Suppose $f$ is continuous in a neighborhood of $c$ and differentiable in a neighborhood of $c$ except possibly at $c$. If $f'>0$ to the left of $c$ and $f'<0$ to the right of $c$, then $f$ has a local maximum at $c$. If the signs are reversed, it has a local minimum; if there is no sign change, there is no local extremum.
:::
::: Proof
By [Proposition 7](#prop7){: data-lid="5uvtb" }, $f$ is increasing on an interval to the left of $c$ and decreasing on an interval to the right of $c$, so $f(x) \leq f(c)$ for all $x$ in a neighborhood of $c$. Thus $f$ has a local maximum at $c$. The remaining cases are proved in the same way.
:::

This proposition covers not only differentiable functions but also continuous functions that fail to be differentiable at a single point, such as $y=\lvert x\rvert$.

By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="erg9y" }, a continuous function on a closed interval $[a, b]$ always attains a maximum and a minimum. Since a maximum or minimum attained in the interior of the interval is by definition a local extremum, examining the critical points gives a rough idea of where they occur. The following proposition shows that once the two endpoints are added to these candidates, the maximum and minimum are always among them.

::: Proposition 13
If a function $f$ is continuous on the closed interval $[a, b]$ and differentiable on $(a, b)$, then the maximum and minimum of $f$ each occur at a critical point in $(a, b)$ or at one of the endpoints $a, b$.
:::
::: Proof
By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="g687d" }, $f$ attains its maximum at some point $c \in [a, b]$. If $c$ lies in the interior $(a, b)$, then $f$ has in particular a local maximum at $c$, so $f'(c)=0$ by [Theorem 2](#thm2){: data-lid="ks0f0" } and $c$ is a critical point. The same argument applies to the minimum, so both occur in the stated set.
:::

::: Example 14
Let us find the maximum and minimum of the function $f(x)=x^3-3x$ on $[-3/2, 5/2]$. Since $f'(x)=3x^2-3=3(x-1)(x+1)$, the critical points in $(-3/2, 5/2)$ are $x=\pm 1$. By [Proposition 13](#prop13){: data-lid="f23t1" }, the maximum and minimum occur at these two critical points or the two endpoints, so we only need to compare the four values

$$f\left(-\frac{3}{2}\right)=\frac{9}{8}, \qquad f(-1)=2, \qquad f(1)=-2, \qquad f\left(\frac{5}{2}\right)=\frac{65}{8}$$

Thus the maximum is $65/8$ at the endpoint $x=5/2$, and the minimum is $-2$ at $x=1$. In particular, the local maximum $2$ at $x=-1$ is not the maximum, and we would miss the maximum if we left the endpoints out of the candidates.

{% diagram Math/Calculus/Mean_Value_Theorem-5.svg width="26.09em" alt="Maximum and minimum of x^3-3x on [-3/2,5/2]" %}
:::

## Extrema and Convexity Tests

While the first derivative carries information about extrema, as we have just seen, the second derivative tells us which way the graph bends.

::: Definition 15
A function $f$ is *convex* on an interval $I$ if

$$f\bigl((1-t)x_1+t x_2\bigr) \leq (1-t)f(x_1)+t f(x_2)$$

for any two points $x_1, x_2$ in $I$ and any $0 \leq t \leq 1$. If the reverse inequality holds, $f$ is said to be *concave*.
:::

In other words, $f$ is convex if, for any two points $(x_1, f(x_1))$ and $(x_2, f(x_2))$ on the graph, the graph between them always lies below the line joining them, and concave if it always lies above that line.

{% diagram Math/Calculus/Mean_Value_Theorem-6.svg width="47.94em" alt="Convex and concave functions" %}

Since the definition allows equality, however, a function whose graph is a straight line is both concave and convex.

::: Proposition 16
Suppose a function $f$ is twice differentiable on an interval $I$. If $f''(x) \geq 0$ on $I$, then $f$ is convex; if $f''(x) \leq 0$, then $f$ is concave.
:::
::: Proof
It suffices to treat the case $f'' \geq 0$, since for $f'' \leq 0$ we can apply the same argument to $-f$.

Since $f'$ is differentiable on $I$ and $(f')'=f'' \geq 0$, [Proposition 7](#prop7){: data-lid="92e50" } shows that $f'$ is non-decreasing on $I$. Now let two points $x_1, x_2$ in $I$ and $0 \leq t \leq 1$ be given. If $x_1=x_2$ or $t=0, 1$, the inequality in [Definition 15](#def15){: data-lid="is9e5" } becomes an equality, so there is nothing to check. Moreover, swapping $x_1$ and $x_2$ merely replaces $t$ with $1-t$, so we may assume $x_1<x_2$ and $0<t<1$. Setting $x=(1-t)x_1+tx_2$, we have $x_1<x<x_2$ and

$$x-x_1=t(x_2-x_1), \qquad x_2-x=(1-t)(x_2-x_1)$$

Applying [Theorem 4](#thm4){: data-lid="cviq7" } to each of the intervals $[x_1, x]$ and $[x, x_2]$, we obtain $\xi_1, \xi_2$ with $x_1<\xi_1<x<\xi_2<x_2$ such that

$$\frac{f(x)-f(x_1)}{x-x_1}=f'(\xi_1) \leq f'(\xi_2)=\frac{f(x_2)-f(x)}{x_2-x}$$

Substituting the two identities above and multiplying both sides by $t(1-t)(x_2-x_1)>0$ gives

$$(1-t)\bigl(f(x)-f(x_1)\bigr) \leq t\bigl(f(x_2)-f(x)\bigr)$$

and solving for $f(x)$ yields $f(x) \leq (1-t)f(x_1)+tf(x_2)$.
:::

A point where a function changes between convex and concave, that is, where the graph changes the direction in which it bends, is called an *inflection point*. By [Proposition 16](#prop16){: data-lid="blg5g" }, if $f''>0$ on one side of $c$ and $f''<0$ on the other, then $f$ switches between convex and concave at $c$, so we can find inflection points by looking for points where the second derivative changes sign.

The second derivative is also used to test critical points.

::: Proposition 17 (Second derivative test)
If $f'(c)=0$ and $f''(c)<0$, then $f$ has a local maximum at $c$; if $f''(c)>0$, then it has a local minimum.
:::

::: Proof
Suppose $f''(c)<0$. Since $f'(c)=0$, we have

$$f''(c)=\lim_{x\rightarrow c}\frac{f'(x)-f'(c)}{x-c}=\lim_{x\rightarrow c}\frac{f'(x)}{x-c}<0$$

and therefore $f'(x)/(x-c)<0$ near $c$. Hence $f'(x)>0$ to the left of $c$ ($x<c$) and $f'(x)<0$ to the right, so by [Proposition 12](#prop12){: data-lid="hi5kp" }, $f$ has a local maximum at $c$.
:::

The following example combines all the tests so far to analyze the entire graph of a function.

::: Example 18 (Graph sketching)
Consider the function $f(x)=x e^{-x}$ defined for all real numbers. Its first and second derivatives are

$$f'(x)=(1-x)e^{-x}, \qquad f''(x)=(x-2)e^{-x}$$

Since $e^{-x}>0$ for every real number, the sign of $f'$ is determined by $1-x$ and the sign of $f''$ by $x-2$.

First, by [Proposition 7](#prop7){: data-lid="ixqid" }, $f$ is strictly increasing for $x<1$ and strictly decreasing for $x>1$. By [Proposition 12](#prop12){: data-lid="n7l3e" }, it has a local maximum $f(1)=e^{-1}$ at $x=1$, where the sign of $f'$ changes. Since $f'(1)=0$ and $f''(1)=-e^{-1}<0$, this can also be confirmed by [Proposition 17](#prop17){: data-lid="v5f4a" }.

Next, by [Proposition 16](#prop16){: data-lid="df5mp" }, $f$ is concave for $x\leq 2$ and convex for $x\geq 2$, and $x=2$ is an inflection point.

Finally, since $\lim_{x\rightarrow\infty} x e^{-x}=0$ and $\lim_{x\rightarrow -\infty} x e^{-x}=-\infty$, the graph rises from negative infinity on the left and reaches its maximum height $e^{-1}$ at $x=1$. It then descends, changing the direction in which it bends at $x=2$ and approaching the $x$-axis arbitrarily closely.

{% diagram Math/Calculus/Mean_Value_Theorem-7.svg width="24.84em" alt="Graph of xe^{-x}" %}
:::

## Indeterminate Limits and L'Hôpital's Rule

The last result of this post is L'Hôpital's rule, which is particularly useful for computing limits of functions.

::: Theorem 19 (L'Hôpital's rule)
Let $f, g$ be differentiable in some punctured neighborhood of $a$ with $g' \neq 0$ there, and suppose that

$$\lim_{x\rightarrow a} f(x)=\lim_{x\rightarrow a} g(x)=0$$

If the limit

$$\lim_{x\rightarrow a} \frac{f'(x)}{g'(x)}=L$$

exists, then

$$\lim_{x \rightarrow a} \frac{f(x)}{g(x)}=L$$
:::
::: Proof
Since we can (re)define both functions at $a$ so that $f(a)=g(a)=0$, we may assume both are continuous at $a$. Moreover, if $g(x)=g(a)$ for some $x \neq a$ in that neighborhood, then by [Theorem 3](#thm3){: data-lid="42nuq" } $g'$ would have a root between $a$ and $x$, contradicting the hypothesis; hence $g(x) \neq g(a)=0$. Now, for $x$ sufficiently close to $a$, applying [Theorem 6](#thm6){: data-lid="wv4p9" } between $a$ and $x$ gives

$$\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(\xi_x)}{g'(\xi_x)}$$

for some $\xi_x$ between $a$ and $x$. As $x \rightarrow a$, we have $\xi_x \rightarrow a$, so the right-hand side converges to $L$.
:::

For example,

$$\lim_{x\rightarrow 0} \frac{\sin x}{x}$$

is of the form $0/0$, and since the ratio of the derivatives satisfies $\cos x / 1 \rightarrow 1$, its value is $1$. If the ratio obtained after one application is again indeterminate, L'Hôpital's rule can be applied repeatedly. The theorem above deals only with the $0/0$ form at a finite point, but the same argument using Cauchy's mean value theorem extends to cases involving infinity.

::: Remark 20
L'Hôpital's rule also holds in the following variants.

1. For the one-sided limits $x \rightarrow a^+$ and $x \rightarrow a^-$, the proof carries over unchanged if we let $x$ approach $a$ from one side only.
2. For the $0/0$ form as $x \rightarrow \infty$, substitute $t=1/x$. Then $F(t)=f(1/t)$ and $G(t)=g(1/t)$ give a $0/0$ form as $t \rightarrow 0^+$, and $F'(t)/G'(t)=f'(1/t)/g'(1/t)$ by the chain rule, so the claim follows from case 1.
3. The $\infty/\infty$ form, where both the numerator and the denominator diverge as $x\rightarrow a$, needs a little more argument. Fix $x_0$. For $x$ between $a$ and $x_0$, [Theorem 6](#thm6){: data-lid="ff7ky" } gives
    
    $$\frac{f(x)-f(x_0)}{g(x)-g(x_0)}=\frac{f'(\xi)}{g'(\xi)}$$

    for some $\xi$ between $x$ and $x_0$. If $x_0$ is close to $a$, then so is $\xi$, which lies between them. As in the hypothesis of [Theorem 19](#thm19){: data-lid="i7nes" }, the right-hand side converges to $L$ as $\xi\rightarrow a$, so by choosing $x_0$ sufficiently close to $a$ we can make the ratio on the left-hand side as close to $L$ as desired. Now keep this $x_0$ fixed and let $x\rightarrow a$. Since $f(x), g(x)\rightarrow\infty$, the contribution of the two fixed terms $f(x_0), g(x_0)$ vanishes, and the difference between the left-hand side and $f(x)/g(x)$ tends to $0$. Thus, if we first choose $x_0$ to trap the left-hand side near $L$ and then take $x$ sufficiently close to $a$, the ratio $f(x)/g(x)$ also becomes as close to $L$ as desired, which means precisely that $\lim_{x\rightarrow a} f(x)/g(x)=L$.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
