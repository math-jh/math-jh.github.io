---
title: "Limits of Functions"
description: "We define the limit of a function, the starting point of calculus, in the epsilon-delta language. We then cover, with examples, the limit laws, limits of powers and roots, the squeeze theorem and order relations for limits, one-sided limits, and limits at infinity."
excerpt: "The epsilon-delta definition of the limit of a function, the limit laws, and the squeeze theorem"

categories: [Math / Calculus]
permalink: /en/math/calculus/functions_and_limits
sidebar: 
    nav: "calculus-en"

date: 2026-06-15
weight: 1
translated_at: 2026-11-21T03:24:35+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-21T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of a Limit

As in high school, we need the concept of a limit in order to define the derivative and the integral of a function. The difference is that this time we *define* the limit.

::: Definition 1
An open interval $(c,d)$ ($c<a<d$) containing a real number $a$ is called a *neighborhood* of the point $a$.
:::

This definition of a neighborhood of $a$ is sufficient for now. For convenience, we call a neighborhood of the point $a$ with $a$ itself removed a *deleted neighborhood*.

::: Definition 2
Let $f$ be a function defined on some deleted neighborhood of a point $a$. A real number $L$ is the *limit* of $f$ as $x\rightarrow a$ if, for every $\epsilon>0$, there exists some $\delta>0$ such that

$$0<\lvert x-a\rvert<\delta \implies \lvert f(x)-L\rvert<\epsilon$$

In this case, we write

$$\lim_{x \rightarrow a}f(x)=L$$
:::

The intuition is as follows. In high school we said that $f(x)$ gets *infinitely close* to $L$. This cannot serve as a rigorous definition because being *close* is not a mathematical notion. In the same way, *the collection of numbers close to $L$* does not define a set in the mathematical sense.

The $\epsilon$-$\delta$ definition above resolves this, and it is easiest to understand as a way of reaching an agreement with everyone. No matter *how* close one demands $f(x)$ to be to $L$ (i.e., whatever $\epsilon>0$ is given), we can meet the demand $\lvert f(x)-L\rvert<\epsilon$ simply by making $x$ sufficiently close to $a$ ($0<\lvert x-a\rvert<\delta$). The following example illustrates this.

::: Example 3
For a linear function, $\lvert f(x)-L\rvert$ is a constant multiple of $\lvert x-a\rvert$. For instance, let $f(x)=cx+d$ ($c\neq 0$). Given any $\epsilon>0$, define $\delta>0$ by $\delta=\epsilon/\lvert c\rvert$. Then

$$0<\lvert x-a\rvert<\delta\implies \lvert (cx+d)-(ca+d)\rvert=\lvert c\rvert\lvert x-a\rvert<\lvert c\rvert\delta=\epsilon$$

so $\lim_{x\rightarrow a}(cx+d)=ca+d=f(a)$. If $c=0$, then $f(x)=d$ is a constant function and $\lvert f(x)-d\rvert$ equals $0$ regardless of $x$. Hence for any $\epsilon>0$, every positive $\delta$ gives $\lvert f(x)-d\rvert=0<\epsilon$, and $\lim_{x\rightarrow a} f(x)=d$.

General functions require a little more care. For instance, consider $g(x) = x^2$ and let us show that its limit as $x \rightarrow 2$ is $4$. First, we compute

$$\lvert g(x)-4\rvert=\lvert x^2-4\rvert=\lvert x-2\rvert \lvert x+2\rvert$$

The key issue is that while $\lvert x-2\rvert$ is controlled by $\epsilon$, the other factor $\lvert x+2\rvert$ can grow uncontrollably large as we move away from $x=2$. However, a limit depends only on what happens near $x=2$, so this is merely a technical issue. If we set $\delta=\min(1,\epsilon/5)>0$, then $x$ differs from $2$ by at most $1$, and on this range $\lvert x+2\rvert$ is at most $5$. Therefore, for this $\delta$,

$$0<\lvert x-2\rvert<\delta \implies \lvert x^2-4\rvert<5\delta\leq\epsilon$$

{% interactive Math/Calculus/functions_and_limits-1 width="24em" alt="Epsilon and delta for the limit of x^2" %}
:::

