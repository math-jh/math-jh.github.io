---
title: "Fundamental Theorem of Galois Theory"
description: "This post proves the Fundamental Theorem of Galois Theory and discusses the correspondence between subextensions of a Galois extension and closed subgroups of the Galois group."
excerpt: "Galois correspondence between subgroups and intermediate fields"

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

We now finally prove the fundamental theorem of Galois theory. We begin by stating it and examining its consequences before proceeding to the proof.

::: Theorem 1
For a field $\mathbb{K}$, consider a Galois extension $\mathbb{L}/\mathbb{K}$ and its Galois group $\Gamma=\Gal(\mathbb{L}/\mathbb{K})$. Let $\Ext(\mathbb{L}/\mathbb{K})$ be the collection of subextensions of $\mathbb{L}$, and let $\SubGrp_{\cl}(\Gamma)$ be the collection of closed subgroups of $\Gamma$. Then the two functions between $\Ext(\mathbb{L}/\mathbb{K})$ and $\SubGrp_{\cl}(\Gamma)$,

$$k:\SubGrp_{\cl}(\Gamma)\rightarrow\Ext(\mathbb{L}/\mathbb{K});\qquad G\mapsto k(G)\text{ the field of invariants of $G$}$$

and 

$$g:\Ext(\mathbb{L}/\mathbb{K})\rightarrow\SubGrp_{\cl}(\Gamma);\qquad \mathbb{M}\mapsto g(\mathbb{M})\text{ the group of $\mathbb{M}$-automorphisms of $\mathbb{L}$}$$

are inverses of each other. 
:::

In general, if $\mathbb{L}/\mathbb{K}$ is an infinite degree Galois extension, the condition of being a *closed* subgroup in the theorem above is an essential statement; however, if $\mathbb{L}/\mathbb{K}$ is a finite degree Galois extension, then as seen in [§Properties of Galois Groups, ⁋Example 1](/en/math/field_theory/properties_of_galois_extensions#ex1){: data-lid="783wh" }, $\Gal(\mathbb{L}/\mathbb{K})$ is a discrete space, and therefore every subgroup is closed, so in this case [Theorem 1](#thm1){: data-lid="qf340" } recovers the classical fundamental theorem of Galois theory as a correspondence between subextensions and subgroups.

::: Proposition 2
For a finite degree Galois extension $\mathbb{L}/\mathbb{K}$, we have $\lvert\Gal(\mathbb{L}/\mathbb{K})\rvert=[\mathbb{L}:\mathbb{K}]$.
:::
::: Proof
Our claim is that the set of automorphisms of $\mathbb{L}$ over $\mathbb{K}$ is in one-to-one correspondence precisely with the homomorphisms from $\mathbb{L}$ to $\overline{\mathbb{K}}$ over $\mathbb{K}$. First, given an automorphism of $\mathbb{L}$ over $\mathbb{K}$, composing it with the inclusion from $\mathbb{L}$ into $\overline{\mathbb{K}}$ gives a $\mathbb{K}$-homomorphism $\mathbb{L} \rightarrow \overline{\mathbb{K}}$. Conversely, if a $\mathbb{K}$-homomorphism $u:\mathbb{L} \rightarrow \overline{\mathbb{K}}$ is given, then since $\mathbb{L}/\mathbb{K}$ is quasi-Galois, by the fourth condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="j9pb9" }, the image of $u$ is contained in $\mathbb{L}$, and thus $u$ can be viewed as an endomorphism of $\mathbb{L}$ over $\mathbb{K}$. A field homomorphism is always injective, and since $\mathbb{L}/\mathbb{K}$ is of finite degree, an injective $\mathbb{K}$-linear endomorphism is surjective ([\[Linear Algebra\] §Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="5jt6m" }). That is, $u$ is an automorphism of $\mathbb{L}$ over $\mathbb{K}$, and one can easily verify that these correspondences are inverses of each other.

