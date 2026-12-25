---
title: "Fundamental Theorem of Galois Theory"
description: "We prove the fundamental theorem of Galois theory, which gives a correspondence between the subextensions of a Galois extension and the closed subgroups of its Galois group. We also look at applications to finite degree Galois extensions and at Artin's lemma."
excerpt: "The correspondence between closed subgroups and subextensions, the proof of the fundamental theorem, and Artin's lemma"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/fundamental_theorem_of_galois_theory
sidebar: 
    nav: "field_theory-en"

date: 2025-06-27
weight: 10
translated_at: 2026-09-07T07:15:04+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-09T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Statement and Applications of the Fundamental Theorem

We are finally ready to prove the fundamental theorem of Galois theory. We first state it and examine its consequences, and then turn to the proof.

::: Theorem 1
Let $\mathbb{L}/\mathbb{K}$ be a Galois extension of a field $\mathbb{K}$, with Galois group $\Gamma=\Gal(\mathbb{L}/\mathbb{K})$. Let $\Ext(\mathbb{L}/\mathbb{K})$ be the collection of subextensions of $\mathbb{L}$, and let $\SubGrp_{\cl}(\Gamma)$ be the collection of closed subgroups of $\Gamma$. Then the two functions between $\Ext(\mathbb{L}/\mathbb{K})$ and $\SubGrp_{\cl}(\Gamma)$ given by

$$k:\SubGrp_{\cl}(\Gamma)\rightarrow\Ext(\mathbb{L}/\mathbb{K});\qquad G\mapsto k(G)\text{ the field of invariants of $G$}$$

and 

$$g:\Ext(\mathbb{L}/\mathbb{K})\rightarrow\SubGrp_{\cl}(\Gamma);\qquad \mathbb{M}\mapsto g(\mathbb{M})\text{ the group of $\mathbb{M}$-automorphisms of $\mathbb{L}$}$$

are inverses of each other. 
:::

When $\mathbb{L}/\mathbb{K}$ is an infinite degree Galois extension, it is essential in general that the subgroups in the theorem above be *closed*. If $\mathbb{L}/\mathbb{K}$ is a finite degree Galois extension, however, then as we saw in [§Properties of Galois Groups, ⁋Example 1](/en/math/field_theory/properties_of_galois_extensions#ex1){: data-lid="783wh" }, $\Gal(\mathbb{L}/\mathbb{K})$ is a discrete space, so every subgroup is closed. In this case, [Theorem 1](#thm1){: data-lid="qf340" } recovers the classical fundamental theorem of Galois theory, which is a correspondence between subextensions and subgroups.

::: Proposition 2
For a finite degree Galois extension $\mathbb{L}/\mathbb{K}$, we have $\lvert\Gal(\mathbb{L}/\mathbb{K})\rvert=[\mathbb{L}:\mathbb{K}]$.
:::
::: Proof
We claim that the $\mathbb{K}$-automorphisms of $\mathbb{L}$ are in one-to-one correspondence with the $\mathbb{K}$-homomorphisms from $\mathbb{L}$ to $\overline{\mathbb{K}}$. First, composing a $\mathbb{K}$-automorphism of $\mathbb{L}$ with the inclusion of $\mathbb{L}$ into $\overline{\mathbb{K}}$ gives a $\mathbb{K}$-homomorphism $\mathbb{L} \rightarrow \overline{\mathbb{K}}$. Conversely, let a $\mathbb{K}$-homomorphism $u:\mathbb{L} \rightarrow \overline{\mathbb{K}}$ be given. Since $\mathbb{L}/\mathbb{K}$ is quasi-Galois, by the fourth condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="j9pb9" }, the image of $u$ is contained in $\mathbb{L}$, and thus $u$ can be viewed as a $\mathbb{K}$-endomorphism of $\mathbb{L}$. A field homomorphism is always injective, and since $\mathbb{L}/\mathbb{K}$ is of finite degree, an injective $\mathbb{K}$-linear endomorphism is surjective ([\[Linear Algebra\] §Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="5jt6m" }). Hence $u$ is a $\mathbb{K}$-automorphism of $\mathbb{L}$, and one easily verifies that these two assignments are inverses of each other.

