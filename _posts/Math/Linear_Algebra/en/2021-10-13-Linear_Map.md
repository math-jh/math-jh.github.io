---
title: "Linear Maps"
description: "We define linear maps, the functions between vector spaces that preserve addition and scalar multiplication, and linear operators. We then prove their basic properties and discuss kernels, images, and examples."
excerpt: "Definition and examples of linear maps"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/linear_map
sidebar: 
    nav: "linear_algebra-en"


date: 2021-10-13

weight: 6
translated_at: 2026-09-24T19:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-14T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we define *linear maps*, the functions between vector spaces.

## Linear Maps

Since vector spaces are in particular sets, we can consider functions between two vector spaces $V,W$ as sets. However, vector spaces, unlike general sets, come with addition of elements and scalar multiplication by elements of $\mathbb{K}$, so among all such functions we are only interested in those that preserve these operations.

::: Definition 1
Let $V,W$ be two $\mathbb{K}$-vector spaces. A function $L:V\rightarrow W$ is a *linear map* if both of the following hold.

1. $L(\alpha v)=\alpha L(v)$ for any $\alpha\in\mathbb{K}$ and $v\in V$.
2. $L(v_1+v_2)=L(v_1)+L(v_2)$ for any $v_1,v_2\in V$.
:::

When $V=W$, we call such maps *linear operators*. The following propositions are almost immediate from the definition.

::: Proposition 2
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map. Then the following hold.

