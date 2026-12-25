---
title: "Continuous Functions"
description: "We define continuity of a function using limits and discuss arithmetic operations on and compositions of continuous functions, as well as the extreme value theorem and the intermediate value theorem for continuous functions on closed intervals. We also look at the classification of discontinuities."
excerpt: "The definition of continuity and properties of continuous functions: the extreme value theorem and the intermediate value theorem"

categories: [Math / Calculus]
permalink: /en/math/calculus/continuity
sidebar: 
    nav: "calculus-en"

date: 2026-06-19
weight: 2
translated_at: 2026-11-21T07:20:37+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-21T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Now that we have rigorously defined limits in [§Limits of Functions](/en/math/calculus/functions_and_limits){: data-lid="a1hts" }, we can use them to define continuity.

## Definition of Continuity

Intuitively, a continuous function is one that is *connected without breaks*. Limits already give us the tool we need to make this rigorous.

::: Definition 1
A function $f$ is *continuous* at a point $a$ in its domain if

$$\lim_{x \rightarrow a} f(x)=f(a)$$

If $f$ is continuous at every point of its domain, we call $f$ a *continuous function*.
:::

In $\epsilon$-$\delta$ terms, this means that for every $\epsilon>0$ there exists some $\delta > 0$ such that for all $x$ in the domain,

$$\lvert x-a\rvert < \delta\implies\lvert f(x)-f(a)\rvert<\epsilon$$

The only difference from the definition of a limit is that the condition $0<\lvert x-a\rvert$, which excludes $x=a$, has disappeared. There is no need to exclude $x=a$, since $\lvert f(a)-f(a)\rvert=0<\epsilon$ holds automatically there.

