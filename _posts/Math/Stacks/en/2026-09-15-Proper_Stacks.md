---
title: "Proper Stacks"
description: "We define separatedness and properness for algebraic stacks via the diagonal, and discuss the valuative criterion and the relationship with coarse moduli spaces."
excerpt: "Properness, the valuative criterion, and coarse moduli spaces"

categories: [Math / Stacks]
permalink: /en/math/stacks/proper_stacks
sidebar:
    nav: "stacks-en"

date: 2026-09-15
weight: 5
translated_at: 2026-09-18T23:15:04+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-06T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we looked at moduli spaces. The most elementary example is the Grassmannian of [§Moduli Spaces, ⁋Example 3](/en/math/stacks/moduli_spaces#ex3){: data-lid="mn8sm" }, which we use here to illustrate how moduli spaces are applied.

In [\[Algebraic Topology\] §Stiefel-Whitney Characteristic Classes, ⁋Example 7](/en/math/algebraic_topology/stiefel_whitney_classes#ex7){: data-lid="4kw71" }, we directly computed the cohomology relation

$$\sigma_{(1,0)}\smile\sigma_{(1,0)}=\sigma_{(1,1)}+\sigma_{(2,0)}$$

by intersecting two Schubert cycles on $\Gr(2,\mathbb{R}^4)$ in general position. The same relation holds in the complex Grassmannian $\Gr(2,\mathbb{C}^4)$, which, after projectivizing, we can identify with the space of lines in $\mathbb{P}^3$. If $\Omega_A$ denotes the Schubert divisor of lines meeting a given line $A\subseteq\mathbb{P}^3$, the left-hand side represents the locus $\Omega_A\cap\Omega_B$ of lines meeting both $A$ and $B$. If we move the line $B$ so that it meets $A$ at a point $p$, a line can meet both $A$ and $B$ in two ways: it lies in the plane spanned by $A,B$, or it passes through the intersection of $A,B$. This is precisely what the above formula means.

This specialization also shows why the Grassmannian is a good moduli space of lines. For example, consider a line $C$ meeting two skew lines $A,B$ at points $p,q$, respectively. This line is uniquely determined by the two points $p,q$. If we move the point $q$ on $B$ to the point $p$ on $A$ as above, however, the single point $p$ does not determine a line, so the component contributed by this limit could have disappeared. That it nevertheless survives is the content of the $\sigma_{(2,0)}$ term above. In algebraic geometry, the notion ensuring that such limits exist is properness. ([\[Schemes\] §Valuation Rings, ⁋Theorem 11](/en/math/scheme_theory/valuative_criteria#thm11){: data-lid="mvpod" })

In this post, we define what it means for an algebraic stack to be proper and study the properties of proper stacks. Unless stated otherwise, all Deligne–Mumford stacks in this post are assumed to be of finite type and quasi-separated over a field $\mathbb{K}$.

## Properness

Like many notions in scheme theory, properness is a property of scheme morphisms rather than of schemes themselves, and we defined an $S$-scheme $X$ to be proper if its structure morphism $X\rightarrow S$ is proper. We also know that a property $P$ of scheme morphisms can be assigned directly to representable stack morphisms. ([§Algebraic Stacks, ⁋Definition 4](/en/math/stacks/algebraic_stacks#def4){: data-lid="asugv" })

Some care is needed here, however. In scheme theory, a separated morphism was defined as one whose diagonal is a closed embedding ([\[Schemes\] §Valuation Rings, ⁋Definition 3](/en/math/scheme_theory/valuative_criteria#def3){: data-lid="y52r9" }), but for stacks, automorphisms of objects prevent the diagonal from being a monomorphism. Since a closed embedding is a proper monomorphism (see the discussion right after [\[Schemes\] §Valuation Rings, ⁋Corollary 13](/en/math/scheme_theory/valuative_criteria#cor13){: data-lid="68l54" }), we instead define a morphism of algebraic stacks $f: \mathcal{X}\rightarrow \mathcal{Y}$ to be separated if $\Delta_f$, a *morphism representable by algebraic spaces*, is proper. Using this notion of separatedness, we then define properness of a *morphism between algebraic stacks* $f: \mathcal{X}\rightarrow \mathcal{Y}$ as usual. ([\[Schemes\] §Valuation Rings, ⁋Theorem 11](/en/math/scheme_theory/valuative_criteria#thm11){: data-lid="xmsvo" })

::: Definition 1
Let $f: \mathcal{X}\rightarrow \mathcal{Y}$ be a morphism between two algebraic stacks $\mathcal{X}$, $\mathcal{Y}$.

1. We say that $f$ is *separated* if the diagonal $\Delta_f$ is proper. 
2. We say that $f$ is *proper* if $f$ is of finite type, separated, and universally closed. 

In particular, when the structure morphism $\mathcal{X}\rightarrow\Spec\mathbb{K}$ is separated or proper, we call $\mathcal{X}$ a separated or proper algebraic stack, respectively.
:::

As explained above, the only difference for stacks is that separatedness of $f$ requires the diagonal to be proper. If $f$ is a morphism between schemes or algebraic spaces, the diagonal is a monomorphism, so this definition agrees exactly with the original condition.

Recall that for a general stack, the stabilizer $\rAut_\mathbb{K}(x)$ of a geometric point $x:\Spec\mathbb{K}\rightarrow\mathcal{X}$ is the fiber obtained by base change of the diagonal $\Delta_\mathcal{X}:\mathcal{X}\rightarrow\mathcal{X}\times_\mathbb{K}\mathcal{X}$ along $(x,x):\Spec\mathbb{K}\rightarrow\mathcal{X}\times_\mathbb{K}\mathcal{X}$. ([§Algebraic Stacks, ⁋Proposition 5](/en/math/stacks/algebraic_stacks#prop5){: data-lid="iyskn" }) For a Deligne–Mumford stack, this diagonal is unramified, so its base change $\rAut_\mathbb{K}(x)$ is an unramified, hence locally quasi-finite, group scheme over $\mathbb{K}$. If in addition $\mathcal{X}$ is separated, the diagonal is proper, so the automorphism group is also proper. Since a proper morphism is quasi-compact, the locally quasi-finite group scheme $\rAut_{\mathbb{K}}(x)$ is quasi-finite, and since a proper quasi-finite morphism is finite, $\rAut_{\mathbb{K}}(x)$ is a finite group scheme over $\mathbb{K}$. As it is also unramified, it is in fact a finite étale group scheme.

## Valuative criterion

For schemes, we checked separatedness and universal closedness using valuation rings rather than verifying them directly. ([\[Schemes\] §Valuation Rings, ⁋Theorem 6](/en/math/scheme_theory/valuative_criteria#thm6){: data-lid="0ahsc" }, [\[Schemes\] §Valuation Rings, ⁋Theorem 11](/en/math/scheme_theory/valuative_criteria#thm11){: data-lid="j8m6v" }) For stacks as well, the key tool for determining properness is the valuative criterion, formulated with discrete valuation rings.

Let $A$ be a complete discrete valuation ring with fraction field $K$, and let $j:\Spec K\rightarrow\Spec A$ be the inclusion of the generic point. A $K$-object $\xi_K$ of $\mathcal{X}$ is the same data as a morphism $\Spec K\rightarrow\mathcal{X}$. For schemes, extending it over $A$ meant finding an $A$-point $\xi_A$ with $j^\ast\xi_A=\xi_K$. For stacks, diagrams no longer commute strictly, and we must instead keep track of isomorphisms in the $2$-categorical sense. That is, extending $\xi_K$ over $A$ means giving $\xi_A\in\mathcal{X}(A)$ together with a specified isomorphism

$$\alpha:j^\ast\xi_A\xrightarrow{\sim}\xi_K$$

and the valuative criterion for stacks must retain this $2$-isomorphism $\alpha$ as part of the data.

::: Theorem 2 (Valuative criterion)
For a Deligne–Mumford stack $\mathcal{X}$ over $\mathbb{K}$ that is of finite type and quasi-separated, the following two conditions are equivalent.

1. $\mathcal{X}$ is proper.

2. For any complete discrete valuation ring $A$ over $\mathbb{K}$ with fraction field $K$, the following existence and uniqueness hold.

   **Existence.** For any $\xi_K\in\mathcal{X}(K)$, there exist a finite field extension $K'/K$ and a discrete valuation ring $A'\subseteq K'$ dominating $A$ such that, for some $\xi_{A'}\in\mathcal{X}(A')$, there is an isomorphism

   $$\alpha:\xi_{A'}\vert_{K'}\xrightarrow{\sim}\xi_K\vert_{K'}$$

   **Uniqueness.** Given two objects $\xi_A,\eta_A\in\mathcal{X}(A)$ and a *specified* isomorphism on the generic fiber

   $$\varphi_K:\xi_A\vert_K\xrightarrow{\sim}\eta_A\vert_K$$

   there exists a unique isomorphism $\varphi_A:\xi_A\xrightarrow{\sim}\eta_A$ restricting to $\varphi_K$.
:::

In other words, the valuative criterion for stacks properly replaces the $1$-categorical formulation with one using $2$-isomorphisms, so that it preserves both the limits in moduli and the automorphism data.

::: Example 3 (Classifying stack of a finite group)
For a natural number $n\geq 2$ not divisible by $\ch \mathbb{K}$, consider the finite étale group scheme $G=\mu_n$. We have already seen that the classifying stack $\bB G=[\Spec\mathbb{K}/G]$ is a Deligne–Mumford stack classifying $G$-torsors. ([§Algebraic Stacks, ⁋Definition 7](/en/math/stacks/algebraic_stacks#def7){: data-lid="autqs" }) We can verify that $\bB G$ is proper via the valuative criterion in [Theorem 2](#thm2){: data-lid="v8dlh" }.

For uniqueness, let $P_A, Q_A$ be two $G$-torsors. Then $\rIsom_A(P_A, Q_A)$ is a finite étale scheme over $\Spec A$, so an isomorphism $\varphi_K:P_A\vert_K\xrightarrow{\sim} Q_A\vert_K$ on the generic fiber extends uniquely over all of $A$ to $\varphi_A:P_A\xrightarrow{\sim} Q_A$.

For existence, any $G$-torsor $P_K\rightarrow\Spec K$ is a finite étale scheme, so it admits a section over a suitable finite extension $K'/K$. A $G$-torsor admitting a section is trivial, so $P_K\vert_{K'}\cong G\times\Spec K'$, which immediately extends over $A'$ to the trivial torsor $G\times\Spec A'$. For instance, over $A=\mathbb{K}[[t]]$ and $K=\mathbb{K}((t))$, the $\mu_n$-torsor

$$P_K=\Spec K[u]/(u^n-t)$$

is not trivial over $K$ and thus does not directly extend over $A$. Over $K'=\mathbb{K}((s))$ with $t=s^n$, however, it is identified via $u=s$ with the trivial torsor, and hence extends over $A'=\mathbb{K}[[s]]$.
:::

## Coarse Moduli Space and Quotient Chart

Since a separated Deligne–Mumford stack of finite type has finite inertia, we can now see that the first assertion of [§Moduli Spaces, ⁋Theorem 8](/en/math/stacks/moduli_spaces#thm8){: data-lid="4iyk3" } implies the second. We write the resulting coarse moduli space as

$$\pi:\mathcal{X}\rightarrow X$$

Over a field $\mathbb{K}$ of characteristic $0$, the stabilizers are finite linearly reductive groups, and the coarse morphism is étale-locally a quotient by a finite group.

::: Proposition 4 (Local quotient chart)
Let $\mathcal{X}$ be a separated Deligne–Mumford stack of finite type over a field $\mathbb{K}$ of characteristic $0$, and let $\pi: \mathcal{X}\rightarrow X$ be its coarse moduli space. For any geometric point $x\rightarrow\mathcal{X}$ with stabilizer $G_x$, there exist an étale neighborhood $U\rightarrow X$ of $\bar{x}=\pi(x)$ and an affine scheme $V$ with a $G_x$-action such that

$$\mathcal{X}\times_X U\cong[V/G_x],\qquad U\cong V/G_x$$

Furthermore, if $\mathcal{X}$ is smooth, then $V$ can also be chosen to be smooth.
:::

This may well be called a local structure theorem for separated Deligne–Mumford stacks of finite type. That is, a Deligne–Mumford stack is, étale-locally on its coarse moduli space, a quotient stack by a finite group, and the coarse moduli space can be thought of as obtained by gluing the corresponding categorical quotients in the étale topology. In particular, if $\mathcal{X}$ is smooth, then $V$ can be chosen to be smooth, so the coarse moduli space $X$ is locally a finite quotient $V/G_x$ of a smooth variety. Consequently, although $X$ is not smooth in general, it has only finite quotient singularities.

Note that even if the original stack is given globally in the form $\mathcal{X}=[M/G]$, the group $G_x$ appearing here need not be equal to $G$. This becomes natural once we consider the passage from a quotient stack to its coarse moduli space.

In the quotient stack $[M/G]$, the action of $G$ carries two kinds of information at once. One part actually moves points of $M$, while the other, the stabilizer $H$, does not move the given point and remains only as automorphisms of that point. When we pass to the coarse moduli space $M/G$, the first part is still visible at the scheme level, since all points of an orbit are identified to a single point. The stabilizer information, by contrast, is lost, because the automorphism data attached to the point disappears. That is, only the orbits remain in the coarse moduli space, and the original stabilizer of each point is not recorded.

In terms of the result above, take a point $x\in\mathcal{X}$ and represent it by a point $p\in M$ in a global quotient presentation $[M/G]$. The automorphism group $G_x=\Stab_G(p)$ of $x$ is the subgroup of $G$ consisting of the elements that fix $p$, and this is the group used in the local model above.

Even within the group $G_x$ of this local model, we can separate out the part that actually acts effectively. For the local quotient $[V/G_x]$ and its coarse moduli space $[V/G_x]\rightarrow V/G_x$, each $G_x$-orbit shrinks to a single point, whereas the kernel $H$ of the action of $G_x$ on $V$ disappears in passing to the coarse moduli space. The elements that actually move points of $V$ are thus those of $G_x/H$.

To single out the elements of $H$, we look at the function field. Since $H$ acts trivially on $K(V)$, the action of $G_x$ on the function field factors through $G_x/H$, and

$$K(V/G_x)=K(V)^{G_x}=K(V)^{G_x/H}$$

In characteristic $0$, $G_x/H$ acts faithfully on $K(V)$, so

$$[K(V):K(V/G_x)]=\lvert G_x/H\rvert=\frac{\lvert G_x\rvert}{\lvert H\rvert}$$

Another important fact is that the local quotient morphism $[V/G_x]\rightarrow V/G_x$ for a finite group action is proper. By the local description above, the coarse moduli morphism $\pi:\mathcal{X}\rightarrow X$ is therefore also proper.

::: Theorem 5
Let $\mathcal{X}$ be a separated Deligne–Mumford stack of finite type over a field $\mathbb{K}$, with coarse moduli space $\pi:\mathcal{X}\rightarrow X$. Then the following two conditions are equivalent.

1. $\mathcal{X}$ is proper.

2. The algebraic space $X$ is proper.
:::
::: Proof
If $X$ is proper, then composing the proper coarse morphism $\pi$ obtained in [Proposition 4](#prop4){: data-lid="1yoye" } with $X\rightarrow\Spec\mathbb{K}$ shows that $\mathcal{X}$ is proper.

Conversely, suppose $\mathcal{X}$ is proper. The coarse morphism $\pi$ is surjective, and $X$ is a separated algebraic space of finite type. After any base change $T\rightarrow\Spec\mathbb{K}$, the morphism $\mathcal{X}_T\rightarrow X_T$ is still surjective. Since $\mathcal{X}_T\rightarrow T$ is closed, the inverse image in $\mathcal{X}_T$ of a closed subset of $X_T$ has closed image in $T$, and by surjectivity this image equals that of the original closed subset. Therefore $X\rightarrow\Spec\mathbb{K}$ is universally closed, and since it is separated and of finite type, it is proper.
:::

When the stabilizers are all trivial, the difference between the stack and its coarse space also disappears.

::: Corollary 6
Let $\mathcal{X}$ be a separated Deligne–Mumford stack of finite type over a field $\mathbb{K}$. If the stabilizer of every geometric point of $\mathcal{X}$ is trivial, then $\mathcal{X}$ is an algebraic space and the coarse morphism $\pi:\mathcal{X}\rightarrow X$ is an isomorphism.
:::
::: Proof
Since $\mathcal{X}$ is a separated Deligne–Mumford stack, the inertia morphism $I_\mathcal{X}\rightarrow\mathcal{X}$ is finite and unramified. The identity section $e:\mathcal{X}\rightarrow I_\mathcal{X}$ is a section of an unramified morphism, hence an open immersion, and by assumption every geometric point lies in its image. Thus $e$ is an isomorphism and the inertia is the identity.

Since any two isomorphisms between the same objects differ by an automorphism, the diagonal $\Delta_\mathcal{X}$ is a monomorphism. Therefore each fiber groupoid is equivalent to a set, and by descent $\mathcal{X}$ is identified with a set-valued sheaf. This sheaf has an étale atlas and is thus an algebraic space, and applying the universal property of the coarse moduli morphism to this algebraic space itself yields the inverse of $\pi$.
:::

Therefore, where the moduli stack has trivial stabilizers, counting geometric points reduces to counting points of an algebraic space. Where nontrivial stabilizers remain, the coarse space has the same geometric isomorphism classes but does not preserve the automorphism information.

---

**References**

**[AV]** D. Abramovich and A. Vistoli, *Compactifying the space of stable maps*, Journal of the American Mathematical Society **15** (2002), 27–75.  
**[Vis]** A. Vistoli, *Intersection theory on algebraic stacks and on their moduli spaces*, Inventiones Mathematicae **97** (1989), 613–670.  
**[Stacks]** The Stacks Project Authors, *The Stacks Project*, Tags 0CLA, 0CLG, 0CLK, 0CLT, 0CLU, 0CLW, 0CLX, 0CLZ, 0CQ8, 0CQM, https://stacks.math.columbia.edu.
