---
title: "The Riemann–Roch Theorem for Curves"
description: "We derive the Riemann–Roch formula for curves, and examine the meaning of complete linear systems and the Riemann–Roch dimension, as well as their relationship with the canonical divisor."
excerpt: "A proof of the Riemann–Roch theorem and the degree-genus formula"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/riemann_roch_theorem
sidebar:
    nav: "algebraic_varieties-en"

date: 2026-04-22
weight: 16
translated_at: 2026-08-19T01:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-27T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now take a closer look at the space of global sections $H^0(X, \mathcal{L})$ of a line bundle $\mathcal{L}$, which gives rise to the complete linear system of [§Linear Systems, ⁋Definition 2](/en/math/algebraic_varieties/linear_systems#def2){: data-lid="e3o65" }. We could have done this right after introducing linear systems, but we postponed it because the proof requires Serre duality. 

## Riemann–Roch Theorem

::: Definition 1
For a divisor $D$ on a smooth projective curve $C$, we define the *Riemann–Roch dimension* by

$$\ell(D) = \dim H^0(C, \mathcal{O}_C(D))$$

:::

We usually regard $\mathcal{O}_C(D)$ as the sheaf of rational functions that are allowed a pole of order at most $\operatorname{ord}_p D$ at each point $p$ along $D$. From this viewpoint, $H^0(C, \mathcal{O}_C(D))$ can be thought of as a space of functions on $C$. 

Recall that the space $H^0(C, \mathcal{O}_C(D))$ first appeared in [§Linear Systems, ⁋Definition 2](/en/math/algebraic_varieties/linear_systems#def2){: data-lid="5558a" }. There we saw that nonzero sections in $H^0(C, \mathcal{O}_C(D))$ define effective divisors linearly equivalent to the given divisor $D$, and that projectivizing this space gives the *complete linear system* $\lvert \mathcal{O}_C(D)\rvert$ of $\mathcal{O}_C(D)$. In this post we write it simply as $\lvert D\rvert$. The Riemann–Roch dimension above is then $1$ plus the projective dimension of $\lvert D\rvert$. 

Now fix a point $p\in C$. By definition, the elements of $\lvert D\rvert$ passing through $p$ correspond to the sections in $H^0(C,\mathcal{O}_C(D))$ with $s(p)=0$. In other words, such an $s$ is an element of $H^0(C, \mathcal{O}_C(D))$ satisfying $\divisor(s)-p\geq 0$, and from this one checks that these elements are precisely the global sections of

$$\mathcal{O}_C(D-p)\cong \mathcal{O}_C(D)\otimes \mathcal{O}_C(-p)$$

Therefore, if the inclusion $H^0(C,\mathcal{O}_C(D-p))\subseteq H^0(C, \mathcal{O}_C(D))$ is an equality, then every element of $\lvert D\rvert$ passes through $p$, so $p$ is a base point of $\lvert D\rvert$. On the other hand, if $\lvert D\rvert$ is basepoint-free, we saw in [§Linear Systems](/en/math/algebraic_varieties/linear_systems){: data-lid="sk1fe" } that it defines a regular map $\varphi_D:C\rightarrow \mathbb{P}^{\ell(D)-1}$. From this perspective, the difference between $\ell(D)$ and $\ell(D-p)$ can be viewed as a correction term that the point $p$ imposes on the divisor $D$. 

The Riemann–Roch theorem, which we examine in this post and the next, extends this in a certain sense, with the canonical class $K_C$ taking over the role of the point $p$ globally. Specifically, we want to prove the formula

$$\ell(D)-\ell(K_C-D)=\deg D+1-g$$

where $\deg D+1$ is the expected value, $g$ is the loss coming from the topology of the curve, and $\ell(K_C-D)$ is the correction term determined by the relative position of the canonical class and $D$. 

To see this, we first apply Serre duality to obtain

$$H^1(C, \mathcal{O}_C(D)) \cong H^0(C, \omega_C \otimes \mathcal{O}_C(-D))^\vee = H^0(C, \mathcal{O}_C(K_C - D))^\vee\tag{$1$}$$

([§Serre Duality, ⁋Proposition 2](/en/math/algebraic_varieties/serre_duality#prop2){: data-lid="6qko6" }). Here, recall that the canonical divisor $K_C$ is the divisor corresponding to the canonical line bundle. The following lemma then shows that only two terms appear in the Euler characteristic of $\mathcal{O}_C(D)$. In this post, we assume that $\mathbb{K}$ is an *infinite* field.

::: Lemma 2
For any coherent sheaf $\mathcal{F}$ on a smooth projective curve $C$,

$$H^i(C, \mathcal{F}) = 0 \quad (i \ge 2)$$

:::
::: Proof
Fix an embedding $C\hookrightarrow \mathbb{P}^N$. By a dimension count, there exist hyperplanes $H_1,H_2$ such that $C\cap H_1\cap H_2=\emptyset$. The sets $U_i=C\setminus H_i$ therefore form an affine open cover of $C$.

Now consider the Čech cohomology with respect to $\{U_1,U_2\}$. As mentioned briefly after [§Sheaf Cohomology, ⁋Proposition 12](/en/math/algebraic_varieties/sheaf_cohomology#prop12){: data-lid="2fn80" }, any affine open cover of a projective variety satisfies the hypotheses of [§Sheaf Cohomology, ⁋Theorem 11](/en/math/algebraic_varieties/sheaf_cohomology#thm11){: data-lid="n7lv0" }, so the sheaf cohomology we want can be computed from this cover. The Čech complex is simply

$$\check{C}(\mathcal{U}, \mathcal{F}):\qquad \mathcal{F}(U_1)\oplus \mathcal{F}(U_2)\rightarrow \mathcal{F}(U_1\cap U_2)\rightarrow 0$$

which has length 1, so $\check{H}^i = 0\ (i \ge 2)$ follows immediately.
:::

Therefore, for any divisor $D$,

$$\rchi(\mathcal{O}_C(D)) = h^0(C, \mathcal{O}_C(D)) - h^1(C, \mathcal{O}_C(D))\tag{$2$}$$

where $h^i$ is shorthand for the dimension of $H^i$.

On the topological side, it is well known that the Euler characteristic of a compact Riemann surface $S$ of genus $g$ is

$$\rchi(S)=2(1-g)$$

Here the Euler characteristic can be thought of as $V-E+F$[^1], where $V$, $E$, and $F$ are the numbers of vertices, edges, and faces of a triangulation, or as defined by differential-geometric tools such as the Gauss–Bonnet theorem.

In algebraic geometry, we usually think of the underlying field $\mathbb{K}$ as the complex numbers, so from this viewpoint the compact Riemann surface of genus $g$ above is nothing but a one-dimensional curve $C_S$. Its Euler characteristic in the sense of algebraic geometry is therefore obtained by setting $D=0$ in equation ($2$) above:

$$\rchi(\mathcal{O}_{C_S})=h^0(C_S, \mathcal{O}_{C_S})-h^1(C_S, \mathcal{O}_{C_S})$$

Just as $1$-dimensional holes in topology are detected by $H^1$, the genus, which plays the role of 1-dimensional holes in algebraic geometry, is defined by $g=h^1(C_S, \mathcal{O}_{C_S})$. Since the only global sections are the constant functions, the Euler characteristic of $C_S$ is

$$\rchi(\mathcal{O}_{C_S})=h^0(C_S, \mathcal{O}_{C_S})-h^1(C_S, \mathcal{O}_{C_S})=1-g$$

It is no coincidence that this value is half the topological Euler characteristic. This can be verified through Hodge theory, but it is not relevant to our goal, so we set it aside for now. The important point is that the Euler characteristic in algebraic geometry, and the value $1-g$ it takes on a curve, do not come out of nowhere, but reinterpret the topological result.

The Riemann–Roch theorem, the subject of this post, takes this one step further. The computation above was for the trivial sheaf $\mathcal{O}_{C_S}$ with nothing attached, so we now twist it by an arbitrary divisor $D$ and consider the sheaf $\mathcal{O}_{C_S}(D)$. The Riemann–Roch theorem says that this introduces a correction term of $\deg D$.

::: Proposition 3
(Riemann–Roch for curves) For a divisor $D$ on a smooth projective curve $C$,

$$\ell(D) - \ell(K_C - D) = \deg D + 1 - g$$

where $g$ is the genus of $C$ and $K_C$ is the canonical divisor.
:::

::: Proof
By the computations and definitions above,

$$\rchi(\mathcal{O}_C(D)) = h^0(C, \mathcal{O}_C(D)) - h^1(C, \mathcal{O}_C(D)) = \ell(D) - \ell(K_C - D)$$

On the other hand, for an effective divisor $D$ there is a short exact sequence

$$0 \rightarrow \mathcal{O}_C \rightarrow \mathcal{O}_C(D) \rightarrow \mathcal{O}_D \rightarrow 0$$

so $\rchi(\mathcal{O}_C(D)) = \rchi(\mathcal{O}_C) + \rchi(\mathcal{O}_D)$ by additivity of the Euler characteristic.

Since $\mathcal{O}_D$ is a skyscraper sheaf of degree $\deg D$, we have $\rchi(\mathcal{O}_D) = \deg D$, and we saw above that $\rchi(\mathcal{O}_C)=1-g$. Combining these with the preceding equation yields the desired result. For a general (not necessarily effective) divisor $D$, it suffices to express $D$ through its difference from an effective divisor $D'$ and apply the same additivity argument.
:::

The proof above is clean, but its geometric content is compressed into the Euler characteristic, so it may not be very intuitive. To remedy this, let us read the equality term by term. First, by definition,

$$\ell(D) = \dim H^0(C, \mathcal{O}_C(D))$$

Geometrically, the space $H^0(C, \mathcal{O}_C(D))$ on the right-hand side is the collection of meromorphic functions satisfying

$$\divisor(f)+D\geq 0$$

That is, $D$ forces the poles of $f$ to lie in the support of $D$, and the pole at each point $p$ to have order at most $\operatorname{ord}_p D$. Consequently, as $\deg D$ grows, poles of higher order are allowed, and $\ell(D)$ grows as well.

We can make this more quantitative. In our situation $C$ is $1$-dimensional, so an (effective) divisor is of the form $D=\sum n_i p_i$, and this gives the following inequality for a divisor $D$ with $\ell(D)>0$:

$$\ell(D)\leq \deg(D)+1\tag{$3$}$$

Specifically, if $D = \sum n_i p_i$ is effective, consider the linear map

$$H^0(C, \mathcal{O}_C(D)) \rightarrow \bigoplus_i \mathbb{K}^{n_i}\tag{$4$}$$

sending $f\in H^0(C, \mathcal{O}_C(D))$ to its principal part at each point $p_i$. Intuitively, if we write the principal part of the Laurent polynomial of $f$ at $p_i$ as

$$\frac{a_{-n_i}}{(x-p_i)^{n_i}}+\frac{a_{-n_i+1}}{(x-p_i)^{n_i-1}}+\cdots +\frac{a_{-1}}{x-p_i}$$

then this map is

$$f\mapsto (a_{-n_i}, \ldots, a_{-1})$$

taken over all $p_i$ simultaneously. The target of this linear map has dimension $\sum n_i = \deg D$, and its kernel consists of the global sections without poles, that is, $H^0(C, \mathcal{O}_C) = \mathbb{K}$, so $\ell(D) \leq 1 + \deg D$. If $D$ is not effective but $\ell(D) > 0$, then $D$ is linearly equivalent to some effective divisor, so the same inequality holds.

Equality holds here only if the linear map is surjective, which is not always the case. To see this, consider the short exact sequence from the proof of [Proposition 3](#prop3){: data-lid="pe306" },

$$0\rightarrow \mathcal{O}_C\overset{i}{\rightarrow} \mathcal{O}_C(D)\overset{p}{\rightarrow} \mathcal{O}_D\rightarrow 0$$

and the long exact sequence obtained from it:

$$0\rightarrow H^0(C,\mathcal{O}_C)\overset{i^\ast}{\rightarrow} H^0(C,\mathcal{O}_C(D)) \overset{p^\ast}{\rightarrow} H^0(C,\mathcal{O}_D) \overset{\delta}{\rightarrow} H^1(C,\mathcal{O}_C)\overset{i^\ast}{\rightarrow} H^1(C,\mathcal{O}_C(D))\rightarrow 0$$

Since $C$ is a curve and $D=\sum n_i p_i$, the sheaf $\mathcal{O}_D$ is a skyscraper sheaf of degree $\deg D$ supported on $D$, and hence $H^0(C, \mathcal{O}_D)=\bigoplus_i \mathbb{K}^{n_i}$. Moreover, the linear map ($4$) above coincides with $p^\ast$ in this long exact sequence. The cokernel of $p^\ast$ can therefore be computed by the chain of isomorphisms

$$\coker p^\ast=\frac{H^0(C, \mathcal{O}_D)}{\im p^\ast}=\frac{H^0(C, \mathcal{O}_D)}{\ker\delta}\cong \im\delta\cong\ker i^\ast$$

In particular, its dimension is

$$\dim\coker p^\ast =\dim \ker (i^\ast: H^1(C, \mathcal{O}_C)\twoheadrightarrow H^1(C, \mathcal{O}_C(D)))=\dim H^1(C, \mathcal{O}_C)-\dim H^1(C, \mathcal{O}_C(D))$$

Applying equation (1), we get

$$\dim\coker p^\ast=\dim H^1(C, \mathcal{O}_C)-\dim H^0(C, \mathcal{O}_C(K_C-D))^\vee=g-\ell(K_C-D)$$

Since the difference between $\deg(D)+1$ and $\ell(D)$ in the inequality ($3$) is precisely the dimension of the cokernel, these computations recover [Proposition 3](#prop3){: data-lid="lk2wi" }. In other words, $\ell(K_C-D)$ measures how far $\ell(D)$ is from its upper bound $\deg D+1$. This is originally a problem of counting $1$-forms that vanish along $D$, which Serre duality allows us to rewrite as $\ell(K_C-D)$.

For example, suppose that $\deg D$ is so large that $\deg(K_C-D)<0$. Then $\ell(K_C-D)=0$, and the Riemann–Roch theorem gives

$$\ell(D)=\deg D+1-g$$

Thus, as the genus grows, divisors of the same degree produce smaller spaces. In general, however, the term $\ell(K_C-D)$ also comes into play. Note that, by definition, this term may depend not only on the degree of $D$ but also on how $D$ is related to the canonical class $K_C$.

As another special case, set $D=0$ to get

$$\ell(0)-\ell(K_C)=\deg D+1-g$$

Since $\deg D=0$ and $\ell(0)=1$, it follows that $\ell(K_C)=g$. Next, setting $D=K_C$ gives

$$\ell(K_C)-\ell(0)=\deg K_C +1-g$$

which recovers the computation $\deg(K_C)=2g-2$ in [§Canonical Line Bundle, ⁋Example 10](/en/math/algebraic_varieties/canonical_bundle#ex10){: data-lid="ici1z" }. In that example, we quoted the degree-genus formula as well known and deduced $\deg(K_C)$ from it (which is also more faithful to the history), but we will see shortly in [Proposition 7](#prop7){: data-lid="em01e" } that the degree-genus formula is a special case of the Riemann–Roch theorem.

In any case, the computations so far can be summarized as follows. The number $\ell(D)-1$ is the dimension of the complete linear system of $D$, and $\ell(K_C - D)$ is a correction term that $K_C$ imposes on $D$, which vanishes in large degree and reflects the geometry of $K_C$ in small degree.

::: Example 4
**$\mathbb{P}^1$**: The genus of $\mathbb{P}^1$ is $g = 0$, and the canonical divisor is $K_{\mathbb{P}^1} = -2H$ ([§Canonical Line Bundle, ⁋Example 8](/en/math/algebraic_varieties/canonical_bundle#ex8){: data-lid="37laf" }). On the other hand, we showed in [§Line Bundles and Vector Bundles, ⁋Example 16](/en/math/algebraic_varieties/line_bundles#ex16){: data-lid="85tmq" } that the global sections of $\mathcal{O}_{\mathbb{P}^1}(d)$ are the homogeneous polynomials of degree $d$, so

$$\ell(dH) = d+1 \quad (d \ge 0), \qquad \ell(dH) = 0 \quad (d < 0)$$

Let us check the Riemann–Roch formula. For $D = dH$ we have $\deg D = d$ and $K_C - D = (-2-d)H$, so

$$\ell(dH) - \ell(-2H-dH) = d + 1 - 0 = d + 1$$

and both sides are equal to $d+1$.
:::

::: Example 5 (Elliptic curve)
In the genus $1$ case $g = 1$, the computations above give $\deg K_C=2g-2=0$ and $\ell(K_C)=g=1$. Since $\ell(K_C)=1>0$, there exists, as noted earlier, an effective divisor linearly equivalent to $K_C$. But $\deg K_C=0$ and the only effective divisor of degree $0$ is $0$, so $K_C\sim 0$. The Riemann–Roch formula then becomes

$$\ell(D) - \ell(-D) = \deg D$$

In particular, if $\deg D > 0$ then $\ell(-D) = 0$, so $\ell(D) = \deg D$.

The case $\deg D=0$ is the small-degree situation mentioned above. By inequality ($3$), either $\ell(D)=0$ or $\ell(D)=1$. If $\ell(D)=1$, there is a unique effective divisor linearly equivalent to $D$, and since it has degree $0$, it must be $0$. Therefore $D\sim 0$. Conversely, if $D\sim 0$, then $\mathcal{O}_C(D)\cong \mathcal{O}_C$, so $\ell(D)=1$. Thus the term $\ell(K_C-D)$ is $1$ when $D$ is linearly equivalent to $0$, and $0$ otherwise.
:::

Since $K_C \sim 0$, Riemann–Roch is especially simple on an elliptic curve. When $\deg D > 0$, the correction term $\ell(K_C-D)=\ell(-D)$ vanishes, so $\ell(D)$ is completely determined by $\ell(D)=\deg D$. The effect of the correction term becomes more intricate as the genus increases, and $g=1$ is the simplest nontrivial case in this progression.

::: Example 6 ($g=2$)
Let us now go one step further and look at the case $g=2$. Here $\deg K_C = 2g - 2 = 2$ and $\ell(K_C)=2$, and setting $D=p$ in [Proposition 3](#prop3){: data-lid="1khga" } gives

$$\ell(p)-\ell(K_C-p)=2-g$$

If $\ell(p)\ge 2$, there would exist a morphism $C\rightarrow\mathbb{P}^1$ of degree 1, so that $C\cong\mathbb{P}^1$, contradicting $g=2$. Hence $\ell(p)=1$, and since $2-g=0$ in the equation above, $\ell(K_C-p)=\ell(p)=1=\ell(K_C)-1<\ell(K_C)$. As this holds for all $p\in C$, $\lvert K_C\rvert$ is basepoint-free, and therefore the canonical map

$$\varphi_{K_C}:C\rightarrow \mathbb{P}^1$$

is well-defined. The preimage of a hyperplane in $\mathbb{P}^1$, that is, of a point of $\mathbb{P}^1$, is an effective divisor linearly equivalent to $K_C$, and since this map has degree $2$, we can write $K_C$ as a sum of two points $p_1+p_2$.

Next, we apply Riemann–Roch to the multiples $D=d\cdot p$ of a point $p$ to see how $\ell(D)$ varies with $d$. For small $d$, where $\ell(K_C-D)$ is still nonzero, special behavior occurs, but as $d$ grows, $\ell(D)$ becomes linear in $d$.

1. The case $d=1$ was already treated above. Here $\ell(p)=1$, and $\ell(K_C-p)=1$ by Riemann–Roch.
2. For $d=2$, if $2p\sim K_C$, then $\ell(2p)=2$. In this case $p$ is called a *Weierstrass point*. This condition says exactly that the two points in some fiber of the canonical map $\varphi_{K_C}$ above coincide at $p$. At a general point, $2p\not\sim K_C$, so $\ell(2p)=1$.
3. If $d\ge 3$, then $\deg(K_C-D)=2-d<0$, so $\ell(K_C-D)=0$, and therefore $\ell(D)=d-1$.
:::

The canonical map $\varphi_{K_C}: C \rightarrow \mathbb{P}^1$ for $g=2$ in the example above is a 2:1 branched covering. When $\mathbb{K}=\mathbb{C}$, let $b$ be the number of branch points. Since the two points over a branch point collapse into one, comparing Euler characteristics gives $2-2g=2\cdot 2-b$, that is, $b=6$. Hence $C$ has six Weierstrass points.

{% diagram Math/Algebraic_Varieties/Riemann_Roch_Theorem-1.svg width="26.63em" alt="The canonical map of a genus 2 curve and its six Weierstrass points" %}

More generally, a curve of genus $g \ge 2$ is called a *hyperelliptic curve* if it admits a degree 2 covering of $\mathbb{P}^1$, and a *non-hyperelliptic curve* otherwise. Note that curves of genus $0,1$ are by convention not considered hyperelliptic.

For $C$ with $g\geq 2$, let us now examine the morphism $\varphi_{K_C} : C \rightarrow \mathbb{P}^{g-1}$ defined by the complete linear system $\lvert K_C\rvert$ of the canonical bundle $K_C$. We verified above that $\deg K_C = 2g - 2$ and $h^0(K_C) = g$, so the codomain of $\varphi_{K_C}$ is $\mathbb{P}^{g-1}$. However, $\varphi_{K_C}$ is not a closed embedding when $C$ is hyperelliptic, as we have already seen for $g=2$, where it is a $2:1$ covering map. A concrete computation shows that in the hyperelliptic case, $\varphi_{K_C}$ is the composition of the hyperelliptic covering $C\rightarrow \mathbb{P}^1$ with the Veronese map $\mathbb{P}^1 \hookrightarrow \mathbb{P}^{g-1}$.

## Degree-genus formula

In [§Canonical Line Bundle, ⁋Example 10](/en/math/algebraic_varieties/canonical_bundle#ex10){: data-lid="ssxo8" }, we quoted the following proposition as a well-known fact in order to show that $\deg K_C=2g-2$. We can now prove it rigorously, although the argument runs in exactly the opposite direction. There we used the adjunction formula and the degree-genus formula to prove that $\deg K_C=2g-2$, whereas here we derive the degree-genus formula from $\deg K_C=2g-2$ and the adjunction formula. Note that the degree of $K_C$ was already obtained from Riemann–Roch, without using the degree-genus formula, before [Example 4](#ex4){: data-lid="2zcj4" }.

::: Proposition 7 (Degree-genus formula)
For a smooth plane curve $C \subseteq \mathbb{P}^2$ of degree $d$,

$$g(C) = \frac{(d-1)(d-2)}{2}$$

:::

::: Proof
By the adjunction formula of [§Canonical Line Bundle, ⁋Proposition 9](/en/math/algebraic_varieties/canonical_bundle#prop9){: data-lid="p82wt" }, $K_C = (K_{\mathbb{P}^2} + C)\vert_C = (d-3)H\vert_C$. Hence $\deg K_C = d(d-3)$, and substituting this into $\deg K_C = 2g - 2$ yields

$$d(d-3) = 2g - 2 \implies g = \frac{d(d-3) + 2}{2} = \frac{(d-1)(d-2)}{2}$$

:::

This formula directly computes a geometric property of plane curves. For example, a smooth plane cubic has genus 1, so it is an elliptic curve, the case treated in [Example 5](#ex5){: data-lid="karg6" }. On the other hand, for $d = 1, 2$ we obtain $g = 0$, reflecting the fact that lines and conics are birationally equivalent to $\mathbb{P}^1$. A line is itself isomorphic to $\mathbb{P}^1$. For a smooth conic, projection from a point on it gives a birational map between the conic and $\mathbb{P}^1$, which by [§Rational Maps, ⁋Proposition 10](/en/math/algebraic_varieties/rational_maps#prop10){: data-lid="j7otg" } is equivalent to their function fields being isomorphic.

::: Example 8
Let us compute the genus for various degrees $d$. In degree 3 (cubic) we have $g = \frac{2 \cdot 1}{2} = 1$, an elliptic curve. In degree 4 (quartic) we have $g = \frac{3 \cdot 2}{2} = 3$, and in degree 5 (quintic) we have $g = \frac{4 \cdot 3}{2} = 6$. Since the genus grows rapidly with degree, smooth plane curves of higher degree have increasingly complex topological structure.
:::

---

**References**

**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[Sha]** I. R. Shafarevich, *Basic Algebraic Geometry I: Varieties in Projective Space*, Springer, 2013.

---

[^1]: This agrees with the definition of the Euler characteristic as an alternating sum over cohomology.
