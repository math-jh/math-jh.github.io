---
title: "Purely Inseparable Extensions"
description: "For field extensions of characteristic exponent p, we define p-radical elements and their height, and determine their minimal polynomials. We then discuss the existence and uniqueness of p-radical closures and perfect closures."
excerpt: "Definition of p-radical extensions and their role in Galois theory"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/purely_inseparable_extensions
sidebar: 
    nav: "field_theory-en"

date: 2025-05-15
weight: 4
translated_at: 2026-08-02T18:15:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-08T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We illustrate the main theme of the Galois theory we are going to study with a very simple example. Consider the degree $4$ extension $\mathbb{Q}(\sqrt{2}, \sqrt{3})$ of $\mathbb{Q}$. The newly adjoined elements $\sqrt{2}$ and $\sqrt{3}$ come from the minimal polynomials

$$\x^2-2,\qquad \x^2-3$$

with rational coefficients. These polynomials have two roots each, $\pm \sqrt{2}$ and $\pm\sqrt{3}$, and there is no algebraic way to distinguish the two roots over $\mathbb{Q}$. We are thus led to consider the actions exchanging these roots (or the $\mathbb{Q}$-automorphisms of $\mathbb{Q}(\sqrt{2},\sqrt{3})$), that is, the permutation group $S_2\times S_2$, which is a subgroup of $S_4$.

In this way we can attach a suitable Galois group to any given polynomial, and the philosophy of Galois theory is that studying these groups allows us to classify the extensions of $\mathbb{Q}$.

From this point of view, however, it becomes quite awkward to define a permutation action if, say, a minimal polynomial has a multiple root. Over $\mathbb{Q}$ this worry is unfounded, but there are cases where it actually happens.