Continuity can be defined in the same way even when the domain does not contain an entire neighborhood of $a$. For example, if the domain is a closed interval $[a,b]$, continuity at the endpoint $a$ means that $\lim_{x\rightarrow a^+} f(x)=f(a)$, using the right limit of [§Limits of Functions, ⁋Definition 12](/en/math/calculus/functions_and_limits#def12){: data-lid="azr5a" }, and continuity at the endpoint $b$ means that $\lim_{x\rightarrow b^-} f(x)=f(b)$, using the left limit.

Unpacking this definition, we see that continuity requires all three of the following conditions.

1. $f(a)$ is defined.
2. The limit $\lim_{x\rightarrow a} f(x)$ exists.
3. These two values are equal.

The type of a discontinuity depends on which of these conditions fails. We will return to this after examining the basic properties of continuous functions.

## Operations on Continuous Functions

Since continuity says that the limit coincides with the value of the function, [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="nn0lo" } carries over directly to operations on continuous functions.

::: Proposition 2
If $f$ and $g$ are continuous at $a$, then $f+g$, $cf$ (where $c$ is a constant), and $fg$ are also continuous at $a$, and if $g(a)\neq 0$, then $f/g$ is continuous at $a$ as well. Moreover, if $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then the composite function $g \circ f$ is continuous at $a$.
:::
::: Proof
Only the assertion about the composite function is new. Let $\epsilon>0$ be given. Since $g$ is continuous at $b:=f(a)$, there exists some $\eta>0$ such that

$$\lvert y-b\rvert < \eta\implies\lvert g(y)-g(b)\rvert < \epsilon$$

Since $f$ is continuous at $a$, there also exists some $\delta > 0$ corresponding to this $\eta$ such that

$$\lvert x-a\rvert < \delta\implies\lvert f(x)-b\rvert < \eta$$

Combining the two steps, whenever $\lvert x-a\rvert < \delta$, the value $y=f(x)$ satisfies $\lvert y-b\rvert < \eta$, and hence $\lvert g(f(x))-g(f(a))\rvert < \epsilon$.
:::

One can check that constant functions and the linear function $f(x)=x$ are continuous. Taking sums and products of these repeatedly, we see that every polynomial function is continuous, and taking quotients, that every rational function is continuous except at points where the denominator is $0$. The following is a slightly less trivial example of a continuous function.

::: Example 3
Let us show that the trigonometric function $\sin x$ is continuous at every point of its domain. By the sum-to-product identity,

$$\lvert \sin x - \sin a\rvert= \left\lvert 2\cos\frac{x+a}{2}\sin\frac{x-a}{2}\right\rvert \leq 2\left\lvert \sin\frac{x-a}{2}\right\rvert$$

for all $x$ and $a$. In [§Limits of Functions, ⁋Example 10](/en/math/calculus/functions_and_limits#ex10){: data-lid="7ms67" } we obtained the inequality $\sin t \leq t$ for $0<t<\pi/2$. For $t\geq\pi/2$ we also have $\lvert \sin t\rvert \leq 1 < t$, and $\sin(-t)=-\sin t$, so the inequality extends to $\lvert \sin t\rvert \leq \lvert t\rvert$ for all real $t$. Applying this, for any $a\in\mathbb{R}$ we have

$$\lvert \sin x-\sin a\rvert\leq\lvert x-a\rvert$$

so it suffices to set $\delta=\epsilon$.
:::

The function $\cos$ is a translate of $\sin$, so it is continuous by [Proposition 2](#prop2){: data-lid="e9wis" }. Hence their ratio $\tan x$ is also continuous everywhere except at points where the denominator is $0$.

## Properties of Continuous Functions on Closed Intervals

Here is one useful property of continuous functions. If $f$ is continuous at $a$ and $f(a) > 0$, then we can choose $\delta$ corresponding to $\epsilon = f(a)/2$, so $f$ is positive throughout the $\delta$-neighborhood of $a$. This simple fact is not only useful in its own right, but also generalizes to the following theorems.

::: Theorem 4 (Extreme value theorem)
If $f$ is continuous on a closed interval $[a,b]$, then $f$ attains a maximum and a minimum on $[a,b]$. That is, there exist $c,d \in [a,b]$ such that $f(d)\leq f(x)\leq f(c)$ for all $x \in [a,b]$.
:::

::: Theorem 5 (Intermediate value theorem)
If $f$ is continuous on a closed interval $[a,b]$ and $f(a)\neq f(b)$, then for any value $y$ between $f(a)$ and $f(b)$, there exists $c \in (a,b)$ such that $f(c)=y$.
:::

Since the proofs of these two theorems essentially require the completeness of the real numbers, we accept them as facts without proof.

We saw above that continuity requires three conditions: (1) the value of the function is defined, (2) the limit exists, and (3) these two values are equal. We can now classify discontinuities according to which of these conditions fails.

::: Definition 6 (Classification of discontinuities)
Suppose that a function $f$ is defined on some deleted neighborhood of $a$, and that either $f$ is not continuous at $a$ or $f(a)$ is undefined. We classify this discontinuity as follows, according to whether the two one-sided limits $\lim_{x\rightarrow a^\pm} f(x)$ exist and agree.

1. *Removable discontinuity*: the limit $\lim_{x\rightarrow a} f(x)$ exists, but either it differs from $f(a)$ or $f(a)$ is undefined.
2. *Jump discontinuity*: both one-sided limits exist, but they are not equal.
3. *Essential discontinuity*: at least one of the one-sided limits does not exist (because the function oscillates or diverges).
:::

For example, the function $(x^2-1)/(x-1)$ is undefined at $x=1$, where the denominator is $0$. If we *define* its value at $x=1$ to be $2$, however, the discontinuity disappears. Functions like this make up the first type.

{% diagram Math/Calculus/Continuity-1.svg width="11.81em" alt="Removable discontinuity" %}

An example of the second type is $\lvert x\rvert/x$, which we considered right after [§Limits of Functions, ⁋Definition 12](/en/math/calculus/functions_and_limits#def12){: data-lid="13sia" }. This function is not defined at $x=0$, but the bigger problem is that its two one-sided limits differ: the limit is $1$ as $x\rightarrow 0^+$ and $-1$ as $x\rightarrow 0^-$.

{% diagram Math/Calculus/Continuity-2.svg width="11.43em" alt="Jump discontinuity" %}

The last type collects all discontinuities that belong to neither of these two classes. For example, $\sin(1/x)$ has such a discontinuity at the origin.

{% diagram Math/Calculus/Continuity-3.svg width="14.26em" alt="Essential discontinuity" %}

## Monotone Functions and Inverse Functions

One important application of the intermediate value theorem is the continuity of inverse functions. A function is *strictly increasing* (or strictly decreasing) on an interval if $x_1<x_2$ always implies $f(x_1)<f(x_2)$ (or $>$), and such functions are collectively called *strictly monotone*. A strictly monotone function is clearly injective, and therefore has an inverse function on its image.

::: Proposition 7
If $f$ is continuous and strictly monotone on an interval $I$, then its image $J=f(I)$ is also an interval, and its inverse function $f^{-1}:J \rightarrow I$ is also a continuous strictly monotone function.
:::
::: Proof
It suffices to prove the case where $f$ is strictly increasing; the strictly decreasing case follows by reversing all inequalities and repeating the same argument.

First, let us show that $J$ is an interval. That is, we must show that any number between two elements of the image of $f$ also lies in the image of $f$. This is precisely the content of [Theorem 5](#thm5){: data-lid="1jn9x" }. Next, that $f^{-1}$ is strictly increasing follows immediately by reading the inequality for $f$ in terms of the inverse function.

To prove continuity, let $y_0\in J$ be arbitrary, set $x_0=f^{-1}(y_0)$, and let $\epsilon>0$ be given. For convenience, we first consider only the case where $x_0$ lies in the interior of the interval $I$. Then we can choose $x_1,x_2\in I$ such that

$$x_0-\epsilon<x_1<x_0<x_2 < x_0 + \epsilon$$

Let $y_1=f(x_1)$ and $y_2=f(x_2)$, and set $\delta=\min(y_0-y_1, y_2-y_0)>0$. Every $y\in J$ with $\lvert y-y_0\rvert<\delta$ then satisfies $y_1<y<y_2$. Since $f^{-1}$ is strictly increasing, applying it to this inequality yields $x_1<f^{-1}(y)<x_2$, and hence $\lvert f^{-1}(y) - x_0\rvert < \epsilon$ by the choice of $x_1,x_2$.

If $x_0$ is an endpoint of $I$, so that $I$ has points on only one side of it, we choose only the corresponding one of $x_1$ and $x_2$ and repeat the same argument.
:::

For example, $f(x) = x^n$ ($x \geq 0$, with $n$ a natural number) is continuous and strictly increasing, so its inverse, the $n$th root $\sqrt[n]{x}$, is also continuous. Similarly, the inverse trigonometric functions, being inverses of restricted trigonometric functions, are all continuous.

Using roots, we can set $b^{p/q}=(\sqrt[q]{b})^p$ for $b>0$ and a rational number $p/q$ ($q>0$), and show that this is continuous. Moreover, for any irrational number $\alpha$, we can take a sequence of rational numbers tending to $\alpha$ and define $x^\alpha$ as the limit of the corresponding powers. A rigorous account of this also requires the completeness of the real numbers, so we do not work out the details here.

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
