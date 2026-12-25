---
title: "Completion"
description: "We define the completion of rings and modules using inverse limits and filtrations. We then discuss complete rings, complete local rings, and the basic properties of completion."
excerpt: "Completion of rings and modules defined by filtrations"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/completion
sidebar: 
    nav: "commutative_algebra-en"

date: 2024-12-22
weight: 14
translated_at: 2026-09-02T03:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-05T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of Completion

Let $G$ be an abelian group and let

$$\mathcal{J}:\qquad G=H_0\supseteq H_1\supseteq\cdots$$

be a decreasing sequence of subgroups of $G$. Then the maps $G/ H_{i+1} \rightarrow G/H_{i}$ are well defined, and more generally, composing them gives a map $\rho_{ji}:G/H_j \rightarrow G/H_i$ whenever $j>i$. From these data we obtain the inverse limit

$$\widehat{G}_\mathcal{J}=\varprojlim_i G/H_i=\left\{(g_1,g_2,\ldots)\in \prod G/H_i \middle\vert \text{$\rho_{ji}(g_j)=g_i$ for all $j>i$}\right\}$$

together with canonical morphisms $\rho_i:\widehat{G}_{\mathcal{J}} \rightarrow G/ H_i$, which satisfy $\rho_{ji}\circ\rho_j=\rho_i$ for all $j>i$. When $\mathcal{J}$ is clear from context, we also simply write $\widehat{G}$.

