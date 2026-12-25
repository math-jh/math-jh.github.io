---
title: "Spectral Sequences"
description: "We give the formal definition of a spectral sequence, which approximates the cohomology of a filtered complex page by page, and discuss decreasing filtrations and filtered complexes."
excerpt: "Spectral sequences approximating the cohomology of a filtered complex"

categories: [Math / Homological Algebra]
permalink: /en/math/homological_algebra/spectral_sequences
sidebar:
    nav: "homological_algebra-en"

date: 2026-04-08
weight: 7
translated_at: 2026-05-31T15:00:06+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-11T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, our proof of the balancing of $\Ext$ and $\Tor$ relied on a filtration and an induction along it. This can be regarded as a primitive form of the spectral sequences we discuss in this post. A spectral sequence is a systematic method for approximating the cohomology of a cochain complex equipped with a filtration, page by page. We begin with the formal definition.

## Spectral Sequences

::: Definition 1
A *spectral sequence* consists of the following data:

1. a bigraded object $E_r=(E_r^{p,q})_{p,q}$,
2. a differential $d_r:E_r^{p,q}\rightarrow E_r^{p+r, q-r+1}$ on $E_r$ of bidegree $(r,1-r)$ (i.e., $d_r^2=0$).

For each $r$, the bigraded complex $(E_r^{p,q}, d_r)$ is called the *$r$-th page*. These data are related by

$$E_{r+1}^{p,q}\cong \frac{\ker(d_r^{p,q}: E_r^{p,q}\rightarrow E_r^{p+r,q-r+1})}{\im(d_r^{p-r,q+r-1}: E_r^{p-r, q+r-1}\rightarrow E_r^{p,q})}$$
:::

If we picture the entries of the $E_r$ page as points $(p,q)$ in the plane, then $d_r^{p,q}$ goes from the point $(p,q)$ to the point $(p+r, q-r+1)$, and the points connected in this way form a cochain complex. From this viewpoint, $E_{r+1}^{p,q}$ is the cohomology at $(p,q)$ of the cochain complex passing through $(p,q)$.

{% interactive Math/Homological_Algebra/Spectral_Sequences-1 width="20em" alt="The differential d_r on the r-th page" %}

In light of our earlier work, if we view a spectral sequence as coming from the total complex of some double complex, then the differentials on the pages can be thought of as a detailed analysis, component by component, of the differential on the total complex, namely

$$d^n:\bigoplus_{p+q=n}C^{p,q}\rightarrow \bigoplus_{p+q=n+1}C^{p,q}$$