1. $L(0)=0$.
2. $L(-v)=-L(v)$ for any $v\in V$.
3. $L(u-v)=L(u)-L(v)$ for any $u,v\in V$.
:::
::: Proof
Since linear maps preserve scalar multiplication, the first and second claims follow respectively from [§Vector Spaces, ⁋Proposition 2](/en/math/linear_algebra/vector_spaces#prop2){: data-lid="1y4gg" } and [§Vector Spaces, ⁋Corollary 3](/en/math/linear_algebra/vector_spaces#cor3){: data-lid="a2sgz" }. Since linear maps also preserve vector addition, the second claim gives

$$L(u-v)=L\bigl(u+(-v)\bigr)=L(u)+L(-v)=L(u)+\bigl(-L(v)\bigr)=L(u)-L(v)$$

which proves the third claim.
:::

::: Proposition 3
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map. For scalars $\alpha_1,\ldots,\alpha_n$ and vectors $v_1,\ldots, v_n$ in $V$, we have

$$L\left(\sum_{i=1}^n\alpha_i v_i\right)=\sum_{i=1}^nL(\alpha_iv_i)$$
:::
::: Proof
The case $n=1$ is trivial. If the claim holds for $n-1$ vectors, then since $L$ preserves addition, we have $L(\sum_{i=1}^n\alpha_iv_i)=L(\sum_{i=1}^{n-1}\alpha_iv_i)+L(\alpha_nv_n)=\sum_{i=1}^nL(\alpha_iv_i)$, which completes the induction on $n$.
:::

Just as the composition of functions is a function, the composition of linear maps is a linear map. Furthermore, as we will see later, if a linear map has an inverse function, then the inverse is automatically linear.

::: Proposition 4
Let $U,V,W$ be three $\mathbb{K}$-vector spaces, and let $L_1:U\rightarrow V$ and $L_2:V\rightarrow W$ be linear maps. Then $L_2\circ L_1:U\rightarrow W$ is linear.
:::
::: Proof
For any $\alpha\in\mathbb{K}$ and $u\in U$, we have

$$(L_2\circ L_1)(\alpha u)=L_2(L_1(\alpha u))=L_2(\alpha L_1(u))=\alpha(L_2(L_1(u)))=\alpha(L_2\circ L_1)(u)$$

One proves similarly that $(L_2\circ L_1)(u_1+u_2)=(L_2\circ L_1)(u_1)+(L_2\circ L_1)(u_2)$ for sums of vectors.
:::

## Kernel and Image of a Linear Map

We now make the following definition.

::: Definition 5
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map.

1. $L$ is called *injective* if $L(v_1)=L(v_2)$ implies $v_1=v_2$.
2. $L$ is called *surjective* if for any $w\in W$ there exists $v\in V$ satisfying $L(v)=w$.
:::

For general functions, the definition above is practically the only tool available for dealing with injectivity and surjectivity. But when the objects under consideration are not merely sets but carry operations, as they do here, we can also use algebraic tools.

::: Definition 6
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map. The *kernel* $\ker L$ of $L$ is the set defined by

$$\ker L=\{v\in V\mid L(v)=0\}$$

and the *image* $\im L$ of $L$ is the set defined by

$$\im L=\{w\in W\mid L(v)=w\text{ for some $v\in V$}\}$$
:::

It is not difficult to verify the following.

::: Proposition 7
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map. Then $\ker L\leq V$ and $\im L\leq W$.
:::
::: Proof
First, $\ker L$ is a subspace of $V$. Indeed, for any $\alpha\in\mathbb{K}$ and $v\in\ker L$, we have

$$L(\alpha v)=\alpha L(v)=\alpha\cdot 0=0$$

and similarly, for any $v_1$, $v_2\in \ker L$, we have

$$L(v_1+v_2)=L(v_1)+L(v_2)=0+0=0$$

so $\alpha v\in\ker L$ and $v_1+v_2\in\ker L$.

Next, $\im L$ is a subspace of $W$. Indeed, for any $w,w_1,w_2\in\im L$ and $\alpha\in\mathbb{K}$, by definition there exist $v,v_1,v_2\in V$ satisfying

$$L(v)=w,\quad L(v_1)=w_1,\quad L(v_2)=w_2$$

and therefore

$$\alpha w=\alpha L(v)=L(\alpha v)\in\im L$$

and

$$w_1+w_2=L(v_1)+L(v_2)=L(v_1+v_2)\in \im L$$
:::

We can now use $\ker L$ and $\im L$ to determine whether $L$ is injective or surjective.

::: Proposition 8
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map. Then

1. $L$ is injective if and only if $\ker L=\{0\}$, and
2. $L$ is surjective if and only if $\im L=W$.
:::
::: Proof
The second claim is a tautology.

If $L$ is injective, then there is at most one $v$ satisfying $L(v)=0$, and since $0$ satisfies this equation by [Proposition 2](#prop2){: data-lid="86c0z" }, we must have $\ker L=\{0\}$. Therefore, for the first claim, it remains only to show that

> $$\ker L=\{0\}\implies\text{$L$ injective}$$

Suppose $L(v_1)=L(v_2)$ for $v_1,v_2\in V$. Then, again by [Proposition 2](#prop2){: data-lid="nwwrp" }, we have

$$0=L(v_1)-L(v_2)=L(v_1-v_2)$$

so $v_1-v_2\in\ker L$. Since $\ker L=\{0\}$, we have $v_1-v_2=0$, and therefore $L$ is injective.
:::

Less formally, the smaller $\ker L$ is, the closer $L$ is to being injective, and the larger $\im L$ is, the closer $L$ is to being surjective.

::: Corollary 9
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map.

1. If $L$ is injective, then for any linearly independent subset $S\subseteq V$, the image $L(S)$ is also linearly independent in $W$.
2. If $L$ is surjective, then for any $S\subseteq V$ satisfying $\langle S\rangle=V$, we also have $\langle L(S)\rangle=W$.
:::
::: Proof
1. Suppose that elements $L(x_1),\ldots, L(x_k)$ of $L(S)$ satisfy

    $$\sum_{i=1}^k\alpha_i L(x_i)=0$$

    Then by [Proposition 3](#prop3){: data-lid="js08x" } we have

    $$0=L\left(\sum_{i=1}^k\alpha_ix_i\right)$$

    so $\sum\alpha_ix_i=0$ by [Proposition 8](#prop8){: data-lid="3qvcb" }. Since $S$ is linearly independent, it follows that $\alpha_i=0$ for all $i$.

2. Let $w\in W$. Since $\im L=W$, there exists $v\in V$ such that $L(v)=w$. Since $\langle S\rangle=V$, we can write $v$ as a linear combination

    $$v=\sum_{i=1}^n\alpha_ix_i$$
    
    of elements of $S$. Applying $L$ to both sides and using [Proposition 3](#prop3){: data-lid="kezui" }, we get
    
    $$w=L(v)=L\left(\sum_{i=1}^n\alpha_ix_i\right)=\sum_{i=1}^n\alpha_i L(x_i)$$
    
    Thus any $w\in W$ can be expressed as a linear combination of elements of $L(S)$.
:::

In fact, the converses of both claims in the corollary above also hold, and they are not difficult to prove, but we omit them since we will not need them.

## Examples of Linear Maps

::: Example 10
For any $\mathbb{K}$-vector spaces $V$ and $W$, the formula

$$L(v)=0\text{ for all $v\in V$}$$

defines a linear map $L:V\rightarrow W$. In this case, $\im L=\{0\}$ and $\ker L=V$.
:::

The function defined in the example above is sometimes denoted by $0$. This could be confused with the additive identity $0$, but the function is *actually* the identity element of a suitable vector space. The proof is not difficult, but we postpone it.

::: Example 11
Let $V$ be a $\mathbb{K}$-vector space and $W\leq V$. The formula

$$\iota(w)=w\text{ for all $w\in W$}$$

defines a linear map $\iota:W\rightarrow V$. This time, $\im\iota=W$ and $\ker \iota=\{0\}$. In particular, $\iota$ is injective.
:::

When $W=V$ in the example above, $\iota$ is equal to the identity function $\id_V$. ([\[Set Theory\] §Operations on Functions, ⁋Example 3](/en/math/set_theory/operation_of_functions#ex3){: data-lid="pi15u" }) 

::: Example 12
Consider arbitrary $\mathbb{K}$-vector spaces $V$, $W$ and their product $V\times W$. Then the formula

$$\pr_1((v,w))=v$$

defines a linear map $\pr_1:V\times W\rightarrow V$. It is easy to check that $\im\pr_1=V$ and 

$$\ker \pr_1=\{(0,w)\mid w\in W\}$$

Of course, we can define $\pr_2:V\times W\rightarrow W$ similarly, and we can also extend this to $n$-tuples. In particular, for Euclidean space $\mathbb{K}^n$, the formula

$$\pr_i((a_1,\ldots, a_n))=a_i$$

also defines a linear map $\pr_i:\mathbb{K}^n\rightarrow \mathbb{K}$.
:::

Here $\pr$ stands for projection, and is sometimes written simply as $p$ or $\pi$.

::: Example 13
Define a function $D:\mathbb{K}[\x]\rightarrow \mathbb{K}[\x]$ on $\mathbb{K}[\x]$ by the formula

$$D\left(\sum_{i=0}^\infty a_i\x^i\right)=\sum_{i=1}^\infty ia_i\x^{i-1}$$

where $(a_i)$ is finitely supported. Then $D$ is linear. Moreover, when $\operatorname{char}\mathbb{K}=0$, we have $\im D= \mathbb{K}[\x]$ and $\ker D$ is the collection of all constant polynomials.
:::

The last example is not merely an example; it can be thought of as the prototype of the isomorphisms we will study in the next post.

::: Example 14
Let $V$ be an $n$-dimensional $\mathbb{K}$-vector space, and let $\mathcal{B}=\{x_1,\ldots, x_n\}$ be a basis of $V$. Then for any $v\in V$, there exist uniquely determined scalars $v_1,\ldots, v_n$ such that

$$v=\sum_{i=1}^n v_i x_i$$

Therefore, we can define a function $L:V\rightarrow \mathbb{K}^n$ by $v\mapsto (v_1,v_2,\ldots, v_n)\in\mathbb{K}^n$.

This $L$ is linear. To see this, let $v,w\in V$ and write

$$v=\sum_{i=1}^n v_i x_i,\quad w=\sum_{i=1}^n w_i x_i$$

For any $\alpha\in\mathbb{K}$, we have

$$\alpha L(v)=\alpha(v_1,v_2,\ldots,v_n)=(\alpha v_1,\alpha v_2,\ldots,\alpha v_n)$$

and since

$$\alpha v=\alpha\sum_{i=1}^nv_i x_i=\sum_{i=1}^n\alpha v_i x_i$$

it follows that $L(\alpha v)$ is equal to $\alpha L(v)$. Similarly, comparing $L(v)+L(w)$ with $L(v+w)$, we find

$$L(v)+L(w)=(v_1+w_1,v_2+w_2,\ldots,v_n+w_n)=L(v+w)$$

Since $\mathcal{B}$ is linearly independent, $\ker L=\{0\}$. On the other hand, for any $(\alpha_1,\ldots,\alpha_n)\in\mathbb{K}^n$, the linear combination

$$\sum_{i=1}^n\alpha_i x_i$$

clearly belongs to $V$, so $L$ is surjective.
:::


---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
