---
title: "Linear Systems"
description: "We define linear systems, base loci, and ample line bundles. We also discuss effective divisors, global sections of line bundles, and Bertini's theorem."
excerpt: "Definitions of linear systems, base loci, and ampleness"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/linear_systems
sidebar:
    nav: "algebraic_varieties-en"

date: 2026-03-29
weight: 11
translated_at: 2026-08-18T23:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-27T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Divisors, ⁋Definition 1](/en/math/algebraic_varieties/divisors#def1){: data-lid="70nq9" } we defined (Weil) divisors on a variety $X$. By the definition of the Zariski topology, such a divisor can essentially be thought of as the zero set of some *function* on $X$ together with the order of its zeros. To make this work in cases such as $\mathbb{P}^n$ as well, we generalized *functions* to *sections of a suitable line bundle*.

Divisors may also have negative coefficients, however, so what appears here may be not a zero set but a zero of negative order, that is, a pole. In such cases, we can find an *effective* divisor linearly equivalent to the given divisor and study its properties. ([§Divisors, ⁋Definition 7](/en/math/algebraic_varieties/divisors#def7){: data-lid="ptxue" })

For convenience we have discussed only Weil divisors here, but a similar argument applies to Cartier divisors, and it leads to the following definition.

::: Definition 1
A Weil divisor $D=\sum n_i D_i$ on a variety $X$ is *effective* if $n_i\geq 0$ for all $i$. A Cartier divisor $\{(U_i, f_i)\}$ is *effective* if $f_i$ is regular on $U_i$ for all $i$.
:::

Our goal, then, is to determine what effective divisors exist in the divisor class of a divisor $D$. To this end, consider the line bundle $\mathcal{L}=\mathcal{O}_X(D)$ defined by $D$. ([§Line Bundles and Vector Bundles, ⁋Definition 17](/en/math/algebraic_varieties/line_bundles#def17){: data-lid="x6fif" }) Each nonzero global section $s\in \Gamma(X, \mathcal{L})$ has no poles, so it defines an effective divisor $\divisor(s)$. One can check that this differs from the original $D$ only by a trivialization, so it is linearly equivalent to $D$. In other words, to find effective divisors linearly equivalent to $D$, it suffices to look at the nonzero global sections of $\mathcal{O}_X(D)$. Note, however, that $\divisor(s)$ does not change when $s$ is multiplied by a nonzero scalar, so the object of interest is not $\Gamma(X, \mathcal{L})$ itself but its projectivization.

::: Definition 2
The *complete linear system* of a line bundle $\mathcal{L}$ on a variety $X$ is the projectivization of the space $\Gamma(X, \mathcal{L})$ of global sections of $\mathcal{L}$:

$$\lvert \mathcal{L} \rvert = \mathbb{P}(\Gamma(X, \mathcal{L}))$$

A *linear system* for $\mathcal{L}$ is a nonempty projective subspace of $\lvert \mathcal{L} \rvert$, that is, one of the form $\mathbb{P}(V) \subseteq \lvert \mathcal{L} \rvert$ for a vector subspace $V \subseteq \Gamma(X, \mathcal{L})$.
:::

## Linear systems on projective space

In the computation following [§Line Bundles and Vector Bundles, ⁋Example 16](/en/math/algebraic_varieties/line_bundles#ex16){: data-lid="iyrg6" }, we saw that $\Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n}(d))$ is isomorphic to the space $\mathbb{K}[\x_0, \ldots, \x_n]_d$ of homogeneous polynomials of degree $d$. Each element of this space defines a degree $d$ hypersurface in $\mathbb{P}^n$, so we can understand the complete linear system

$$\lvert \mathcal{O}_{\mathbb{P}^n}(d)\rvert=\mathbb{P}(\Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n}(d)))\cong \mathbb{P}(\mathbb{K}[\x_0,\ldots, \x_n]_d)\cong \mathbb{P}^{\binom{n+d}{d} - 1}$$

of $\mathcal{O}_{\mathbb{P}^n}(d)$ geometrically as the family of degree $d$ hypersurfaces in $\mathbb{P}^n$.

::: Example 3
For convenience, fix $n=2$. Then the family of degree $1$ hypersurfaces, that is, lines in $\mathbb{P}^2$, is isomorphic to $\mathbb{P}^2$ itself. More precisely, in

$$\lvert \mathcal{O}_{\mathbb{P}^2}(1)\rvert\cong \mathbb{P}(\mathbb{K}[\x_0,\x_1,\x_2]_1)\cong \mathbb{P}^{\binom{3}{1}-1}=\mathbb{P}^2$$

a point $[a_0:a_1:a_2]$ of the $\mathbb{P}^2$ on the right-hand side defines the line $Z(a_0\x_0+a_1\x_1+a_2\x_2)$ in $\mathbb{P}^2$.

For a slightly more complicated and more geometric example, consider the complete linear system defined by the line bundle $\mathcal{O}_{\mathbb{P}^2}(2)$ on $\mathbb{P}^2$,

$$\lvert \mathcal{O}_{\mathbb{P}^2}(2)\rvert\cong \mathbb{P}(\mathbb{K}[\x_0,\x_1,\x_2]_2)\cong \mathbb{P}^{\binom{4}{2}-1}=\mathbb{P}^5$$

and take a 1-dimensional subspace of it (that is, a $1$-dimensional linear system). A typical example is the *pencil* of two conics. Let $C_1=Z(F_1)$ and $C_2=Z(F_2)$ be two conics in $\mathbb{P}^2$. As long as $C_1$ and $C_2$ are not the same conic, their linear combination

$$Z(\lambda F_1+\mu F_2)$$

is another curve of degree $2$ in $\mathbb{P}^2$, and by definition all these conics pass through $C_1\cap C_2$. They are parametrized by the points $[\lambda:\mu]\in \mathbb{P}^1$.

For a more concrete example, consider the two conics in $\mathbb{P}^2$

$$C_1: Z((\x_0-2\x_2)^2+\x_1^2-9\x_2^2),\qquad C_2: Z((\x_0+2\x_2)^2+\x_1^2-9\x_2^2)$$

The equations look complicated as they stand, but restricted to $U_2$ they are the equations of two circles

$$(\x-2)^2+\y^2=9,\qquad (\x+2)^2+\y^2=9$$

On $U_2$, solving the two equations shows that they meet at $(x,y)=(0,\pm\sqrt{5})$. Outside $U_2$, that is, on the *line at infinity*[^1] of $\mathbb{P}^2$, they meet at the two points $[1:i:0]$, $[1: -i:0]$. The pencil $Z(\lambda F_1+\mu F_2)$ above is then the collection of conics passing through the intersection $C_1\cap C_2$.

A general homogeneous polynomial of degree 2 has the form

$$F(\x_0,\x_1,\x_2) = a_{00}\x_0^2 + a_{11}\x_1^2 + a_{22}\x_2^2 + a_{01}\x_0\x_1 + a_{02}\x_0\x_2 + a_{12}\x_1\x_2$$

and this is precisely why $\Gamma(\mathbb{P}^2, \mathcal{O}_{\mathbb{P}^2}(2))$ is a $6$-dimensional space. If we now require the conic to pass through the four points of $C_1\cap C_2$ computed above, each point imposes one constraint and eliminates one parameter, so 2 parameters remain. More concretely, the four conditions

$$0=F(0,\sqrt{5},1)=5a_{11}+a_{22}+\sqrt{5}a_{12}$$

$$0=F(0,-\sqrt{5},1)=5a_{11}+a_{22}-\sqrt{5}a_{12}$$

$$0=F(1,i,0)=a_{00}-a_{11}+ia_{01}$$

$$0=F(1,-i,0)=a_{00}-a_{11}-ia_{01}$$

force $a_{12}=0$, $a_{01}=0$, $5a_{11}=-a_{22}$, $a_{00}=a_{11}$, so only the two variables $a_{00}$, $a_{02}$ remain free. That is, these conics form a 2-dimensional subspace $V$ of $\Gamma(\mathbb{P}^2,\mathcal{O}_{\mathbb{P}^2}(2))$, and its projectivization is the $\mathbb{P}^1$ with coordinates $[\lambda:\mu]$.

{% interactive Math/Algebraic_Varieties/Linear_Systems-1 width="30em" alt="pencil_of_circles" %}
:::

Of course, [Definition 2](#def2){: data-lid="3xcxl" } applies equally to any variety $X$, whether it is projective space or a quasi-projective variety. We worked out [Example 3](#ex3){: data-lid="ynxf2" } in such detail because, for any quasi-projective variety $X\subseteq \mathbb{P}^n$, the language of homogeneous polynomials can be used unchanged as long as $D$ comes from some $\mathcal{O}_{\mathbb{P}^n}(d)$. In this case the restriction map

$$\Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n}(d)) \rightarrow \Gamma(X, \mathcal{O}_{\mathbb{P}^n}(d)\vert_X)$$

sends a homogeneous polynomial $F \in \mathbb{K}[\x_0, \ldots, \x_n]_d$ to a section on $X$, and its kernel is the degree $d$ homogeneous part $I(X)_d$ of $I(X)$. Therefore, if this restriction map is surjective, then

$$\Gamma(X, \mathcal{O}_{\mathbb{P}^n}(d)\vert_X) \cong \mathbb{K}[\x_0, \ldots, \x_n]_d / I(X)_d$$

and essentially the same computations as in $\mathbb{P}^n$ are possible. In fact, it is known that for a projective variety $X$ this surjectivity holds for all sufficiently large $d$. In particular, $F$ and $G$ define the same intersection when $F - G \in I(X)$, so the parameter space becomes $\mathbb{P}(V/(V \cap I(X)))$.

## Base Locus

In the remainder of this post, given a linear system $L=\mathbb{P}(V)$ on $X$ and a basis $F_0,\ldots, F_r$ of $V$, we use them to define an embedding

$$\varphi_L:X\rightarrow \mathbb{P}^r;\qquad x\mapsto [F_0(x):\cdots:F_r(x)]$$

Of course, this is not always possible. For instance, in [Example 3](#ex3){: data-lid="r3i9y" }, if we choose the two basis elements

$$G_1(\x_0,\x_1,\x_2)=\x_0^2+\x_1^2-5\x_2^2, \qquad G_2(\x_0,\x_1,\x_2)=\x_0\x_2$$

corresponding to $(a_{00},a_{02})=(1,0), (0,1)$, then this *embedding* becomes

$$\mathbb{P}^2\rightarrow \mathbb{P}^1;\qquad [\x_0:\x_1:\x_2]\mapsto [\x_0^2+\x_1^2-5\x_2^2:\x_0\x_2]$$

This is a map from $\mathbb{P}^2$ to the smaller space $\mathbb{P}^1$, so something must be wrong. The reason is that there are points where the two functions $G_1,G_2$ vanish simultaneously.

The embedding $\varphi_L$ above in fact depends on the choice of basis of $V$, but many of its properties do not. For example, the set of points of $X$ where all the basis elements vanish, as in the case just seen, does not depend on the choice of basis.

To describe this rigorously, we define the *support* of a Weil divisor $D = \sum n_i D_i$ by $\operatorname{Supp}(D) = \bigcup_{n_i \neq 0} D_i$. That is, the support is the union of the prime divisors that appear with coefficient other than $0$. In these terms we can make the following definition.

::: Definition 4
The *base locus* $\operatorname{Bs}(L)$ of a linear system $L \subseteq \lvert \mathcal{L} \rvert$ is the closed subset shared by all elements of $L$. Explicitly, when $L = \mathbb{P}(V)$ with $V \subseteq \Gamma(X, \mathcal{L})$,

$$\operatorname{Bs}(L) = \bigcap_{s \in V \setminus \{0\}} \operatorname{Supp}(\divisor(s))$$

where $\divisor(s)$ is the zero divisor of the section $s$. 
:::

In particular, for hypersurfaces in $\mathbb{P}^n$, where $V \subseteq \mathbb{K}[\x_0, \ldots, \x_n]_d$, this is the same as $\operatorname{Bs}(L) = \bigcap_{[F] \in L} Z(F)$. The definition we were after is now the following.

::: Definition 5
$L$ is said to be *basepoint-free* if $\operatorname{Bs}(L) = \emptyset$. That is, for any point $p \in X$, there is always an element of $L$ that does not pass through $p$.
:::

The key property of a basepoint-free linear system is as follows. If $L=\mathbb{P}(V)$ is basepoint-free, then a basis $F_0,\ldots,F_r$ of $V$ satisfies $\bigcap Z(F_i)\cap X=\emptyset$, so we can define a regular map

$$\varphi_L:X\rightarrow\mathbb{P}^r,\quad p\mapsto[F_0(p):\cdots:F_r(p)]$$

We first became interested in linear systems in order to find effective divisors linearly equivalent to a given divisor $D$, and the following proposition speaks directly to this.

::: Proposition 6
In the situation above, a hyperplane $H$ in $\mathbb{P}^r$ defines an effective divisor belonging to $L$.
:::

To verify this, it suffices to check that for a hyperplane $H: a_0\x_0+\cdots+a_r\x_r=0$ in $\mathbb{P}^r$, the preimage $\varphi_L^{-1}(H)$ coincides with the zero set of the global section

$$\sigma=a_0F_0+\cdots+a_rF_r\in V$$

that is, with $\divisor(\sigma)$. Let us look at a more concrete example.

::: Example 7
Let us return to the two examples on $\mathbb{P}^2$ from [Example 3](#ex3){: data-lid="czpbz" }. First, consider the complete linear system

$$\lvert \mathcal{O}_{\mathbb{P}^2}(1)\rvert=\mathbb{P}(\mathbb{K}[\x_0,\x_1,\x_2]_1)$$

Take the basis $\x_0,\x_1,\x_2$ of the vector space $\mathbb{K}[\x_0,\x_1,\x_2]_1$. Since $\x_0,\x_1,\x_2$ do not vanish simultaneously at any point of $\mathbb{P}^2$, this linear system is basepoint-free. The map $\varphi_L$ defined by this choice of basis is simply the identity.

For the pencil of two conics, as we saw above, the base locus is not empty. It consists of the four intersection points $C_1\cap C_2$ found in [Example 3](#ex3){: data-lid="5uvlk" }. Geometrically, the elements of the pencil have exactly the four points of $C_1\cap C_2$ in common, which agrees with the definition of the base locus.
:::

The example above shows intuitively where the name *basepoint* comes from, but since $\varphi_L$ is the identity, [Proposition 6](#prop6){: data-lid="azmsu" } does not say much there. Let us look at a less trivial example.

::: Example 8
For $d \ge 1$, the map defined by the complete linear system $\lvert \mathcal{O}_{\mathbb{P}^1}(d) \rvert$ on $\mathbb{P}^1$ is

$$\nu_d: \mathbb{P}^1 \rightarrow \mathbb{P}^d, \quad [s : t] \mapsto [s^d : s^{d-1}t : \cdots : t^d]$$

This shows that the Veronese embedding from [§Projective Varieties, ⁋Example 16](/en/math/algebraic_varieties/projective_varieties#ex16){: data-lid="k27yh" } can be recovered in the language of complete linear systems.

For example, for the hyperplane $H_0: \x_0 = 0$ in $\mathbb{P}^d$ we have

$$\nu_d^{-1}(H_0) = \{[s:t] \in \mathbb{P}^1 \mid s^d = 0\}$$

so scheme-theoretically this is the effective divisor $d\cdot[0:1]$, in which the point $[0:1]$ has multiplicity $d$. As another example, for the hyperplane $H_1: \x_0 - \x_d = 0$ we have

$$\nu_d^{-1}(H_1) = \{[s:t] \in \mathbb{P}^1 \mid s^d - t^d = 0\}$$

If $\operatorname{char}\mathbb{K}\nmid d$, then $s^d - t^d$ is a product of $d$ distinct linear factors (for example, $s^d-t^d=\prod_{k=0}^{d-1}(s-\zeta^k t)$ if $\mathbb{K}=\mathbb{C}$), so $\nu_d^{-1}(H_1)$ is an effective divisor on $\mathbb{P}^1$ consisting of $d$ distinct points. In either case, the preimage is an effective divisor of degree $d$ belonging to $\lvert \mathcal{O}_{\mathbb{P}^1}(d)\rvert$.
:::

## Ample line bundle

We have been assuming that every variety is quasi-projective, but varieties can be defined more abstractly. This approach has advantages and disadvantages: the discussion becomes more flexible, but it is no longer automatic that a variety can be embedded.

For example, in our language, to say that $\mathbb{P}^1\times \mathbb{P}^1$ is a (quasi-projective) variety, we must embed it into some projective space. ([§Projective Varieties, ⁋Example 16](/en/math/algebraic_varieties/projective_varieties#ex16){: data-lid="4o12n" }) If the definition of a variety does not assume an ambient projective space, then $\mathbb{P}^1\times \mathbb{P}^1$ is automatically a variety and there is no need to show this, but it is unclear whether a general variety embeds into projective space.

Line bundles, linear systems, and so on can nevertheless be defined on abstract varieties as well. In particular, [Proposition 6](#prop6){: data-lid="sjhs0" } then lets us define suitable maps to projective space. The importance of the following definition should be understood in this context.

::: Definition 9
A line bundle $\mathcal{L}$ (or the corresponding linear system $\lvert \mathcal{L} \rvert$) is said to be *very ample* if the regular map $\varphi_{\mathcal{L}}: X \rightarrow \mathbb{P}(\Gamma(X, \mathcal{L})^\ast)$ defined by the complete linear system $\lvert \mathcal{L} \rvert = \mathbb{P}(\Gamma(X, \mathcal{L}))$ is a closed embedding.
:::

The target is the projectivization of the dual of $\Gamma(X, \mathcal{L})$, not of $\Gamma(X, \mathcal{L})$ itself, because, as we saw in [Proposition 6](#prop6){: data-lid="kwfqo" }, the elements of the linear system correspond to hyperplanes of the target. If we choose a basis $s_0,\ldots,s_r$ of $\Gamma(X, \mathcal{L})$ and take the dual basis as coordinates, then $\mathbb{P}(\Gamma(X, \mathcal{L})^\ast)\cong \mathbb{P}^r$, and in these coordinates $\varphi_{\mathcal{L}}$ is given by $x\mapsto [s_0(x):\cdots:s_r(x)]$. Changing the basis changes $\varphi_L$ only by an automorphism of $\mathbb{P}^r$, so whether it is a closed embedding does not depend on the choice of basis.

The key point in the definition of very ampleness is that the map is not merely a morphism but a *closed* embedding. Thus, even in the world of abstract varieties described above, we can use this notion to define projective varieties, and a very ample line bundle $\mathcal{L}$ even lets us describe $X$ by explicit coordinates in the ambient projective space.

We know that $\mathcal{O}_{\mathbb{P}^n}(1)$ is very ample, but $\mathcal{O}_{\mathbb{P}^n}(-1)$ is not. As we saw in [§Line Bundles and Vector Bundles, ⁋Example 16](/en/math/algebraic_varieties/line_bundles#ex16){: data-lid="gc1d4" }, this is because the direction in which the fibers of $\mathcal{O}_{\mathbb{P}^n}(-1)$ twist along the base does not allow sections to cross the zero section, so there are no global sections. The twist of $\mathcal{O}_{\mathbb{P}^n}(1)$, by contrast, does allow this, and so global sections exist.

This example is very simple, but suppose we have a space more complicated than $\mathbb{P}^n$, whose complexity is not resolved by the twist of a particular line bundle alone, even though the twist is in the right direction. We could then keep adding more twisting until it is resolved. This idea motivates the following definition.

::: Definition 10
$\mathcal{L}$ is said to be *ample* if there exists some $m > 0$ such that $\mathcal{L}^{\otimes m}$ is very ample.
:::

To see why this definition is useful, we would need a space with a line bundle that is ample but not very ample, and it is still a little early to introduce one. We will meet such spaces before long, however, and ampleness will then prove its worth.

## General elements

An element of a linear system is a nonzero section considered up to scalar multiplication ([Definition 2](#def2){: data-lid="zyflw" }), and what each element actually gives us is the zero locus of that section. It is then natural to ask what kind of space this zero locus is. Consider again the pencil of [Example 3](#ex3){: data-lid="pwqen" }. It is generated by $G_1=\x_0^2+\x_1^2-5\x_2^2$ and $G_2=\x_0\x_2$, so its elements are the conics $Z(\lambda G_1+\mu G_2)$. The symmetric matrix corresponding to this quadratic form has determinant $-\lambda(20\lambda^2+\mu^2)/4$, and the conic is singular exactly when this determinant is $0$, so the only bad elements are those where $[\lambda:\mu]$ is one of the three points $[0:1]$, $[1:\pm 2\sqrt{5}i]$. For example, the element with $\lambda=0$ splits into the two lines $Z(\x_0)$ and $Z(\x_2)$ and has a singular point at their intersection. All other elements are smooth conics, and it is this kind of property, shared by *almost all* elements, that we want to understand.

If $\mathcal{L}$ is very ample, this question translates into a question about hyperplanes. Indeed, $X$ becomes a closed subvariety of $\mathbb{P}^N = \mathbb{P}(\Gamma(X,\mathcal{L})^\ast)$ via $\varphi_{\mathcal{L}}$, and by [Proposition 6](#prop6){: data-lid="yimmi" }, the elements of $\lvert \mathcal{L}\rvert$ are precisely the sections $X\cap H$ of $X$ by hyperplanes $H\subseteq \mathbb{P}^N$. That is, $\lvert \mathcal{L}\rvert$ is identified with the dual projective space $(\mathbb{P}^N)^\ast$, and our question becomes how a general hyperplane cuts $X$. The answer is given by the following theorem.

::: Proposition 11 (Bertini's theorem)
For a projective variety $X\subseteq \mathbb{P}^N$, there exists a dense open subset $U$ of the dual projective space $(\mathbb{P}^N)^\ast$ such that for every $H\in U$, the following hold.

1. Every singular point of $X\cap H$ is a singular point of $X$. In particular, if $X$ is smooth, then $X\cap H$ is also smooth.
2. If $\dim X\geq 2$, then $X\cap H$ is irreducible.
:::

Intuitively, the first result means the following. The section $X\cap H$ has a singular point at a smooth point $x$ of $X$ exactly when $H$ is tangent to $X$ at $x$. Let $n=\dim X$. For a fixed $x$, the hyperplanes $H$ tangent to $X$ at $x$ form an $(N-n-1)$-dimensional family in $(\mathbb{P}^N)^\ast$, so even when we collect these over all $x\in X$, the dimension is at most $N-1$. That is, the hyperplanes tangent to $X$ somewhere cannot fill the $N$-dimensional space $(\mathbb{P}^N)^\ast$, and the remaining hyperplanes give the dense open subset we seek. To make this rigorous, one must actually compute the dimension of the incidence variety formed by these $H$, and the irreducibility in the second result is a deeper fact still, so we use both results without proof.

From now on, we call an element belonging to some dense open subset of a linear system a *general element* of that linear system. Translating the proposition above back into the original language, we obtain the following.

::: Corollary 12
For a smooth projective variety $X$ and a very ample line bundle $\mathcal{L}$, a general element of the complete linear system $\lvert \mathcal{L}\rvert$ is smooth, and if $\dim X\geq 2$, it is irreducible.
:::

::: Proof
By [Definition 9](#def9){: data-lid="xlgts" }, $\varphi_{\mathcal{L}}$ is a closed embedding, so we can view $X$ as a closed subvariety of $\mathbb{P}^N$. Under this identification, the elements of $\lvert \mathcal{L}\rvert$ are of the form $X\cap H$ for a hyperplane $H$ by [Proposition 6](#prop6){: data-lid="xkhb2" }. It now suffices to apply [Proposition 11](#prop11){: data-lid="hnjbl" }.
:::

---

**References**

**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[Sha]** I. R. Shafarevich, *Basic Algebraic Geometry I: Varieties in Projective Space*, Springer, 2013.

---

[^1]: We already discussed the *line at infinity* of $\mathbb{P}^2$ and the geometric intuition behind it in [§Projective Varieties, ⁋Example 11](/en/math/algebraic_varieties/projective_varieties#ex11){: data-lid="wtp0z" }.