Therefore, $\lvert\Gal(\mathbb{L}/\mathbb{K})\rvert$ is the number of homomorphisms from $\mathbb{L}$ into $\overline{\mathbb{K}}$ over $\mathbb{K}$, that is, the separable degree $[\mathbb{L}:\mathbb{K}]_s$ ([§Étale Algebras, ⁋Definition 10](/en/math/field_theory/etale_algebras#def10){: data-lid="yjvac" }). Now, since $\mathbb{L}/\mathbb{K}$ is a finite degree separable extension, it is an étale algebra ([§Separable Extensions, ⁋Definition 8](/en/math/field_theory/separable_extensions#def8){: data-lid="yy5hh" }), and thus by [§Étale Algebras, ⁋Proposition 13](/en/math/field_theory/etale_algebras#prop13){: data-lid="13txm" }, this value equals $[\mathbb{L}:\mathbb{K}]$.
:::

We now examine concrete applications of [Theorem 1](#thm1){: data-lid="17xxd" }. First, we consider the following simplest example.

::: Example 3
Let $\mathbb{L}=\mathbb{Q}(\sqrt{2},\sqrt{3})$. Since this is the splitting field of the polynomial $(\x^2-2)(\x^2-3)\in\mathbb{Q}[\x]$, it is quasi-Galois by the last condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="s26b8" }. On the other hand, since every algebraic extension of $\mathbb{Q}$ is separable by [§Fields, ⁋Proposition 18](/en/math/field_theory/fields#prop18){: data-lid="qmp2i" } ([§Separable Extensions, ⁋Proposition 9](/en/math/field_theory/separable_extensions#prop9){: data-lid="9uh6x" }), $\mathbb{L}/\mathbb{Q}$ is a Galois extension by the second condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="jzhrk" }.

First, $\sqrt{3}\not\in\mathbb{Q}(\sqrt{2})$. Indeed, if $\sqrt{3}=a+b\sqrt{2}$, squaring both sides yields $3=a^2+2b^2+2ab\sqrt{2}$; since $\sqrt{2}$ is not rational, we must have $ab=0$, and $b=0$ implies that $\sqrt{3}$ is rational, while $a=0$ implies that $\sqrt{3/2}$ is rational, both of which are contradictions. Therefore, $\mathbb{L}/\mathbb{Q}$ has $\mathbb{Q}(\sqrt{2})$ as an intermediate field, so $[\mathbb{L}:\mathbb{Q}]=[\mathbb{L}:\mathbb{Q}(\sqrt{2})][\mathbb{Q}(\sqrt{2}):\mathbb{Q}]=4$, and by [Proposition 2](#prop2){: data-lid="cz291" }, $\lvert\Gal(\mathbb{L}/\mathbb{Q})\rvert=4$.

Meanwhile, since $\mathbb{L}$ is generated by the roots of $f=(\x^2-2)(\x^2-3)$, by the discussion following [§Galois Extensions, ⁋Definition 12](/en/math/field_theory/galois_extension#def12){: data-lid="3nix9" }, we obtain an injective homomorphism given by permutations of these roots

$$\Gal(\mathbb{L}/\mathbb{Q})\rightarrow S_4$$

and its image is contained in the product of the symmetric groups of the solution sets of the irreducible factors of $f$, namely $\x^2-2$ and $x^2-3$, given by $\{\pm\sqrt{2}\}$ and $\{\pm\sqrt{3}\}$. That is, this image lies in $S_2\times S_2\subset S_4$, and counting the number of elements shows that this is an isomorphism.

Specifically, since the three non-identity elements in $S_2\times S_2$ all have order $2$, the only non-trivial proper subgroups are the three generated by each of them; on the $\Gal(\mathbb{L}/\mathbb{Q})$ side, these are the subgroups generated respectively by the automorphism changing only the sign of $\sqrt{3}$, namely $\sigma$, the automorphism changing only the sign of $\sqrt{2}$, namely $\tau$, and $\sigma\tau$. From the tower $\mathbb{L}/\mathbb{Q}(\sqrt{2})/\mathbb{Q}$ above, $\{1,\sqrt{2},\sqrt{3},\sqrt{6}\}$ is a basis of $\mathbb{L}$ over $\mathbb{Q}$, so for $x=a+b\sqrt{2}+c\sqrt{3}+d\sqrt{6}$ we obtain

$$\sigma(x)=a+b\sqrt{2}-c\sqrt{3}-d\sqrt{6},\qquad \tau(x)=a-b\sqrt{2}+c\sqrt{3}-d\sqrt{6},\qquad \sigma\tau(x)=a-b\sqrt{2}-c\sqrt{3}+d\sqrt{6}$$

and thus the fixed fields of the three subgroups are $\mathbb{Q}(\sqrt{2})$, $\mathbb{Q}(\sqrt{3})$, and $\mathbb{Q}(\sqrt{6})$, respectively. By [Theorem 1](#thm1){: data-lid="3af04" }, these are all the non-trivial subextensions of $\mathbb{L}$.
:::

In the previous example, the Galois group was abelian, so every subgroup was normal. The following is the smallest example where this is not the case.

::: Example 4
First, let $\alpha=\sqrt[3]{2}$, $\omega=e^{2\pi i/3}$, and let $\mathbb{L}=\mathbb{Q}(\alpha,\omega)$. Then $\alpha$ is a root of $\x^3-2$ and $\omega$ is a root of $\x^2+\x+1$. Also, if we only adjoin $\alpha$, $\mathbb{Q}(\alpha)$ *cannot* be a splitting field of $\x^3-2$, but if we adjoin $\omega$ as well, since the three roots of $\x^3-2$ are $\alpha$, $\omega\alpha$, and $\omega^2\alpha$, $\mathbb{L}=\mathbb{Q}(\alpha,\omega)$ becomes a splitting field of $\x^3-2$. Furthermore, for the same reason as in the previous example, $\mathbb{L}/\mathbb{Q}$ is a Galois extension. 

Since $\x^3-2$ is a cubic polynomial with no rational roots, it is irreducible over $\mathbb{Q}$, and thus $[\mathbb{Q}(\alpha):\mathbb{Q}]=3$; since $\mathbb{Q}(\alpha)$ is contained in $\mathbb{R}$ and does not contain $\omega$, over $\mathbb{Q}(\alpha)$ the minimal polynomial of $\omega$ is $\x^2+\x+1$. That is, $[\mathbb{L}:\mathbb{Q}]=6$, and by [Proposition 2](#prop2){: data-lid="xdmhx" }, $\lvert\Gal(\mathbb{L}/\mathbb{Q})\rvert=6$. On the other hand, since $\omega=(\omega\alpha)/\alpha$, $\mathbb{L}$ is generated precisely by the roots of $\x^3-2$, and hence, as in the discussion following [§Galois Extensions, ⁋Definition 12](/en/math/field_theory/galois_extension#def12){: data-lid="xiunx" }, we obtain an injective homomorphism $\Gal(\mathbb{L}/\mathbb{Q})\rightarrow S_3$ given by permutations of the roots. Since both sides have six elements, this is an isomorphism.

Earlier, in [Example 3](#ex3){: data-lid="nuapy" }, the way elements of $\Gal(\mathbb{L}/\mathbb{Q})$ act on the set of roots was fairly obvious, but the action in this example is slightly more complicated. To see the concrete situation, let us examine what the elements of $S_3$ do to the three roots under this isomorphism. An element of order $3$ permutes the three roots cyclically; for instance,

$$\alpha\mapsto\omega\alpha\mapsto\omega^2\alpha\mapsto\alpha$$

for $\sigma$ cycling them in this way, we have

$$\sigma(\omega)=\frac{\sigma(\omega\alpha)}{\sigma(\alpha)}=\frac{\omega^2\alpha}{(\omega\alpha)}=\omega$$

so $\sigma$ fixes $\omega$. On the other hand, an element of order $2$ swaps two roots and fixes the remaining one; for example, the automorphism given by complex conjugation fixes the real number $\alpha$ and swaps $\omega\alpha$ and $\omega^2\alpha$. Therefore, the nontrivial proper subgroups of $S_3$ consist of one subgroup formed by elements of order $3$, $A_3$, and, for each $i$, the subgroup fixing $\omega^i\alpha$, giving three subgroups of order $2$, which agrees with the structure of $S_3$ that we already know.

The assertion of [Theorem 1](#thm1){: data-lid="q4jwg" } is that these four subgroups correspond to all nontrivial subextensions of $\mathbb{L}$. For each subgroup $H$, $\mathbb{L}/k(H)$ is a Galois extension and its Galois group is $H$ ([Lemma 7](#lem7){: data-lid="myd7x" }), so by [Proposition 2](#prop2){: data-lid="mun85" } we have $[\mathbb{L}:k(H)]=\lvert H\rvert$, and thus to $A_3$ corresponds a subextension of degree $2$, and to the remaining three correspond subextensions of degree $3$.

Furthermore, from the fixed elements identified above, we can determine concretely what extensions these are. Since the elements of $A_3$ fix $\omega$, $k(A_3)$ contains $\mathbb{Q}(\omega)$, and since the minimal polynomial of $\omega$ is $\x^2+\x+1$, both have degree $2$ over $\mathbb{Q}$, and therefore they are equal. Similarly, for the subgroup fixing $\omega^i\alpha$ of order $2$, the fixed field contains $\mathbb{Q}(\omega^i\alpha)$, and since $\omega^i\alpha$ is a root of the irreducible polynomial $\x^3-2$, both have degree $3$, and thus they are equal as well.

On the other hand, a field containing two distinct roots of $\x^3-2$ contains their ratio, which is $\omega$ or $\omega^2$, and hence contains $\omega$ either way, becoming all of $\mathbb{L}$. Therefore, the three fields of degree $3$ obtained above, $\mathbb{Q}(\omega^i\alpha)$, are distinct and each contains only one root of $\x^3-2$.

{% diagram Math/Field_Theory/Fundamental_Theorem_of_Galois_Theory-1.svg width="21.82em" alt="The subextensions of Q(∛2, ω) and the corresponding subgroups of S_3" %}
:::

Now, let us examine an example showing why the closed condition appearing in the statement of [Theorem 1](#thm1){: data-lid="tkhm2" } is necessary. When the Galois group is infinite, not all subgroups, but only the closed ones among them correspond to subextensions.

::: Example 5
Fix a prime $p$ and consider, for $\mathbb{F}_p$, its algebraic closure $\overline{\mathbb{F}_p}$. Since $\mathbb{F}_p$ is a finite set, it is perfect ([§Fields, ⁋Proposition 18](/en/math/field_theory/fields#prop18){: data-lid="3hsyh" }), and hence all its algebraic extensions are separable ([§Separable Extensions, ⁋Proposition 9](/en/math/field_theory/separable_extensions#prop9){: data-lid="c715h" }). Meanwhile, $\overline{\mathbb{F}}_p$ is the splitting field of all non-constant polynomials in $\mathbb{F}_p[\x]$, so by the fifth condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="treaq" }, it is quasi-Galois; that is, $\overline{\mathbb{F}}_p/\mathbb{F}_p$ is a Galois extension. Let us denote its Galois group by $\Gamma$.

Since $\overline{\mathbb{F}}_p$ is also perfect ([§Separable Degree, ⁋Corollary 3](/en/math/field_theory/separable_degree#cor3){: data-lid="w8jxe" }), the Frobenius endomorphism $\varphi:x\mapsto x^p$ is an automorphism of $\overline{\mathbb{F}}_p$, and since the elements of $\mathbb{F}_p$ are roots of $\x^p-\x$, we have $\varphi\in\Gamma$. Conversely, $\varphi(x)=x$ means that $x$ is a root of $\x^p-\x$, but this polynomial has at most $p$ roots, and in $\mathbb{F}_p$, all $p$ elements are already roots. Therefore, for the subgroup generated by $\varphi$, denoted $H$,

$$k(H)=\mathbb{F}_p=k(\Gamma)$$

holds. Thus, as long as $H\neq\Gamma$, the map $k$ is not injective on the set of all subgroups.

To verify this, for each $n\geq1$, let the set of roots of $\x^{p^n}-\x$ in $\overline{\mathbb{F}}_p$ be $\mathbb{F}_{p^n}$. Since this is the collection of elements fixed by $\varphi^n$, it is a subfield, and because the derivative of $\x^{p^n}-\x$ is $-1$, it has no multiple roots ([\[Ring Theory\] §Polynomial Rings, ⁋Proposition 11](/en/math/ring_theory/polynomial_rings#prop11){: data-lid="28gpj" }), so it has exactly $p^n$ elements. Then $\mathbb{F}_{p^n}$, as an $\mathbb{F}_p$-vector space, has dimension $n$, so $[\mathbb{F}_{p^n}:\mathbb{F}_p]=n$; since it is the splitting field of $\x^{p^n}-\x$, it is quasi-Galois, and as seen above, it is separable, so $\mathbb{F}_{p^n}/\mathbb{F}_p$ is a finite degree Galois extension. On the other hand, if $\varphi^d$ is the identity map on $\mathbb{F}_{p^n}$, then all $p^n$ elements are roots of $\x^{p^d}-\x$, so $n\leq d$. Hence the order of $\varphi\vert_{\mathbb{F}_{p^n}}$ is exactly $n$, and by [Proposition 2](#prop2){: data-lid="isfgj" },

$$\Gal(\mathbb{F}_{p^n}/\mathbb{F}_p)=\langle\varphi\vert_{\mathbb{F}_{p^n}}\rangle\cong\mathbb{Z}/n\mathbb{Z}$$

holds. Here, the last isomorphism sends $\varphi\vert_{\mathbb{F}_{p^n}}$ to $1$.

Now, when $m\mid n$, since $x^{p^m}=x$ implies $x^{p^{n}}=x$, we have $\mathbb{F}_{p^m}\subseteq\mathbb{F}_{p^n}$, and in particular $\mathbb{F}_{p^m}$ and $\mathbb{F}_{p^n}$ are always both contained in $\mathbb{F}_{p^{mn}}$. Also, for any $x\in\overline{\mathbb{F}}_p$, if we set $d=[\mathbb{F}_p(x):\mathbb{F}_p]$, then $\mathbb{F}_p(x)$ is a field with $p^d$ elements, and since the order of its group of units is $p^d-1$ ([\[Algebraic Structures\] §Quotient Groups, ⁋Proposition 5](/en/math/algebraic_structures/quotient_groups#prop5){: data-lid="y3626" }), when $x\neq0$, we have $x^{p^d-1}=1$. Combined with the case $x=0$, we always have $x^{p^d}=x$, that is, $x\in\mathbb{F}_{p^d}$. Thus $\overline{\mathbb{F}}_p$ is the union of the $\mathbb{F}_{p^n}$, and applying [§Properties of Galois Groups, ⁋Proposition 5](/en/math/field_theory/properties_of_galois_extensions#prop5){: data-lid="o2da0" } to this family, the map induced by the restrictions

$$\Gamma\cong\varprojlim_n\Gal(\mathbb{F}_{p^n}/\mathbb{F}_p)\cong\varprojlim_n\mathbb{Z}/n\mathbb{Z}$$

is an isomorphism of topological groups. Here the inverse limit on the right is with respect to the reduction maps for $m\mid n$, and $\varphi^k$ corresponds to the element given in each component by the residue class of $k$.

Now write each natural number $n$ as $n=2^am$ ($m$ odd), and let $c_n\in\mathbb{Z}/n\mathbb{Z}$ be the unique residue class such that $c_n\equiv0\pmod{2^a}$ and $c_n\equiv1\pmod{m}$. If $n'\mid n$, then for $n'=2^{a'}m'$, $a'$ and $m'$ satisfy $a'\leq a$ and $m'\mid m$ respectively, so the remainder of $c_n$ divided by $n'$ is $c_{n'}$, and thus $(c_n)_n$ is an element of the inverse limit above. If this corresponded to some $\varphi^k$, then from the components with $n=2^a$, for all $a$ we would have $2^a\mid k$, so $k=0$, but the component with $n=3$ requires $k\equiv1\pmod{3}$, which is impossible. That is, $(c_n)_n$, not belonging to $H$, is an element of $\Gamma$.

Meanwhile, the closure of $H$, $\overline{H}$, is again a subgroup, and from $H\subseteq\overline{H}\subseteq\Gamma$, since $k(\overline{H})$ lies between $k(\Gamma)=\mathbb{F}_p$ and $k(H)=\mathbb{F}_p$, we have $k(\overline{H})=\mathbb{F}_p$. Then applying [Theorem 1](#thm1){: data-lid="i2vxf" } to the closed subgroup $\overline{H}$, we obtain $\overline{H}=g(\mathbb{F}_p)=\Gamma$. That is, $H$ is a dense but not closed subgroup of $\Gamma$.
:::

The second part of the fundamental theorem tells us what normal subgroups correspond to under this correspondence.

::: Corollary 6
In the setting of [Theorem 1](#thm1){: data-lid="1j2qp" }, a closed subgroup $H\in\SubGrp_{\cl}(\Gamma)$ is a normal subgroup of $\Gal(\mathbb{L}/\mathbb{K})$ if and only if $\mathbb{M}=k(H)$ is a Galois extension of $\mathbb{K}$. In this case, the restriction induces a group isomorphism

$$\Gal(\mathbb{L}/\mathbb{K})/H\cong \Gal(\mathbb{M}/\mathbb{K})$$
:::
::: Proof
We begin with a simple computation. For any closed subgroup $H$ and $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$, an element $x\in \mathbb{L}$ is fixed by every element of $\sigma H\sigma^{-1}$ if and only if $\sigma^{-1}(x)$ is fixed by every element of $H$, so

$$\mathbb{L}^{\sigma H\sigma^{-1}}=\sigma(\mathbb{L}^H)=\sigma(\mathbb{M})\tag{$\ast$}$$

holds.

Now assume that $H$ is a normal subgroup. Then by $(\ast)$, for any $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$ we have $\sigma(\mathbb{M})=\mathbb{M}$, so the restriction $\rho:\Gal(\mathbb{L}/\mathbb{K}) \rightarrow \Aut_\mathbb{K}(\mathbb{M})$ is well-defined. If an element of $\mathbb{M}$, $x$, is fixed by every element in the image of $\rho$, then $x$ is fixed by all of $\Gal(\mathbb{L}/\mathbb{K})$, and since $\mathbb{L}/\mathbb{K}$ is Galois, $x\in \mathbb{K}$. In particular, the invariants of the group of all automorphisms of $\mathbb{M}$ over $\mathbb{K}$ are contained in $\mathbb{K}$, and thus by the first condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="xt2ts" }, $\mathbb{M}/\mathbb{K}$ is a Galois extension.

Conversely, suppose that $\mathbb{M}/\mathbb{K}$ is a Galois extension. Then in particular $\mathbb{M}/\mathbb{K}$ is quasi-Galois, so by [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="29l4f" }, any $\sigma\in \Gal(\mathbb{L}/\mathbb{K})$ satisfies $\sigma(\mathbb{M})=\mathbb{M}$. Then by $(\ast)$ and the correspondence of [Theorem 1](#thm1){: data-lid="mz7jy" },

$$\sigma H\sigma^{-1}=g\bigl(\sigma(\mathbb{M})\bigr)=g(\mathbb{M})=H$$

holds, so $H$ is a normal subgroup. Here, $\sigma H\sigma^{-1}$ is closed because conjugation is a homeomorphism of a topological group.

Finally, we verify the isomorphism. When $\mathbb{M}/\mathbb{K}$ is Galois, the restriction defined above is a group homomorphism $\rho:\Gal(\mathbb{L}/\mathbb{K}) \rightarrow \Gal(\mathbb{M}/\mathbb{K})$, and its kernel is the set of elements fixing $\mathbb{M}$, that is, $g(\mathbb{M})=g(k(H))=H$. Meanwhile, the fact that $\rho$ is surjective is as in [§Galois Extensions, ⁋Proposition 13](/en/math/field_theory/galois_extension#prop13){: data-lid="6q8iy" }. This is because any $\tau\in\Gal(\mathbb{M}/\mathbb{K})$ extends to an automorphism of $\overline{\mathbb{K}}$ over $\mathbb{K}$ by [§Galois Extensions, ⁋Proposition 1](/en/math/field_theory/galois_extension#prop1){: data-lid="pvj98" }, and since $\mathbb{L}/\mathbb{K}$ is quasi-Galois, restricting this extension to $\mathbb{L}$ yields an extension of $\tau$ in $\Gal(\mathbb{L}/\mathbb{K})$. Therefore, by the first isomorphism theorem, $\Gal(\mathbb{L}/\mathbb{K})/H\cong\Gal(\mathbb{M}/\mathbb{K})$.
:::

In [Example 4](#ex4){: data-lid="veolq" }, the three subgroups of order $2$ are conjugate to each other and thus not normal, and indeed the corresponding $\mathbb{Q}(\omega^i\alpha)$ each contain only one root of $\x^3-2$, so they do not satisfy the second condition of [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="s82q0" } and are not Galois extensions of $\mathbb{Q}$. As seen in $(\ast)$, they are mapped to one another by elements of $\Gal(\mathbb{L}/\mathbb{Q})$. On the other hand, $A_3$ is a normal subgroup, and $\mathbb{Q}(\omega)$, as the splitting field of $\x^2+\x+1$, is a Galois extension of $\mathbb{Q}$; in this case, the isomorphism of [Corollary 6](#cor6){: data-lid="9v49d" } is $S_3/A_3\cong\Gal(\mathbb{Q}(\omega)/\mathbb{Q})$.

## Proof of the Fundamental Theorem

We prove [Theorem 1](#thm1){: data-lid="f394l" } in two steps as follows.

::: Lemma 7
For any subextension $\mathbb{M}\in \Ext(\mathbb{L}/\mathbb{K})$, $\mathbb{L}/\mathbb{M}$ is also a Galois extension. Here, if we view an $\mathbb{M}$-automorphism as a $\mathbb{K}$-automorphism and regard the Galois group $\Gal(\mathbb{L}/\mathbb{M})$ as a subgroup of $\Gal(\mathbb{L}/\mathbb{K})$, this is a *closed* subgroup of $\Gal(\mathbb{L}/\mathbb{K})$, and therefore $g$ is well-defined.
:::
::: Proof
First, we show that $\mathbb{L}/\mathbb{M}$ is a Galois extension. Since $\mathbb{L}/\mathbb{K}$ is algebraic, $\mathbb{L}/\mathbb{M}$ is also algebraic. For any $x\in \mathbb{L}$, let the minimal polynomial of $x$ over $\mathbb{K}$ be $f$, and its minimal polynomial over $\mathbb{M}$ be $g$. Since $f$ is also an element of $\mathbb{M}[\x]$ and $f(x)=0$, $g$ divides $f$ ([§Algebraic Extensions, ⁋Theorem 15](/en/math/field_theory/algebraic_extensions#thm15){: data-lid="lq88o" }). However, since $\mathbb{L}/\mathbb{K}$ is Galois, by the third condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="uguvc" }, $f$ splits in $\mathbb{L}[\x]$ into a product of distinct linear factors, and hence so does its divisor $g$. That is, $\mathbb{L}/\mathbb{M}$ satisfies the third condition of the same theorem and is therefore a Galois extension.

Now we show that $\Gal(\mathbb{L}/\mathbb{M})$ is closed. As a set,

$$\Gal(\mathbb{L}/\mathbb{M})=\left\{\sigma\in \Gal(\mathbb{L}/\mathbb{K})\mid \text{$\sigma(x)=x$ for all $x\in \mathbb{M}$}\right\}=\bigcap_{x\in \mathbb{M}}\left\{\sigma\mid \sigma(x)=x\right\}$$

holds. However, in the notation for the subbase examined in [§Properties of Galois Groups](/en/math/field_theory/properties_of_galois_extensions){: data-lid="av26d" }, $\{\sigma\mid\sigma(x)=x\}=U_{x,x}\cap\Gal(\mathbb{L}/\mathbb{K})$ is an open set, and since its complement is also a union of the open sets $U_{x,y}$ ($y\neq x$), these are all clopen. Therefore, $\Gal(\mathbb{L}/\mathbb{M})$ is an intersection of closed sets and thus closed, and it is clear that it is a subgroup.
:::

The following lemma is commonly known as *Artin's lemma*, and provides the key counting argument in the proof of [Theorem 1](#thm1){: data-lid="ibf23" }.

::: Lemma 8 (Artin)
Let a field $\mathbb{N}$ and a finite group of automorphisms of $\mathbb{N}$, denoted $H$, be given. If we denote the field of invariants of $H$ by $\mathbb{N}^H$, then $[\mathbb{N}:\mathbb{N}^H]\leq \lvert H\rvert$ holds.
:::
::: Proof
Let $\lvert H\rvert=m$ and write $H=\{\sigma_1,\ldots,\sigma_m\}$, where $\sigma_1=\id_\mathbb{N}$. Suppose, to the contrary, that over $\mathbb{N}^H$ there exist linearly independent elements $x_1,\ldots,x_{m+1}\in \mathbb{N}$.

Consider the following system of homogeneous linear equations

$$\sum_{j=1}^{m+1}\sigma_i(x_j)c_j=0,\qquad i=1,\ldots,m$$

over $\mathbb{N}$ in the unknowns $c_1,\ldots,c_{m+1}$. Since this system has $m$ equations and $m+1$ unknowns, it has a non-trivial solution. Indeed, otherwise, the assignment $(c_j)\mapsto \bigl(\sum_j \sigma_i(x_j)c_j\bigr)_i$ defines a linear map $\mathbb{N}^{m+1} \rightarrow \mathbb{N}^m$ that is injective, and then the image of the standard basis of $\mathbb{N}^{m+1}$ consists, in $\mathbb{N}^m$, of $m+1$ linearly independent elements. Since there exists a basis of $\mathbb{N}^m$ containing these ([\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Proposition 5](/en/math/linear_algebra/dimension#prop5){: data-lid="xavry" }), $\mathbb{N}^m$ would have a basis of size at least $m+1$, which contradicts [\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Theorem 1](/en/math/linear_algebra/dimension#thm1){: data-lid="1pbei" }.

Now, among the non-trivial solutions, choose a solution having the minimal number of non-$0$ components, say $(c_1,\ldots,c_{m+1})$, and rearrange the indices so that $c_1,\ldots,c_r\neq 0$ and $c_{r+1}=\cdots=c_{m+1}=0$. By multiplying the entire solution by $c_r^{-1}$, we may normalize so that $c_r=1$. First, $r\geq 2$, because if $r=1$, the equation corresponding to $\sigma_1=\id_\mathbb{N}$ becomes $x_1c_1=0$, which implies $c_1=0$.

Applying any $\tau\in H$ to each equation, we obtain

$$\sum_{j=1}^{m+1}(\tau\sigma_i)(x_j)\tau(c_j)=0,\qquad i=1,\ldots,m$$

and as $i$ ranges from $1$ to $m$, the elements $\tau\sigma_i$ run through all of $H$, so $(\tau(c_j))_j$ is also a solution to the same system. Hence $(c_j-\tau(c_j))_j$ is also a solution; the $r$-th component of this solution is $c_r-\tau(1)=1-1=0$, and the components from the $r+1$-th onward are all $0$, so the number of non-$0$ components is strictly less than $r$. Then by the minimality of $(c_j)$, this solution must be the trivial solution, which means that for all $j$ and all $\tau\in H$, we have $\tau(c_j)=c_j$. In other words, $c_j\in \mathbb{N}^H$.

Then the equation corresponding to $\sigma_1=\id_\mathbb{N}$, namely $\sum_{j}x_jc_j=0$, becomes a non-trivial linear combination among $x_1,\ldots,x_{m+1}$ over $\mathbb{N}^H$, contradicting the assumption that they are linearly independent over $\mathbb{N}^H$.
:::

We can now prove [Theorem 1](#thm1){: data-lid="0iwkh" }.

::: Proof (Theorem 1)
By [Lemma 7](#lem7){: data-lid="6uu3v" }, $g$ is well-defined, and for $k$, since every element of $G$ fixes $\mathbb{K}$, the field of invariants $k(G)$ contains $\mathbb{K}$ and is a subfield of $\mathbb{L}$, that is, an element of $\Ext(\mathbb{L}/\mathbb{K})$.

First, we show that $k\circ g=\id_{\Ext(\mathbb{L}/\mathbb{K})}$. For any $\mathbb{M}\in\Ext(\mathbb{L}/\mathbb{K})$, by [Lemma 7](#lem7){: data-lid="pk9im" }, $\mathbb{L}/\mathbb{M}$ is a Galois extension, and therefore by the first condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="dmzua" }, the $\Gal(\mathbb{L}/\mathbb{M})$-invariant elements are all elements of $\mathbb{M}$. Conversely, it is clear that the elements of $\mathbb{M}$ are fixed by $\Gal(\mathbb{L}/\mathbb{M})$, so $k(g(\mathbb{M}))=\mathbb{M}$.

Now we must show that $g\circ k=\id_{\SubGrp_{\cl}(\Gamma)}$. For a closed subgroup $G\in\SubGrp_{\cl}(\Gamma)$, let $\mathbb{M}=k(G)$ and set $G'=g(\mathbb{M})=\Gal(\mathbb{L}/\mathbb{M})$. By definition, the elements of $G$ fix $\mathbb{M}$, so $G\subseteq G'$. Our claim is that $G$ is dense in $G'$.

To this end, let $\sigma\in G'$ be given, along with a basic neighborhood of $\sigma$ in $\Gal(\mathbb{L}/\mathbb{K})$, denoted $U_{\mathbb{M}_0}(\sigma)$, where $\mathbb{M}_0$ is a finite subextension of $\mathbb{L}/\mathbb{K}$. Then $\mathbb{M}(\mathbb{M}_0)$ is a finite degree extension of $\mathbb{M}$, so applying [§Galois Extensions, ⁋Proposition 11](/en/math/field_theory/galois_extension#prop11){: data-lid="4k62c" } to the Galois extension $\mathbb{L}/\mathbb{M}$, there exists, containing $\mathbb{M}(\mathbb{M}_0)$, a finite degree Galois subextension $\mathbb{N}/\mathbb{M}$.

Since $\mathbb{N}/\mathbb{M}$ is quasi-Galois, by [§Galois Extensions, ⁋Proposition 5](/en/math/field_theory/galois_extension#prop5){: data-lid="8c3iv" }, any $\tau\in \Gal(\mathbb{L}/\mathbb{M})$ maps $\mathbb{N}$ to $\mathbb{N}$, and thus the restriction homomorphism

$$\rho:\Gal(\mathbb{L}/\mathbb{M}) \rightarrow \Gal(\mathbb{N}/\mathbb{M});\qquad \tau\mapsto \tau\vert_\mathbb{N}$$

is well-defined. If we set $H=\rho(G)$, then $H$ is a finite group consisting of automorphisms of $\mathbb{N}$. Now calculating $\mathbb{N}^H$, an element $x\in \mathbb{N}$ is fixed by every element of $H$ if and only if it is fixed by every element of $G$, which is equivalent to $x\in k(G)=\mathbb{M}$. That is, $\mathbb{N}^H=\mathbb{M}$, and by [Lemma 8](#lem8){: data-lid="67mj0" },

$$[\mathbb{N}:\mathbb{M}]\leq \lvert H\rvert$$

holds. On the other hand, since $\mathbb{N}/\mathbb{M}$ is a finite degree Galois extension, by [Proposition 2](#prop2){: data-lid="wl6nh" } we have $\lvert\Gal(\mathbb{N}/\mathbb{M})\rvert=[\mathbb{N}:\mathbb{M}]$. Therefore,

$$\lvert H\rvert\leq \lvert\Gal(\mathbb{N}/\mathbb{M})\rvert=[\mathbb{N}:\mathbb{M}]\leq \lvert H\rvert$$

and since $H\subseteq \Gal(\mathbb{N}/\mathbb{M})$ are finite sets of the same size, $H=\Gal(\mathbb{N}/\mathbb{M})$.

In particular, since $\sigma\vert_\mathbb{N}\in \Gal(\mathbb{N}/\mathbb{M})=\rho(G)$, there exists, with $\tau\vert_\mathbb{N}=\sigma\vert_\mathbb{N}$, an element $\tau\in G$. Then since $\mathbb{M}_0\subseteq \mathbb{N}$, we have $\tau\in U_{\mathbb{M}_0}(\sigma)$; that is, every basic neighborhood of $\sigma$ meets $G$. Therefore $G$ is dense in $G'$, and from the assumption that $G$ is closed, $G=G'$.
:::

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.

---
