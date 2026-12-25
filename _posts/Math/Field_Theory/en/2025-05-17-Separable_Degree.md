---
title: "Separable Degree"
description: "We introduce the separable degree and use conditions for an algebra to be étale to examine how purely inseparable and separable extensions are related within algebraic extensions of a field of characteristic p."
excerpt: "Decomposition into separable and inseparable degrees"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/separable_degree
sidebar: 
    nav: "field_theory-en"

date: 2025-05-17
weight: 7
translated_at: 2026-06-26T18:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-08T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Purely Inseparable Extensions

The least separable extensions imaginable are, of course, the $p$-radical ones. For this reason, $p$-radical extensions are often called *purely inseparable extensions*. In this post, we first examine how $p$-radical extensions and separable extensions are related, and then describe this relationship in terms of the separable degree.

We begin with a lemma.

::: Lemma 1
Let $\mathbb{K}$ be a field of characteristic $p\neq 0$. A commutative $\mathbb{K}$-algebra $A$ of finite degree is étale if and only if $A=\mathbb{K}[A^p]$. Moreover, in this case, if $(a_i)$ is a $\mathbb{K}$-basis of $A$, then so is $(a_i^p)$.
:::
::: Proof
Let $\overline{\mathbb{K}}$ be an algebraic closure of $\mathbb{K}$. If $u,v\in \Hom_\Alg{\mathbb{K}}(A, \overline{\mathbb{K}})$ have the same restriction to the subalgebra $\mathbb{K}[A^p]$, then

$$u(x)^p=u(x^p)=v(x^p)=v(x)^p$$

for all $x\in A$, so by definition we have

$$[A:\mathbb{K}]_s\leq[\mathbb{K}[A^p]:\mathbb{K}]_s$$

