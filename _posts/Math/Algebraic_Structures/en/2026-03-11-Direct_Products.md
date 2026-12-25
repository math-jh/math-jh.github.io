---
title: "Direct Product of Groups"
description: "We define the direct product of groups from a categorical perspective and construct it by defining an operation on the product set. We prove the universal property of the product and show that the product of a family of groups is uniquely determined up to isomorphism."
excerpt: "Products of groups and their universal property, and the construction of the direct product"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/direct_products
sidebar: 
    nav: "algebraic_structures-en"

date: 2021-10-31
weight: 7
translated_at: 2026-08-16T10:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-05T07:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Products of Groups

We know how to define products in an arbitrary category $\mathcal{A}$. ([\[Category Theory\] §Limits, ⁋Example 6](/en/math/category_theory/limits#ex6){: data-lid="lmrho" }) The following lemma shows that arbitrary products always exist in the category $\Grp$.

::: Lemma 1
$\Grp$ has arbitrary products and, in particular, is a cartesian monoidal category. ([\[Category Theory\] §Monoidal Categories](/en/math/category_theory/monoidal_categories){: data-lid="3532e" })
:::
::: Proof
The product set $\prod_{i\in I} G_i$, which satisfies the universal property of products in $\Set$, was already defined in [\[Set Theory\] §Product of Sets, ⁋Definition 1](/en/math/set_theory/product_of_sets#def1){: data-lid="cezet" }. For notational convenience, we write an element $f:I\rightarrow \bigcup G_i$ of $\prod_{i\in I}G_i$ as a tuple $(a_i)_{i\in I}$.

Now, for any two elements $x=(x_i)_{i\in I},y=(y_i)_{i\in I}$ of the set $\prod_{i\in I}G_i$, define

$$xy=(x_i)_{i\in I}(y_i)_{i\in I}=(x_iy_i)_{i\in I}$$

Then $\prod_{i\in I}G_i$ is a group under this operation, with identity element $(e_i)_{i\in I}$, and the inverse of $x=(x_i)_{i\in I}$ is $(x_i^{-1})_{i\in I}$. Moreover, for any $j\in I$, we have

$$\pr_j(xy)=\pr_j((x_iy_i)_{i\in I})=x_jy_j=\pr_j(x)\pr_j(y)$$

so $\pr_j$ is a group homomorphism. 

We now prove that $(G=\prod_{i\in I}G_i,(\pr_i)_{i\in I})$ defined in this way satisfies the universal property. A family $(f_i:H\rightarrow G_i)_{i\in I}$ of group homomorphisms induces a (unique) function $f:H\rightarrow G$ by the universal property of the product set, and it suffices to show that this function is a group homomorphism. For any $x,y\in H$ and any $i\in I$, we have

$$f(xy)=(f_i(xy))_{i\in I}=(f_i(x)f_i(y))_{i\in I}=(f_i(x))_{i\in I}(f_i(y))_{i\in I}=f(x)f(y)$$

so $f$ is a group homomorphism, and therefore $(G=\prod_{i\in I}G_i,(\pr_i)_{i\in I})$ above satisfies the universal property. 
:::

The following corollaries are also immediate from the universal property of products. 

::: Corollary 2
The product of a family $(G_i)$ of groups is unique up to unique isomorphism. 
:::
::: Proof
A terminal object in any category is unique up to unique isomorphism.
:::

::: Corollary 3
Let $(G_i)$ and $(H_i)$ be families of groups with the same index set $I$, and suppose that a group homomorphism $f_i:G_i\rightarrow H_i$ is given for each $i$. Then there exists a unique group homomorphism $f:\prod G_i\rightarrow\prod H_i$ making the following diagram

{% diagram Math/Algebraic_Structures/Direct_Products-1.svg width="13.18em" alt="Product_of_map" %}

commute. In this case, $\ker f=\prod\ker f_i$ and $\im f=\prod\im f_i$.
:::
::: Proof
The product $\prod H_i$ is the terminal object among the cones satisfying the given condition. ([\[Category Theory\] §Limits, §§Universal Property of Limits](/en/math/category_theory/limits#universal-property-of-limits){: data-lid="vuf1h" }) The resulting commutative diagram gives

$$x\in\ker f\iff f(x)=e\iff \forall i(\pr_i^H(f(x))=e_i)\iff \forall i((f_i\circ \pr_i^G)(x)=e_i)\iff \forall i(\pr_i^G(x)\in\ker f_i)$$

so $\ker f=\prod\ker f_i$.

Similarly, for $y\in\prod H_i$, we have $y\in\im f$ if and only if $y=f(x)$ for some $x\in\prod G_i$, and for such an $x$,

$$\pr_i^H(y)=\pr_i^H(f(x))=f_i(\pr_i^G(x))\in\im f_i$$

so $\im f\subseteq\prod\im f_i$. Conversely, given $y\in\prod\im f_i$, for each $i\in I$ we can choose an element $x_i\in G_i$ satisfying $f_i(x_i)=\pr_i^H(y)$ ([\[Set Theory\] §Axiom of Choice, ⁋The Axiom of Choice.](/en/math/set_theory/axiom_of_choice#axiom-choice){: data-lid="oglni" }). Setting $x=(x_i)_{i\in I}$ gives $f(x)=y$, so $\im f=\prod\im f_i$ as well.
:::

::: Corollary 4
Let $(G_i)_{i\in I}$ be a family of groups. If $H_i$ is a normal subgroup of $G_i$ for each $i\in I$, then $\prod H_i$ is also a normal subgroup of $\prod G_i$, and the quotient group is $\prod (G_i/H_i)$.
:::
::: Proof
Apply [Corollary 3](#cor3){: data-lid="wz81q" } to the canonical homomorphisms $p_i:G_i\rightarrow G_i/H_i$.

{% diagram Math/Algebraic_Structures/Direct_Products-2.svg width="18.43em" alt="product_of_normal_subgroups" %}

Each $p_i\circ\pr_i$ is surjective, being a composition of surjective homomorphisms, so $\im p$ is equal to $\prod(G_i/H_i)$ by the preceding corollary. Also, the kernel of each $p_i$ is $H_i$. Therefore, by the first isomorphism theorem, we have

$$\biggl(\prod_{i\in I} G_i\biggr)\bigg/\biggl(\prod_{i\in I}H_i\biggr)\cong\prod_{i\in I} (G_i/H_i)$$
:::

Of course, even if the subgroups $H_i$ of the $G_i$ are not normal, $\prod H_i$ is still a subgroup of $\prod G_i$.

::: Corollary 5
Let $(G_i)_{i\in I}$ be a family of groups. If $H_i\leq G_i$ for each $i\in I$, then $\prod H_i$ is a subgroup of $\prod G_i$.
:::
::: Proof
Apply [Corollary 3](#cor3){: data-lid="j7fr4" } to the inclusion homomorphisms $\iota_i:H_i\hookrightarrow G_i$. The resulting homomorphism $\iota$ is injective, and $\prod H_i$ is precisely the image of $\iota$, so it is a subgroup of $\prod G_i$.
:::

## Partial Products

The corollaries above are especially useful in the following situation. 

Let $(G_i)_{i\in I}$ be a family of groups, and let $J$ be a subset of $I$. Then the product $\prod_{j\in J}G_j$ is well-defined. Now consider the family $(G_i')$ of groups defined by

$$G_i'=\begin{cases} G_i&i\in J\\ \{e\}&i\not\in J\end{cases}$$

and the group homomorphisms from $G_i'$ to $G_i$ given by

$$f_i=\begin{cases} \id_{G_i}&i\in J\\ \iota_i&i\not\in J\end{cases}$$

It is not difficult to show that $\prod_{i\in I}G_i'\cong\prod_{j\in J}G_j$, and it then follows from [Corollary 4](#cor4){: data-lid="wta98" } that

$$\biggl(\prod_{i\in I}G_i\biggr)\bigg/\biggl(\prod_{j\in J}G_j\biggr)\cong\prod_{i\in I\setminus J} G_i$$

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
