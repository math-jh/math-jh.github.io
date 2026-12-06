---
title: "Mean Value Theorem"
description: "We prove Rolle's theorem, the Mean Value Theorem, and Cauchy's mean value theorem, and from these develop key applications of the derivative, including monotonicity, extrema, and convexity tests, L'Hôpital's rule, and optimization."
excerpt: "Mean Value Theorem proof; monotonicity, extrema, convexity tests; L'Hôpital's rule; optimization"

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
We know what the derivative of a function is, and we also know how to differentiate quite a variety of functions. We will now examine how the derivative obtained in this way encodes information about the original function.

## Rolle's Theorem and the Mean Value Theorem

We begin with the following definition.

::: Definition 1
A function $f$ has a *local maximum* at a point $c$ if $f(x) \leq f(c)$ for all $x$ in some open interval containing $c$. A *local minimum* is defined symmetrically, and the two are collectively called a *local extremum*.
:::

That is, intuitively, saying that $c$ is a local maximum or local minimum means that if we consider a sufficiently small neighborhood around $c$, the value of the function at $c$ appears to be the minimum or maximum within that neighborhood. The simplest claim about this is as follows.

::: Theorem 2 (Fermat)
If a function $f$ defined on an interval $I$ has a local extremum at an interior point $c$ and is differentiable at $c$, then $f'(c)=0$.
:::
::: Proof
Without loss of generality, it suffices to consider only the case where $f$ has a local maximum at $c$, since if $f$ has a local minimum at $c$, we can replace the function by $-f$ to turn it into a local maximum.

First, since $f(x) \leq f(c)$ for all points $x$ in a neighborhood of $c$, choosing $h$ with sufficiently small absolute value ensures that the numerator of the difference quotient

$$\frac{f(c+h)-f(c)}{h}$$

is always less than or equal to $0$. Therefore, in this neighborhood, the difference quotient is at most $0$ for $h>0$ and at least $0$ for $h<0$, from which we know that $f'_+(c)\leq 0$ and $f'_-(c)\geq 0$. However, for the function to be differentiable, we must have

$$f'(c)=f'_+(c)=f'_-(c)$$

so the only possible case is $f'(c)=f'_+(c)=f'_-(c)=0$. ([§Differentiation and Derivatives, ⁋Definition 7](/en/math/calculus/derivatives#def7){: data-lid="o34dh" })
:::

