---
title: "Differential Forms"
description: "We define differential forms on manifolds using tensor bundles and exterior algebra bundles, equip them with a graded algebra structure via the wedge product, and explain the pullback by a map."
excerpt: "Differential forms and their pullbacks, the exterior derivative, de Rham cohomology, and interior multiplication"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/differential_forms
sidebar: 
    nav: "manifolds-en"

date: 2022-06-21
weight: 12
translated_at: 2026-09-25T11:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-20T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Vector Bundles

Using [§Tangent and Cotangent Bundles, ⁋Example 5](/en/math/manifolds/tangent_and_cotangent_bundles#ex5){: data-lid="mqutq" } and [§Tangent and Cotangent Bundles, ⁋Theorem 6](/en/math/manifolds/tangent_and_cotangent_bundles#thm6){: data-lid="1qusz" }, we can define the following.

::: Definition 1
For a manifold $M$, 

$$\mathcal{T}^{r,s}(M)=\mathcal{T}^{r,s}(TM),\quad \bigwedge\nolimits^\ast(M)=\bigwedge(T^\ast M),\quad \bigwedge\nolimits^k(M)=\bigwedge\nolimits^k(T^\ast M)$$

are called the *$(r,s)$-tensor bundle*, the *exterior algebra bundle*, and the *exterior $k$-bundle* over $M$, respectively. Elements of their spaces of smooth sections

$$\Gamma\left(\mathcal{T}^{r,s}(M)\right),\quad\Omega^\ast(M):=\Gamma\left(\bigwedge\nolimits^\ast(M)\right),\quad\Omega^k(M):=\Gamma\left(\bigwedge\nolimits^k(M)\right)$$

are called *tensor fields*, *differential forms*, and *differential $k$-forms*, respectively. 
:::

For two simple tensors

$$\omega=\alpha^1\otimes\cdots\otimes \alpha^r\otimes u_{r+1}\otimes\cdots\otimes u_{r+s}\in\mathcal{T}^{r,s}(T_p^\ast M),\quad u=u_1\otimes\cdots\otimes u_r\otimes \alpha^{r+1}\otimes\cdots\otimes \alpha^{r+s}\in\mathcal{T}^{r,s}(T_pM)$$

we define

$$(\omega,u)=\alpha^1(u_1)\alpha^2(u_2)\cdots \alpha^{r+s}(u_{r+s})$$

Then $(-,-)$ is a non-degenerate pairing, so $\mathcal{T}^{r,s}(T_p^\ast M)\cong\mathcal{T}^{r,s}(T_pM)^\ast$. ([\[Linear Algebra\] §Dual Space, ⁋Corollary 5](/en/math/linear_algebra/dual_space#cor5){: data-lid="bg40l" })

Similarly, for two elements

$$\omega=\alpha^1\wedge\cdots\wedge \alpha^k\in \bigwedge\nolimits^k(T_p^\ast M),\quad u=u_1\wedge\cdots\wedge u_k\in\bigwedge\nolimits^k(T_pM)$$

defining the pairing $(-,-)$ by

$$(\omega, u)=\det\bigl(\alpha^i(u_j)\bigr)$$

shows that $\bigwedge\nolimits^k(T_pM)^\ast\cong\bigwedge\nolimits^k(T_p^\ast M)$. Moreover, for any finite family $(V_i)_{1\leq i\leq n}$ of vector spaces, we have

$$\bigoplus_{i=1}^n V_i^\ast\cong \left(\bigoplus_{i=1}^n V_i\right)^\ast$$

Since $\bigwedge(V)$ is the direct sum of only finitely many $\bigwedge\nolimits^k(V)$, it follows that

$$\bigwedge(T_p^\ast M)=\bigoplus_{k\geq 0}\bigwedge\nolimits^k(T_p^\ast M)\cong\bigoplus_{k\geq 0}\bigwedge\nolimits^k(T_pM)^\ast\cong\left(\bigwedge(T_pM)\right)^\ast$$

## Differential Forms and Pullbacks

Among the objects in [Definition 1](#def1){: data-lid="lmvxa" }, we are mainly interested in the elements of $\Omega^\ast(M)$. By definition, any differential form $\omega\in\Omega^\ast(M)$ is a map $M\rightarrow\bigwedge\nolimits^\ast(M)$, whose values we write as

$$p\mapsto \omega_p\in\bigwedge(T_p^\ast M)$$

If we define the wedge product $\omega\wedge\eta$ of two differential forms by

$$(\omega\wedge\eta)_p=\omega_p\wedge\eta_p\qquad\text{for all $p\in M$}$$

then $\Omega^\ast(M)$ becomes an $\mathbb{N}$-graded $\mathbb{R}$-algebra

$$\Omega^\ast(M)=\bigoplus_{k=0}^n\Omega^k(M)$$

where $n=\dim M$. Furthermore, since scalar multiplication on $\Omega^\ast(M)$ can be carried out separately at each point $p$, we may take the coefficients of $\Omega^\ast(M)$ in $C^\infty(M)$ rather than $\mathbb{R}$. Algebraically, this can be viewed as changing the coefficient ring via the ring homomorphism $\mathbb{R}\rightarrow C^\infty(M)$. From now on, we always regard $\Omega^\ast(M)$ as an $\mathbb{N}$-graded $C^\infty(M)$-algebra in this way.

Now let $F:M\rightarrow N$ be a $C^\infty$ map. Then we have the linear map $\dd{F_p}:T_pM\rightarrow T_{F(p)}N$, and applying the functoriality of the exterior algebra to its dual, we obtain

$$\bigwedge({\dd{F}}_p^\ast):\bigwedge(T_{F(p)}^\ast N)\rightarrow\bigwedge(T_p^\ast M)$$

([\[Multilinear Algebra\] §Tensor Algebra, ⁋Proposition 11](/en/math/multilinear_algebra/tensor_algebras#prop11){: data-lid="hi83i" }) Applying $\bigwedge({\dd{F}}_p^\ast)$ at each point $p$ gives a linear map $\Omega^\ast(N)\rightarrow\Omega^\ast(M)$, which we denote by $F^\ast$. That is, for any $\omega\in\Omega^\ast(N)$,

$$(F^\ast\omega)_p=\bigwedge({\dd{F}}_p^\ast)(\omega_{F(p)})$$

The differential form $F^\ast\omega$ obtained in this way is called the *pullback* of $\omega$ by $F$. By definition, $F^\ast$ is a graded algebra homomorphism, so it also preserves $\wedge$.

In particular, suppose that $\omega$ is a $k$-form. To compute $(F^\ast\omega)_p$ at a point $p\in M$, we evaluate it on $k$ vectors $X_1(p),\ldots, X_k(p)$ and obtain

$$(F^\ast\omega)_p(X_1(p),\ldots, X_k(p))=(F^\ast_p\omega_{F(p)})\bigl(X_1(p),\ldots, X_k(p)\bigr)=\omega_{F(p)}\bigl(\dd{F_p}(X_1(p)), \ldots, \dd{F_p}(X_k(p))\bigr)$$

## Exterior Derivative and de Rham Cohomology

Since $\bigwedge\nolimits^0(T_p^\ast M)=\mathbb{R}$ at each point $p$, the space $\Omega^0(M)$ of [Definition 1](#def1){: data-lid="s1j41" } is just $C^\infty(M)$. For any $f\in C^\infty(M)$, its differential $\dd{f}$ is the function sending each point $p\in M$ to $\dd{f_p}:T_pM\rightarrow\mathbb{R}$. ([§Examples of Differentials, ⁋Definition 6](/en/math/manifolds/examples_of_differentials#def6){: data-lid="fc98r" }) That is, $\dd{f}\in\Gamma(T^\ast M)=\Omega^1(M)$. The operator $d$ extends to general differential forms as follows.

::: Theorem 2
For a manifold $M$, there exists a unique antiderivation $d:\Omega^\ast(M)\rightarrow\Omega^\ast(M)$ of degree $1$ satisfying the following two conditions. (For the proof, see **[War]**.)

1. $d^2=0$.
2. For any $f\in\Omega^0(M)$, $\dd{f}$ is the differential of $f$ described above.

Furthermore, this $d$ commutes with the pullback $F^\ast$.
:::

A graded algebra equipped with such a differential $d$ is called a *differential graded algebra*, or simply a *DG-algebra*. By condition 1, the sequence

$$0\rightarrow\Omega^0(M)\overset{d}{\rightarrow}\Omega^1(M)\overset{d}{\rightarrow}\Omega^2(M)\overset{d}{\rightarrow}\cdots\overset{d}{\rightarrow}\Omega^n(M)\rightarrow 0\tag{1}$$

is a cochain complex. Moreover, since $F^\ast$ is a graded algebra homomorphism commuting with $d$, we can say in this language that $F^\ast$ induces a chain map between the de Rham complexes.

{% diagram Math/Manifolds/Differential_Forms-1.svg width="26.19em" alt="Chain_map_in_dR" %}

The cohomology group of the cochain complex (1) is called the *de Rham cohomology group* and denoted by $H^\ast_\text{dR}(M)$. The de Rham theorem shows that $H_\text{dR}^\ast(M)$ contains the same information as the other, topologically defined cohomology groups.

## Interior multiplication

::: Definition 3
Let $X$ be a vector field on a manifold $M$. The *interior multiplication* by $X$ is the map $\iota_X:\Omega^\ast(M) \rightarrow\Omega^\ast(M)$ that sends each $k$-form $\omega$ to the $(k-1)$-form $\iota_X\omega$ defined by

$$(\iota_X\omega)(X_1,\ldots, X_{k-1})=\omega(X,X_1,\ldots, X_{k-1})$$

When $k=0$, we set $\iota_X\omega=0$.
:::

::: Proposition 4
For any vector field $X$ on a manifold $M$, the interior multiplication $\iota_X$ is an antiderivation of degree $-1$.
:::


---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