As we saw in [\[Category Theory\] §Limits, ⁋Example 5](/en/math/category_theory/limits#ex5){: data-lid="jta4v" }, this is a categorical limit, and therefore it satisfies the following universal property.

> Given maps $K \rightarrow G/H_i$ satisfying $\rho_{ji}\circ\pi_j=\pi_i$, there exists a unique $\pi:K \rightarrow \widehat{G}$ making the diagram
> 
> {% diagram Math/Commutative_Algebra/Completion-1.svg width="13.68em" alt="universal_property" %}
> 
> commute.

If $G$ carries a ring structure and the $H_i$ are ideals, then $\widehat{G}$ also carries a natural ring structure. We are interested in the following situation.

::: Definition 1
Fix a ring $A$ and an ideal $\mathfrak{a}$. For an $\mathfrak{a}$-filtration of ideals of $A$ ([§Blowup Algebras, ⁋Definition 3](/en/math/commutative_algebra/blowup_algebra#def3){: data-lid="mc5ci" })

$$\mathcal{J}:\qquad A=\mathfrak{a}_0\supseteq \mathfrak{a}_1\supseteq \mathfrak{a}_2\cdots$$

we call

$$\widehat{A}=\varprojlim_i A/\mathfrak{a}_i$$

the *completion* of $A$ defined by this filtration. If the natural map $A \rightarrow \widehat{A}$ is an isomorphism, we call $A$ a *complete ring* with respect to this filtration. 

In particular, if the above filtration is of the form

$$A\supseteq\mathfrak{a}\supseteq \mathfrak{a}^2\cdots$$

we call this completion the *$\mathfrak{a}$-adic completion* of $A$. In this case, if $\mathfrak{a}$ is a maximal ideal, then $\widehat{A}$ is a local ring with unique maximal ideal $\widehat{\mathfrak{a}}$, so we call $\widehat{A}$ a *complete local ring*. 
:::

The natural map $\rho:A \rightarrow \widehat{A}$ is obtained by applying the universal property to the canonical morphisms $\pr_i: A \rightarrow A/\mathfrak{a}_i$. By definition,

$$x\in\ker\rho\iff\rho(x)=0\iff \rho_i(\rho(x))=0\text{ for all $i$}\iff \pr_i(x)=0\text{ for all $i$}\iff x\in \mathfrak{a}_i\text{ for all $i$}$$

so $\rho$ is injective if and only if $\bigcap \mathfrak{a}_i=0$. 

We write $\widehat{\mathfrak{a}}_i$ for the kernel of the canonical morphism $\rho_i:\widehat{A}\rightarrow A/\mathfrak{a}_i$. Then $\mathfrak{a}_i=\rho^{-1}(\widehat{\mathfrak{a}}_i)$ by definition. Since the $\pr_i$ are surjective and $\pr_i=\rho_i\circ\rho$, the $\rho_i$ are all surjective, and therefore

$$\widehat{A}/\widehat{\mathfrak{a}}_i\cong A/\mathfrak{a}_i$$

by the first isomorphism theorem. Hence the descending chain

$$\widehat{A}=\widehat{\mathfrak{a}}_0\supseteq \widehat{\mathfrak{a}}_1\supseteq\cdots\tag{1}$$

of ideals of $\widehat{A}$ is an $\mathfrak{a}$-filtration, and the above isomorphism gives

$$\widehat{A}=\varprojlim_i A/\mathfrak{a}_i\cong\varprojlim_i \widehat{A}/\widehat{\mathfrak{a}}_i$$

so $\widehat{A}$ is complete with respect to this filtration. The same isomorphism also yields an isomorphism

$$\gr_\mathcal{J}A\cong\gr_{\widehat{\mathcal{J}}}\widehat{A}$$

of associated graded rings. 

## The $\mathfrak{a}$-adic Topology

The passage from $A$ to $\widehat{A}$ can also be described in terms of a special kind of topology. Let $G$ be a topological abelian group. For any fixed element $g$ of $G$, the translation map $T_g$ is continuous, so the neighborhood filter at each point of $G$ is entirely determined by the neighborhood filter at $0\in G$. Of course, this process can also be reversed.

As in the previous section, suppose we are given a decreasing sequence

$$G=H_0\supseteq H_1\supseteq\cdots$$

of subgroups of $G$. Then the collection

$$\mathcal{N}(0)=\{U\subseteq G\mid\text{$H_n\subseteq U$ for some $n$}\}$$

satisfies all the conditions of [\[Topology\] §Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="6d0vy" }. Setting $g+U\in \mathcal{N}(g)$ for arbitrary $g\in G$ and $U\in \mathcal{N}(0)$ then gives a topology on $G$. 

In particular, in the situation of [Definition 1](#def1){: data-lid="xfres" }, the topology defined in this way is called the *$\mathfrak{a}$-adic topology*. In this case $0\in A$ has a countable local base

$$\mathfrak{a}\supseteq \mathfrak{a}^2\supseteq\cdots\tag{2}$$

so this topology on $A$ is first countable. 

Returning to a general topological abelian group $G$, we can weaken the notion of a convergent sequence as follows.

::: Definition 2
Let $(G, +, 0)$ be a topological group. A sequence $(x_i)_{i\in \mathbb{N}}$ of elements of $G$ is called a *Cauchy sequence* if for every neighborhood $U$ of $0$ there exists a natural number $N$ such that

$$m,n>N \implies x_m-x_n\in U$$

holds.
:::

The completion of a general topological group is defined as the collection of equivalence classes of Cauchy filters. In the same way, we can specify when two Cauchy sequences $(x_m)$, $(y_n)$ are to be regarded as the same and use this to define the (topological) completion. What we are interested in, however, is the first countable topological group $A$ defined by the filtration (2) above. Since a first countable space is sequential, in the following definition we assume for convenience that $G$ is a first countable space and use Cauchy sequences instead of Cauchy filters.

::: Definition 3
Two Cauchy sequences $(x_m)$, $(y_n)$ in a topological group $(G, +, 0)$ are said to be *equivalent* if for every neighborhood $U$ of $0$ there exists a natural number $N$ such that

$$m,n>N \implies x_m-y_n\in U$$

holds. The set of equivalence classes of Cauchy sequences in a first countable topological group $G$ under this relation is called the *completion* of $G$ and is denoted by $\widehat{G}$.
:::

For an open neighborhood $U$ of $0\in G$, define

$$\widehat{U}=\{[(x_n)]\in \widehat{G}\mid\text{for any $(y_n)\in [(x_n)]$, $y_n\in U$ for all but finitely many $n$}\}$$

A short computation shows that the collection $\mathcal{N}(0)$ of subsets of $\widehat{G}$ having the $\widehat{H}_i$ as a coinitial subset satisfies all the conditions of [\[Topology\] §Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="5zqt9" }, and therefore defines a topology on $\widehat{G}$. By definition, $\widehat{G}$ is also first countable, and the function $G \rightarrow \widehat{G}$ sending $x\in G$ to the constant sequence $(x_i=x)$ is continuous. Moreover, this function is exactly the map $G \rightarrow \widehat{G}$ defined in the previous section.

## Basic Properties of Completion

We now turn to the basic properties of completion. By [Definition 3](#def3){: data-lid="fvm7k" }, any element of $\widehat{A}$ can be thought of as a Cauchy sequence in $A$ with respect to the $\mathfrak{a}$-adic topology. Given elements $b_j\in \mathfrak{a}^j$, set

$$a_i=\sum_{j=0}^i b_j\tag{3}$$

Then $(a_i)$ is a Cauchy sequence in $\widehat{A}$, and therefore its limit

$$\sum_{j=0}^\infty b_j$$

defines an element of $\widehat{A}$. Conversely, given any element $(a_n')$ of $\widehat{A}$, we can use the local base (2) of $0$ to find an equivalent Cauchy sequence of the form (3).

::: Example 4
If $A=\mathbb{K}[\x]$ and $\mathfrak{a}=(\x)$, then $\widehat{A}$ is the ring $\mathbb{K}[[\x]]$ of *formal power series*.
:::

The ring $\mathbb{K}[[\x]]$ is a local ring whose unique nonzero prime ideal is $\mathfrak{m}=(\x)$. That is, any element not belonging to $(\x)$ is a unit. This essentially follows from the identity

$$\frac{1}{1+\x}=1-\x+\x^2-\cdots$$ 

This identity, or equivalently

$$(1+\x)(1-\x+\x^2-\cdots)=1$$

is obtained as in the discussion above. For the partial sum

$$1-\x+\x^2-\cdots+(-1)^i\x^i$$

of $1-\x+\x^2-\cdots$ up to degree $i$, we have 

$$(1+\x)(1-\x+\x^2-\cdots+(-1)^i\x^i)=1+(-1)^i\x^{i+1}$$

The difference between this product and $1$ belongs to $\mathfrak{m}^{i+1}$, so the product is equivalent to the constant sequence $(1)$.

Generalizing this computation, we obtain the following two results.

::: Proposition 5
Suppose $A$ is complete with respect to an ideal $\mathfrak{a}$. Then every element of the set

$$U=\{1+a\mid a\in \mathfrak{a}\}$$

is a unit of $A$, and $U$ is multiplicatively closed.
:::
::: Proof
Replace $\x$ by $a$ in the above argument.
:::

::: Corollary 6
If $(A, \mathfrak{m})$ is a local ring, then $A[[\x_1,\ldots, \x_n]]$ is also a local ring, and its unique maximal ideal is $\mathfrak{m}+(\x_1,\ldots, \x_n)$.
:::
::: Proof
The constant term of an element outside $\mathfrak{m}+(\x_1,\ldots,\x_n)$ does not belong to $\mathfrak{m}$ and is therefore a unit of $A$. Using [Proposition 5](#prop5){: data-lid="qdzwg" }, one can then show that the element itself is a unit.
:::

We return to the situation of [Definition 1](#def1){: data-lid="hvt26" } and consider the case where $\mathfrak{a}$ is a maximal ideal and $\widehat{A}$ is the $\mathfrak{a}$-adic completion. Since $\widehat{A}/\widehat{\mathfrak{a}}_1\cong A/\mathfrak{a}$ is a field, $\widehat{\mathfrak{a}}_1$ is a maximal ideal of $\widehat{A}$. For $k>1$, we have $\rho_1=\rho_{k1}\circ\rho_k$ and $\widehat{\mathfrak{a}}_1=\ker\rho_1$, so $\rho_k(\widehat{\mathfrak{a}}_1)\subseteq \ker\rho_{k1}=\mathfrak{a}/\mathfrak{a}^k$. Hence $\rho_k(\widehat{\mathfrak{a}}_1^k)\subseteq (\mathfrak{a}/\mathfrak{a}^k)^k=0$, that is, $\widehat{\mathfrak{a}}_1^k\subseteq \ker \rho_k=\widehat{\mathfrak{a}}_k$. Thus for any $a\in \widehat{\mathfrak{a}}_1$ we have $(-a)^k\in \widehat{\mathfrak{a}}_k$, so the partial sums of the series $\sum_{k=0}^\infty (-a)^k$ form a Cauchy sequence in $\widehat{A}$. Since $\widehat{A}$ is complete with respect to the filtration (1), the argument of [Proposition 5](#prop5){: data-lid="hyvoz" } applies directly and shows that $1+a$ is a unit. Now suppose that $x\in \widehat{A}$ does not belong to $\widehat{\mathfrak{a}}_1$. Since $\widehat{A}/\widehat{\mathfrak{a}}_1$ is a field, there exists $y$ such that $xy-1\in \widehat{\mathfrak{a}}_1$. Then $xy$ is a unit by what we have just shown, so $x$ is also a unit. That is, every element of $\widehat{A}$ not belonging to $\widehat{\mathfrak{a}}_1$ is a unit, and therefore $\widehat{A}$ is a local ring with $\widehat{\mathfrak{a}}_1$ as its unique maximal ideal.

The following also holds.

::: Proposition 7
Fix a filtration

$$A=\mathfrak{a}_0\supseteq \mathfrak{a}_1\supseteq\cdots$$

of ideals of $A$ and the associated graded ring $\gr A$ with respect to it. Suppose that $A$ is complete with respect to this filtration, and let $a_1,\ldots, a_n$ be elements of an ideal $\mathfrak{a}$ of $A$. If $\initial(\mathfrak{a})$ is generated by $\initial(a_1),\ldots, \initial(a_n)$, then $\mathfrak{a}$ is generated by $a_1,\ldots, a_n$.
:::
::: Proof
Let $\mathfrak{a}'$ be the ideal generated by $a_1,\ldots, a_n$; we show that $\mathfrak{a}=\mathfrak{a}'$. Without loss of generality, we may assume that these elements are all nonzero. If $a_k\in \mathfrak{a}_i$ for all $i$, then the canonical morphism $A \rightarrow \widehat{A}$ maps $a_k$ to $0\in \widehat{A}$, and since $A$ is complete, this would mean that $a_k=0$. Hence we can choose $d$ such that $a_k\not\in \mathfrak{a}_d$ for all $k$.

Since $\initial(\mathfrak{a})$ is generated by the $\initial(a_k)$ by assumption, for any $a\in \mathfrak{a}$ there exist $\beta_k\in \gr A$ satisfying

$$\initial(a)=\sum_{k=1}^n \beta_k\initial(a_k)\tag{4}$$

Comparing degrees in this equation, we see that the $\beta_k$ are homogeneous and that their degrees must satisfy

$$\degree(\beta_k)=\degree (\initial(a))-\degree(\initial(a_k))>\degree(\initial(a))-d$$

Therefore, if $b_k\in A$ satisfy $\initial(b_k)=\beta_k$, then $a-\sum_k b_k a_k$ belongs to $\mathfrak{a}_{\degree(\initial(a))+1}$. Repeating this process, we can choose $a'\in \mathfrak{a}'$ such that

$$a-\underbrace{\left(\sum_k b_k a_k+\cdots\right)}_{=a'} \in \mathfrak{a}_{d+1}$$

Since $a'$ is itself generated by the $a_k$, showing that $a$ is generated by the $a_k$ is the same as showing that $a-a'$ is. Thus we may assume without loss of generality that $a$ belongs to $\mathfrak{a}_{d+1}$.

Under this assumption, consider equation (4) again. Set $\degree(\initial(a))=e$. We saw above that the degree of $\beta_k$ must be at least $e-d$, so we can choose the $b_k$ in $\mathfrak{a}_{e-d}$. By the same reasoning as above,

$$a-\sum_{k=1}^n b_ka_k$$

belongs to $\mathfrak{a}_{e+1}$. Repeating this, we can choose $b_k^{(l)}\in \mathfrak{a}_{e-d+l}$ such that

$$a-\sum_{k=1}^n\sum_{l=0}^j b_k^{(l)}a_k\in \mathfrak{a}_{e+j+1}$$

Since $A$ is complete, the infinite sum

$$\sum_{l=0}^\infty b_k^{(l)}$$

defines an element $c_k$ of $A$. Then

$$a-\sum_{k=1}^n c_k a_k\in \bigcap \mathfrak{a}_i=0$$

which gives the desired result.
:::


---

**References**

**[AM]** M.F. Atiyah and I.G. Macdonald, *Introduction to commutative algebra*, Basic Books, 1969.  
**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995.

---
