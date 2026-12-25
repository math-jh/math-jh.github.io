---
title: "Limits of Sequences"
description: "We give the epsilon-N definition of the limit of a sequence and discuss boundedness, the limit laws, the squeeze theorem, and the ratio test. We then cover standard limits, Euler's number e, the monotone convergence theorem, and subsequences."
excerpt: "The limit of a sequence, the limit laws, the squeeze theorem, Euler's number e, and the monotone convergence theorem"

categories: [Math / Calculus]
permalink: /en/math/calculus/sequences
sidebar: 
    nav: "calculus-en"

date: 2026-06-21
weight: 3
translated_at: 2026-11-21T11:22:07+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-22T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Before starting calculus in earnest, we define the limit of a sequence. A *sequence* $(a_n)$ is a function $a : \mathbb{N} \rightarrow \mathbb{R}$ assigning a real number to each natural number, viewed as the list of its values $a_1, a_2, a_3, \ldots$. In [§Limits of Functions](/en/math/calculus/functions_and_limits){: data-lid="wfvsa" }, we already examined how a function behaves as $x \rightarrow \infty$. The limit of a sequence can be thought of as the discrete version of this, in which the variable takes only natural-number values and we consider only $n \rightarrow \infty$.

## Convergence of Sequences

::: Definition 1
Let $(a_n)_{n=1}^\infty$ be a real sequence and $L$ a real number. If for every $\epsilon>0$ there exists a natural number $N$ such that

$$n>N \implies \lvert a_n-L \rvert<\epsilon$$

then we call $L$ the *limit* of $a_n$ as $n \rightarrow \infty$, and write $\lim_{n\rightarrow\infty} a_n=L$.
:::