::: remark Remark {#rmk}
Every field appearing in this post has characteristic exponent $p$.
:::

## Purely Inseparable Extensions

::: Definition 1
For a field extension $\mathbb{L}/\mathbb{K}$, an element $x\in \mathbb{L}$ is called *$p$-radical* if there exists some $m\geq 0$ such that $x^{p^m}\in \mathbb{K}$. The smallest such $m$ is called the *height* of $x$.
:::

If $p=1$, the above definition is of little significance, and the same is true of everything else in this post. In other words, this post is essentially about fields of characteristic $p$.

::: Proposition 2
Fix a field extension $\mathbb{L}/\mathbb{K}$ and a $p$-radical element $x\in \mathbb{L}$ of height $e$, and let $a=x^{p^e}\in \mathbb{K}$. Then the minimal polynomial of $x$ is

$$\x^{p^e}-a\in \mathbb{K}[\x]$$

Hence $[\mathbb{K}(x):\mathbb{K}]=p^e$.
:::

Recall that $\mathbb{K}^p$ denotes the image of the Frobenius endomorphism $\Frob_p:\mathbb{K}\rightarrow \mathbb{K}$. The proposition follows from the following lemma.

::: Lemma 3
Suppose an element $a$ of a field $\mathbb{K}$ satisfies $a\not\in \mathbb{K}^p$. Then for any $e\geq 0$, $f(\x)=\x^{p^e}-a$ is an irreducible polynomial in $\mathbb{K}[\x]$.
:::
::: Proof
If $p=1$, then $\mathbb{K}^p=\mathbb{K}$, so no $a$ satisfies the assumption. Thus we may assume that $p$ is prime. Also, if $e=0$, then $f$ is linear and trivially irreducible, so we may assume $e\geq 1$.

Choose a root $\alpha$ of $f$ in $\overline{\mathbb{K}}$; that is, $\alpha^{p^e}=a$. Applying the Frobenius endomorphism of [§Fields, ⁋Theorem 10](/en/math/field_theory/fields#thm10){: data-lid="f5lhw" } repeatedly in the ring $\overline{\mathbb{K}}[\x]$ of characteristic $p$, we obtain

$$f(\x)=\x^{p^e}-\alpha^{p^e}=(\x-\alpha)^{p^e}$$

If $\alpha^{p^m}\in \mathbb{K}$ for some $m<e$, then $a=(\alpha^{p^m})^{p^{e-m}}\in \mathbb{K}^p$, contradicting the assumption. Thus $\alpha^{p^m}\in\mathbb{K}$ implies $m\geq e$.

Now let $g\in \mathbb{K}[\x]$ be a monic factor of $f$ of degree at least one. In $\overline{\mathbb{K}}[\x]$, $g$ is a monic factor of $(\x-\alpha)^{p^e}$, so it must be of the form $g=(\x-\alpha)^d$ for some $0< d\leq p^e$. Write $d=p^cu$, where $u$ is a positive integer coprime to $p$. Then again by [§Fields, ⁋Theorem 10](/en/math/field_theory/fields#thm10){: data-lid="zk46j" },

$$g=\bigl((\x-\alpha)^{p^c}\bigr)^u=(\x^{p^c}-\alpha^{p^c})^u$$

and in the expansion of the right-hand side the coefficient of $\x^{p^c(u-1)}$ is $-u\alpha^{p^c}$. Since $g\in\mathbb{K}[\x]$, we have $-u\alpha^{p^c}\in \mathbb{K}$. But $p$ does not divide $u$, so $u\cdot 1$ is invertible in $\mathbb{K}$, and hence $\alpha^{p^c}\in \mathbb{K}$. By the preceding paragraph, $c\geq e$, and therefore $d\geq p^c\geq p^e$. Hence $d=p^e$, i.e. $g=f$. Thus the only monic factor of $f$ of degree at least one is $f$ itself, which means that $f$ is irreducible.
:::

Given this lemma, [Proposition 2](#prop2){: data-lid="1g6k7" } is easy to prove.

::: Proof (Proposition 2)
If $e=0$, then $x=a\in \mathbb{K}$, so the minimal polynomial of $x$ is $\x-a$, i.e. $\x^{p^0}-a$, and $[\mathbb{K}(x):\mathbb{K}]=1=p^0$.

Now let $e\geq 1$, and suppose that $a=b^p$ for some $b\in\mathbb{K}$. Then $(x^{p^{e-1}})^p=x^{p^e}=a=b^p$. Since the Frobenius endomorphism of a field is always injective, we get $x^{p^{e-1}}=b\in \mathbb{K}$, contradicting the minimality of $e$. Therefore $a\not\in \mathbb{K}^p$, and $\x^{p^e}-a$ is irreducible by [Lemma 3](#lem3){: data-lid="5mf0e" }. Being a monic polynomial with $x$ as a root, it is the minimal polynomial of $x$, and since its degree is $p^e$, we have $[\mathbb{K}(x):\mathbb{K}]=p^e$.
:::

The following definition could just as naturally have come right after [Definition 1](#def1){: data-lid="famqy" }.

::: Definition 4
A field extension $\mathbb{L}/\mathbb{K}$ is called *$p$-radical* if every element of $\mathbb{L}$ is $p$-radical. If there exists an integer $e$ such that $x^{p^e}\in \mathbb{K}$ for *every* element $x$ of $\mathbb{L}$, then the smallest such $e$ is called the *height* of $\mathbb{L}$.
:::

That is, the height of $\mathbb{L}/\mathbb{K}$ (if defined) is the maximum of the heights of the elements of $\mathbb{L}$. Also, by [Proposition 2](#prop2){: data-lid="t3j9i" }, any $p$-radical extension is an algebraic extension.

Recall that a ring $A$ is called a *perfect ring* if the Frobenius endomorphism $\Frob_p:A\rightarrow A$ is a bijection. ([§Fields, ⁋Definition 13](/en/math/field_theory/fields#def13){: data-lid="lqsbi" }) Therefore, if $\mathbb{K}$ is a perfect field, then $\mathbb{K}^p=\mathbb{K}$, so the only $p$-radical extension of a perfect field is the field itself. Furthermore, it is obvious from the definition that a composite of $p$-radical extensions is $p$-radical. The following proposition concerns the existence of a (relative) $p$-radical closure.

::: Proposition 5
Fix a field extension $\mathbb{L}/\mathbb{K}$, and for each $n\geq 0$ define

$$\mathbb{L}_n=\{x\in \mathbb{L}\mid\text{$x$ is $p$-radical of height $\leq n$}\}$$

Then the union $\mathbb{L}_\infty$ of the increasing sequence $\mathbb{L}_n$ is the largest $p$-radical subextension of $\mathbb{L}$ containing $\mathbb{K}$.
:::

::: Proof
It is obvious from the definition that $\mathbb{L}_n\subseteq \mathbb{L}_{n+1}$. We show that $\mathbb{L}_\infty$ is a subfield. If $x,y\in \mathbb{L}_\infty$, then $x^{p^N},y^{p^N}\in \mathbb{K}$ for some $N$, and by the Frobenius endomorphism of [§Fields, ⁋Theorem 10](/en/math/field_theory/fields#thm10){: data-lid="d03w8" },

$$(x\pm y)^{p^N}=x^{p^N}\pm y^{p^N}\in \mathbb{K},\qquad (xy)^{p^N}=x^{p^N}y^{p^N}\in\mathbb{K}$$

and if $x\neq 0$, then $(x^{-1})^{p^N}=(x^{p^N})^{-1}\in \mathbb{K}$. Thus $\mathbb{L}_\infty$ is a subfield of $\mathbb{L}$ containing $\mathbb{K}=\mathbb{L}_0$, and since all of its elements are $p$-radical, $\mathbb{L}_\infty/\mathbb{K}$ is a $p$-radical extension. Finally, let $\mathbb{M}/\mathbb{K}$ be any $p$-radical subextension of $\mathbb{L}$. Every element $x$ of $\mathbb{M}$ has finite height $n$, so $x\in \mathbb{L}_n\subseteq\mathbb{L}_\infty$. That is, $\mathbb{L}_\infty$ is the largest.
:::

In [§Algebraic Closure](/en/math/field_theory/algebraically_closed_extensions){: data-lid="hnzgf" } we saw that every field $\mathbb{K}$ has an algebraic closure $\overline{\mathbb{K}}$, so we may take $\mathbb{L}=\overline{\mathbb{K}}$ in [Proposition 5](#prop5){: data-lid="hx9dy" }. Then $\overline{\mathbb{K}}$ is a perfect field, and $\overline{\mathbb{K}}_n$ is exactly $\mathbb{K}^{1/p^n}$ for each $n$. We denote the (relative) $p$-radical closure in this situation by $\mathbb{K}^{1/p^\infty}$. It is the same as the perfect closure of $\mathbb{K}$, which was defined in [§Fields, ⁋Definition 14](/en/math/field_theory/fields#def14){: data-lid="0yhn5" } and shown to exist in [§Fields, ⁋Theorem 15](/en/math/field_theory/fields#thm15){: data-lid="z95z3" }. If $\mathbb{K}$ is imperfect, that is, if $\mathbb{K}\neq \mathbb{K}^p$, then the above ascending sequence is strictly increasing, and therefore $\mathbb{K}^{1/p^\infty}/\mathbb{K}$ is an extension of infinite degree.

The following also holds.

::: Proposition 6
Let $\mathbb{L}/\mathbb{K}$ be a $p$-radical extension, and let $u$ be a homomorphism from $\mathbb{K}$ to a perfect field $\mathbb{F}$. Then there exists a unique homomorphism $v:\mathbb{L} \rightarrow \mathbb{F}$ extending $u$.
:::
::: Proof
Since $\mathbb{F}$ is perfect, the Frobenius endomorphism $\Frob_p:\mathbb{F} \rightarrow \mathbb{F}$ is bijective, and therefore for any $b\in \mathbb{F}$ and $m\geq 0$ there exists a unique $\xi\in \mathbb{F}$ satisfying $\xi^{p^m}=b$.

If $x\in \mathbb{L}$ is a $p$-radical element of height $m$, then $x^{p^m}\in \mathbb{K}$, and we define $v(x)$ to be the unique $\xi\in\mathbb{F}$ satisfying $\xi^{p^m}=u(x^{p^m})$. This definition does not depend on the choice of $m$. Indeed, for $n\geq m$ we also have $x^{p^n}\in \mathbb{K}$, and since the $\xi$ defined above satisfies

$$\xi^{p^n}=(\xi^{p^m})^{p^{n-m}}=u(x^{p^m})^{p^{n-m}}=u\bigl((x^{p^m})^{p^{n-m}}\bigr)=u(x^{p^n})$$

it coincides with the element defined using $n$.

We show that $v$ is a homomorphism. If $x,y\in \mathbb{L}$ both have height at most $N$, then

$$\bigl(v(x)+v(y)\bigr)^{p^N}=v(x)^{p^N}+v(y)^{p^N}=u(x^{p^N})+u(y^{p^N})=u\bigl((x+y)^{p^N}\bigr)=v(x+y)^{p^N}$$

and since Frobenius is injective on $\mathbb{F}$, we have $v(x+y)=v(x)+v(y)$. The same argument works for multiplication. Also, $v=u$ on the elements of height $0$, i.e. on the elements of $\mathbb{K}$, so $v$ extends $u$; in particular, $v(1)=u(1)$.

Finally, we show uniqueness. If $w:\mathbb{L} \rightarrow \mathbb{F}$ is a homomorphism extending $u$, then for any $x\in \mathbb{L}$ of height $m$,

$$w(x)^{p^m}=w(x^{p^m})=u(x^{p^m})$$

so $w(x)=v(x)$ by the uniqueness of $p^m$-th roots in $\mathbb{F}$.
:::

Hence we obtain the following. 

::: Corollary 7
A field extension $\mathbb{L}/\mathbb{K}$ is the perfect closure of $\mathbb{K}$ if and only if $\mathbb{L}$ is a $p$-radical extension of $\mathbb{K}$ and a perfect field.
:::
::: Proof
The perfect closure is defined by a universal property and is therefore unique up to $\mathbb{K}$-isomorphism, so it suffices to verify necessity for $\mathbb{K}^{1/p^\infty}$. By construction, every element of $\mathbb{K}^{1/p^\infty}$ has finite height, so $\mathbb{K}^{1/p^\infty}/\mathbb{K}$ is a $p$-radical extension. Now let $x\in \mathbb{K}^{1/p^\infty}$. Since $\overline{\mathbb{K}}$ is algebraically closed, there exists $y\in \overline{\mathbb{K}}$ such that $y^p=x$. If $x^{p^n}\in \mathbb{K}$, then $y^{p^{n+1}}=x^{p^n}\in \mathbb{K}$, so $y\in \mathbb{K}^{1/p^\infty}$. That is, Frobenius is surjective on $\mathbb{K}^{1/p^\infty}$, and since Frobenius is always injective on a field, $\mathbb{K}^{1/p^\infty}$ is perfect.

Conversely, suppose $\mathbb{L}/\mathbb{K}$ is $p$-radical and $\mathbb{L}$ is perfect. Applying [Proposition 6](#prop6){: data-lid="eewk9" } to the inclusion $u:\mathbb{K}\hookrightarrow \mathbb{K}^{1/p^\infty}$ yields a $\mathbb{K}$-homomorphism $v:\mathbb{L} \rightarrow \mathbb{K}^{1/p^\infty}$. First, $v(\mathbb{L})$ is a perfect field: for any $v(x)\in v(\mathbb{L})$, since $\mathbb{L}$ is perfect there exists $z\in \mathbb{L}$ such that $x=z^p$, and then $v(x)=v(z)^p$. Now let $t$ be any element of $\mathbb{K}^{1/p^\infty}$. Then $t^{p^n}\in \mathbb{K}\subseteq v(\mathbb{L})$ for some $n$, and since $v(\mathbb{L})$ is perfect, there exists $\xi\in v(\mathbb{L})$ such that $\xi^{p^n}=t^{p^n}$. Since Frobenius is injective on a field, $t=\xi\in v(\mathbb{L})$. That is, $v$ is surjective, and since a nonzero homomorphism between fields is injective ([§Fields, ⁋Proposition 2](/en/math/field_theory/fields#prop2){: data-lid="f6ale" }), $v$ is a $\mathbb{K}$-isomorphism. Therefore $\mathbb{L}$ is the perfect closure of $\mathbb{K}$.
:::

This also gives the uniqueness of the perfect closure.

::: Proposition 8
Let $\mathbb{M}_1$, $\mathbb{M}_2$ be two perfect closures of a field $\mathbb{K}$, that is, two perfect fields that are $p$-radical extensions of $\mathbb{K}$. Then there exists a unique $\mathbb{K}$-isomorphism $\mathbb{M}_1 \rightarrow \mathbb{M}_2$.
:::
::: Proof
Applying [Proposition 6](#prop6){: data-lid="khs2y" } to the inclusion $\mathbb{K}\hookrightarrow \mathbb{M}_2$ yields a unique $\mathbb{K}$-homomorphism $v:\mathbb{M}_1 \rightarrow \mathbb{M}_2$, and interchanging the roles of $\mathbb{M}_1$ and $\mathbb{M}_2$ yields a unique $\mathbb{K}$-homomorphism $w:\mathbb{M}_2 \rightarrow \mathbb{M}_1$. The composition $w\circ v:\mathbb{M}_1 \rightarrow \mathbb{M}_1$ is a homomorphism extending the inclusion $\mathbb{K}\hookrightarrow\mathbb{M}_1$, and so is $\id_{\mathbb{M}_1}$, so $w\circ v=\id_{\mathbb{M}_1}$, again by the uniqueness in [Proposition 6](#prop6){: data-lid="u2sar" }. For the same reason, $v\circ w=\id_{\mathbb{M}_2}$, so $v$ is an isomorphism, and we have already seen that it is unique.
:::

We close this post with the counterexample mentioned in the introduction.

::: Example 9
Consider the field $\mathbb{K}=\mathbb{F}_p(t)$. Since the elements of $\mathbb{F}_p$ are fixed by the Frobenius endomorphism, we have $\mathbb{K}^p=\mathbb{F}_p(t^p)$, and hence $t\not\in \mathbb{K}^p$. The polynomial $f(\x)=\x^p-t\in \mathbb{K}[\x]$ is then irreducible by [Lemma 3](#lem3){: data-lid="im3it" }, so $\mathbb{L}=\mathbb{K}[\x]/(\x^p-t)$ is an extension of $\mathbb{K}$. Let $\alpha$ be the residue class of $\x$. Then $\alpha^p=t\in\mathbb{K}$ and $\alpha\not\in \mathbb{K}$, so $\alpha$ is a $p$-radical element of height $1$. Therefore $\mathbb{L}/\mathbb{K}$ is a $p$-radical extension, and the minimal polynomial of $\alpha$ is $f(\x)$. ([Proposition 2](#prop2){: data-lid="b7e39" }) Differentiating gives $Df=p\x^{p-1}=0$, so $\alpha$ is a multiple root of $f$ by [\[Ring Theory\] §Polynomial Rings, ⁋Proposition 11](/en/math/ring_theory/polynomial_rings#prop11){: data-lid="itccv" }. In fact, by [§Fields, ⁋Theorem 10](/en/math/field_theory/fields#thm10){: data-lid="qa1rv" } we have $(\x-\alpha)^p=\x^p-\alpha^p=\x^p-t$, so $\alpha$ has multiplicity $p$.
:::

In the next post and the one after it, we will see how such cases are excluded from the discussion.

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.
