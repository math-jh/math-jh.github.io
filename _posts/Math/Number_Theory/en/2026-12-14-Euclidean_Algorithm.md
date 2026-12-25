---
title: "Division and the Euclidean Algorithm"
description: "This post proves the division theorem, defines the greatest common divisor, and presents the Euclidean and extended Euclidean algorithms. It also derives Bézout's identity, covers the least common multiple, and obtains the solvability condition and general solution of linear Diophantine equations."
excerpt: "Division theorem, Euclidean algorithm, Bézout's identity, least common multiple, linear Diophantine equations"

categories: [Math / Number Theory]
permalink: /en/math/number_theory/euclidean_algorithm
sidebar: 
    nav: "number_theory-en"

date: 2026-12-14
weight: 1
translated_at: 2026-12-22T03:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-22T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Addition, subtraction, and multiplication are defined on the set of integers $\mathbb{Z}$. Objects with these properties are called rings, and the algebraic methods for dealing with them can be found in [\[Ring Theory\]](/en/ring_theory/). The purpose of this category is to reinvent number theory as a branch of elementary mathematics, independently of these general algebraic methods.

## Divisors

We begin with the following definition.

::: Definition 1
For integers $a, b$, if there exists an integer $c$ such that $b=ac$, we say that *$a$ divides $b$* and write $a\mid b$. In this case, we call $a$ a *divisor* of $b$, and $b$ a *multiple* of $a$. When $a$ does not divide $b$, we write $a\nmid b$.
:::