Therefore, $\lvert\Gal(\mathbb{L}/\mathbb{K})\rvert$ is the number of $\mathbb{K}$-homomorphisms from $\mathbb{L}$ to $\overline{\mathbb{K}}$, that is, the separable degree $[\mathbb{L}:\mathbb{K}]_s$ ([§Étale Algebras, ⁋Definition 10](/en/math/field_theory/etale_algebras#def10){: data-lid="yjvac" }). Now, since $\mathbb{L}/\mathbb{K}$ is a finite degree separable extension, it is an étale algebra ([§Separable Extensions, ⁋Definition 8](/en/math/field_theory/separable_extensions#def8){: data-lid="yy5hh" }), and thus by [§Étale Algebras, ⁋Proposition 13](/en/math/field_theory/etale_algebras#prop13){: data-lid="13txm" }, this value equals $[\mathbb{L}:\mathbb{K}]$.
:::

We now look at how [Theorem 1](#thm1){: data-lid="17xxd" } is used in concrete cases, starting with the simplest example.

::: Example 3
Let $\mathbb{L}=\mathbb{Q}(\sqrt{2},\sqrt{3})$. Since this is the splitting field of the polynomial $(\x^2-2)(\x^2-3)\in\mathbb{Q}[\x]$, it is quasi-Galois by the last condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="s26b8" }. Moreover, every algebraic extension of $\mathbb{Q}$ is separable by [§Fields, ⁋Proposition 18](/en/math/field_theory/fields#prop18){: data-lid="qmp2i" } ([§Separable Extensions, ⁋Proposition 9](/en/math/field_theory/separable_extensions#prop9){: data-lid="9uh6x" }), so $\mathbb{L}/\mathbb{Q}$ is a Galois extension by the second condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="jzhrk" }.

First, $\sqrt{3}\not\in\mathbb{Q}(\sqrt{2})$. Indeed, if $\sqrt{3}=a+b\sqrt{2}$, squaring both sides yields $3=a^2+2b^2+2ab\sqrt{2}$. Since $\sqrt{2}$ is not rational, we must have $ab=0$; but then either $b=0$ and $\sqrt{3}$ is rational, or $a=0$ and $\sqrt{3/2}$ is rational, and both are contradictions. Therefore, $\mathbb{Q}(\sqrt{2})$ is an intermediate field of $\mathbb{L}/\mathbb{Q}$, so $[\mathbb{L}:\mathbb{Q}]=[\mathbb{L}:\mathbb{Q}(\sqrt{2})][\mathbb{Q}(\sqrt{2}):\mathbb{Q}]=4$, and by [Proposition 2](#prop2){: data-lid="cz291" }, $\lvert\Gal(\mathbb{L}/\mathbb{Q})\rvert=4$.

Meanwhile, since $\mathbb{L}$ is generated by the roots of $f=(\x^2-2)(\x^2-3)$, by the discussion following [§Galois Extensions, ⁋Definition 12](/en/math/field_theory/galois_extension#def12){: data-lid="3nix9" }, we obtain an injective homomorphism given by permutations of these roots

$$\Gal(\mathbb{L}/\mathbb{Q})\rightarrow S_4$$

whose image is contained in the product of the symmetric groups on $\{\pm\sqrt{2}\}$ and $\{\pm\sqrt{3}\}$, the root sets of the irreducible factors $\x^2-2$ and $x^2-3$ of $f$. That is, the image lies in $S_2\times S_2\subset S_4$, and counting elements shows that the map is an isomorphism onto this subgroup.

Concretely, the three non-identity elements of $S_2\times S_2$ all have order $2$, so the only nontrivial proper subgroups are the three generated by each of them. In $\Gal(\mathbb{L}/\mathbb{Q})$, these are the subgroups generated by $\sigma$, which changes only the sign of $\sqrt{3}$, by $\tau$, which changes only the sign of $\sqrt{2}$, and by $\sigma\tau$. The tower $\mathbb{L}/\mathbb{Q}(\sqrt{2})/\mathbb{Q}$ above shows that $\{1,\sqrt{2},\sqrt{3},\sqrt{6}\}$ is a basis of $\mathbb{L}$ over $\mathbb{Q}$, so for $x=a+b\sqrt{2}+c\sqrt{3}+d\sqrt{6}$ we obtain

$$\sigma(x)=a+b\sqrt{2}-c\sqrt{3}-d\sqrt{6},\qquad \tau(x)=a-b\sqrt{2}+c\sqrt{3}-d\sqrt{6},\qquad \sigma\tau(x)=a-b\sqrt{2}-c\sqrt{3}+d\sqrt{6}$$

and thus the fixed fields of the three subgroups are $\mathbb{Q}(\sqrt{2})$, $\mathbb{Q}(\sqrt{3})$, and $\mathbb{Q}(\sqrt{6})$, respectively. By [Theorem 1](#thm1){: data-lid="3af04" }, these are all the nontrivial subextensions of $\mathbb{L}$.
:::

In the previous example, the Galois group was abelian, so every subgroup was normal. The following is the smallest example where this is not the case.

::: Example 4
Let $\alpha=\sqrt[3]{2}$ and $\omega=e^{2\pi i/3}$, and let $\mathbb{L}=\mathbb{Q}(\alpha,\omega)$. Then $\alpha$ is a root of $\x^3-2$ and $\omega$ is a root of $\x^2+\x+1$. The field $\mathbb{Q}(\alpha)$, obtained by adjoining $\alpha$ alone, *cannot* be a splitting field of $\x^3-2$. If we adjoin $\omega$ as well, however, then $\mathbb{L}=\mathbb{Q}(\alpha,\omega)$ is a splitting field of $\x^3-2$, since the three roots of $\x^3-2$ are $\alpha$, $\omega\alpha$, and $\omega^2\alpha$. Furthermore, $\mathbb{L}/\mathbb{Q}$ is a Galois extension for the same reason as in the previous example. 

Since $\x^3-2$ is a cubic polynomial with no rational roots, it is irreducible over $\mathbb{Q}$, and thus $[\mathbb{Q}(\alpha):\mathbb{Q}]=3$. Moreover, $\mathbb{Q}(\alpha)$ is contained in $\mathbb{R}$ and hence does not contain $\omega$, so the minimal polynomial of $\omega$ over $\mathbb{Q}(\alpha)$ is $\x^2+\x+1$. Therefore $[\mathbb{L}:\mathbb{Q}]=6$, and by [Proposition 2](#prop2){: data-lid="xdmhx" }, $\lvert\Gal(\mathbb{L}/\mathbb{Q})\rvert=6$. Meanwhile, since $\omega=(\omega\alpha)/\alpha$, the field $\mathbb{L}$ is generated precisely by the roots of $\x^3-2$, and hence, as in the discussion following [§Galois Extensions, ⁋Definition 12](/en/math/field_theory/galois_extension#def12){: data-lid="xiunx" }, we obtain an injective homomorphism $\Gal(\mathbb{L}/\mathbb{Q})\rightarrow S_3$ given by permutations of the roots. Since both sides have six elements, this is an isomorphism.

In [Example 3](#ex3){: data-lid="nuapy" }, it was fairly obvious how the elements of $\Gal(\mathbb{L}/\mathbb{Q})$ act on the set of roots, but the action in this example is slightly more complicated. To describe it concretely, let us examine what the elements of $S_3$ do to the three roots under this isomorphism. An element of order $3$ permutes the three roots cyclically. For instance, if $\sigma$ cycles them as

$$\alpha\mapsto\omega\alpha\mapsto\omega^2\alpha\mapsto\alpha$$

then we have

$$\sigma(\omega)=\frac{\sigma(\omega\alpha)}{\sigma(\alpha)}=\frac{\omega^2\alpha}{(\omega\alpha)}=\omega$$

so $\sigma$ fixes $\omega$. In contrast, an element of order $2$ swaps two roots and fixes the remaining one; for example, the automorphism given by complex conjugation fixes the real number $\alpha$ and swaps $\omega\alpha$ and $\omega^2\alpha$. Therefore, the nontrivial proper subgroups of $S_3$ are the subgroup $A_3$ formed by the elements of order $3$ and three subgroups of order $2$, one fixing $\omega^i\alpha$ for each $i$. This agrees with the structure of $S_3$ that we already know.

[Theorem 1](#thm1){: data-lid="q4jwg" } asserts that these four subgroups correspond to all the nontrivial subextensions of $\mathbb{L}$. For each subgroup $H$, the extension $\mathbb{L}/k(H)$ is Galois with Galois group $H$ ([Lemma 7](#lem7){: data-lid="myd7x" }), so by [Proposition 2](#prop2){: data-lid="mun85" } we have $[\mathbb{L}:k(H)]=\lvert H\rvert$. Thus $A_3$ corresponds to a subextension of degree $2$, and the remaining three subgroups correspond to subextensions of degree $3$.

Furthermore, the fixed elements identified above tell us exactly what these extensions are. Since the elements of $A_3$ fix $\omega$, the field $k(A_3)$ contains $\mathbb{Q}(\omega)$. The minimal polynomial of $\omega$ is $\x^2+\x+1$, so both have degree $2$ over $\mathbb{Q}$, and therefore they are equal. Similarly, the fixed field of the subgroup of order $2$ fixing $\omega^i\alpha$ contains $\mathbb{Q}(\omega^i\alpha)$, and since $\omega^i\alpha$ is a root of the irreducible polynomial $\x^3-2$, both have degree $3$ and are again equal.

Meanwhile, a field containing two distinct roots of $\x^3-2$ contains their ratio, which is $\omega$ or $\omega^2$. In either case it contains $\omega$, and is therefore all of $\mathbb{L}$. Hence the three fields $\mathbb{Q}(\omega^i\alpha)$ of degree $3$ obtained above are distinct, and each contains only one root of $\x^3-2$.

{% diagram Math/Field_Theory/Fundamental_Theorem_of_Galois_Theory-1.svg width="21.93em" alt="The subextensions of Q(∛2, ω) and the corresponding subgroups of S_3" %}
:::

We now turn to an example showing why the closedness condition in the statement of [Theorem 1](#thm1){: data-lid="tkhm2" } is necessary. When the Galois group is infinite, not every subgroup corresponds to a subextension; only the closed ones do.

::: Example 5
Fix a prime $p$ and consider the algebraic closure $\overline{\mathbb{F}}_p$ of $\mathbb{F}_p$. Since $\mathbb{F}_p$ is a finite set, it is perfect ([§Fields, ⁋Proposition 18](/en/math/field_theory/fields#prop18){: data-lid="3hsyh" }), and hence all its algebraic extensions are separable ([§Separable Extensions, ⁋Proposition 9](/en/math/field_theory/separable_extensions#prop9){: data-lid="c715h" }). Meanwhile, $\overline{\mathbb{F}}_p$ is the splitting field of all non-constant polynomials in $\mathbb{F}_p[\x]$, so by the fifth condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="treaq" }, it is quasi-Galois. Hence $\overline{\mathbb{F}}_p/\mathbb{F}_p$ is a Galois extension. We denote its Galois group by $\Gamma$.

Since $\overline{\mathbb{F}}_p$ is also perfect ([§Separable Degree, ⁋Corollary 3](/en/math/field_theory/separable_degree#cor3){: data-lid="w8jxe" }), the Frobenius endomorphism $\varphi:x\mapsto x^p$ is an automorphism of $\overline{\mathbb{F}}_p$, and since the elements of $\mathbb{F}_p$ are roots of $\x^p-\x$, we have $\varphi\in\Gamma$. Conversely, $\varphi(x)=x$ means that $x$ is a root of $\x^p-\x$, but this polynomial has at most $p$ roots, and the $p$ elements of $\mathbb{F}_p$ already account for all of them. Therefore, the subgroup $H$ generated by $\varphi$ satisfies

$$k(H)=\mathbb{F}_p=k(\Gamma)$$

Thus, as long as $H\neq\Gamma$, the map $k$ is not injective on the set of all subgroups.

To verify that $H\neq\Gamma$, for each $n\geq1$ let $\mathbb{F}_{p^n}$ be the set of roots of $\x^{p^n}-\x$ in $\overline{\mathbb{F}}_p$. This is the set of elements fixed by $\varphi^n$, so it is a subfield. Since the derivative of $\x^{p^n}-\x$ is $-1$, this polynomial has no multiple roots ([\[Ring Theory\] §Polynomial Rings, ⁋Proposition 11](/en/math/ring_theory/polynomial_rings#prop11){: data-lid="28gpj" }), so the subfield has exactly $p^n$ elements. Then $\mathbb{F}_{p^n}$ has dimension $n$ as an $\mathbb{F}_p$-vector space, so $[\mathbb{F}_{p^n}:\mathbb{F}_p]=n$. It is quasi-Galois, being the splitting field of $\x^{p^n}-\x$, and it is separable as seen above, so $\mathbb{F}_{p^n}/\mathbb{F}_p$ is a finite degree Galois extension. Now if $\varphi^d$ is the identity map on $\mathbb{F}_{p^n}$, then all $p^n$ elements are roots of $\x^{p^d}-\x$, so $n\leq d$. Hence the order of $\varphi\vert_{\mathbb{F}_{p^n}}$ is exactly $n$, and by [Proposition 2](#prop2){: data-lid="isfgj" },

$$\Gal(\mathbb{F}_{p^n}/\mathbb{F}_p)=\langle\varphi\vert_{\mathbb{F}_{p^n}}\rangle\cong\mathbb{Z}/n\mathbb{Z}$$

Here, the last isomorphism sends $\varphi\vert_{\mathbb{F}_{p^n}}$ to $1$.

Next, if $m\mid n$, then $x^{p^m}=x$ implies $x^{p^{n}}=x$, so $\mathbb{F}_{p^m}\subseteq\mathbb{F}_{p^n}$. In particular, $\mathbb{F}_{p^m}$ and $\mathbb{F}_{p^n}$ are always both contained in $\mathbb{F}_{p^{mn}}$. Also, for any $x\in\overline{\mathbb{F}}_p$, if we set $d=[\mathbb{F}_p(x):\mathbb{F}_p]$, then $\mathbb{F}_p(x)$ is a field with $p^d$ elements, and its group of units has order $p^d-1$ ([\[Algebraic Structures\] §Quotient Groups, ⁋Proposition 5](/en/math/algebraic_structures/quotient_groups#prop5){: data-lid="y3626" }), so $x^{p^d-1}=1$ when $x\neq0$. Including the case $x=0$, we always have $x^{p^d}=x$, that is, $x\in\mathbb{F}_{p^d}$. Thus $\overline{\mathbb{F}}_p$ is the union of the $\mathbb{F}_{p^n}$, and applying [§Properties of Galois Groups, ⁋Proposition 5](/en/math/field_theory/properties_of_galois_extensions#prop5){: data-lid="o2da0" } to this family, we see that the map induced by the restrictions

$$\Gamma\cong\varprojlim_n\Gal(\mathbb{F}_{p^n}/\mathbb{F}_p)\cong\varprojlim_n\mathbb{Z}/n\mathbb{Z}$$

is an isomorphism of topological groups. Here the inverse limit on the right is taken with respect to the reduction maps for $m\mid n$, and $\varphi^k$ corresponds to the element whose components are all given by the residue class of $k$.

Now write each natural number $n$ as $n=2^am$ ($m$ odd), and let $c_n\in\mathbb{Z}/n\mathbb{Z}$ be the unique residue class such that $c_n\equiv0\pmod{2^a}$ and $c_n\equiv1\pmod{m}$. If $n'\mid n$ and $n'=2^{a'}m'$, then $a'$ and $m'$ satisfy $a'\leq a$ and $m'\mid m$, so $c_n$ reduces to $c_{n'}$ modulo $n'$, and thus $(c_n)_n$ is an element of the inverse limit above. If it corresponded to some $\varphi^k$, then the components with $n=2^a$ would give $2^a\mid k$ for all $a$, and hence $k=0$. This is impossible, because the component with $n=3$ requires $k\equiv1\pmod{3}$. Therefore $(c_n)_n$ is an element of $\Gamma$ that does not belong to $H$.

Meanwhile, the closure $\overline{H}$ of $H$ is again a subgroup. Since $H\subseteq\overline{H}\subseteq\Gamma$, the field $k(\overline{H})$ lies between $k(\Gamma)=\mathbb{F}_p$ and $k(H)=\mathbb{F}_p$, so $k(\overline{H})=\mathbb{F}_p$. Then applying [Theorem 1](#thm1){: data-lid="i2vxf" } to the closed subgroup $\overline{H}$, we obtain $\overline{H}=g(\mathbb{F}_p)=\Gamma$. That is, $H$ is a subgroup of $\Gamma$ that is dense but not closed.
:::

The second part of the fundamental theorem describes which subextensions the normal subgroups correspond to.

::: Corollary 6
In the setting of [Theorem 1](#thm1){: data-lid="1j2qp" }, a closed subgroup $H\in\SubGrp_{\cl}(\Gamma)$ is a normal subgroup of $\Gal(\mathbb{L}/\mathbb{K})$ if and only if $\mathbb{M}=k(H)$ is a Galois extension of $\mathbb{K}$. In this case, the restriction induces a group isomorphism

$$\Gal(\mathbb{L}/\mathbb{K})/H\cong \Gal(\mathbb{M}/\mathbb{K})$$
:::
::: Proof
We begin with a simple computation. For any closed subgroup $H$ and $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$, an element $x\in \mathbb{L}$ is fixed by every element of $\sigma H\sigma^{-1}$ if and only if $\sigma^{-1}(x)$ is fixed by every element of $H$, so

$$\mathbb{L}^{\sigma H\sigma^{-1}}=\sigma(\mathbb{L}^H)=\sigma(\mathbb{M})\tag{$\ast$}$$

Now assume that $H$ is a normal subgroup. Then by $(\ast)$, we have $\sigma(\mathbb{M})=\mathbb{M}$ for any $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$, so the restriction $\rho:\Gal(\mathbb{L}/\mathbb{K}) \rightarrow \Aut_\mathbb{K}(\mathbb{M})$ is well-defined. If an element $x$ of $\mathbb{M}$ is fixed by every element in the image of $\rho$, then $x$ is fixed by all of $\Gal(\mathbb{L}/\mathbb{K})$, and since $\mathbb{L}/\mathbb{K}$ is Galois, $x\in \mathbb{K}$. In particular, the invariants of the group of all $\mathbb{K}$-automorphisms of $\mathbb{M}$ are contained in $\mathbb{K}$, and thus by the first condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="xt2ts" }, $\mathbb{M}/\mathbb{K}$ is a Galois extension.

Conversely, suppose that $\mathbb{M}/\mathbb{K}$ is a Galois extension. Then in particular $\mathbb{M}/\mathbb{K}$ is quasi-Galois, so by [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="29l4f" }, any $\sigma\in \Gal(\mathbb{L}/\mathbb{K})$ satisfies $\sigma(\mathbb{M})=\mathbb{M}$. Then by $(\ast)$ and the correspondence of [Theorem 1](#thm1){: data-lid="mz7jy" },

$$\sigma H\sigma^{-1}=g\bigl(\sigma(\mathbb{M})\bigr)=g(\mathbb{M})=H$$

so $H$ is a normal subgroup. Here, $\sigma H\sigma^{-1}$ is closed because conjugation is a homeomorphism of a topological group.

Finally, we verify the isomorphism. When $\mathbb{M}/\mathbb{K}$ is Galois, the restriction defined above is a group homomorphism $\rho:\Gal(\mathbb{L}/\mathbb{K}) \rightarrow \Gal(\mathbb{M}/\mathbb{K})$, and its kernel is the set of elements fixing $\mathbb{M}$, that is, $g(\mathbb{M})=g(k(H))=H$. The surjectivity of $\rho$ is proved as in [§Galois Extensions, ⁋Proposition 13](/en/math/field_theory/galois_extension#prop13){: data-lid="6q8iy" }. Any $\tau\in\Gal(\mathbb{M}/\mathbb{K})$ extends to a $\mathbb{K}$-automorphism of $\overline{\mathbb{K}}$ by [§Galois Extensions, ⁋Proposition 1](/en/math/field_theory/galois_extension#prop1){: data-lid="pvj98" }, and since $\mathbb{L}/\mathbb{K}$ is quasi-Galois, restricting this extension to $\mathbb{L}$ yields an element of $\Gal(\mathbb{L}/\mathbb{K})$ that extends $\tau$. Therefore, by the first isomorphism theorem, $\Gal(\mathbb{L}/\mathbb{K})/H\cong\Gal(\mathbb{M}/\mathbb{K})$.
:::

In [Example 4](#ex4){: data-lid="veolq" }, the three subgroups of order $2$ are conjugate to one another and thus not normal. Indeed, the corresponding fields $\mathbb{Q}(\omega^i\alpha)$ each contain only one root of $\x^3-2$, so they do not satisfy the second condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="s82q0" } and are not Galois extensions of $\mathbb{Q}$. As seen in $(\ast)$, they are mapped to one another by elements of $\Gal(\mathbb{L}/\mathbb{Q})$. By contrast, $A_3$ is a normal subgroup, and $\mathbb{Q}(\omega)$, being the splitting field of $\x^2+\x+1$, is a Galois extension of $\mathbb{Q}$. In this case, the isomorphism of [Corollary 6](#cor6){: data-lid="9v49d" } is $S_3/A_3\cong\Gal(\mathbb{Q}(\omega)/\mathbb{Q})$.

## Proof of the Fundamental Theorem

We prove [Theorem 1](#thm1){: data-lid="f394l" } in two steps as follows.

::: Lemma 7
For any subextension $\mathbb{M}\in \Ext(\mathbb{L}/\mathbb{K})$, $\mathbb{L}/\mathbb{M}$ is also a Galois extension. If we view $\mathbb{M}$-automorphisms as $\mathbb{K}$-automorphisms and thereby regard the Galois group $\Gal(\mathbb{L}/\mathbb{M})$ as a subgroup of $\Gal(\mathbb{L}/\mathbb{K})$, then it is a *closed* subgroup of $\Gal(\mathbb{L}/\mathbb{K})$, and therefore $g$ is well-defined.
:::
::: Proof
First, we show that $\mathbb{L}/\mathbb{M}$ is a Galois extension. Since $\mathbb{L}/\mathbb{K}$ is algebraic, $\mathbb{L}/\mathbb{M}$ is also algebraic. For any $x\in \mathbb{L}$, let $f$ be the minimal polynomial of $x$ over $\mathbb{K}$ and $g$ its minimal polynomial over $\mathbb{M}$. Since $f$ also lies in $\mathbb{M}[\x]$ and $f(x)=0$, it is divisible by $g$ ([§Algebraic Extensions, ⁋Theorem 15](/en/math/field_theory/algebraic_extensions#thm15){: data-lid="lq88o" }). Since $\mathbb{L}/\mathbb{K}$ is Galois, by the third condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="uguvc" }, $f$ splits in $\mathbb{L}[\x]$ into a product of distinct linear factors, and hence so does its divisor $g$. That is, $\mathbb{L}/\mathbb{M}$ satisfies the third condition of the same theorem and is therefore a Galois extension.

Now we show that $\Gal(\mathbb{L}/\mathbb{M})$ is closed. As sets, we have

$$\Gal(\mathbb{L}/\mathbb{M})=\left\{\sigma\in \Gal(\mathbb{L}/\mathbb{K})\mid \text{$\sigma(x)=x$ for all $x\in \mathbb{M}$}\right\}=\bigcap_{x\in \mathbb{M}}\left\{\sigma\mid \sigma(x)=x\right\}$$

In the notation for the subbase examined in [§Properties of Galois Groups](/en/math/field_theory/properties_of_galois_extensions){: data-lid="av26d" }, $\{\sigma\mid\sigma(x)=x\}=U_{x,x}\cap\Gal(\mathbb{L}/\mathbb{K})$ is an open set, and its complement is also a union of open sets $U_{x,y}$ ($y\neq x$), so all of these sets are clopen. Therefore, $\Gal(\mathbb{L}/\mathbb{M})$ is an intersection of closed sets and thus closed, and it is clearly a subgroup.
:::

The following result, commonly known as *Artin's lemma*, provides the key counting argument in the proof of [Theorem 1](#thm1){: data-lid="ibf23" }.

::: Lemma 8 (Artin)
Let $\mathbb{N}$ be a field and $H$ a finite group of automorphisms of $\mathbb{N}$. If we denote the field of invariants of $H$ by $\mathbb{N}^H$, then $[\mathbb{N}:\mathbb{N}^H]\leq \lvert H\rvert$.
:::
::: Proof
Let $\lvert H\rvert=m$ and write $H=\{\sigma_1,\ldots,\sigma_m\}$, where $\sigma_1=\id_\mathbb{N}$. Suppose, to the contrary, that there exist elements $x_1,\ldots,x_{m+1}\in \mathbb{N}$ that are linearly independent over $\mathbb{N}^H$.

Consider the system of homogeneous linear equations

$$\sum_{j=1}^{m+1}\sigma_i(x_j)c_j=0,\qquad i=1,\ldots,m$$

over $\mathbb{N}$ in the unknowns $c_1,\ldots,c_{m+1}$. Since this system has $m$ equations and $m+1$ unknowns, it has a nontrivial solution. Indeed, otherwise the linear map $\mathbb{N}^{m+1} \rightarrow \mathbb{N}^m$ defined by $(c_j)\mapsto \bigl(\sum_j \sigma_i(x_j)c_j\bigr)_i$ would be injective, and the image of the standard basis of $\mathbb{N}^{m+1}$ would consist of $m+1$ linearly independent elements of $\mathbb{N}^m$. Since there exists a basis of $\mathbb{N}^m$ containing these ([\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Proposition 5](/en/math/linear_algebra/dimension#prop5){: data-lid="xavry" }), $\mathbb{N}^m$ would have a basis of size at least $m+1$, which contradicts [\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Theorem 1](/en/math/linear_algebra/dimension#thm1){: data-lid="1pbei" }.

Now, among the nontrivial solutions, choose a solution $(c_1,\ldots,c_{m+1})$ with the fewest nonzero components, and rearrange the indices so that $c_1,\ldots,c_r\neq 0$ and $c_{r+1}=\cdots=c_{m+1}=0$. Multiplying the entire solution by $c_r^{-1}$, we may normalize so that $c_r=1$. Note that $r\geq 2$, because if $r=1$, the equation corresponding to $\sigma_1=\id_\mathbb{N}$ becomes $x_1c_1=0$, which implies $c_1=0$.

Applying any $\tau\in H$ to each equation, we obtain

$$\sum_{j=1}^{m+1}(\tau\sigma_i)(x_j)\tau(c_j)=0,\qquad i=1,\ldots,m$$

As $i$ ranges from $1$ to $m$, the elements $\tau\sigma_i$ run through exactly the elements of $H$, so $(\tau(c_j))_j$ is also a solution to the same system. Hence $(c_j-\tau(c_j))_j$ is a solution as well. Its $r$-th component is $c_r-\tau(1)=1-1=0$, and its components from the $r+1$-th onward are all $0$, so it has fewer than $r$ nonzero components. By the minimality of $(c_j)$, it must be the trivial solution; that is, $\tau(c_j)=c_j$ for all $j$ and all $\tau\in H$. In other words, $c_j\in \mathbb{N}^H$.

Then the equation $\sum_{j}x_jc_j=0$ corresponding to $\sigma_1=\id_\mathbb{N}$ is a nontrivial linear relation among $x_1,\ldots,x_{m+1}$ over $\mathbb{N}^H$, contradicting the assumption that they are linearly independent over $\mathbb{N}^H$.
:::

We can now prove [Theorem 1](#thm1){: data-lid="0iwkh" }.

::: Proof (Theorem 1)
By [Lemma 7](#lem7){: data-lid="6uu3v" }, $g$ is well-defined. As for $k$, every element of $G$ fixes $\mathbb{K}$, so the field of invariants $k(G)$ is a subfield of $\mathbb{L}$ containing $\mathbb{K}$, that is, an element of $\Ext(\mathbb{L}/\mathbb{K})$.

First, we show that $k\circ g=\id_{\Ext(\mathbb{L}/\mathbb{K})}$. For any $\mathbb{M}\in\Ext(\mathbb{L}/\mathbb{K})$, by [Lemma 7](#lem7){: data-lid="pk9im" }, $\mathbb{L}/\mathbb{M}$ is a Galois extension, and therefore by the first condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="dmzua" }, every $\Gal(\mathbb{L}/\mathbb{M})$-invariant element lies in $\mathbb{M}$. Conversely, the elements of $\mathbb{M}$ are clearly fixed by $\Gal(\mathbb{L}/\mathbb{M})$, so $k(g(\mathbb{M}))=\mathbb{M}$.

It remains to show that $g\circ k=\id_{\SubGrp_{\cl}(\Gamma)}$. For a closed subgroup $G\in\SubGrp_{\cl}(\Gamma)$, let $\mathbb{M}=k(G)$ and set $G'=g(\mathbb{M})=\Gal(\mathbb{L}/\mathbb{M})$. By definition, the elements of $G$ fix $\mathbb{M}$, so $G\subseteq G'$. We claim that $G$ is dense in $G'$.

To this end, let $\sigma\in G'$ be arbitrary, and let $U_{\mathbb{M}_0}(\sigma)$ be a basic neighborhood of $\sigma$ in $\Gal(\mathbb{L}/\mathbb{K})$, where $\mathbb{M}_0$ is a finite subextension of $\mathbb{L}/\mathbb{K}$. Then $\mathbb{M}(\mathbb{M}_0)$ is a finite degree extension of $\mathbb{M}$, so applying [§Galois Extensions, ⁋Proposition 11](/en/math/field_theory/galois_extension#prop11){: data-lid="4k62c" } to the Galois extension $\mathbb{L}/\mathbb{M}$, we obtain a finite degree Galois subextension $\mathbb{N}/\mathbb{M}$ containing $\mathbb{M}(\mathbb{M}_0)$.

Since $\mathbb{N}/\mathbb{M}$ is quasi-Galois, by [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="8c3iv" }, any $\tau\in \Gal(\mathbb{L}/\mathbb{M})$ maps $\mathbb{N}$ to $\mathbb{N}$, and thus the restriction homomorphism

$$\rho:\Gal(\mathbb{L}/\mathbb{M}) \rightarrow \Gal(\mathbb{N}/\mathbb{M});\qquad \tau\mapsto \tau\vert_\mathbb{N}$$

is well-defined. If we set $H=\rho(G)$, then $H$ is a finite group of automorphisms of $\mathbb{N}$. Let us compute $\mathbb{N}^H$. An element $x\in \mathbb{N}$ is fixed by every element of $H$ if and only if it is fixed by every element of $G$, that is, if and only if $x\in k(G)=\mathbb{M}$. Hence $\mathbb{N}^H=\mathbb{M}$, and by [Lemma 8](#lem8){: data-lid="67mj0" },

$$[\mathbb{N}:\mathbb{M}]\leq \lvert H\rvert$$

Meanwhile, since $\mathbb{N}/\mathbb{M}$ is a finite degree Galois extension, by [Proposition 2](#prop2){: data-lid="wl6nh" } we have $\lvert\Gal(\mathbb{N}/\mathbb{M})\rvert=[\mathbb{N}:\mathbb{M}]$. Therefore,

$$\lvert H\rvert\leq \lvert\Gal(\mathbb{N}/\mathbb{M})\rvert=[\mathbb{N}:\mathbb{M}]\leq \lvert H\rvert$$

so the two sides of the inclusion $H\subseteq \Gal(\mathbb{N}/\mathbb{M})$ are finite sets of the same size, and therefore $H=\Gal(\mathbb{N}/\mathbb{M})$.

In particular, since $\sigma\vert_\mathbb{N}\in \Gal(\mathbb{N}/\mathbb{M})=\rho(G)$, there exists $\tau\in G$ such that $\tau\vert_\mathbb{N}=\sigma\vert_\mathbb{N}$. Since $\mathbb{M}_0\subseteq \mathbb{N}$, we have $\tau\in U_{\mathbb{M}_0}(\sigma)$; that is, every basic neighborhood of $\sigma$ meets $G$. Therefore $G$ is dense in $G'$, and since $G$ is closed by assumption, $G=G'$.
:::

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.

---