The main purpose of this analysis was to compute the homology of the total complex. To do so, in the proof of [§Ext and Tor, ⁋Proposition 3](/en/math/homological_algebra/ext_and_tor#prop3){: data-lid="m6bwa" } we defined a filtration using the horizontal/vertical degrees of the total complex $A^\bullet=\Tot(K)^\bullet$. We therefore introduce, more generally, the notion of a *filtered complex*.

## Filtrations

[Definition 2](#def2){: data-lid="4s5zq" } below is far more general than the situation just described, but the underlying philosophy of breaking a complex into finer pieces is the same.

::: Definition 2
A *decreasing filtration* $F$ on a cochain complex $A^\bullet$ is a sequence of subcomplexes $(F^p A^\bullet)_p$ satisfying

$$\cdots \supset F^{p-1}A^\bullet \supset F^pA^\bullet \supset F^{p+1}A^\bullet \supset \cdots$$

A cochain complex equipped with a (decreasing) filtration is called a *filtered complex* and is denoted by $(A^\bullet, F)$.
:::

Since $F^p A^\bullet$ is assumed to be a subcomplex of $A^\bullet$, it inherits a differential from $A^\bullet$, and its cohomology with respect to this differential is well-defined. Intuitively, $F^p A^\bullet$ becomes smaller and smaller as $p$ increases, and we can think of new information as being added at each stage. In the proof of [§Ext and Tor, ⁋Proposition 3](/en/math/homological_algebra/ext_and_tor#prop3){: data-lid="zgtf7" }, we considered $F^pA^\bullet/F^{p+1}A^\bullet$ in order to apply induction, and identified it with $K^{p, \bullet-p}$ in the original double complex. This quotient is important in the general case as well, because it contains *exactly* the $p$-th step of the filtration. The resulting cochain complex

$$\gr^p A^\bullet = F^p A^\bullet / F^{p+1} A^\bullet$$

is called the *associated graded complex* with respect to $F$. Its differential is, of course, induced by the differential of the original cochain complex $A^\bullet$.

The most important fact about filtrations is that a filtration on a complex $A^\bullet$ naturally defines a filtration on its cohomology as well. We will use the latter to define the convergence of the spectral sequence induced by a filtered complex.

::: Definition 3
Let $(A^\bullet, F)$ be a filtered complex. We define

$$F^p H^n = \im\bigl(H^n(F^p A^\bullet) \rightarrow H^n(A^\bullet)\bigr)$$

to be the image in cohomology of the inclusion $F^pA^\bullet\rightarrow A^\bullet$.
:::

This filtration consists of the cohomology classes represented by cocycles contained in $F^p A^\bullet$. As $p$ increases, $F^p A^\bullet$ becomes smaller, and hence so does $F^p H^n$.

## Convergence of Spectral Sequences

We now explain the convergence of spectral sequences. Intuitively, the pages $E_r^{p,q}$ of a spectral sequence are progressively refined as $r$ increases, so we need to ask what this approximation ultimately converges to. We start with the following definition.

::: Definition 4
A spectral sequence $\{E_r^{p,q}, d_r\}$ is *regular* if, for each $(p,q)$, $E_r^{p,q} = E_{r+1}^{p,q}$ holds for all sufficiently large $r$. The stable value is then denoted by $E_\infty^{p,q}$.
:::

Regularity means that in each bidegree the pages of the spectral sequence eventually stop changing, which makes the following definition possible.

::: Definition 5
A spectral sequence $\{E_r^{p,q}, d_r\}$ *converges* to a filtered graded object $(H^n, F)$ if

$$E_\infty^{p,q} \cong F^p H^{p+q} / F^{p+1} H^{p+q} = \gr^p H^{p+q}$$

holds for each $(p,q)$. In this case we write $E_r^{p,q} \Rightarrow H^{p+q}$.
:::

In the familiar example of the total complex of a double complex, we put the horizontal filtration on the double complex and obtained the homology of the total complex by letting $p$ go to $0$. The definition above can be regarded as a generalization of this.

If, for each $n$, $\bigcap_p F^p H^n = 0$ (the Hausdorff condition) and $\bigcup_p F^p H^n = H^n$ (the exhaustive condition), and if the spectral sequence is regular, then the $E_\infty^{p,q}$ describe all the graded pieces of the filtration on $H^n$. When these three conditions are satisfied, we say that the spectral sequence *strongly converges* to $(H^n, F)$. If any one of the three fails, we say that it *weakly converges*, and in this case the $E_\infty^{p,q}$ alone do not uniquely determine $H^n$.

A spectral sequence need not be regular in general. Suppose, however, that for all $r$ the $E_r^{p,q}$ live only in the first quadrant, that is, $E_r^{p,q}$ can be nonzero only for $p,q\geq 0$. Then after sufficiently many pages, $d_r$ leaves the first quadrant toward the second or the fourth quadrant and becomes $0$, so the spectral sequence is always regular. That is, the following holds.

::: Proposition 6
A first quadrant spectral sequence, that is, a spectral sequence with $E_r^{p,q} = 0$ for all $(p,q)$ with $p < 0$ or $q < 0$, is always regular. Moreover, if such a spectral sequence converges as $E_r^{p,q} \Rightarrow H^{p+q}$, then for each $(p,q)$ we have $E_r^{p,q} = E_\infty^{p,q}$ for sufficiently large $r$.
:::

## Filtrations and Spectral Sequences

So far we have guided our intuition by thinking of the total complex of a double complex and a spectral sequence associated with it. The connection is still somewhat unclear, since we do not yet know which spectral sequence the total complex defines. In this section, we explain a concrete method for constructing a spectral sequence from an arbitrary filtered complex. In particular, the objects on the two sides of [§Ext and Tor, ⁋Proposition 3](/en/math/homological_algebra/ext_and_tor#prop3){: data-lid="z3dcw" } correspond to the spectral sequences given by the vertical and horizontal filtrations, respectively, and the basic idea of the proof is that both converge to the same object.

Let $(A^\bullet, F)$ be a filtered complex. We can construct the $E_0$ page directly by setting

$$E_0^{p,q} = \gr^p A^{p+q} = F^p A^{p+q} / F^{p+1} A^{p+q}$$

We now define its differential precisely. Since the filtration is compatible with the differential, the latter restricts to a map

$$F^p A^{p+q}\rightarrow F^p A^{p+q+1}$$

which we denote by $F^p d$ for convenience. To obtain the desired differential, we compose $F^p d$ with the quotient map

$$F^pA^{p+q+1}\rightarrow F^pA^{p+q+1}/F^{p+1}A^{p+q+1}$$

and use the first isomorphism theorem to factor the composition through

$$F^p A^{p+q}/F^{p+1}A^{p+q}\rightarrow F^pA^{p+q+1}/F^{p+1}A^{p+q+1}$$

The first isomorphism theorem does apply here: if $a \in F^{p+1}A^{p+q}$, then $\dd{(a)} \in F^{p+1}A^{p+q+1}$, so $a$ maps to $0$ in the quotient $F^p A^{p+q+1}/F^{p+1}A^{p+q+1}$.

More generally, the differential $d_r$ on the $E_r$ page is defined in a similar way. Essentially, $E_r^{p,q}$ is built from $F^pA^{p+q}$ by taking quotients in several stages, so an element of $E_r^{p,q}$ can be thought of as a suitable equivalence class $[x]$ of an element $x\in F^pA^{p+q}$. The differential $d_r^{p,q}: E_r^{p,q}\rightarrow E_r^{p+r, q-r+1}$ is then given by the formula

$$d_r^{p,q}([x])=[\dd{x}]\in E_r^{p+r, q-r+1}\tag{$\ast$}$$

Of course, it takes a somewhat complicated computation to show that this is well-defined and gives a differential ([link](https://stacks.math.columbia.edu/tag/012K)). What matters is that the elements of $E_r^{p,q}$ can be described by the following two conditions:

- $\dd{x}\in F^{p+r}A^{p+q+1}$, and
- if the difference of $x,y\in F^{p}A^{p+q}$ can be written as the sum of a boundary from the $r-1$-th stage and an element of $F^{p+1}A^{p+q}$, then $x,y$ are regarded as the same.

In particular, ($\ast$) tells us that all the $d_r$ are essentially the same as $d$, and that the index $r$ only measures how many steps of the filtration are skipped. That is, the following holds.

::: Proposition 7
The $E_r^{p,q}$ and $d_r$ constructed above from a filtered complex $(A^\bullet, F)$ satisfy the conditions for a spectral sequence in [Definition 1](#def1){: data-lid="4ju1l" }. That is,

$$d_r \circ d_r = 0$$

holds, and $E_{r+1}^{p,q} \cong H(E_r, d_r)$.
:::

The spectral sequence defined in this way is also functorial in the following sense.

::: Proposition 8
Let $f : (A^\bullet, F) \rightarrow (B^\bullet, G)$ be a chain map between filtered complexes, and suppose further that

$$f(F^p A^\bullet) \subseteq G^p B^\bullet$$

holds for each $p$. Then $f$ induces a well-defined morphism $f_r : E_r(A) \rightarrow E_r(B)$ for each $r$.
:::
::: Proof
Since $f$ is a chain map, it sends cocycles to cocycles and boundaries to boundaries. Also, since $f(F^p) \subseteq G^p$, we have $f(Z_r^{p,q}(A)) \subseteq Z_r^{p,q}(B)$ and $f(B_r^{p,q}(A)) \subseteq B_r^{p,q}(B)$. Therefore $f$ induces a well-defined map on $E_r$ for each $r$.
:::

Our key result is that such a spectral sequence does reach the cohomology of the original complex. We first need the following definition.

::: Definition 9
A filtered complex $(A^\bullet, F)$ is *bounded* if for each $n$ there exist a sufficiently large $p$ such that $F^pA^n=0$ and a sufficiently small $p$ such that $F^pA^n=A^n$.
:::

In other words, if we fix the degree $n$ in [Definition 2](#def2){: data-lid="pviw6" }, then the filtration

$$\cdots\supset F^{p-1}A^n\supset F^p A^n \supset F^{p+1}A^n\supset\cdots$$

is bounded. For each $(p,q)$ there exists $(m, n)$ such that $F^nA^{p+q}=A^{p+q}$ and $F^mA^{p+q}=0$. Hence, for fixed $(p,q)$, taking $r$ large enough that the differential $d_r$ leaves this interval, one can verify that a bounded filtered complex is regular.

Moreover, the description of the elements of $E_r^{p,q}$ given above allows us to show that

$$E_\infty^{p,q}\cong F^p H^{p+q}(A^\bullet)/F^{p+1}H^{p+q}(A^\bullet)$$

which gives the following result.

::: Proposition 10
Let $(A^\bullet, F)$ be a bounded filtered complex, and let $(E_r^{p,q})$ be the spectral sequence it defines. Then $(E_r^{p,q})$ converges to the filtered graded object $(H^\bullet, F)$ of [Definition 3](#def3){: data-lid="1nm6o" }. That is, $E_r^{p,q}\Rightarrow H^{p+q}(A^\bullet)$.
:::

## Spectral Sequences of Double Complexes

So far, we have taken [§Ext and Tor, ⁋Proposition 3](/en/math/homological_algebra/ext_and_tor#prop3){: data-lid="pysxe" }, where we proved the balancing of $\Ext$ and $\Tor$, as the motivation for our theory. We conclude this post by looking at the spectral sequences defined by a double sequence.

::: Example 11
Consider the total complex $\Tot(K)^\bullet$ of an arbitrary double complex $K^{p,q}$. There are two ways to put a filtration on it.

First, define the *vertical filtration* by

$$F^p_v \Tot(K)^n = \bigoplus_{j \geq p} K^{n-j, j}$$

Since the associated graded object for this filtration is $\mathrm{gr}^p_v \Tot(K)^{p+q} = K^{q,p}$, the $E_0$ page is

$$E_0^{p,q} = K^{q,p}$$

and $d_0$ is a differential of bidegree $(0,1)$, given by the horizontal differential $d_h$. Therefore, the $E_1$ page is

$$E_1^{p,q} = H^q_h(K^{\bullet,p})$$

and $d_1$ on the $E_1$ page is a differential of bidegree $(1,0)$, induced by the vertical differential $d_v$. If we instead define the *horizontal filtration* by

$$F^p_h \Tot(K)^n = \bigoplus_{i \geq p} K^{i, n-i}$$

then similarly the $E_0$ page is

$$E_0^{p,q} = K^{p,q}$$

and $d_0$ is given by the vertical differential $d_v$. Therefore, the $E_1$ page is

$$E_1^{p,q} = H^q_v(K^{p,\bullet})$$

and $d_1$ is induced by the horizontal differential $d_h$.
:::

In particular, suppose that $K^{p,q}$ is a first quadrant double complex. Then both filtrations define bounded filtered complexes, so by [Proposition 10](#prop10){: data-lid="sqlml" } both spectral sequences converge to $H^\bullet(\Tot(K))$. This lets us recover the proof of [§Ext and Tor, ⁋Proposition 3](/en/math/homological_algebra/ext_and_tor#prop3){: data-lid="31ppi" } in fancier language.

---

**References**

**[GM]** S. I. Gelfand, Y. I. Manin, *Methods of homological algebra*, Springer, 2003.  
**[Wei]** C. A. Weibel, *An introduction to homological algebra*, Cambridge University Press, 1994.  
**[God]** R. Godement, *Topologie algébrique et théorie des faisceaux*, Hermann, 1958.