This definition is taken almost verbatim from [§Limits of Functions, ⁋Definition 14](/en/math/calculus/functions_and_limits#def14){: data-lid="dcvlc" }. The variable of a sequence ranges over the natural numbers, which are discrete, so a limit toward a particular natural number (for instance, $2$) has no meaning. Only this definition, in the direction of $+\infty$, makes sense.

Because the definition has this form, limits of sequences can be proved in much the same way as limits of functions. For example, to verify that $a_n=1/n \rightarrow 0$, given any $\epsilon>0$ we choose $N$ with $N>1/\epsilon$. Then $1/n<1/N<\epsilon$ for every natural number $n>N$. A slight variant is divergence to infinity. For instance, following [§Limits of Functions, ⁋Definition 13](/en/math/calculus/functions_and_limits#def13){: data-lid="tk37e" }, a sequence diverges to positive infinity if for every $M$ there exists $N$ such that $n>N \implies a_n>M$. However, there are also sequences that neither converge nor diverge to infinity ([Example 11](#ex11){: data-lid="9lhgt" }).

As explained above, most basic properties of convergent sequences are obtained by carrying over the proofs for limits of functions directly. The following proposition, for instance, is proved in the same way as [§Limits of Functions, ⁋Proposition 5](/en/math/calculus/functions_and_limits#prop5){: data-lid="b9w9q" }.

::: Proposition 2 (Limit laws for sequences)
Suppose two sequences $a_n$ and $b_n$ converge, and let their limits be

$$\lim_{n\rightarrow\infty} a_n=L, \qquad \lim_{n\rightarrow\infty} b_n=M$$

Then:

1. $\lim (a_n+b_n)=L+M$,
2. for any constant $c$, $\lim c a_n=cL$,
3. $\lim a_n b_n=LM$,
4. if $M \neq 0$ and $b_n \neq 0$ for all $n$, then $\lim a_n/b_n=L/M$.
:::

## Properties of Limits

A sequence $(a_n)$ is *bounded above* if there exists a real number $M$ such that $a_n \leq M$ for all $n$, and *bounded below* if there exists a real number $m$ such that $m \leq a_n$ for all $n$. If $(a_n)$ is bounded both above and below, we say that $(a_n)$ is *bounded*. Equivalently, there exists a positive number $M$ such that $\lvert a_n\rvert \leq M$ for all $n$. Apart from finitely many initial terms, a convergent sequence always stays near its limit, so it is bounded.

::: Proposition 3
Every convergent sequence is bounded.
:::
::: Proof
If $a_n \rightarrow L$, let $N$ correspond to $\epsilon=1$, so that $\lvert a_n\rvert \leq \lvert L\rvert+1$ for $n>N$. To account for the remaining finitely many terms, set $M=\max\{\lvert a_1\rvert, \ldots, \lvert a_N\rvert, \lvert L\rvert+1\}$. Then $\lvert a_n\rvert \leq M$ for all $n$.
:::

Similarly, the following is the sequence version of [§Limits of Functions, ⁋Proposition 8](/en/math/calculus/functions_and_limits#prop8){: data-lid="ocpzi" }.

::: Proposition 4 (Squeeze theorem)
If $a_n \leq c_n \leq b_n$ for all sufficiently large $n$, and $a_n \rightarrow L$ and $b_n \rightarrow L$, then $c_n \rightarrow L$.
:::

Using this, we obtain the following simple yet useful result.

::: Proposition 5 (Ratio test)
Let $a_n$ be a real sequence with $a_n>0$ for all $n$. If the sequence $a_{n+1}/a_n$ of ratios of consecutive terms converges to a value $L$ less than $1$, then $a_n \rightarrow 0$.
:::
::: Proof
Choose $r$ with $L<r<1$. For sufficiently large $n\geq N$ we have $a_{n+1}/a_n<r$, and hence $a_{N+k}<r^k a_N$. For $0<r<1$ one can show that $r^k \rightarrow 0$ ([Example 6](#ex6){: data-lid="c775e" }), so the squeeze theorem yields $a_n \rightarrow 0$.
:::

The following example collects results that are frequently used in actual computations, including the limit $r^k\rightarrow 0$ ($0<r<1$), which we merely asserted in the proof above.

::: Example 6
The following are basic examples of limits of sequences.

1. For $p>0$, we have $1/n^p \rightarrow 0$. If $p \geq 1$, then $n^p \geq n$ for $n \geq 1$, so $0<1/n^p \leq 1/n \rightarrow 0$, and the result follows from [Proposition 4](#prop4){: data-lid="69e6c" }. If $0<p<1$, then for any $\epsilon>0$ we choose $N$ with $N>\epsilon^{-1/p}$. For $n>N$ we have $n^p>1/\epsilon$, that is, $1/n^p<\epsilon$, so the result follows directly from [Definition 1](#def1){: data-lid="6m9ua" }.
2. More generally, the limit of a ratio of polynomials of the same degree is determined by the ratio of their leading terms. Dividing both the numerator and the denominator of

   $$\frac{a_k n^k+\cdots}{b_k n^k+\cdots}$$

   by $n^k$ leaves a constant term and finitely many $1/n^j$ terms in each. Since $1/n^j \rightarrow 0$, the numerator and the denominator converge to their respective leading coefficients. If the denominator has larger degree than the numerator, then [Proposition 4](#prop4){: data-lid="85hro" } together with item 1 above shows that the ratio converges to $0$. Similarly, if the numerator has larger degree than the denominator, the ratio diverges.
3. If $\lvert r\rvert<1$, then $r^n \rightarrow 0$. The case $r=0$ is trivial since the sequence is identically $0$, so assume $r \neq 0$ and write $\lvert r\rvert=1/(1+h)$ for a suitable $h>0$. By the binomial theorem, $(1+h)^n \geq 1+nh$, and therefore

    $$\lvert r\rvert^n=\frac{1}{(1+h)^n} \leq \frac{1}{1+nh} \rightarrow 0$$

    Here the final convergence uses item 2 above. If $r=1$, the sequence is constantly $1$ and trivially converges to $1$. If $\lvert r\rvert>1$, we similarly write $\lvert r\rvert=1+h$ to get

    $$\lvert r\rvert^n =(1+h)^n \geq 1+nh$$

    so for any $M$, we can make $\lvert r\rvert^n$ greater than $M$ by taking $n$ sufficiently large, and hence $\lvert r\rvert^n$ diverges.
4. We have $n^{1/n} \rightarrow 1$. To verify this, set $n^{1/n}=1+h_n$ ($h_n \geq 0$). By the binomial theorem,

   $$n=(1+h_n)^n \geq \binom{n}{2}h_n^2=\frac{n(n-1)}{2}h_n^2$$

   so for $n \geq 2$ we have $h_n^2 \leq 2/(n-1) \rightarrow 0$, that is, $h_n \rightarrow 0$.
5. For $r>1$ and $p>0$, we have $n^p/r^n \rightarrow 0$. This follows immediately from [Proposition 5](#prop5){: data-lid="7cuk8" }, since the ratio of consecutive terms satisfies

    $$\frac{(n+1)^p}{r^{n+1}}\cdot\frac{r^n}{n^p}=\frac{1}{r}\left(1+\frac{1}{n}\right)^p \rightarrow \frac{1}{r}<1$$

6. Similarly, for $r>1$, the ratio of consecutive terms of the sequence $r^n/n!$ is $r/(n+1) \rightarrow 0<1$, so the sequence converges to $0$ for the same reason.
:::

## Monotone Convergence Theorem

Proving the next proposition requires some analysis, so we cannot prove it at this point. Broadly speaking, it has the same roots as the intermediate value theorem and the extreme value theorem. As with those theorems, we cannot give a rigorous proof now, but the result itself is useful, so we accept it in advance.

::: Proposition 7 (Monotone convergence)
Every increasing sequence that is bounded above converges, and every decreasing sequence that is bounded below converges.
:::

The most useful application of this is the following proof of the existence of *Euler's number*.

::: Example 8 (Euler's number $e$)
The sequence $a_n=(1+1/n)^n$ is increasing and bounded above, and therefore converges by [Proposition 7](#prop7){: data-lid="c0wkx" }.

First, let us show that this sequence is increasing. We apply the inequality of arithmetic and geometric means to $n$ copies of $1+1/n$ and one copy of $1$. The arithmetic mean is

$$\frac{n(1+1/n)+1}{n+1}=\frac{n+2}{n+1}=1+\frac{1}{n+1}$$

and the geometric mean is $((1+1/n)^n\cdot 1)^{1/(n+1)}=a_n^{1/(n+1)}$, so

$$a_n \leq \left(1+\frac{1}{n+1}\right)^{n+1}=a_{n+1}$$

Moreover, since the $n+1$ numbers are not all equal, the equality condition gives the *strict* inequality $a_n<a_{n+1}$.

To show that this sequence is bounded above, observe that by the binomial theorem

$$a_n=\sum_{k=0}^{n}\binom{n}{k}\frac{1}{n^k}$$

Each term satisfies

$$\binom{n}{k}\frac{1}{n^k}=\frac{1}{k!}\cdot\frac{n(n-1)\cdots(n-k+1)}{n^k} \leq \frac{1}{k!}$$

and since $k! \geq 2^{k-1}$ ($k \geq 1$), we have

$$a_n \leq \sum_{k=0}^{n}\frac{1}{k!} \leq 1+\sum_{k=1}^{n}\frac{1}{2^{k-1}}=3-\frac{1}{2^{n-1}}<3$$

We define the limit of this sequence to be *Euler's number* $e=2.718\ldots$.
:::

## Subsequences

When analyzing whether a sequence converges, it is useful to consider a new sequence formed by selecting only some of its terms.

::: Definition 9
Given a sequence $(a_n)$ and a strictly increasing sequence of natural numbers $n_1<n_2<n_3<\cdots$, we call the new sequence $(a_{n_k})_{k\geq 1}$ a *subsequence* of $(a_n)$.
:::

In other words, we pick terms of the sequence $a_n$, *skipping* some while preserving the order of the indices. It is intuitively clear that if the original sequence converges to some value, then so do its subsequences.

::: Proposition 10
If a sequence $a_n$ converges to $L$, then every subsequence $(a_{n_k})$ also converges to $L$.
:::

::: Proof
Given any $\epsilon>0$, choose $N$ such that $\lvert a_n-L\rvert<\epsilon$ whenever $n \geq N$. By definition $n_k \geq k$, so if $k \geq N$, then $n_k \geq N$, and hence

$$\lvert a_{n_k}-L\rvert<\epsilon$$

That is, $a_{n_k} \rightarrow L$.
:::

This proposition is more useful for showing that a sequence does *not* converge than for showing that it does. By its contrapositive, if there are two subsequences with different limits, then the original sequence $(a_n)$ does not converge.

::: Example 11 (A divergent sequence)
Consider the sequence $a_n=(-1)^n$. The even-indexed subsequence $a_{2k}=1 \rightarrow 1$ and the odd-indexed subsequence $a_{2k-1}=-1 \rightarrow -1$ have different limits, so $(a_n)$ diverges by [Proposition 10](#prop10){: data-lid="wjqkt" }.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