If $A$ is an étale $\mathbb{K}$-algebra, then by the inequality and its equality condition in [§Étale Algebras, ⁋Proposition 13](/en/math/field_theory/etale_algebras#prop13){: data-lid="5nugq" }, we have

$$[A:\mathbb{K}]=[A:\mathbb{K}]_s\leq[\mathbb{K}[A^p]:\mathbb{K}]_s\leq [\mathbb{K}[A^p]:\mathbb{K}]$$

and since the inclusion $\mathbb{K}[A^p]\subseteq A$ always holds, we obtain $A=\mathbb{K}[A^p]$.

Conversely, assume that $A=\mathbb{K}[A^p]$. To show that $A$ is étale, it suffices to prove the second claim. Let $(a_i)$ be a $\mathbb{K}$-basis of $A$. By [§Fields, ⁋Proposition 12](/en/math/field_theory/fields#prop12){: data-lid="khen1" }, the $(a_i^p)$ generate $\mathbb{K}[A^p]$ as a $\mathbb{K}$-vector space, so by the assumption $A=\mathbb{K}[A^p]$ they also generate $A$.

In order to apply [§Separable Extensions, ⁋Theorem 7](/en/math/field_theory/separable_extensions#thm7){: data-lid="zz4m0" }, we show that $\overline{\mathbb{K}}\otimes_\mathbb{K}A$ is reduced. Suppose that $u^2=0$ for some $u\in\overline{\mathbb{K}}\otimes_\mathbb{K}A$. Then $u^p=0$, so writing $u=\sum \lambda_i\otimes a_i$, we have

$$0=u^p=\sum_{i\in I} (\lambda_i\otimes a_i)^p=\sum_{i\in I} \lambda_i^p\otimes a_i^p$$

and thus every $\lambda_i^p$ must be $0$. Since $\overline{\mathbb{K}}$ is (of course) reduced, every $\lambda_i$ is $0$. Hence $u=0$, and we obtain the desired result.
:::

::: Proposition 2
Let $\mathbb{K}$ be a field of characteristic exponent $p$, let $\mathbb{L}/\mathbb{K}$ be an algebraic extension, and let $S$ be a subset such that $\mathbb{L}=\mathbb{K}(S)$. If $\mathbb{L}/\mathbb{K}$ is separable, then $\mathbb{L}=\mathbb{K}(S^{p^n})$ for every $n\geq 0$. Conversely, if $\mathbb{L}/\mathbb{K}$ has finite degree and $\mathbb{L}=\mathbb{K}(S^p)$, then $\mathbb{L}/\mathbb{K}$ is separable.
:::
::: Proof
As always, there is nothing to prove when $p=1$, so we may assume that $p\neq 1$.

Since $\mathbb{L}=\mathbb{K}(S)$, we have

$$\mathbb{K}(\mathbb{L}^p)=\mathbb{K}(\mathbb{K}(S)^p)=\mathbb{K}(\mathbb{K}^p(S^p))=\mathbb{K}(S^p)$$

so $\mathbb{K}(S^p)=\mathbb{K}(\mathbb{L}^p)=\mathbb{K}[\mathbb{L}^p]$. If $\mathbb{L}/\mathbb{K}$ has finite degree, the claim is immediate from [Lemma 1](#lem1){: data-lid="ueoyf" } applied to $A=\mathbb{L}$, since separability is then equivalent to $\mathbb{L}$ being an étale $\mathbb{K}$-algebra. If $\mathbb{L}/\mathbb{K}$ has infinite degree, every finite degree subextension $\mathbb{L}'/\mathbb{K}$ of $\mathbb{L}/\mathbb{K}$ is separable, so by the previous case

$$\mathbb{L}'=\mathbb{K}[(\mathbb{L}')^p]\subseteq \mathbb{K}[\mathbb{L}^p]$$

Since $\mathbb{L}$ is the union of the $\mathbb{L}'/\mathbb{K}$, we obtain the desired equality. The equality for arbitrary $n$ follows by a simple induction.
:::

This gives the following two corollaries.

::: Corollary 3
Every algebraic extension of a perfect field $\mathbb{K}$ is perfect.
:::

This is almost immediate from [Proposition 2](#prop2){: data-lid="dsu0p" }.

We also have the following.

::: Corollary 4
Let $\overline{\mathbb{K}}$ be an algebraic closure of a field $\mathbb{K}$, and let $\mathbb{K}^{p^{-\infty}}$ be the perfect closure of $\mathbb{K}$ inside it. A subextension $\mathbb{L}/\mathbb{K}$ of $\overline{\mathbb{K}}/\mathbb{K}$ is separable if and only if $\mathbb{L}$ is linearly disjoint from $\mathbb{K}^{p^{-\infty}}$.
:::
::: Proof
As always, it suffices to consider the case where $\mathbb{L}/\mathbb{K}$ has finite degree. Let $(x_i)$ be a basis of $\mathbb{L}/\mathbb{K}$. Then $\mathbb{L}$ is linearly disjoint from $\mathbb{K}^{p^{-\infty}}$ if and only if $(x_i)$ is free over every $\mathbb{K}^{p^{-n}}$, which means that the implication

$$\sum x_i a_i^{p^{-n}}=0\implies a_i=0$$

holds for every family $(a_i)$ and every $n$. Taking $p^n$-th powers of both sides, we see that the $x_i^{p^n}$ must be free, and hence must form a basis of $\mathbb{L}$; the converse also holds. By comparing dimensions, this is equivalent to $\mathbb{L}=\mathbb{K}(\mathbb{L}^p)$, so the desired result follows from [Proposition 2](#prop2){: data-lid="6x0us" }.
:::

## Separable Closure

Just as we defined algebraic closures and perfect closures, we can also define the separable closure. The perfect closure in [§Fields, ⁋Theorem 15](/en/math/field_theory/fields#thm15){: data-lid="3h8km" } coincides with the relative perfect closure in an algebraic closure. Likewise, it is natural to define the relative separable closure first, and then to define the (absolute) separable closure as the relative separable closure in an algebraic closure.

::: Proposition 5
For a field extension $\mathbb{L}/\mathbb{K}$, let $\mathbb{L}_s$ be the set of elements that are algebraic and separable over $\mathbb{K}$. Then $\mathbb{L}_s$ is a subextension of $\mathbb{L}/\mathbb{K}$, and moreover it is the largest separable algebraic extension contained in $\mathbb{L}$.
:::
::: Proof
Every element of a separable extension is separable ([§Separable Extensions, ⁋Proposition 12](/en/math/field_theory/separable_extensions#prop12){: data-lid="8kpyo" }), so every separable subextension of $\mathbb{L}$ is contained in $\mathbb{L}_s$. Conversely, an algebraic extension generated by separable elements is separable, again by [§Separable Extensions, ⁋Proposition 12](/en/math/field_theory/separable_extensions#prop12){: data-lid="r1ury" }. Thus $\mathbb{K}(\mathbb{L}_s)$ is itself a separable extension, and by what we have just shown, $\mathbb{K}(\mathbb{L}_s)\subseteq \mathbb{L}_s$. It follows that $\mathbb{K}(\mathbb{L}_s)=\mathbb{L}_s$, so $\mathbb{L}_s$ is itself a subextension of $\mathbb{L}/\mathbb{K}$. Together with the maximality observed above, this shows that $\mathbb{L}_s$ is the largest separable subextension.
:::

In line with the discussion above, we call $\mathbb{L}_s$ the *relative separable algebraic closure* (in $\mathbb{L}/\mathbb{K}$).

The central result of this post is that every algebraic extension splits completely into a separable part (corresponding to the relative separable closure) and an inseparable part. The precise statement is as follows.

::: Theorem 6
For an algebraic extension $\mathbb{L}/\mathbb{K}$ and the subextension $\mathbb{L}_s$ defined in [Proposition 5](#prop5){: data-lid="4gpoh" }, the following hold.

1. $\mathbb{L}/\mathbb{L}_s$ is a $p$-radical extension.
2. If $\mathbb{M}/\mathbb{K}$ is a subextension such that $\mathbb{L}/\mathbb{M}$ is $p$-radical, then $\mathbb{M}$ contains $\mathbb{L}_s$.
3. $\mathbb{L}_s$ is the unique subextension of $\mathbb{L}$ that is separable over $\mathbb{K}$ and over which $\mathbb{L}$ is $p$-radical.
:::
::: Proof
The first claim is trivial when $\ch(\mathbb{K})=0$, so assume that $\ch(\mathbb{K})=p>0$. Let $x\in \mathbb{L}$ have minimal polynomial $f$. There exists some $m\geq 0$ such that $f\in\mathbb{K}[\x^{p^m}]$ but $f\not\in \mathbb{K}[\x^{p^{m+1}}]$, and we can then choose a polynomial $g$ such that $f(\x)=g(\x^{p^m})$. Since $f$ is irreducible, so is $g$, and therefore $g$ is the minimal polynomial of $x^{p^m}$ over $\mathbb{K}$. By the last condition in [§Separable Extensions, ⁋Proposition 10](/en/math/field_theory/separable_extensions#prop10){: data-lid="tvjln" }, $g$ is separable, and therefore $x^{p^m}$ belongs to $\mathbb{L}_s$. Thus $x$ is $p$-radical in the extension $\mathbb{L}/\mathbb{L}_s$, and we obtain the desired result.

For the second claim, let $\mathbb{M}/\mathbb{K}$ be a subextension satisfying the assumption, and let $x\in \mathbb{L}_s$. Since $x$ is separable over $\mathbb{K}$, it is also separable over $\mathbb{M}$. On the other hand, since $\mathbb{L}/\mathbb{M}$ is $p$-radical, $x$ is $p$-radical over $\mathbb{M}$. Again by the last condition in [§Separable Extensions, ⁋Proposition 10](/en/math/field_theory/separable_extensions#prop10){: data-lid="ic8mg" }, the minimal polynomial of $x$ over $\mathbb{M}$ does not belong to $\mathbb{M}[\x^p]$. But since $x$ is $p$-radical, its minimal polynomial is $\x^{p^e}-x^{p^e}$, where $e$ is the height of $x$. Therefore $e=0$, the minimal polynomial of $x$ is $\x-x$, and hence $x\in \mathbb{M}$.

The last claim follows by combining the maximality in [Proposition 5](#prop5){: data-lid="2767h" } with the second claim.
:::

Separability of algebraic extensions is stable under base change. Hence, given two subextensions $\mathbb{L}/\mathbb{K}$ and $\mathbb{K}'/\mathbb{K}$ of some extension, and the relative separable closure $\mathbb{L}_s$ of $\mathbb{K}$ in $\mathbb{L}$, one can verify that $\mathbb{K}'(\mathbb{L}_s)$ is the relative separable closure of $\mathbb{K}'$ in $\mathbb{K}'(\mathbb{L})$. Also, the uniqueness of the relative separable closure can be used to verify that

$$\mathbb{L}_s=\bigcap_{n\geq 0} \mathbb{K}(\mathbb{L}^{p^n})$$

for an extension $\mathbb{L}/\mathbb{K}$ of finite degree.

It is now clear how the (absolute) separable algebraic closure should be defined.

::: Definition 7
A field $\mathbb{K}$ is *separably closed* if every separable algebraic extension of $\mathbb{K}$ is trivial. An extension $\mathbb{L}$ of a field $\mathbb{K}$ is called a *separable algebraic closure* of $\mathbb{K}$ if it is separable algebraic over $\mathbb{K}$ and separably closed.
:::

Since every separable algebraic extension is algebraic, an algebraically closed field is always separably closed. Conversely, every algebraic extension of a *perfect* field $\mathbb{K}$ is separable, so a separably closed perfect field is algebraically closed.

We now have the following result.

::: Proposition 8
Fix an algebraic closure $\overline{\mathbb{K}}$ of a field $\mathbb{K}$. 

1. The relative separable algebraic closure $\overline{\mathbb{K}}_s$ in $\overline{\mathbb{K}}$ is a separable closure of $\mathbb{K}$. 
2. The separable algebraic closure of $\mathbb{K}$ is unique up to isomorphism.
:::
::: Proof
1. $\overline{\mathbb{K}}_s$ is separable by [Proposition 5](#prop5){: data-lid="ubmb1" }, and it is algebraic because it is a subextension of the algebraic closure $\overline{\mathbb{K}}$. It therefore suffices to show that every separable algebraic extension $\mathbb{L}/\overline{\mathbb{K}}_s$ is trivial. Since $\mathbb{L}/\overline{\mathbb{K}}_s$ is algebraic, there exists a $\overline{\mathbb{K}}_s$-homomorphism $u:\mathbb{L}\rightarrow\overline{\mathbb{K}}$. ([§Algebraic Closure, ⁋Theorem 5](/en/math/field_theory/algebraically_closed_extensions#thm5){: data-lid="lil5u" }) Its image $u(\mathbb{L})$ is separable algebraic by [§Separable Extensions, ⁋Proposition 15](/en/math/field_theory/separable_extensions#prop15){: data-lid="s9k68" }, and therefore $u(\mathbb{L})=\overline{\mathbb{K}}_s$. 
2. This also follows from [§Algebraic Closure, ⁋Theorem 5](/en/math/field_theory/algebraically_closed_extensions#thm5){: data-lid="xpakq" }. 
:::

It follows that the separable algebraic closure is the smallest separably closed algebraic extension. That is, if $\mathbb{L}/\mathbb{K}$ is a separable algebraic closure of $\mathbb{K}$ and $\mathbb{M}/\mathbb{K}$ is a field extension with $\mathbb{M}$ separably closed, then there exists a morphism $\mathbb{L}\rightarrow\mathbb{M}$. 

## Separable Degree

By [Theorem 6](#thm6){: data-lid="xalgl" }, every extension $\mathbb{L}/\mathbb{K}$ of finite degree can be split into a separable part and an inseparable part, and written as $\mathbb{L}/\mathbb{L}_s/\mathbb{K}$.

::: Proposition 9
In the above situation, $[\mathbb{L}:\mathbb{K}]_s=[\mathbb{L}_s:\mathbb{K}]$.
:::
::: Proof
By definition, $[\mathbb{L}:\mathbb{K}]_s$ is the number of $\mathbb{K}$-algebra homomorphisms from $\mathbb{L}$ to an algebraic closure $\overline{\mathbb{K}}$ of $\mathbb{K}$. Every $\mathbb{K}$-algebra homomorphism $\mathbb{L} \rightarrow \overline{\mathbb{K}}$ restricts to a homomorphism $\mathbb{L}_s\rightarrow \overline{\mathbb{K}}$. Conversely, since $\overline{\mathbb{K}}$ is algebraically closed and hence perfect, [§Purely Inseparable Extensions, ⁋Proposition 6](/en/math/field_theory/purely_inseparable_extensions#prop6){: data-lid="em96f" } shows that every $\mathbb{K}$-algebra homomorphism $\mathbb{L}_s \rightarrow \overline{\mathbb{K}}$ extends uniquely to a homomorphism $\mathbb{L}\rightarrow\overline{\mathbb{K}}$. This gives the equality

$$[\mathbb{L}:\mathbb{K}]_s=[\mathbb{L}_s:\mathbb{K}]_s$$

On the other hand, $\mathbb{L}_s/\mathbb{K}$ is a separable extension of finite degree and hence an étale algebra, so $[\mathbb{L}_s:\mathbb{K}]_s=[\mathbb{L}_s:\mathbb{K}]$ by [§Étale Algebras, ⁋Proposition 13](/en/math/field_theory/etale_algebras#prop13){: data-lid="wc9fi" }, and the desired result follows.
:::

This justifies calling $[\mathbb{L}:\mathbb{K}]_s$ the *separable degree*. Moreover, in view of the formula

$$[\mathbb{L}:\mathbb{K}]=[\mathbb{L}:\mathbb{L}_s][\mathbb{L}_s:\mathbb{K}]=[\mathbb{L}:\mathbb{K}]_s[\mathbb{L}:\mathbb{L}_s]$$

we can define the *inseparable degree* of the extension $\mathbb{L}/\mathbb{K}$ to be $[\mathbb{L}:\mathbb{K}]_i=[\mathbb{L}:\mathbb{L}_s]$.

If $\ch\mathbb{K}=0$, then $[\mathbb{L}:\mathbb{K}]_i$ is always $1$, and if $\ch\mathbb{K}=p$, it is always a power of $p$. ([Theorem 6](#thm6){: data-lid="9ye69" }) However, there are plenty of polynomials of degree $p^e$ that do not define a $p$-radical extension, so $[\mathbb{L}:\mathbb{K}]_i$ cannot be determined from (say) $[\mathbb{L}:\mathbb{K}]$ alone.

Nevertheless, the following holds.

::: Proposition 10
Fix an extension $\Omega/\mathbb{K}$, and let $\mathbb{L}/\mathbb{K}$ and $\mathbb{M}/\mathbb{K}$ be two finite degree subextensions of $\Omega$. The following hold.

1. If $\mathbb{L}\subseteq \mathbb{M}$, then $[\mathbb{M}:\mathbb{K}]_s=[\mathbb{M}:\mathbb{L}]_s[\mathbb{L}:\mathbb{K}]_s$ and $[\mathbb{M}:\mathbb{K}]_i=[\mathbb{M}:\mathbb{L}]_i[\mathbb{L}:\mathbb{K}]_i$.
2. For any subextension $\mathbb{K}'$ of $\Omega$, the inequalities
    
    $$[\mathbb{K}'(\mathbb{L}):\mathbb{K}']_s\leq [\mathbb{L}:\mathbb{K}]_s,\qquad [\mathbb{K}'(\mathbb{L}):\mathbb{K}']_i\leq [\mathbb{L}:\mathbb{K}]_i$$

    hold, and equality holds when $\mathbb{K}'$ and $\mathbb{L}$ are linearly disjoint.
3. The two inequalities
    
    $$[\mathbb{K}(\mathbb{L}\cup \mathbb{M}):\mathbb{K}]_s\leq [\mathbb{L}:\mathbb{K}]_s[\mathbb{M}:\mathbb{K}]_s,\qquad [\mathbb{K}(\mathbb{L}\cup \mathbb{M}):\mathbb{K}]_i\leq [\mathbb{L}:\mathbb{K}]_i[\mathbb{M}:\mathbb{K}]_i$$

    hold, and equality holds when $\mathbb{L},\mathbb{M}$ are linearly disjoint.
:::

The proofs are almost tautological. For example, the first result follows from [§Algebraic Extensions, ⁋Proposition 2](/en/math/field_theory/algebraic_extensions#prop2){: data-lid="u4rqg" } and [§Étale Algebras, ⁋Proposition 12](/en/math/field_theory/etale_algebras#prop12){: data-lid="41nc1" }. For the remaining results, similar statements hold for the extension degree and for the separable degree, and the equality condition for the inseparable degree is obtained by dividing one equality by the other. For the inequality on inseparable degrees in the second result, recall that $\mathbb{K}'(\mathbb{L}_s)$ is the relative separable closure of $\mathbb{K}'$ in $\mathbb{K}'(\mathbb{L})$. Applying the inequality of [§Algebraic Extensions, ⁋Proposition 10](/en/math/field_theory/algebraic_extensions#prop10){: data-lid="ujsic" } to the finite degree extension $\mathbb{L}/\mathbb{L}_s$ and the extension $\mathbb{K}'(\mathbb{L}_s)$ of $\mathbb{L}_s$, we obtain

$$[\mathbb{K}'(\mathbb{L}):\mathbb{K}']_i=[\mathbb{K}'(\mathbb{L}_s)(\mathbb{L}):\mathbb{K}'(\mathbb{L}_s)]\leq [\mathbb{L}:\mathbb{L}_s]=[\mathbb{L}:\mathbb{K}]_i$$

The third result follows by applying the second to $\mathbb{K}'=\mathbb{M}$ and then using the first.

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.