A point where the derivative is $0$ or does not exist is called a *critical point*. Thus, what [Theorem 2](#thm2){: data-lid="v3cwz" } tells us is that the (interior) local extrema of a differentiable function occur at critical points. However, the converse is not true in general; for instance, $f(x)=x^3$ has $f'(0)=0$ at $x=0$, yet it does not have a local extremum there.

Using this, we can prove the Mean Value Theorem, which is the goal of this post. First, we prove Rolle's theorem, a special case of (yet almost equivalent to) the Mean Value Theorem.

::: Theorem 3 (Rolle)
If $f$ is continuous on the closed interval $[a,b]$, differentiable on the open interval $(a,b)$, and $f(a)=f(b)$, then there exists $c \in (a,b)$ such that $f'(c)=0$.
:::
::: Proof
Since $f$ is continuous on $[a,b]$, it attains a maximum and a minimum on $[a,b]$ by [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="m699v" }. If both values occur only at the endpoints, then since $f(a)=f(b)$, the maximum and minimum are equal, so $f$ is constant and $f'=0$ at every interior point. Otherwise, at least one of the maximum or minimum occurs at an interior point $c$, so $f$ has a local extremum at $c$, and hence $f'(c)=0$ by [Theorem 2](#thm2){: data-lid="n724d" }.
:::

The Mean Value Theorem drops the assumption in [Theorem 3](#thm3){: data-lid="z8bzb" } that the function values at the two endpoints of the interval must be equal; intuitively, it can be thought of as obtained by *tilting* the two endpoints, which lay on a flat line, along a straight line.

{% diagram Math/Calculus/Mean_Value_Theorem-1.svg width="34.91em" alt="Rolle's theorem and the Mean Value Theorem" %}

That is, in the figure on the right, the slope of the line connecting the two endpoints is $(f(b)-f(a))/(b-a)$, and the Mean Value Theorem states that there exists a point in the interior of the interval whose derivative equals this slope. Then, from this intuition, it is also clear how to deduce the Mean Value Theorem from [Theorem 3](#thm3){: data-lid="517sj" }.

::: Theorem 4 (Mean Value Theorem)
If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then

$$f'(c)=\frac{f(b)-f(a)}{b-a}$$

holds for some $c \in (a,b)$.
:::
::: Proof
We subtract the line connecting the two endpoints and apply [Theorem 3](#thm3){: data-lid="2vsww" }. If we set the auxiliary function

$$g(x)=f(x)-\left[ f(a)+\frac{f(b)-f(a)}{b-a}(x-a) \right]$$

then $g$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $g(a)=g(b)=0$. By [Theorem 3](#thm3){: data-lid="mzwsj" }, $g'(c)=0$ for some $c \in (a,b)$, and since $g'(c)=f'(c)-(f(b)-f(a))/(b-a)$, the theorem follows.
:::

## Applications of the Mean Value Theorem

Now let us examine in earnest how the shape of a function is determined by [Theorem 4](#thm4){: data-lid="1cmzw" }. First, as the simplest example, a function whose derivative is $0$ at every point is a constant function.

::: Corollary 5
If $f$ is differentiable on an interval $I$ and $f'(x)=0$ at every point, then $f$ is constant on $I$. Therefore, if $f'=g'$, then $f-g$ is constant.
:::

::: Proof
For any two points $x_1<x_2$ in $I$, applying [Theorem 4](#thm4){: data-lid="5mly6" } to $[x_1, x_2]$ gives $f(x_2)-f(x_1)=f'(c)(x_2-x_1)=0$ for some $c$. Now, since $f'(c)=0$ by assumption, we have $f(x_1)=f(x_2)$, so $f$ is constant. The second claim follows immediately from the first because the derivative of $f-g$ is $0$.
:::

Meanwhile, the next result generalizes [Theorem 4](#thm4){: data-lid="ynuvk" }: when we interpret the right-hand side of [Theorem 4](#thm4){: data-lid="gygau" } as the ratio of how much the function $f$ grows, $f(b)-f(a)$, to how much the function $g(x)=x$ grows, $g(b)-g(a)=b-a$, it extends $g(x)$ to the general case.

::: Theorem 6 (Cauchy)
If $f, g$ are continuous on $[a,b]$ and differentiable on $(a,b)$, then the equality

$$\bigl(f(b)-f(a)\bigr)g'(c)=\bigl(g(b)-g(a)\bigr)f'(c)$$

holds for some $c \in (a,b)$. In particular, if $g(a) \neq g(b)$ and $g' \neq 0$, then $(f(b)-f(a))/(g(b)-g(a))=f'(c)/g'(c)$.
:::
::: Proof
If we set the auxiliary function to $h(x)=\bigl(f(b)-f(a)\bigr)g(x)-\bigl(g(b)-g(a)\bigr)f(x)$, then $h(a)=h(b)=f(b)g(a)-f(a)g(b)$. By [Theorem 3](#thm3){: data-lid="dq0sk" }, $h'(c)=0$ for some $c \in (a,b)$, which is precisely the claimed equality.
:::

In particular, setting $g(x)=x$ in [Theorem 6](#thm6){: data-lid="omdku" } gives $g'(c)=1$ and $g(b)-g(a)=b-a$, recovering [Theorem 4](#thm4){: data-lid="h1271" }.

The most frequent application of a theorem of this form is reading off whether a function increases or decreases from the sign of its derivative. This is because, if we rewrite the difference in function values $f(x_2)-f(x_1)$ as $f'(c)(x_2-x_1)$, the sign of the derivative immediately determines the sign of this value.

::: Proposition 7
Let $f$ be continuous on an interval $I$ and differentiable on the interior of $I$. If $f'(x)>0$ at every interior point of $I$, then $f$ is strictly increasing on $I$, and if $f'(x)<0$, it is strictly decreasing. More weakly, if $f'(x) \geq 0$ at every interior point, then $f$ is non-decreasing.
:::

::: Proof
Pick any two points $x_1<x_2$ in $I$. Then $[x_1, x_2]$ is contained in $I$ and $(x_1, x_2)$ lies in the interior of $I$, so applying [Theorem 4](#thm4){: data-lid="8h96y" } to $[x_1, x_2]$ gives

$$f(x_2)-f(x_1)=f'(c)(x_2-x_1), \qquad c \in (x_1, x_2)$$

for some $c$. Here, since $x_2-x_1>0$, the sign of the right-hand side coincides with that of $f'(c)$. Thus, if $f'>0$ everywhere, then $f(x_2)-f(x_1)>0$, i.e., $f(x_1)<f(x_2)$, so $f$ is strictly increasing; if $f'<0$, it is strictly decreasing in the same way; and if $f'\geq 0$, then $f(x_2)-f(x_1)\geq 0$, so it is non-decreasing.
:::

This criterion is one of the most practical forms of the fact that the derivative controls the function. A point of caution here is that being strictly increasing does *not* force $f'>0$ at every point. For instance, $f(x)=x^3$ is strictly increasing on $\mathbb{R}$, yet $f'(0)=0$. That is, the first part of [Proposition 7](#prop7){: data-lid="x8cfq" } is a sufficient condition, not a necessary one.

::: Example 8
To see an example using the result above, let us show that on the domain $x>-1$ we always have $\ln(1+x)\leq x$. First, setting $f(x)=x-\ln(1+x)$, we have $f(0)=0$ and

$$f'(x)=1-\frac{1}{1+x}=\frac{x}{1+x}$$

so $f'$ is negative on $-1<x<0$ and positive on $x>0$. By [Proposition 7](#prop7){: data-lid="11ha4" }, $f$ is strictly decreasing on $(-1, 0]$ and strictly increasing on $[0, \infty)$, so if $-1<x<0$ then $f(x)>f(0)=0$, and if $x>0$ then $f(x)>f(0)=0$. Thus, in both cases, $x>\ln(1+x)$.

{% diagram Math/Calculus/Mean_Value_Theorem-2.svg width="28.57em" alt="Comparison of ln(1+x) and x" %}
:::

Meanwhile, slightly shifting our perspective on the identity $f(b)-f(a)=f'(c)(b-a)$ in [Theorem 4](#thm4){: data-lid="0aups" } yields a more quantitative result: the minimum and maximum values of $f'(x)$ on the interval $[a,b]$ control the difference in function values.

::: Proposition 9
If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $m \leq f'(x) \leq M$ for all $x$, then

$$m(b-a) \leq f(b)-f(a) \leq M(b-a)$$

In particular, if $\lvert f'(x)\rvert \leq L$, then $\lvert f(b)-f(a)\rvert \leq L\lvert b-a\rvert$.
:::
::: Proof
By [Theorem 4](#thm4){: data-lid="wcl4r" }, we choose $c \in (a,b)$ such that $f(b)-f(a)=f'(c)(b-a)$. By assumption, $m \leq f'(c) \leq M$ and $b-a>0$, so multiplying all three parts by $b-a$ gives

$$m(b-a) \leq f'(c)(b-a) \leq M(b-a)$$

and the middle term is $f(b)-f(a)$. The second claim follows by applying this with $m=-L$ and $M=L$.
:::

Meanwhile, [Theorem 3](#thm3){: data-lid="crjto" } is also used to bound the number of roots of a function from above by the number of roots of its derivative. This is because between any two distinct roots of a function, there must lie at least one root of its derivative.

{% diagram Math/Calculus/Mean_Value_Theorem-3.svg width="14.76em" alt="Parabola and tangent lines for root separation" %}

That is, intuitively, after a function has a root, in order to reach the next root it must *turn around* so that its value returns to $0$, and this is registered as a point where the derivative equals $0$. Writing this more clearly in mathematical terms gives the following.

::: Proposition 10
If a function $f$ is differentiable on an interval $I$ and $f'$ has at most $k$ roots in $I$, then $f$ has at most $k+1$ roots in $I$.
:::

::: Proof
Suppose to the contrary that $f$ has, in $I$, distinct roots $x_0<x_1<\cdots<x_k<x_{k+1}$, making $k+2$ roots in total. On each adjacent interval $[x_{i-1}, x_i]$, we have $f(x_{i-1})=f(x_i)=0$, so by [Theorem 3](#thm3){: data-lid="27rz2" }, the equality

$$f'(c_i)=0, \qquad c_i \in (x_{i-1}, x_i)$$

holds for some $c_i$. The resulting points $c_1<c_2<\cdots<c_{k+1}$ are $k+1$ distinct points, and all of them are roots of $f'$, contradicting the assumption that $f'$ has at most $k$ roots. Therefore, $f$ has at most $k+1$ roots.
:::

This principle is especially useful when dealing with the number of roots of non-polynomial functions: while in general there are cases for low-degree polynomials where methods exist to determine their roots via the powerful tools of factorization and radical formulas, the task is not so trivial for more complicated polynomials or, more generally, arbitrary functions. In the next example, we examine how this process works using a polynomial that does not factor.

::: Example 11
Let us show that the equation $x^3+x-1=0$ has exactly one real root. Setting $f(x)=x^3+x-1$, we have $f(0)=-1<0$ and $f(1)=1>0$, so by [§Continuous Functions, ⁋Theorem 5](/en/math/calculus/continuity#thm5){: data-lid="f44rx" }, there is at least one root in $(0, 1)$. On the other hand,

$$f'(x)=3x^2+1>0$$

so $f'$ has no roots; hence, taking $k=0$ in [Proposition 10](#prop10){: data-lid="v03on" } shows that $f$ has at most one root, and therefore there is *exactly* one real root.

{% diagram Math/Calculus/Mean_Value_Theorem-4.svg width="23.25em" alt="Graph of x^3+x-1" %}
:::

Recall from [Theorem 2](#thm2){: data-lid="nc9bw" } that local extrema occur only at critical points. To find the local extrema, we therefore first locate the critical points (which are relatively easy to find) and then determine which of them actually yield local extrema. The next proposition assists in this process.

::: Proposition 12
Suppose $f$ is continuous in a neighborhood of $c$ and differentiable in a neighborhood of $c$ except possibly at $c$. If $f'>0$ to the left of $c$ and $f'<0$ to the right of $c$, then $f$ has a local maximum at $c$. If the signs are reversed, it has a local minimum; if there is no sign change, there is no local extremum.
:::
::: Proof
By [Proposition 7](#prop7){: data-lid="5uvtb" }, $f$ is increasing on an interval to the left of $c$ and decreasing on an interval to the right of $c$, so $f(x) \leq f(c)$ for all $x$ in a neighborhood of $c$. Thus $c$ is a local maximum. The remaining cases are the same.
:::

This proposition covers not only differentiable functions, but also continuous functions that fail to be differentiable at a single point, such as $y=\lvert x\rvert$.

By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="erg9y" }, we know that a continuous function defined on a closed interval $[a, b]$ must attain a maximum and a minimum. Since every maximum and minimum is by definition a local extremum, we can get a rough idea of where the maximum and minimum of this function occur by examining its critical points. The following proposition shows that simply adding the two endpoints to these candidates yields the actual maximum and minimum.

::: Proposition 13
If a function $f$ is continuous on the closed interval $[a, b]$ and differentiable on $(a, b)$, then the maximum and minimum of $f$ occur at one of the critical points in $(a, b)$ or the two endpoints $a, b$.
:::
::: Proof
By [§Continuous Functions, ⁋Theorem 4](/en/math/calculus/continuity#thm4){: data-lid="g687d" }, $f$ attains its maximum at some point $c \in [a, b]$. If $c$ lies in the interior $(a, b)$, then since $f$ has a maximum at $c$, it has in particular a local maximum there; hence $f'(c)=0$ by [Theorem 2](#thm2){: data-lid="ks0f0" }, so $c$ is a critical point. The same argument holds for the minimum, and therefore both extrema occur within the stated set.
:::

::: Example 14
Let us find the maximum and minimum of the function $f(x)=x^3-3x$ on $[-3/2, 5/2]$. Since $f'(x)=3x^2-3=3(x-1)(x+1)$, the critical points in $(-3/2, 5/2)$ are $x=\pm 1$. By [Proposition 13](#prop13){: data-lid="f23t1" }, the maximum and minimum occur among these two critical points and the two endpoints, so we only need to compare the four values

$$f\left(-\frac{3}{2}\right)=\frac{9}{8}, \qquad f(-1)=2, \qquad f(1)=-2, \qquad f\left(\frac{5}{2}\right)=\frac{65}{8}$$

Thus the maximum is $65/8$ at the endpoint $x=5/2$, and the minimum is $-2$ at $x=1$. In particular, the local maximum $2$ at $x=-1$ is not the maximum, and if the endpoints were omitted from the candidates, the maximum would be missed.

{% diagram Math/Calculus/Mean_Value_Theorem-5.svg width="25.98em" alt="Maximum and minimum of x^3-3x on [-3/2,5/2]" %}
:::

## Extrema and Convexity Tests

Whereas the first derivative contains information about extrema as above, the second derivative tells us which way the graph bends.

::: Definition 15
A function $f$ is *convex* on an interval $I$ if for any two points $x_1, x_2$ in $I$ and $0 \leq t \leq 1$,

$$f\bigl((1-t)x_1+t x_2\bigr) \leq (1-t)f(x_1)+t f(x_2)$$

holds. If the reverse inequality holds, it is said to be *concave*.
:::

In other words, saying that $f$ is convex means that when we consider the line joining two points $(x_1, f(x_1))$ and $(x_2, f(x_2))$ on the graph, the graph of the function between these two points always lies below this line, while being concave means that it always lies above this line.

{% diagram Math/Calculus/Mean_Value_Theorem-6.svg width="47.83em" alt="Convex and concave functions" %}

However, since the inequality in the definition includes equality, a linear function is by definition always both concave and convex.

::: Proposition 16
Suppose a function $f$ is twice differentiable on an interval $I$. If $f''(x) \geq 0$ on $I$, then $f$ is convex; if $f''(x) \leq 0$, then $f$ is concave.
:::
::: Proof
Without loss of generality, it suffices to show the case $f'' \geq 0$, since for $f'' \leq 0$ we can apply the same argument to $-f$.

Since $f'$ is differentiable on $I$ and $(f')'=f'' \geq 0$, by [Proposition 7](#prop7){: data-lid="92e50" }, $f'$ is nondecreasing on $I$. Now let two points $x_1, x_2$ in $I$ and $0 \leq t \leq 1$ be given. If $x_1=x_2$ or $t=0, 1$, the inequality in [Definition 15](#def15){: data-lid="is9e5" } becomes an equality, so there is nothing to check; moreover, swapping the roles of $x_1$ and $x_2$ merely replaces $t$ with $1-t$, so we may assume $x_1<x_2$ and $0<t<1$. Setting $x=(1-t)x_1+tx_2$, we have $x_1<x<x_2$ and

$$x-x_1=t(x_2-x_1), \qquad x_2-x=(1-t)(x_2-x_1)$$

Applying [Theorem 4](#thm4){: data-lid="cviq7" } to the intervals $[x_1, x]$ and $[x, x_2]$, respectively, there exist $\xi_1, \xi_2$ with $x_1<\xi_1<x<\xi_2<x_2$ such that

$$\frac{f(x)-f(x_1)}{x-x_1}=f'(\xi_1) \leq f'(\xi_2)=\frac{f(x_2)-f(x)}{x_2-x}$$

Substituting the two identities above and multiplying both sides by $t(1-t)(x_2-x_1)>0$ gives

$$(1-t)\bigl(f(x)-f(x_1)\bigr) \leq t\bigl(f(x_2)-f(x)\bigr)$$

and rearranging this for $f(x)$ yields $f(x) \leq (1-t)f(x_1)+tf(x_2)$.
:::

A point where convexity and concavity separate, that is, where the direction in which the graph bends changes, is called an *inflection point*. By [Proposition 16](#prop16){: data-lid="blg5g" }, if $f''>0$ on one side of $c$ and $f''<0$ on the other, then $f$ changes between convex and concave across $c$, so we can find inflection points by locating points where the second derivative changes sign.

The second derivative is also used to test critical points.

::: Proposition 17 (Second derivative test)
If $f'(c)=0$ and $f''(c)<0$, then $f$ has a local maximum at $c$; if $f''(c)>0$, then it has a local minimum.
:::

::: Proof
Suppose $f''(c)<0$. Since $f'(c)=0$, we have

$$f''(c)=\lim_{x\rightarrow c}\frac{f'(x)-f'(c)}{x-c}=\lim_{x\rightarrow c}\frac{f'(x)}{x-c}<0$$

and therefore $f'(x)/(x-c)<0$ in a neighborhood of $c$. That is, to the left of $c$ ($x<c$) we have $f'(x)>0$, and to the right $f'(x)<0$, so by [Proposition 12](#prop12){: data-lid="hi5kp" }, $f$ has a local maximum at $c$.
:::

The following example brings together the tests so far to analyze the entire graph of a function.

::: Example 18 (Graph sketching)
Consider the function $f(x)=x e^{-x}$ defined on all real numbers. Its derivative and second derivative are, respectively,

$$f'(x)=(1-x)e^{-x}, \qquad f''(x)=(x-2)e^{-x}$$

Here, since $e^{-x}>0$ for all real numbers, the sign of $f'$ is determined by $1-x$ and the sign of $f''$ by $x-2$.

First, by [Proposition 7](#prop7){: data-lid="ixqid" }, this function is strictly increasing on $x<1$ and strictly decreasing on $x>1$. Furthermore, by [Proposition 12](#prop12){: data-lid="n7l3e" }, it has a local maximum $f(1)=e^{-1}$ at $x=1$, where the sign of $f'$ changes; since $f'(1)=0$ and $f''(1)=-e^{-1}<0$, we can also confirm this by [Proposition 17](#prop17){: data-lid="v5f4a" }.

Meanwhile, by [Proposition 16](#prop16){: data-lid="df5mp" }, we can also confirm that $f$ is concave on $x\leq 2$ and convex on $x\geq 2$, and that $x=2$ is an inflection point.

Finally, since $\lim_{x\rightarrow\infty} x e^{-x}=0$ and $\lim_{x\rightarrow -\infty} x e^{-x}=-\infty$, the graph rises from negative infinity on the left, reaches its highest point $e^{-1}$ at $x=1$, and then changes the direction of its bend at $x=2$, descending as it gets arbitrarily close to the $x$-axis.

{% diagram Math/Calculus/Mean_Value_Theorem-7.svg width="24.73em" alt="Graph of xe^{-x}" %}
:::

## Indeterminate Limits and L'Hôpital's Rule

The final result we will examine is L'Hôpital's rule, which is particularly useful when dealing with limits of functions.

::: Theorem 19 (L'Hôpital's rule)
Let $f, g$ be differentiable in some punctured neighborhood of $a$ with $g' \neq 0$ there, and suppose

$$\lim_{x\rightarrow a} f(x)=\lim_{x\rightarrow a} g(x)=0$$

holds. If the limit

$$\lim_{x\rightarrow a} \frac{f'(x)}{g'(x)}=L$$

exists, then

$$\lim_{x \rightarrow a} \frac{f(x)}{g(x)}=L$$

holds.
:::
::: Proof
Since we can (re)define both functions at $a$ so that $f(a)=g(a)=0$, we may assume both are continuous at $a$. Moreover, if $g(x)=g(a)$ for some $x \neq a$ in that neighborhood, then by [Theorem 3](#thm3){: data-lid="42nuq" } there would be a zero of $g'$ between $a$ and $x$, contradicting the hypothesis; hence $g(x) \neq g(a)=0$. Now, for $x$ sufficiently close to $a$, applying [Theorem 6](#thm6){: data-lid="wv4p9" } between $a$ and $x$ gives

$$\frac{f(x)}{g(x)}=\frac{f(x)-f(a)}{g(x)-g(a)}=\frac{f'(\xi_x)}{g'(\xi_x)}$$

for some $\xi_x$ between $a$ and $x$. Now as $x \rightarrow a$, we have $\xi_x \rightarrow a$, so the right-hand side converges to $L$.
:::

For example,

$$\lim_{x\rightarrow 0} \frac{\sin x}{x}$$

is of the form $0/0$, and since the ratio of the derivatives satisfies $\cos x / 1 \rightarrow 1$, its value is $1$. L'Hôpital's rule can be applied repeatedly if the ratio obtained after one application is again indeterminate. Meanwhile, while the theorem above addresses only the $0/0$ form at a finite point, the same Cauchy mean value theorem argument extends to cases involving infinity as well.

::: Remark 20
L'Hôpital's rule also holds in the following variants.

1. For the one-sided limits $x \rightarrow a^+$ and $x \rightarrow a^-$, the rule holds unchanged by letting $x$ approach $a$ from only one side in the proof.
2. For the $0/0$ form as $x \rightarrow \infty$, substituting $t=1/x$ makes $F(t)=f(1/t)$ and $G(t)=g(1/t)$ a $0/0$ form as $t \rightarrow 0^+$, and by the chain rule $F'(t)/G'(t)=f'(1/t)/g'(1/t)$, so it can be proved by applying case 1.
3. In the case of the limit $x\rightarrow a$ where both the denominator and numerator diverge (the $\infty/\infty$ form), a slight additional argument is needed. First, for a fixed $x_0$ and $x$ between $a$ and $x_0$, by [Theorem 6](#thm6){: data-lid="ff7ky" } we have
    
    $$\frac{f(x)-f(x_0)}{g(x)-g(x_0)}=\frac{f'(\xi)}{g'(\xi)}$$

    for some $\xi$ between $x$ and $x_0$. Choosing $x_0$ close to $a$ forces $\xi$, which lies between them, to be close to $a$ as well; hence, since (as in the hypothesis of [Theorem 19](#thm19){: data-lid="i7nes" }) as $\xi\rightarrow a$ the right-hand side converges to $L$, choosing $x_0$ sufficiently close to $a$ allows us to keep the ratio on the left-hand side as close to $L$ as desired. Finally, keeping this chosen $x_0$ fixed and letting $x\rightarrow a$, since $f(x), g(x)\rightarrow\infty$, the contribution of the two fixed terms $f(x_0), g(x_0)$ vanishes, so the difference between the left-hand side and $f(x)/g(x)$ tends to $0$. Thus, by first choosing $x_0$ to trap the left-hand side near $L$ and then taking $x$ sufficiently close to $a$, we also bring $f(x)/g(x)$ arbitrarily close to $L$, which means precisely that $\lim_{x\rightarrow a} f(x)/g(x)=L$.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