As these examples show, the essential point of the definition is that $\delta$ may be chosen depending on $\epsilon$. To continue the intuition above, proving that a function has a given limit amounts to finding a *rule* that, for any given $\epsilon>0$, produces a $\delta>0$ satisfying the condition.

## Properties of Limits

We now use this definition to study the properties of limits. The first is that a limit is unique if it exists.

::: Proposition 4 (Uniqueness of limits)
If $\lim_{x\rightarrow a}f(x)= L$ and $\lim_{x\rightarrow a}f(x)=L'$, then $L=L'$.
:::
::: Proof
Suppose for the sake of contradiction that $L\neq L'$. Then $\frac{1}{2}\lvert L-L'\rvert>0$; let $\epsilon$ be this value. By [Definition 2](#def2){: data-lid="api8o" }, there exist $\delta_1,\delta_2>0$ satisfying the following two conditions:

$$0<\lvert x-a\rvert<\delta_1\implies \lvert f(x)-L\rvert<\epsilon, \qquad 0<\lvert x-a\rvert<\delta_2\implies\lvert f(x)-L'\rvert<\epsilon$$

Now set $\delta=\min(\delta_1, \delta_2)$. For $x$ with $0<\lvert x-a\rvert<\delta$, the triangle inequality yields

$$\lvert L-L'\rvert\leq\lvert L-f(x)\rvert+\lvert f(x)-L'\rvert<\epsilon+\epsilon=\lvert L- L'\rvert$$

which is a contradiction. Therefore, $L=L'$.
:::

In principle, [Definition 2](#def2){: data-lid="u8ea3" } can be used only when we already have a candidate $L$ for the limit of a function, to show that the limit is indeed $L$. It does not tell us *what* the limit is. For that, the following proposition is useful.

::: Proposition 5 (Limit laws)
Suppose $\lim_{x\rightarrow a}f(x)=L$ and $\lim_{x\rightarrow a}g(x)=M$. Then:

1. $\lim_{x\rightarrow a}\bigl(f(x)+g(x)\bigr)=L+M$,
2. for any constant $c$, $\lim_{x\rightarrow a}cf(x)=cL$,
3. $\lim_{x\rightarrow a}f(x)g(x)=LM$,
4. if $M\neq 0$, then $\lim_{x\rightarrow a}f(x)/g(x)=L/M$.
:::
::: Proof
1. Given $\epsilon>0$, the definitions of the limits of $f, g$ give $\delta_1, \delta_2>0$, respectively, corresponding to $\epsilon/2$. Set $\delta=\min(\delta_1,\delta_2)$. Whenever $0<\lvert x-a\rvert<\delta$, we have

    $$\lvert(f(x)+g(x))-(L+M)\rvert\leq\lvert f(x)-L\rvert+\lvert g(x)-M\rvert<\frac{\epsilon}{2}+\frac{\epsilon}{2}=\epsilon$$

2. If $c=0$, the claim is trivial since any $\delta$ works. If $c\neq 0$, choose the $\delta$ corresponding to $\epsilon/\lvert c\rvert$.

3. We use the following inequality:

    $$\lvert f(x)g(x)-LM\rvert=\lvert f(x)(g(x)-M)+M(f(x)-L)\rvert \leq \lvert f(x)\rvert\lvert g(x)-M\rvert+\lvert M\rvert\lvert f(x)-L\rvert$$

    Intuitively, both $\lvert g(x)-M\rvert$ and $\lvert f(x)-L\rvert$ approach $0$ as $x$ approaches $a$. So as long as the factors $\lvert f(x)\rvert, \lvert M\rvert$ in front of them are guaranteed to stay finite, we can make the right-hand side smaller than $\epsilon$ by a calculation similar to (1) above.

    The trick is to set $\epsilon=1$ and apply [Definition 2](#def2){: data-lid="gyq6x" } to $f$ and $g$ separately. Then there exist suitable $\delta_1, \delta_2$ such that

    $$0<\lvert x-a\rvert<\delta_1\implies \lvert f(x)-L\rvert<1\implies \lvert f(x)\rvert< \lvert L\rvert+1$$

    and similarly we can choose $\delta_2$ to ensure $\lvert g(x)\rvert <\lvert M\rvert+1$. It now suffices to choose $\delta$ so that these two conditions hold together with the two conditions

    $$\lvert g(x)-M\rvert < \frac{\epsilon}{2(\lvert L\rvert+1)},\qquad \lvert f(x)-L\rvert < \frac{\epsilon}{2(\lvert M\rvert+1)}$$

4. It suffices to show that $1/g(x) \rightarrow 1/M$ and then apply (3). Since $M \neq 0$, we have $\lvert g(x)\rvert > \lvert M\rvert/2$ near $a$, and

    $$\left\lvert \frac{1}{g(x)} - \frac{1}{M}\right\rvert = \frac{\lvert g(x)-M\rvert}{\lvert g(x)\rvert \lvert M\rvert} \leq \frac{2}{\lvert M\rvert^2}\lvert g(x)-M\rvert$$

    so we only need to make $\lvert g(x)-M\rvert$ sufficiently small.
:::

This gives the following.

::: Corollary 6 (Limits of powers and roots)
If $\lim_{x\rightarrow a} f(x)=L$, then:

1. for any positive integer $k$, $\lim_{x\rightarrow a} \bigl(f(x)\bigr)^k=L^k$,
2. if $L>0$, then for any positive integer $k$, $\lim_{x\rightarrow a} \sqrt[k]{f(x)}=\sqrt[k]{L}$.
:::
::: Proof
1. Apply part (3) of [Proposition 5](#prop5){: data-lid="l1jgq" } and proceed by induction on $k$.
2. First, since $L>0$, choosing $\delta_1>0$ corresponding to $\epsilon_1=L/2$ gives

    $$0<\lvert x-a\rvert<\delta_1\implies\lvert f(x)-L\rvert<L/2$$

    and hence $f(x)>L/2>0$. Now, for any positive real numbers $u,v$, consider the factorization

    $$u-v=\bigl(u^{1/k}-v^{1/k}\bigr)\bigl(u^{(k-1)/k}+u^{(k-2)/k}v^{1/k}+\cdots+v^{(k-1)/k}\bigr)$$

    Each term in the second factor on the right-hand side is at least $(\min(u,v))^{(k-1)/k}$, so

    $$\bigl\lvert u^{1/k}-v^{1/k}\bigr\rvert \leq \frac{\lvert u-v\rvert}{k(\min(u,v))^{(k-1)/k}}$$

    Therefore, whenever $0 < \lvert x-a\rvert < \delta_1$, we have $0<L/2 < \min(f(x), L)$, and this inequality yields

    $$\bigl\lvert\sqrt[k]{f(x)}-\sqrt[k]{L}\bigr\rvert\leq\frac{\lvert f(x)-L\rvert}{k(\min(f(x),L))^{(k-1)/k}}\leq\frac{\lvert f(x)-L\rvert}{k(L/2)^{(k-1)/k}}$$

    Given any $\epsilon>0$, choose $\delta_2>0$ corresponding to $k(L/2)^{(k-1)/k}\epsilon$ and set $\delta=\min(\delta_1,\delta_2)$. Then the right-hand side is less than $\epsilon$ whenever $0<\lvert x-a\rvert<\delta$.
:::

Combining these laws, we can compute the limit of a polynomial function term by term. The basic building block is [Example 3](#ex3){: data-lid="jql4u" }.

::: Example 7
As a special case of [Example 3](#ex3){: data-lid="yahaj" }, we have

$$\lim_{x\rightarrow a} x=a,\qquad \lim_{x\rightarrow a}c=c$$

Now let

$$f(x)=c_nx^n+\cdots +c_1x+c_0$$

be any polynomial function. Applying [Proposition 5](#prop5){: data-lid="bkyke" } to split the limit into its terms and [Corollary 6](#cor6){: data-lid="kc5tq" } to the powers, we get

$$\lim_{x\rightarrow a}f(x)=c_n\Bigl(\lim_{x\rightarrow a}x\Bigr)^n+\cdots+c_1\Bigl(\lim_{x\rightarrow a}x\Bigr)+\lim_{x\rightarrow a}c_0$$

Substituting the limits above yields

$$\lim_{x\rightarrow a}f(x)=c_n\Bigl(\lim_{x\rightarrow a}x\Bigr)^n+\cdots+c_1\Bigl(\lim_{x\rightarrow a}x\Bigr)+\lim_{x\rightarrow a}c_0=c_na^n+\cdots+c_1a+c_0=f(a)$$

Similarly, the limit of a rational function, that is, a ratio of polynomial functions, is the ratio of the limits of the numerator and the denominator, provided that the limit of the denominator is not $0$.
:::

## The Squeeze Theorem and Order Relations for Limits

With the limit laws and the limits we can compute so far, we cannot go much further than [Example 7](#ex7){: data-lid="ep8wd" }. For more general functions, we sometimes need to argue with inequalities, as follows.

::: Proposition 8 (Squeeze theorem)
Suppose that $g(x) \leq f(x)\leq h(x)$ on a deleted neighborhood of a real number $a$, and that $\lim_{x\rightarrow a} g(x)=\lim_{x\rightarrow a} h(x)=L$. Then $\lim_{x\rightarrow a} f(x)=L$.
:::
::: Proof
Given $\epsilon>0$, let $\delta_1, \delta_2$ be obtained from the definitions of the limits of $g$ and $h$, let $\delta_3$ be the radius of a neighborhood on which $g\leq f\leq h$ holds, and set $\delta=\min(\delta_1,\delta_2,\delta_3)$. Whenever $0<\lvert x-a\rvert<\delta$, we have $L-\epsilon<g(x)\leq f(x)\leq h(x)<L+\epsilon$, and hence $\lvert f(x)-L\rvert<\epsilon$.
:::

Another basic fact that is useful when computing limits with inequalities is that limits preserve order.

::: Proposition 9 (Order preservation of limits)
Suppose that $f(x)\leq g(x)$ on a deleted neighborhood of a real number $a$, and that the two limits $L=\lim_{x\rightarrow a}f(x)$ and $M=\lim_{x\rightarrow a}g(x)$ exist. Then $L\leq M$.
:::
::: Proof
Suppose for contradiction that $L > M$, and set $\epsilon=\frac{1}{2}(L-M)>0$. On a sufficiently small neighborhood, we have $f(x)>L-\epsilon=\frac{L+M}{2}$ and $g(x)<M+\epsilon=\frac{L+M}{2}$, so $f(x)>g(x)$, contradicting our assumption. Hence $L\leq M$.
:::

Note that replacing the hypothesis with the strict inequality $f<g$ does not give the strict inequality $L<M$. For instance, $f(x)=0<x^2=g(x)$ for $x\neq 0$, yet both limits as $x \rightarrow 0$ are equal to $0$.

The most famous application of the squeeze theorem is the following trigonometric limit, which plays a decisive role in deriving the derivatives of the trigonometric functions.

::: Example 10
We have $\lim_{x\rightarrow 0}(\sin x)/x=1$. To show this, we first compare areas in the unit circle for $0<x<\pi/2$ to obtain the inequality

$$\frac{1}{2}\sin x\leq\frac{1}{2}x\leq\frac{1}{2}\tan x$$

that is, $\sin x\leq x\leq\tan x$.

{% diagram Math/Calculus/functions_and_limits-2.svg width="33.77em" alt="Area comparison of a triangle, a circular sector, and a right triangle" %}

Dividing the inequality above by $\sin x>0$ and taking reciprocals, we get

$$\cos x\leq \frac{\sin x}{x}\leq 1 \tag{$\ast$}$$

We obtained this inequality for $0<x<\pi/2$, but since $\cos(-x)=\cos x$ and $\sin(-x)/(-x)=(\sin x)/x$, it also holds for $-\pi/2<x<0$, and hence for all $0<\lvert x\rvert<\pi/2$. Likewise, since $\sin(-t)=-\sin t$, the inequality $\sin x \leq x$ obtained above extends to $\lvert \sin t\rvert \leq\lvert t\rvert$ for all $t$ with $0<\lvert t\rvert<\pi/2$.

We claim that $\cos x \rightarrow 1$ as $x\rightarrow 0$. The half-angle formula and the inequality $\lvert\sin(x/2)\rvert \leq \lvert x/2\rvert$ obtained above give

$$0 \leq \lvert 1-\cos x\rvert = \left\lvert 2\sin^2\frac{x}{2}\right\rvert \leq 2\left(\frac{x}{2}\right)^2=\frac{x^2}{2}$$

so that

$$-\frac{x^2}{2}\leq 1-\cos x \leq \frac{x^2}{2}$$

and [Proposition 8](#prop8){: data-lid="cglpa" } shows that $\cos x \rightarrow 1$. With this, applying [Proposition 8](#prop8){: data-lid="629s1" } once more, now to ($\ast$), shows that the limit of $(\sin x)/x$ is $1$.
:::

The following example is also classic.

::: Example 11
We have $\lim_{x\rightarrow 0} x\sin(1/x) = 0$. Indeed, $\bigl\lvert x\sin(1/x)\bigr\rvert \leq \lvert x\rvert$ gives

$$-\lvert x\rvert \leq x\sin\frac{1}{x} \leq \lvert x\rvert$$

and both outer expressions tend to $0$. On the other hand, $\sin(1/x)$ itself has no limit as $x \rightarrow 0$, since it oscillates infinitely many times between $-1$ and $1$ as $x$ approaches $0$. The squeeze theorem works here because the factor $x$ damps this oscillation down to $0$.

{% diagram Math/Calculus/functions_and_limits-3.svg width="25.78em" alt="x sin(1/x) squeezed between two lines" %}
:::

## One-Sided Limits and Limits at Infinity

So far, we have considered limits in which $x$ approaches $a$ from both sides. By restricting the direction of approach to one side, or by extending the definition to the cases where $x$ or $f(x)$ grows without bound, we can describe the behavior of a function in finer detail.

::: Definition 12
Let $a$ be a real number and $f$ a function defined on the interval $(a, a+c)$ for some $c>0$. A real number $L$ is the *right limit* of $f$ as $x \rightarrow a^+$ if, for every $\epsilon>0$, there exists some $\delta>0$ such that

$$a<x<a+\delta \implies \lvert f(x)-L\rvert<\epsilon$$

In this case, we write $\lim_{x\rightarrow a^+} f(x)=L$. Similarly, when $f$ is defined on the interval $(a-c, a)$, the *left limit* as $x \rightarrow a^-$ is defined by

$$a-\delta<x<a \implies \lvert f(x)-L\rvert<\epsilon$$

and we write $\lim_{x\rightarrow a^-} f(x)=L$.
:::

The limit $\lim_{x\rightarrow a} f(x)$ exists if and only if both one-sided limits exist and are equal. For example, for $f(x)=\lvert x\rvert/x$, the limit as $x \rightarrow 0^+$ is $1$ and the limit as $x \rightarrow 0^-$ is $-1$; since the two one-sided limits differ, the limit as $x \rightarrow 0$ does not exist.

We also make the following definition.

::: Definition 13
Let $f$ be a function defined on a deleted neighborhood of a real number $a$. Then $\lim_{x\rightarrow a} f(x)=\infty$ means that for every $M>0$ there exists some $\delta>0$ such that $0<\lvert x-a\rvert<\delta$ implies $f(x)>M$. Similarly, $\lim_{x\rightarrow a} f(x)=-\infty$ means that for every $M>0$ there exists some $\delta>0$ such that $0<\lvert x-a\rvert<\delta$ implies $f(x)<-M$.
:::

For instance, $\lim_{x\rightarrow 0}1/x^2=\infty$, and in this case the line $x=0$ is called a *vertical asymptote* of the graph. Horizontal asymptotes can be defined similarly, but since $x$ must now tend to $\pm\infty$, we need a definition of a somewhat different form from the limits above.

::: Definition 14
Let $f$ be a function defined for all $x$ greater than some real number $N_0$. Then $\lim_{x\rightarrow\infty} f(x)=L$ means that for every $\epsilon>0$ there exists some $N>N_0$ such that

$$x>N\implies\lvert f(x)-L\rvert<\epsilon$$

Similarly, for a function defined for all $x$ less than some $N_0$, $\lim_{x\rightarrow-\infty} f(x)=L$ means that there exists some $N<N_0$ such that

$$x<N\implies\lvert f(x)-L\rvert<\epsilon$$
:::

For example, $\lim_{x\rightarrow\infty}1/x=0$. If such a finite limit $L$ exists, then the line $y = L$ is a *horizontal asymptote* of the graph.

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
