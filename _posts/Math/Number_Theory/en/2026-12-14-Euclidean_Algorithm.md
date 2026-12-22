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
The set of integers $\mathbb{Z}$ is a set on which addition, subtraction, and multiplication are defined, and the algebraic methods for dealing with objects having these properties (namely, rings) can be found in [\[Ring Theory\]](/en/ring_theory/). The purpose of this category is to reinvent number theory as a branch of elementary mathematics, independent of these general algebraic methods.

## Divisors

We begin with the following definition.

::: Definition 1
For integers $a, b$, if there exists an integer $c$ such that $b=ac$, we say that *$a$ divides $b$* and write $a\mid b$. In this case, we call $a$ a *divisor* of $b$, and $b$ a *multiple* of $a$. When $a$ does not divide $b$, we write $a\nmid b$.
:::

Then, when $a\neq 0$ and $a\mid b$, the relation $b=ac$ uniquely determines the integer $c$, because if $b=ac'$ for some $c'$, then $0=a(c-c')$, and since $a\neq 0$, we must have $c-c'=0$. We denote this resulting integer $c$ by $b/a$.

Meanwhile, by definition, for every integer $a$ we have $a\mid 0$, whereas $0\mid b$ holds only when $b=0$, that is, in the case $0\mid 0$. However, division involving $0$ is generally not our concern, so there is no need to carefully distinguish these cases. In any case, under this definition the following holds.

::: Proposition 2
For integers $a, b, c$, the following hold.

1. If $a\mid b$ and $b\mid c$, then $a\mid c$.
2. If $a\mid b$ and $a\mid c$, then for any integers $x,y$, we have $a\mid (bx+cy)$.
3. If $a\mid b$ and $b\neq 0$, then $\lvert a\rvert\leq\lvert b\rvert$.
:::
::: Proof
1. Since $b=ad$ and $c=be$ for some integers $d,e$, we have $c=a(de)$.
2. Writing $b=ad$ and $c=ae$, we have $bx+cy=a(dx+ey)$.
3. In $b=ac$, since $b\neq 0$, we have $c\neq 0$, and hence $\lvert c\rvert\geq 1$, which gives $\lvert b\rvert=\lvert a\rvert\lvert c\rvert\geq\lvert a\rvert$.
:::

In general, one integer does not always divide another evenly, but the quotient and remainder of the division are uniquely determined.

::: Theorem 3 (Division Theorem)
For any integer $a$ and any positive integer $b$, there exist unique integers $q, r$ satisfying

$$a=bq+r,\qquad 0\leq r<b$$

We call $q$ the *quotient* and $r$ the *remainder*.
:::
::: Proof
First, suppose that integers $q, r$ satisfying the condition exist. Then $r=a-bq$ is a nonnegative integer obtained from $a$ by subtracting a multiple of $b$, and since $r<b$ by assumption, subtracting $b$ even one more time yields a negative number. That is, $r$ must be the smallest element of the set

$$S=\{a-bk\mid k\in\mathbb{Z}, a-bk\geq 0\}$$

Indeed, $r=a-bq\in S$, and for any $s=a-bk\in S$, if we suppose $k>q$, then $k\geq q+1$ and $b>0$, so

$$s=a-bk\leq a-b(q+1)=r-b<0$$

which contradicts $s\in S$; hence $k\leq q$, and therefore $s=a-bk\geq a-bq=r$. Then, since the minimum of $S$ is unique ([\[Set Theory\] §Elements of Ordered Sets, ⁋Proposition 3](/en/math/set_theory/elements_in_ordered_set#prop3){: data-lid="ht5i8" }), $r$ is uniquely determined, and consequently, from the equation $bq=a-r$ and the assumption $b>0$, $q$ is also uniquely determined.

Now, to prove existence, it suffices to verify that the set $S$ defined above is nonempty and that its minimum is less than $b$. First, setting $k=-\lvert a\rvert$, since $b\geq 1$ we have

$$a-bk=a+b\lvert a\rvert\geq a+\lvert a\rvert\geq 0$$

and from this we see that $S$ is nonempty. Now, a nonempty set of nonnegative integers has a least element $r=a-bq$ ([\[Set Theory\] §Ordinals and Well-Ordered Sets, ⁋Example 3](/en/math/set_theory/ordinals#ex3){: data-lid="w8vti" }), and what remains is for $r$ to satisfy the inequality of the theorem. Suppose for the sake of contradiction that $r\geq b$. Then $r-b=a-b(q+1)\geq 0$, so $r-b\in S$; however, $r-b<r$, contradicting the minimality of $r$. Therefore $r\geq b$ is impossible, and from this we see that we must have $0\leq r<b$.
:::

If $b$ is a negative integer, we can apply [Theorem 3](#thm3){: data-lid="blz1f" } to its absolute value $\lvert b\rvert=-b>0$ to obtain

$$a=(-b)q'+r,\qquad 0\leq r<-b$$

and setting $q=-q'$ in this case similarly shows that there exist unique integers $q, r$ satisfying the desired condition. One thing to be slightly careful about is that even in this case the remainder is fixed to be at least $0$; for example, when dividing $-15$ by $4$, the form given by this theorem is $-15=4\cdot (-4)+1$, and writing it as $-15=4\cdot (-3)-3$ is not what we want.

## Greatest Common Divisor

We now make the following definition.

::: Definition 4
For integers $a, b$ not both $0$, the largest common divisor of $a$ and $b$ is called their *greatest common divisor* and denoted by $\gcd(a, b)$. When $\gcd(a, b)=1$, we say that $a, b$ are *coprime*.
:::

For integers $a,b$ not both $0$, $1$ is always a common divisor of them. Moreover, by part (3) of [Proposition 2](#prop2){: data-lid="fgbuv" }, no common divisor can exceed $\max(\lvert a\rvert,\lvert b\rvert)$, so the notion of the greatest common divisor is well-defined. From the definition, the equalities

$$\gcd(a, b)=\gcd(b, a)=\gcd(\lvert a\rvert,\lvert b\rvert)$$

are obvious, and we can easily verify that if $a\neq 0$, then $\gcd(a, 0)=\lvert a\rvert$, and if $b\mid a$, then $\gcd(a, b)=\lvert b\rvert$. Thus, although [Definition 4](#def4){: data-lid="d36br" } itself is given for the general case, in practice there is little harm in regarding $a,b$ as both being positive integers.

The surest way to find the greatest common divisor is to compute the prime factorization of each of the two integers. However, since finding the prime factorization of a very large integer is difficult in general, this is not a wise strategy ([Wikipedia, Integer factorization](https://en.wikipedia.org/wiki/Integer_factorization#Difficulty_and_complexity)). Instead, by using [Theorem 3](#thm3){: data-lid="mrmb9" } and the following lemma, we can find the greatest common divisor without prime factorization.

::: Lemma 5
For two integers $a, b$ satisfying $a=bq+r$ with integers $q, r$, if $b\neq 0$, then $\gcd(a, b)=\gcd(b, r)$.
:::
::: Proof
First, since $b\neq 0$, both $\gcd(a,b)$ and $\gcd(b,r)$ are well-defined. Now, to prove the claim, it suffices to show that the set of all common divisors of $a, b$ coincides with the set of all common divisors of $b, r$. First, if $d$ divides both $a$ and $b$, then writing

$$r=a\cdot 1+b\cdot (-q)$$

and applying part (2) of [Proposition 2](#prop2){: data-lid="er4va" } gives $d\mid r$, so $d$ is also a common divisor of $b$ and $r$. Conversely, if $d$ divides both $b$ and $r$, then from

$$a=b\cdot q+r\cdot 1$$

we have $d\mid a$, so $d$ is also a common divisor of $a$ and $b$.
:::

## The Euclidean Algorithm

By [Lemma 5](#lem5){: data-lid="2bv1s" }, the problem of finding the greatest common divisor of two positive integers $a\geq b>0$ can be turned into the problem of writing $a=bq+r$ and finding the greatest common divisor of $b$ and $r$. In particular, if we arrange for $0\leq r<b$ via [Theorem 3](#thm3){: data-lid="1atxl" }, then $r<b\leq a$, so the problem of finding the greatest common divisor of $a,b$ reduces to that of finding the greatest common divisor of two smaller numbers $b,r$. Repeating this process will make the numbers continually smaller, and we call this process the *Euclidean algorithm*.

The rigorous procedure is as follows. First, we set $r_0=a$ and $r_1=b$; as long as $r_i\neq 0$, applying [Theorem 3](#thm3){: data-lid="5hfvc" } successively yields

$$r_{i-1}=q_i r_i+r_{i+1},\qquad 0\leq r_{i+1}<r_i$$

for integers $q_i, r_{i+1}$. Then the resulting sequence of remainders decreases strictly as

$$b=r_1 > r_2 >\cdots\geq 0$$

and therefore must reach $0$ in finitely many steps. Now, if we take the smallest index such that $r_{k+1}=0$ to be $k$, then by definition, for all $i=1,\ldots, k$ we have $r_i>0$, so we can apply [Lemma 5](#lem5){: data-lid="km690" } at each step, and therefore

$$\gcd(a, b)=\gcd(r_0, r_1)=\gcd(r_1, r_2)=\cdots=\gcd(r_k, r_{k+1})=\gcd(r_k, 0)=r_k$$

holds. Stated formally, this is as follows.

::: Theorem 6 (Euclidean algorithm)
For positive integers $a\geq b > 0$, if we start from $r_0=a$ and $r_1=b$ and repeatedly compute

$$r_{i-1}=q_i r_i+r_{i+1},\qquad 0\leq r_{i+1}<r_i$$

until $r_{k+1}=0$, then the last remainder not equal to $0$, namely $r_k$, is $\gcd(a,b)$.
:::

Since actually applying this theorem is more useful and helpful for understanding than the theorem itself, let us put it to use right away.

::: Example 7
To find the greatest common divisor of the two integers $6450$ and $388$, we perform repeated division:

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

which gives $\gcd(6450, 388)=2$. Had we not used the Euclidean algorithm, we would have had to factor each of the two numbers into primes as

$$6450=2\cdot 3\cdot 5^2\cdot 43,\qquad 388=2^2\cdot 97$$

computing prime factors such as $43$ or $97$ in the process. By contrast, [Theorem 6](#thm6){: data-lid="jj584" } yields the greatest common divisor with just a few simple divisions.
:::

## Bézout's Identity

Meanwhile, since each step of [Theorem 6](#thm6){: data-lid="aykde" } is given by $r_{i+1}=r_{i-1}-q_i r_i$, starting from $r_0=a\cdot 1+b\cdot 0$ and $r_1=a\cdot 0+b\cdot 1$ naturally expresses every remainder $r_i$ appearing in the process as an integer linear combination of $a$ and $b$. Indeed, assuming $r_{i-1}=a s_{i-1}+b t_{i-1}$ and $r_i=a s_i+b t_i$, the next remainder satisfies

$$r_{i+1}=r_{i-1}-q_i r_i=a(s_{i-1}-q_i s_i)+b(t_{i-1}-q_i t_i)$$

and is thus also a linear combination of $a$ and $b$; by induction, for every $i$, we have $r_i=a s_i+b t_i$ for some integers $s_i, t_i$. Moreover, this formula even shows that the coefficients $s_i, t_i$ start from $(s_0, t_0)=(1, 0)$ and $(s_1, t_1)=(0, 1)$ and are given by the recurrence relations

$$s_{i+1}=s_{i-1}-q_i s_i,\qquad t_{i+1}=t_{i-1}-q_i t_i$$

This procedure of running the Euclidean algorithm while simultaneously tracking the linear combination coefficients of each remainder is called the *extended Euclidean algorithm*.

Of particular interest is the last remainder not equal to $0$, namely $r_k=\gcd(a, b)$, which essentially contains all the information we want. For instance, the identity $\gcd(a, b)=a s_k+b t_k$ obtained from the extended Euclidean algorithm can also be found by back-substitution (substituting through the equations of the algorithm backward from the last to the first) rather than following the recurrence from the beginning.[^1] Moreover, once we have this identity, for any integer $m$ we obtain

$$m\gcd(a, b)=m(a s_k+b t_k)=a(m s_k)+b(m t_k)$$

so every multiple of $\gcd(a, b)$ can be expressed as a linear combination of $a$ and $b$. Conversely, by the second result of [Proposition 2](#prop2){: data-lid="ig832" }, any linear combination of $a$ and $b$ of the form $ax+by$ is always a multiple of $\gcd(a, b)$. In particular, if $a, b$ are coprime, then we have $ax+by=1$ for some integers $x, y$; conversely, if $ax+by=1$, then $1$ is a multiple of $\gcd(a, b)$, and thus $\gcd(a, b)=1$. This fact continues to hold by adjusting signs even when one of $a, b$ is $0$ or negative. Summarizing our discussion so far gives the following.

::: Theorem 8 (Bézout)
For any pair of integers not both equal to $0$, say $a, b$, we have $\gcd(a, b)=ax+by$ for some integers $x, y$. In particular, $a, b$ are coprime if and only if $ax+by=1$ holds for some integers $x, y$.
:::

The following is a concrete example of how to use this result.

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

Meanwhile, the following properties are almost immediate from [Theorem 8](#thm8){: data-lid="4e6fi" }.

::: Corollary 10
For integers $a, b$ not both $0$, the following hold:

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
By [Theorem 8](#thm8){: data-lid="z5gwk" }, there exist integers $x, y$ such that $ax+by=1$. Multiplying both sides of this equation by $c$ gives $c=a(cx)+(bc)y$. Since both terms on the right-hand side are multiples of $a$, it follows from the second part of [Proposition 2](#prop2){: data-lid="2azta" } that $a\mid c$.
:::

## Least Common Multiple

We now turn to the least common multiple.

::: Definition 12
For integers $a, b$ not equal to $0$, the smallest positive common multiple of $a, b$ is called their *least common multiple* and is denoted by $\lcm(a, b)$.
:::

Then, since $\lvert ab\rvert$ is a positive common multiple of $a, b$, the least common multiple is well-defined by [\[Set Theory\] §Ordinals and Well-Ordered Sets, ⁋Example 3](/en/math/set_theory/ordinals#ex3){: data-lid="k2qe4" }.

::: Proposition 13
For positive integers $a, b$, the common multiples of $a, b$ are precisely the multiples of $\lcm(a, b)$, and

$$\gcd(a, b)\cdot\lcm(a, b)=ab$$
:::
::: Proof
First set $d=\gcd(a, b)$ and let

$$m=ab/d=a(b/d)=(a/d)b$$

Then $m$ is a positive common multiple of $a, b$ and $dm=ab$. Now let $n$ be an arbitrary common multiple of $a, b$; then $n=as=bt$ for some integers $s, t$. Applying [Theorem 8](#thm8){: data-lid="f6m96" }, we may write $d=ax+by$ for some integers $x, y$, and we obtain

$$dn=n(ax+by)=(bt)ax+(as)by=ab(tx+sy)=dm(tx+sy)$$

Since $d>0$, dividing both sides by $d$ yields $n=m(tx+sy)$, whence $m\mid n$. Thus the common multiples of $a, b$ are precisely the multiples of $m$, and since $m>0$, the third result of [Proposition 2](#prop2){: data-lid="r4der" } implies that the smallest positive common multiple is $m$ itself. Therefore $\lcm(a, b)=m$ and $\gcd(a, b)\cdot\lcm(a, b)=dm=ab$.
:::

For example, since we know from [Example 7](#ex7){: data-lid="a00he" } that $\gcd(6450,388)=2$, we must have $\lcm(6450, 388)=6450\cdot 388/2=1251300$. As before, for negative integers we compute the least common multiple via $\lcm(a, b)=\lcm(\lvert a\rvert,\lvert b\rvert)$.

## Linear Diophantine Equations

In the discussion immediately preceding [Theorem 8](#thm8){: data-lid="i1k15" }, we confirmed that the integers expressible as integer linear combinations of $a$ and $b$ of the form $ax+by$ are precisely the multiples of $d=\gcd(a, b)$. That is, for integers other than $0$, namely $a, b$, and an integer $c$, the equation $ax+by=c$ has an integer solution if and only if $d\mid c$. Moreover, with a little computation, we can explicitly write down the form of the general solution when such a *linear Diophantine equation* has a solution.

::: Theorem 14
If $a, b$ are integers other than $0$ and $d=\gcd(a, b)$, then for an integer $c$, the equation $ax+by=c$ has an integer solution if and only if $d\mid c$. In this case, given a solution $(x_0, y_0)$, the general solution is

$$x=x_0+\frac{b}{d}t,\qquad y=y_0-\frac{a}{d}t\qquad (t\in\mathbb{Z})$$
:::

::: Proof
Suppose we are given a solution $(x_0, y_0)$. It is a straightforward calculation to check that $(x, y)$ given by the formula above is always a solution. Therefore, it suffices to show the converse. Let $(x,y)$ be an arbitrary solution to the given equation. Then

$$ax+by=ax_0+by_0=c$$

so in particular $a(x-x_0)=-b(y-y_0)$. Dividing both sides by $d$, for the two integers $a'=a/d$ and $b'=b/d$, we obtain $a'(x-x_0)=-b'(y-y_0)$. Here $b'\mid a'(x-x_0)$, and by the first result of [Corollary 10](#cor10){: data-lid="ziagy" } we have $\gcd(a', b')=1$, so it follows from [Proposition 11](#prop11){: data-lid="ubic2" } that $b'\mid (x-x_0)$. Hence $x-x_0=b't$ for some integer $t$. Substituting this into the original equation gives $a'b't=-b'(y-y_0)$, and since $b'\neq 0$, we conclude that $y=y_0-a't$.
:::

---

**References**

**[OL]** 오정환·이준복, *기초 정수론*, 경문사, 2012.

---
[^1]: However, in the case of this back-substitution, the preceding steps will already have been computed while finding $r_k$ via the Euclidean algorithm, so it has no computational significance.