If $a\neq 0$ and $a\mid b$, then the integer $c$ satisfying $b=ac$ is unique: if also $b=ac'$ for some $c'$, then $0=a(c-c')$, and since $a\neq 0$, we must have $c-c'=0$. We denote this integer $c$ by $b/a$.

By definition, $a\mid 0$ for every integer $a$, whereas $0\mid b$ holds only when $b=0$, that is, only in the case $0\mid 0$. Division involving $0$ is generally not our concern, however, so there is no need to be careful about this distinction. In any case, the following holds under this definition.

::: Proposition 2
For integers $a, b, c$, the following hold.

1. If $a\mid b$ and $b\mid c$, then $a\mid c$.
2. If $a\mid b$ and $a\mid c$, then for any integers $x,y$, we have $a\mid (bx+cy)$.
3. If $a\mid b$ and $b\neq 0$, then $\lvert a\rvert\leq\lvert b\rvert$.
:::
::: Proof
1. Since $b=ad$ and $c=be$ for some integers $d,e$, we have $c=a(de)$.
2. Writing $b=ad$ and $c=ae$, we have $bx+cy=a(dx+ey)$.
3. Write $b=ac$. Since $b\neq 0$, we have $c\neq 0$ and hence $\lvert c\rvert\geq 1$, which gives $\lvert b\rvert=\lvert a\rvert\lvert c\rvert\geq\lvert a\rvert$.
:::

One integer does not always divide another, but the quotient and remainder of the division are uniquely determined.

::: Theorem 3 (Division Theorem)
For any integer $a$ and any positive integer $b$, there exist unique integers $q, r$ satisfying

$$a=bq+r,\qquad 0\leq r<b$$

We call $q$ the *quotient* and $r$ the *remainder*.
:::
::: Proof
First, suppose that integers $q, r$ satisfying the condition exist. Then $r=a-bq$ is a nonnegative integer obtained from $a$ by subtracting a multiple of $b$, and since $r<b$ by assumption, subtracting $b$ even once more yields a negative number. That is, $r$ must be the smallest element of the set

$$S=\{a-bk\mid k\in\mathbb{Z}, a-bk\geq 0\}$$

Indeed, $r=a-bq\in S$. Let $s=a-bk\in S$ be arbitrary. If $k>q$, then $k\geq q+1$ and $b>0$, so

$$s=a-bk\leq a-b(q+1)=r-b<0$$

which contradicts $s\in S$. Hence $k\leq q$, and therefore $s=a-bk\geq a-bq=r$. Since the minimum of $S$ is unique ([\[Set Theory\] §Elements of Ordered Sets, ⁋Proposition 3](/en/math/set_theory/elements_in_ordered_set#prop3){: data-lid="ht5i8" }), $r$ is uniquely determined, and then so is $q$, by the equation $bq=a-r$ and the assumption $b>0$.

To prove existence, it suffices to verify that the set $S$ defined above is nonempty and that its minimum is less than $b$. First, setting $k=-\lvert a\rvert$, since $b\geq 1$ we have

$$a-bk=a+b\lvert a\rvert\geq a+\lvert a\rvert\geq 0$$

and thus $S$ is nonempty. Now, a nonempty set of nonnegative integers has a least element $r=a-bq$ ([\[Set Theory\] §Ordinals and Well-Ordered Sets, ⁋Example 3](/en/math/set_theory/ordinals#ex3){: data-lid="w8vti" }), and it remains to show that $r$ satisfies the inequality of the theorem. Suppose for contradiction that $r\geq b$. Then $r-b=a-b(q+1)\geq 0$, so $r-b\in S$, but $r-b<r$, contradicting the minimality of $r$. Therefore $r\geq b$ is impossible, and we must have $0\leq r<b$.
:::

If $b$ is a negative integer, we can apply [Theorem 3](#thm3){: data-lid="blz1f" } to its absolute value $\lvert b\rvert=-b>0$ to obtain

$$a=(-b)q'+r,\qquad 0\leq r<-b$$

and setting $q=-q'$ shows that, again, there exist unique integers $q, r$ satisfying the desired condition. Note that the remainder is still required to be at least $0$. For example, when dividing $-15$ by $4$, the theorem gives $-15=4\cdot (-4)+1$, and $-15=4\cdot (-3)-3$ is not the expression we want.

## Greatest Common Divisor

We now make the following definition.

::: Definition 4
For integers $a, b$ not both $0$, the largest common divisor of $a$ and $b$ is called their *greatest common divisor* and denoted by $\gcd(a, b)$. When $\gcd(a, b)=1$, we say that $a, b$ are *coprime*.
:::

If the integers $a,b$ are not both $0$, then $1$ is always a common divisor of them. Moreover, by part (3) of [Proposition 2](#prop2){: data-lid="fgbuv" }, no common divisor exceeds $\max(\lvert a\rvert,\lvert b\rvert)$, so the greatest common divisor is well defined. The equalities

$$\gcd(a, b)=\gcd(b, a)=\gcd(\lvert a\rvert,\lvert b\rvert)$$

are clear from the definition, and one easily checks that $\gcd(a, 0)=\lvert a\rvert$ if $a\neq 0$, and that $\gcd(a, b)=\lvert b\rvert$ if $b\mid a$. Thus, although [Definition 4](#def4){: data-lid="d36br" } is stated in general, in practice there is little harm in thinking of $a,b$ as positive integers.

The surest way to find the greatest common divisor is to compute the prime factorizations of the two integers. However, since factoring a very large integer is difficult in general, this is not a wise strategy ([Wikipedia, Integer factorization](https://en.wikipedia.org/wiki/Integer_factorization#Difficulty_and_complexity)). Instead, [Theorem 3](#thm3){: data-lid="mrmb9" } and the following lemma allow us to find the greatest common divisor without prime factorization.

::: Lemma 5
Let $a, b$ be integers, and let $q, r$ be integers with $a=bq+r$. If $b\neq 0$, then $\gcd(a, b)=\gcd(b, r)$.
:::
::: Proof
Since $b\neq 0$, both $\gcd(a,b)$ and $\gcd(b,r)$ are well defined. To prove the claim, it suffices to show that the set of all common divisors of $a, b$ coincides with the set of all common divisors of $b, r$. First, if $d$ divides both $a$ and $b$, then writing

$$r=a\cdot 1+b\cdot (-q)$$

and applying part (2) of [Proposition 2](#prop2){: data-lid="er4va" } gives $d\mid r$, so $d$ is also a common divisor of $b$ and $r$. Conversely, if $d$ divides both $b$ and $r$, then from

$$a=b\cdot q+r\cdot 1$$

we have $d\mid a$, so $d$ is also a common divisor of $a$ and $b$.
:::

## The Euclidean Algorithm

By [Lemma 5](#lem5){: data-lid="2bv1s" }, to find the greatest common divisor of two positive integers $a\geq b>0$, we can write $a=bq+r$ and find the greatest common divisor of $b$ and $r$ instead. In particular, if we arrange that $0\leq r<b$ using [Theorem 3](#thm3){: data-lid="1atxl" }, then $r<b\leq a$, so the problem for $a,b$ reduces to that of finding the greatest common divisor of the smaller numbers $b,r$. Repeating this process makes the numbers smaller and smaller, and we call this process the *Euclidean algorithm*.

The precise procedure is as follows. Set $r_0=a$ and $r_1=b$. As long as $r_i\neq 0$, applying [Theorem 3](#thm3){: data-lid="5hfvc" } successively yields

$$r_{i-1}=q_i r_i+r_{i+1},\qquad 0\leq r_{i+1}<r_i$$

for integers $q_i, r_{i+1}$. The resulting sequence of remainders is strictly decreasing,

$$b=r_1 > r_2 >\cdots\geq 0$$

and therefore must reach $0$ in finitely many steps. Let $k$ be the smallest index such that $r_{k+1}=0$. Then $r_i>0$ for all $i=1,\ldots, k$ by definition, so we can apply [Lemma 5](#lem5){: data-lid="km690" } at each step, and therefore

$$\gcd(a, b)=\gcd(r_0, r_1)=\gcd(r_1, r_2)=\cdots=\gcd(r_k, r_{k+1})=\gcd(r_k, 0)=r_k$$

We state this formally as follows.

::: Theorem 6 (Euclidean algorithm)
For positive integers $a\geq b > 0$, if we start from $r_0=a$ and $r_1=b$ and repeatedly compute

$$r_{i-1}=q_i r_i+r_{i+1},\qquad 0\leq r_{i+1}<r_i$$

until $r_{k+1}=0$, then the last nonzero remainder $r_k$ is $\gcd(a,b)$.
:::

Applying this theorem is more useful and more instructive than the statement itself, so let us do so right away.

::: Example 7
To find the greatest common divisor of the two integers $6450$ and $388$, we divide repeatedly,

$$\begin{aligned}
6450 &= 16\cdot 388+242,\\
388 &= 1\cdot 242+146,\\
242 &= 1\cdot 146+96,\\
146 &= 1\cdot 96+50,\\
96 &= 1\cdot 50+46,\\
50 &= 1\cdot 46+4,\\
46 &= 11\cdot 4+2,\\
4 &= 2\cdot 2+0
\end{aligned}$$

and obtain $\gcd(6450, 388)=2$. Without the Euclidean algorithm, we would have had to factor each of the two numbers into primes as

$$6450=2\cdot 3\cdot 5^2\cdot 43,\qquad 388=2^2\cdot 97$$

finding prime factors such as $43$ and $97$ in the process. By contrast, [Theorem 6](#thm6){: data-lid="jj584" } yields the greatest common divisor with just a few simple divisions.
:::

## Bézout's Identity

Each step of [Theorem 6](#thm6){: data-lid="aykde" } is given by $r_{i+1}=r_{i-1}-q_i r_i$. Hence, starting from $r_0=a\cdot 1+b\cdot 0$ and $r_1=a\cdot 0+b\cdot 1$, every remainder $r_i$ in the process is naturally written as an integer linear combination of $a$ and $b$. Indeed, if $r_{i-1}=a s_{i-1}+b t_{i-1}$ and $r_i=a s_i+b t_i$, then the next remainder

$$r_{i+1}=r_{i-1}-q_i r_i=a(s_{i-1}-q_i s_i)+b(t_{i-1}-q_i t_i)$$

is also a linear combination of $a$ and $b$. By induction, for every $i$, we have $r_i=a s_i+b t_i$ for some integers $s_i, t_i$. This formula also shows that the coefficients $s_i, t_i$ start from $(s_0, t_0)=(1, 0)$ and $(s_1, t_1)=(0, 1)$ and are given by the recurrence relations

$$s_{i+1}=s_{i-1}-q_i s_i,\qquad t_{i+1}=t_{i-1}-q_i t_i$$

This procedure of running the Euclidean algorithm while keeping track of the coefficients of each remainder is called the *extended Euclidean algorithm*.

Of particular interest is the last nonzero remainder $r_k=\gcd(a, b)$, which contains essentially all the information we want. The identity $\gcd(a, b)=a s_k+b t_k$ obtained from the extended Euclidean algorithm can also be found by back-substitution, that is, by substituting through the equations of the algorithm from the last to the first, instead of following the recurrence from the beginning.[^1] Moreover, given this identity, for any integer $m$ we have

$$m\gcd(a, b)=m(a s_k+b t_k)=a(m s_k)+b(m t_k)$$

so every multiple of $\gcd(a, b)$ can be expressed as a linear combination of $a$ and $b$. Conversely, by the second result of [Proposition 2](#prop2){: data-lid="ig832" }, any linear combination $ax+by$ of $a$ and $b$ is a multiple of $\gcd(a, b)$. In particular, if $a, b$ are coprime, then $ax+by=1$ for some integers $x, y$. Conversely, if $ax+by=1$, then $1$ is a multiple of $\gcd(a, b)$, and thus $\gcd(a, b)=1$. After adjusting signs, this remains true even when one of $a, b$ is $0$ or negative. Summarizing the discussion so far, we have the following.

::: Theorem 8 (Bézout)
For integers $a, b$ not both $0$, there exist integers $x, y$ such that $\gcd(a, b)=ax+by$. In particular, $a, b$ are coprime if and only if $ax+by=1$ for some integers $x, y$.
:::

The following is a concrete example of this result in use.

::: Example 9
To express $\gcd(6450, 388)=2$ as a linear combination of $6450$ and $388$, we use the quotients

$$q_1=16,\quad q_2=1,\quad q_3=1,\quad q_4=1,\quad q_5=1,\quad q_6=1,\quad q_7=11,\quad q_8=2$$

obtained in [Example 7](#ex7){: data-lid="r518p" }. Applying the recurrence relation yields

$$\begin{aligned}
(s_0, t_0) &= (1, 0),\\
(s_1, t_1) &= (0, 1),\\
(s_2, t_2) &= (s_0, t_0)-q_1(s_1, t_1)=(1, -16),\\
(s_3, t_3) &= (s_1, t_1)-q_2(s_2, t_2)=(-1, 17),\\
(s_4, t_4) &= (s_2, t_2)-q_3(s_3, t_3)=(2, -33),\\
(s_5, t_5) &= (s_3, t_3)-q_4(s_4, t_4)=(-3, 50),\\
(s_6, t_6) &= (s_4, t_4)-q_5(s_5, t_5)=(5, -83),\\
(s_7, t_7) &= (s_5, t_5)-q_6(s_6, t_6)=(-8, 133),\\
(s_8, t_8) &= (s_6, t_6)-q_7(s_7, t_7)=(93, -1546)
\end{aligned}$$

Since $r_8=2$ is the greatest common divisor, we have $(x, y)=(s_8, t_8)=(93, -1546)$, and indeed $599850-599848=2$.
:::

The coefficients $x, y$ in [Theorem 8](#thm8){: data-lid="7hfzr" } are not unique; for instance, in addition to $(x,y)=(93, -1546)$ obtained in [Example 9](#ex9){: data-lid="kne8j" }, we also have

$$2=6450\cdot 93+388\cdot (-1546)=6450\cdot 287+388\cdot (-4771)$$

The following properties are almost immediate from [Theorem 8](#thm8){: data-lid="4e6fi" }.

::: Corollary 10
For integers $a, b$ not both $0$, the following hold.

1. If $d=\gcd(a, b)$, then $a/d$ and $b/d$ are coprime.
2. Every common divisor of $a, b$ divides $\gcd(a, b)$.
:::
::: Proof
Let $d=\gcd(a, b)$. By [Theorem 8](#thm8){: data-lid="rhum5" }, there exist integers $x_0, y_0$ such that $d=ax_0+by_0$.

1. Dividing both sides of the equation $ax_0+by_0=d$ by $d$ gives $(a/d)x_0+(b/d)y_0=1$, so $a/d$ and $b/d$ are coprime by [Theorem 8](#thm8){: data-lid="va28w" }.
2. If $c$ is a common divisor of $a, b$, then $c\mid ax_0+by_0=d$ by the second part of [Proposition 2](#prop2){: data-lid="vfpol" }.
:::

From [Theorem 8](#thm8){: data-lid="deqx5" }, we also obtain the following result for an integer that divides a product of two integers and is coprime to one of them.

::: Proposition 11
For integers $a, b, c$, if $a\mid bc$ and $\gcd(a, b)=1$, then $a\mid c$.
:::
::: Proof
By [Theorem 8](#thm8){: data-lid="z5gwk" }, there exist integers $x, y$ such that $ax+by=1$. Multiplying both sides by $c$ gives $c=a(cx)+(bc)y$. Both terms on the right-hand side are multiples of $a$, so $a\mid c$ by the second part of [Proposition 2](#prop2){: data-lid="2azta" }.
:::

## Least Common Multiple

We now turn to the least common multiple.

::: Definition 12
For nonzero integers $a, b$, the smallest positive common multiple of $a, b$ is called their *least common multiple* and is denoted by $\lcm(a, b)$.
:::

Since $\lvert ab\rvert$ is a positive common multiple of $a, b$, the least common multiple is well defined by [\[Set Theory\] §Ordinals and Well-Ordered Sets, ⁋Example 3](/en/math/set_theory/ordinals#ex3){: data-lid="k2qe4" }.

::: Proposition 13
For positive integers $a, b$, the common multiples of $a, b$ are precisely the multiples of $\lcm(a, b)$, and

$$\gcd(a, b)\cdot\lcm(a, b)=ab$$
:::
::: Proof
Set $d=\gcd(a, b)$ and let

$$m=ab/d=a(b/d)=(a/d)b$$

Then $m$ is a positive common multiple of $a, b$ and $dm=ab$. Now let $n$ be an arbitrary common multiple of $a, b$, so that $n=as=bt$ for some integers $s, t$. By [Theorem 8](#thm8){: data-lid="f6m96" }, we may write $d=ax+by$ for some integers $x, y$, and then

$$dn=n(ax+by)=(bt)ax+(as)by=ab(tx+sy)=dm(tx+sy)$$

Since $d>0$, dividing both sides by $d$ yields $n=m(tx+sy)$, and hence $m\mid n$. Thus the common multiples of $a, b$ are precisely the multiples of $m$, and since $m>0$, the third result of [Proposition 2](#prop2){: data-lid="r4der" } implies that the smallest positive common multiple is $m$ itself. Therefore $\lcm(a, b)=m$ and $\gcd(a, b)\cdot\lcm(a, b)=dm=ab$.
:::

For example, since $\gcd(6450,388)=2$ by [Example 7](#ex7){: data-lid="a00he" }, we must have $\lcm(6450, 388)=6450\cdot 388/2=1251300$. As before, for negative integers we compute the least common multiple via $\lcm(a, b)=\lcm(\lvert a\rvert,\lvert b\rvert)$.

## Linear Diophantine Equations

In the discussion just before [Theorem 8](#thm8){: data-lid="i1k15" }, we saw that the integers expressible as an integer linear combination $ax+by$ of $a$ and $b$ are precisely the multiples of $d=\gcd(a, b)$. That is, for nonzero integers $a, b$ and an integer $c$, the equation $ax+by=c$ has an integer solution if and only if $d\mid c$. Moreover, when such a *linear Diophantine equation* has a solution, a little computation lets us write down the general solution explicitly.

::: Theorem 14
Let $a, b$ be nonzero integers and let $d=\gcd(a, b)$. For an integer $c$, the equation $ax+by=c$ has an integer solution if and only if $d\mid c$. In this case, given a solution $(x_0, y_0)$, the general solution is

$$x=x_0+\frac{b}{d}t,\qquad y=y_0-\frac{a}{d}t\qquad (t\in\mathbb{Z})$$
:::

::: Proof
Suppose we are given a solution $(x_0, y_0)$. A straightforward calculation shows that $(x, y)$ given by the formula above is always a solution, so it suffices to show the converse. Let $(x,y)$ be an arbitrary solution of the given equation. Then

$$ax+by=ax_0+by_0=c$$

so in particular $a(x-x_0)=-b(y-y_0)$. Dividing both sides by $d$ and writing $a'=a/d$ and $b'=b/d$ for the resulting integers, we obtain $a'(x-x_0)=-b'(y-y_0)$. Here $b'\mid a'(x-x_0)$, and by the first result of [Corollary 10](#cor10){: data-lid="ziagy" } we have $\gcd(a', b')=1$, so it follows from [Proposition 11](#prop11){: data-lid="ubic2" } that $b'\mid (x-x_0)$. Hence $x-x_0=b't$ for some integer $t$. Substituting this into the original equation gives $a'b't=-b'(y-y_0)$, and since $b'\neq 0$, we conclude that $y=y_0-a't$.
:::

---

**References**

**[OL]** 오정환·이준복, *기초 정수론*, 경문사, 2012.

---
[^1]: Back-substitution offers no computational advantage, however, since the earlier steps will already have been computed while finding $r_k$ by the Euclidean algorithm.
