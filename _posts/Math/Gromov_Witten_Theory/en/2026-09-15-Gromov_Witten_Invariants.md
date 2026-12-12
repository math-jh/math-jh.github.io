---
title: "Gromov-Witten Invariants"
description: "We define genus-zero Gromov-Witten invariants on convex targets. From the point mapping, string, divisor, and splitting axioms and the linear equivalence of boundary divisors, we derive Kontsevich's formula for the number of rational curves in the projective plane."
excerpt: "Genus-0 Gromov-Witten invariants of convex targets, their axioms, and Kontsevich's formula"

categories: [Math / Gromov-Witten Theory]
permalink: /en/math/gromov-witten_theory/gromov-witten_invariants
sidebar: 
    nav: "gromov-witten_theory-en"

date: 2026-09-15
weight: 3
translated_at: 2026-09-18T15:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-09T19:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we constructed the moduli of stable maps. Now, on this space, let us express the condition that a curve must pass through given points or subvarieties, and count the curves satisfying these conditions simultaneously. This condition is expressed as a cohomology class pulled back via the evaluation map, and the integral of their product over the moduli is the Gromov-Witten invariant.

In this post, we define genus $0$ Gromov-Witten invariants for a convex target, and examine how their fundamental properties arise from the geometry of the moduli. The morphism that forgets marked points yields the string axiom and the divisor axiom, and the boundary where the domain splits into two components yields the splitting axiom and the WDVV equation. Because these properties relate invariants for different conditions and degrees, they are used to compute in practice the integral over the moduli given in the definition.

Following [FP], which we began in the previous post, we develop these properties and conclude this series by deriving, as an application, the Kontsevish formula, which computes, in $\mathbb{P}^2$, for $3d-1$ general points, the number of degree $d$ rational curves $N_d$ passing through them. This number is expressed as a Gromov-Witten invariant, and using the properties previewed above, it can be computed recursively from the values of lower degrees.

## Gromov-Witten Invariants

We compute the incidence condition that the $i$-th marked point of a stable curve passes through a subvariety $\Gamma_i\subseteq X$ by transferring it via the evaluation map $\ev_i:\overline{\mathcal{M}}_{0,n}(X,\beta)\rightarrow X$ to the cohomology class on the moduli stack $\overline{\mathcal{M}}_{0,n}(X,\beta)$ given by $\ev_i^\ast[\Gamma_i]$. Intuitively, their product corresponds to the class satisfying all of these conditions, so integrating their product over the entire moduli yields the number corresponding to the count of stable maps satisfying all conditions simultaneously.

We have already seen in [§Moduli Space of Stable Maps, ⁋Proposition 5](/en/math/gromov-witten_theory/moduli_of_stable_maps#prop5){: data-lid="5omgf" } that $\overline{\mathcal{M}}_{0,n}(X,\beta)$ is a smooth proper Deligne–Mumford stack. Therefore, in particular, [\[Stacks\] §Integration on Deligne–Mumford Stacks, ⁋Definition 4](/en/math/stacks/integration_on_deligne_mumford_stacks#def4){: data-lid="7zvbr" } applies well.

::: Definition 1
For given cohomology classes $\gamma_1,\ldots,\gamma_n\in H^\ast(X,\mathbb{Q})$, we define the *Gromov-Witten invariant* by

$$\langle\gamma_1,\ldots,\gamma_n\rangle_{0,n,\beta}=\int_{\overline{\mathcal{M}}_{0,n}(X,\beta)}\ev_1^\ast\gamma_1\smile\cdots\smile\ev_n^\ast\gamma_n$$

.
:::

For example, as seen in [\[Stacks\] §Integration on Deligne–Mumford Stacks, ⁋Lemma 3](/en/math/stacks/integration_on_deligne_mumford_stacks#lem3){: data-lid="e9fi8" }, the value of the above expression is generally a rational number. 

In addition, several facts follow directly from the definition. First, in general, when swapping two insertions $\gamma_i,\gamma_j$, a Koszul sign

$$(-1)^{\deg\gamma_i\deg\gamma_j}$$

arises. However, in our case, since we are only interested in classes obtained via the cycle class map

$$A^k(X)_\mathbb{Q}\rightarrow H^{2k}(X, \mathbb{Q})$$

, the following axioms are stated for the case where all $\gamma_i$ are of even degree. In particular, the invariant does not depend on the order of the insertions.

On the other hand, when each $\gamma_i$ is homogeneous, the invariant is $0$ if the degree of the integrand does not match the (virtual) dimension of the moduli stack. Therefore, for a genus $0$ primary Gromov-Witten invariant to possibly be non-zero,

$$\vdim_\mathbb{C}\overline{\mathcal{M}}_{0,n}(X,\beta)=\sum_{i=1}^n\codim\gamma_i=\int_\beta c_1(T_X)+\dim X+n-3$$

must hold. 

Now let us express $N_d$ as a Gromov-Witten invariant. Letting $X=\mathbb{P}^2$ and denoting the class of a line by $h\in H^2(\mathbb{P}^2)$, $h^2$ is the class of a point. If we write the curve class of degree $d$ simply as $d$, then since $c_1(T_{\mathbb{P}^2})=3h$,

$$\vdim\overline{\mathcal{M}}_{0,n}(\mathbb{P}^2,d)=3d-1+n$$

holds. Here, the condition of passing through a point has codimension $2$, so as seen above, for the $n$ point conditions to match the virtual dimension, we must have $2n=3d-1+n$, that is, $n=3d-1$. Therefore, we naturally obtain

$$N_d=\langle h^2,\ldots,h^2\rangle_{0,3d-1,d}$$

. 

In fact, if we choose $3d-1$ points $q_1,\ldots,q_{3d-1}\in\mathbb{P}^2$ in general position, any stable map satisfying these point conditions does not lie on the boundary or on a multiple cover. Thus, each point in the fiber of the evaluation map over a point is of the form $(\mathbb{P}^1,p_1,\ldots,p_{3d-1},\mu)$, where $\mu:\mathbb{P}^1\rightarrow\mathbb{P}^2$ is birational to its image. Furthermore, under the general point condition, each $q_i$ lies on a smooth point of the image curve, so the marked point $p_i$ satisfying $\mu(p_i)=q_i$ is also uniquely determined. In particular, such a stable map has no non-trivial automorphisms, and since each general evaluation fiber is reduced, this stable map is counted with multiplicity exactly $1$, without any stack-theoretic weights or intersection multiplicities.

Now, if we associate to each stable map its image curve $\mu(\mathbb{P}^1)$, this becomes a degree $d$ rational plane curve passing through $q_1,\ldots,q_{3d-1}$; conversely, given such a curve $C\subset\mathbb{P}^2$, we can recover the stable map by taking its normalization

$$\mathbb{P}^1\rightarrow C\hookrightarrow\mathbb{P}^2$$

and choosing the unique preimage of each $q_i$ as a marked point. Therefore, under the general point condition, the points of the evaluation fiber are in one-to-one correspondence with the degree $d$ rational plane curves passing through $q_1,\ldots,q_{3d-1}$, and since each point is counted with multiplicity $1$, $N_d=\langle h^2,\ldots,h^2\rangle_{0,3d-1,d}$ holds.

First, as the simplest example, we compute the following.

::: Proposition 2
For $n\geq3$, we have $\overline{\mathcal{M}}_{0,n}(X,0)\cong\overline{\mathcal{M}}_{0,n}\times X$, and

$$\langle\gamma_1,\ldots,\gamma_n\rangle_{0,n,0}=\begin{cases}\displaystyle\int_X\gamma_1\smile\gamma_2\smile\gamma_3&(n=3)\\0&(n\geq4)\end{cases}$$
:::
::: Proof
Since a stable map with $\beta=0$ is a constant map sending the domain to a point $x\in X$, the remaining data is simply an $n$-pointed stable curve $(C,p_1,\ldots,p_n)$ and the point $x$. Therefore, $\overline{\mathcal{M}}_{0,n}(X,0)\cong\overline{\mathcal{M}}_{0,n}\times X$, and under this isomorphism every $\ev_i$ becomes the projection $\mathrm{pr}_X$ onto the second component. Then

$$\ev_1^\ast\gamma_1\smile\cdots\smile\ev_n^\ast\gamma_n=\mathrm{pr}_X^\ast(\gamma_1\smile\cdots\smile\gamma_n)$$

and by the product integration formula in [\[Stacks\] §Integration on Deligne–Mumford Stacks, §§Product Spaces and Diagonal Intersections](/en/math/stacks/integration_on_deligne_mumford_stacks#product-spaces-and-diagonal-intersections){: data-lid="v64ai" }, integrating this over $\overline{\mathcal{M}}_{0,n}\times X$ yields

$$\left(\int_{\overline{\mathcal{M}}_{0,n}}1\right)\left(\int_X\gamma_1\smile\cdots\smile\gamma_n\right)$$

Now, since $\dim\overline{\mathcal{M}}_{0,n}=n-3>0$ for $n\geq4$, the first factor is $0$; and for $n=3$, since $\overline{\mathcal{M}}_{0,3}$ is a point, it is $1$.
:::

## Axioms of Gromov–Witten Invariants

We now examine one by one the axioms that the Gromov–Witten invariants defined above must satisfy. First, between the moduli spaces of stable maps, there exists a forgetful morphism

$$\pi:\overline{\mathcal{M}}_{0,n+1}(X,\beta)\rightarrow\overline{\mathcal{M}}_{0,n}(X,\beta)$$

that forgets the last marked point and stabilizes the domain again if necessary.

As seen in the previous post, this morphism plays the role of the universal curve. Indeed, if we fix a stable map $(C,p_1,\ldots,p_n,\mu)$, the fiber over it can be regarded as the last marked point $p_{n+1}$ moving in the domain $C$. In other words, restricting the $(n+1)$-th evaluation map to this fiber yields the original map

$$\ev_{n+1}\vert_C=\mu:C\rightarrow X$$

Meanwhile, for $i\leq n$, the evaluation values of the existing marked points do not change even when the last marked point is forgotten. In fact, the only components that can be mapped to a point during the stabilization process are those on which $\mu$ is constant, so even if such a component is contracted, the images of the existing marked points are preserved. Therefore,

$$\ev_i^{(n+1)}=\ev_i^{(n)}\circ\pi,\qquad i=1,\ldots,n$$

holds. In the following, when there is no risk of confusion, we omit the superscripts and simply write $\ev_i=\ev_i\circ\pi$.

Now, placing the class $1\in H^0(X)$ on the last marked point means imposing no condition on that point; hence, if there is a stable map satisfying the remaining conditions, we obtain a $1$-dimensional family of solutions by freely moving the new marked point on the domain. For this reason, the dimensions do not match when computing the Gromov–Witten invariant, so its value becomes $0$. The only cases where this could be an issue are when $\beta=0$ and $n\leq 2$, where the moduli space may behave discontinuously due to stability. Formally, this can be stated as follows.

::: Proposition 3 (String axiom)
If $\beta\neq0$ or $n\geq3$, then

$$\langle\gamma_1,\ldots,\gamma_n,1\rangle_{0,n+1,\beta}=0$$
:::
::: Proof
By assumption, $\overline{\mathcal{M}}_{0,n}(X,\beta)$ is defined, so we can use $\pi$. By $\ev_i=\ev_i\circ\pi$ and [\[Stacks\] §Integration on Deligne–Mumford Stacks, ⁋Proposition 7](/en/math/stacks/integration_on_deligne_mumford_stacks#prop7){: data-lid="4bxwp" }, we have

$$\langle\gamma_1,\ldots,\gamma_n,1\rangle_{0,n+1,\beta}=\int_{\overline{\mathcal{M}}_{0,n+1}(X,\beta)}\pi^\ast\Bigl(\prod_{i=1}^n\ev_i^\ast\gamma_i\Bigr)=\int_{\overline{\mathcal{M}}_{0,n}(X,\beta)}\pi_\ast(1)\smile\prod_{i=1}^n\ev_i^\ast\gamma_i$$

However, since $\pi$ is a morphism of relative dimension $1$, the pushforward $\pi_\ast(1)$ of the fundamental class is a class of degree $-2$, and hence is $0$.
:::

Meanwhile, if we examine the proof above, what ultimately makes the integral $0$ is $\pi_\ast (1)$. Thus, if this time we place the class of a divisor $D$ on the last marked point instead of $1$, then $\pi_\ast(\ev_{n+1}^\ast D)$ becomes a class of degree $0$, so that the integration is carried out in the correct dimension. That is, we obtain the following.

::: Proposition 4 (Divisor axiom)
If $D\in H^2(X,\mathbb{Q})$ and $\beta\neq0$, then

$$\langle\gamma_1,\ldots,\gamma_n,D\rangle_{0,n+1,\beta}=\left(\int_\beta D\right)\langle\gamma_1,\ldots,\gamma_n\rangle_{0,n,\beta}$$
:::
::: Proof
Since $\pi$ is a proper flat representable family of nodal curves, by [\[Stacks\] §Integration on Deligne–Mumford Stacks, ⁋Proposition 8](/en/math/stacks/integration_on_deligne_mumford_stacks#prop8){: data-lid="mf2jg" }, the value of $\pi_\ast(\ev_{n+1}^\ast D)$ is computed by the integral over the scheme fiber, and on the fiber over a stable map $(C,p_\bullet,\mu)$, $\ev_{n+1}$ is $\mu$, so that value is

$$\int_C\mu^\ast D=\int_{\mu_\ast[C]}D=\int_\beta D$$

Therefore, $\pi_\ast(\ev_{n+1}^\ast D)$ is a constant $\int_\beta D$ independent of the fiber, and substituting this into the same projection formula computation as in the proof of [Proposition 3](#prop3){: data-lid="y5lor" }, the remaining integral is $\langle\gamma_1,\ldots,\gamma_n\rangle_{0,n,\beta}$.
:::

While all the results above arose from the forgetful morphism, what gave rich combinatorial data to the moduli space was its boundary structure. For a partition of the set of marked points $\{1,\ldots,n\}=A\sqcup B$ and a decomposition of the effective class $\beta=\beta_1+\beta_2$, we denote the locus of stable maps whose domain splits at a single node with $A$ and $\beta_1$ and with $B$ and $\beta_2$ lying on each respective piece by $D(A,B;\beta_1,\beta_2)$. 

Then the $D(A, B; \beta_1, \beta_2)$ obtained in this way becomes a codimension $1$ locus of the entire moduli space, that is, a divisor. Since the two pieces have no names, $D(A,B;\beta_1,\beta_2)$ and $D(B,A;\beta_2,\beta_1)$ are the same divisor, and it is known that the boundary of the entire moduli space is the union of these divisors, which form normal crossings étale-locally on the stack. 

Now, when neither $A$ nor $B$ is empty, each component is the image of the gluing morphism from [§Moduli Space of Stable Maps, §§Moduli Space of Stable Maps](/en/math/gromov-witten_theory/moduli_of_stable_maps#moduli-space-of-stable-maps){: data-lid="qcz34" },

$$\overline{\mathcal{M}}_{0,A\cup\{\bullet\}}(X,\beta_1)\times_X\overline{\mathcal{M}}_{0,B\cup\{\bullet\}}(X,\beta_2)\rightarrow\overline{\mathcal{M}}_{0,n}(X,\beta)$$

and since the two pieces can be distinguished, this morphism is an isomorphism onto its image. That is, the condition that the two pieces are joined at the node can be interpreted via the fiber product above as the condition that $(\ev_\bullet,\ev_\bullet)$ lands in the diagonal $\Delta_X\subseteq X\times X$.

Meanwhile, we have already seen in [\[Stacks\] §Integration on Deligne–Mumford Stacks, ⁋Proposition 9](/en/math/stacks/integration_on_deligne_mumford_stacks#prop9){: data-lid="9wmoh" } how to compute the refined class in such situations. If we write the moduli of the two pieces as $M_A=\overline{\mathcal{M}}_{0,A\cup\{\bullet\}}(X,\beta_1)$ and $M_B=\overline{\mathcal{M}}_{0,B\cup\{\bullet\}}(X,\beta_2)$, then because no excess components arise in this intersection for a convex target, integrating over $D(A,B;\beta_1,\beta_2)$ the class $\prod_i\ev_i^\ast\gamma_i$ is equivalent to computing the integral against the refined fundamental class,

$$\int_{M_A\times M_B}\Bigl(\prod_{a\in A}\ev_a^\ast\gamma_a\otimes\prod_{b\in B}\ev_b^\ast\gamma_b\Bigr)\smile(\ev_\bullet,\ev_\bullet)^\ast[\Delta_X]$$

To compute this, let us fix for $H^\ast(X,\mathbb{Q})$ a homogeneous basis $T_0,\ldots,T_m$ and a Poincaré dual basis $T^0,\ldots,T^m$. In what follows, we consider only the case where $H^{\mathrm{odd}}(X)=0$. Then the class of the diagonal can be decomposed as 

$$[\Delta_X]=\sum_kT_k\otimes T^k$$

and using this, we can split the above integral into an integral over $M_A$ and an integral over $M_B$. Of course, we assume here that $M_A$ and $M_B$ satisfy the stability condition.

::: Proposition 5 (Splitting axiom)
For data $(A,B;\beta_1,\beta_2)$ satisfying the stability condition, if $A,B$ are non-empty, then

$$\int_{D(A,B;\beta_1,\beta_2)}\prod_{i=1}^n\ev_i^\ast\gamma_i=\sum_k\langle\gamma_A,T_k\rangle_{0,\lvert A\rvert+1,\beta_1}\langle T^k,\gamma_B\rangle_{0,\lvert B\rvert+1,\beta_2}$$

holds.
:::

Of course, each component inside the sum on the right-hand side is non-$0$ only in the correct dimension, so we could write the formula including this condition, but since it is not necessary, we maintain this form.  

The above calculation shows how to compute the integral in a state where a stable map with a smooth domain is already *broken* once, that is, when the domain has degenerated once into a nodal curve. However, there is more than one way to degenerate a stable map with a smooth domain in this manner. In the minimal case where four marked points, $\{1,2,3,4\}$, are given, there are three ways to divide them into two pieces:

$$\{1,2\}\sqcup\{3,4\},\qquad \{1,3\}\sqcup\{2,4\},\qquad \{1,4\}\sqcup\{2,3\}$$

and we have already explained that the boundaries reached in this way have completely different configurations of components. Nevertheless, our next result is that they do not differ up to linear equivalence. 

Since the claim concerns the domain of a stable map with four marked points, it suffices to verify it only on the moduli space $\overline{\mathcal{M}}_{0,4}$. After taking into account the automorphisms $\PGL_2$, choosing the positions of four points on a smooth curve $\mathbb{P}^1$ is precisely equivalent to fixing three points $p_1,p_2,p_3$ to $0,1,\infty$ and then freely determining the position of $p_4$. Then the three partitioning methods examined above become limits where this fourth point collides with one of $p_1,p_2,p_3$, and since the position of $p_4$ is the coordinate on $\overline{\mathcal{M}}_{0,4}\cong\mathbb{P}^1$, moving $p_4$ in this way is precisely the linear equivalence connecting these different configurations. 

Now this argument can be applied to any moduli space $\overline{\mathcal{M}}_{0,n}(X,\beta)$ with $n\geq 4$ by choosing four points of interest and applying it to those points. For convenience of exposition, let us take the first four points as our points of interest; then the result of the above discussion is as follows.

::: Proposition 6 (WDVV equation)
For $n\geq4$ and $\gamma_1,\ldots,\gamma_n\in H^{\mathrm{even}}(X,\mathbb{Q})$,

$$\sum_{\substack{A\ni1,2\\ B\ni3,4\\ \beta_1+\beta_2=\beta}}\sum_k\langle\gamma_A,T_k\rangle_{0,\lvert A\rvert+1,\beta_1}\langle T^k,\gamma_B\rangle_{0,\lvert B\rvert+1,\beta_2}=\sum_{\substack{A\ni1,3\\ B\ni2,4\\ \beta_1+\beta_2=\beta}}\sum_k\langle\gamma_A,T_k\rangle_{0,\lvert A\rvert+1,\beta_1}\langle T^k,\gamma_B\rangle_{0,\lvert B\rvert+1,\beta_2}=\sum_{\substack{A\ni1,4\\ B\ni2,3\\ \beta_1+\beta_2=\beta}}\ldots$$

holds.
:::

::: Proof
By forgetting the map to $X$, stabilizing the domain curve, and leaving only the first four marked points, we obtain a morphism

$$\phi:\overline{\mathcal{M}}_{0,n}(X,\beta)\rightarrow\overline{\mathcal{M}}_{0,4}$$

The preimage of the boundary point $\{1,2\}\sqcup\{3,4\}$ is the union over $A\ni1,2$ and $B\ni3,4$ of the $D(A,B;\beta_1,\beta_2)$, and near a general point of each component, the smoothing parameter of the node gives the same local coordinate on both sides, so this preimage appears with multiplicity $1$. Therefore, pulling back the linear equivalence described above via $\phi^\ast$, we obtain

$$\sum_{\substack{A\ni1,2, B\ni3,4\\ \beta_1+\beta_2=\beta}}D(A,B;\beta_1,\beta_2)\sim\sum_{\substack{A\ni1,3, B\ni2,4\\ \beta_1+\beta_2=\beta}}D(A,B;\beta_1,\beta_2)$$

Now, multiplying both sides by $\prod_i\ev_i^\ast\gamma_i$ and integrating, the two values are equal, and since in each term both $A,B$ contain at least two marked points, applying [Proposition 5](#prop5){: data-lid="0m7u6" } yields both sides of the claim.
:::

## Kontsevich's Formula

As explained in the introduction to this post, our goal is to find $N_d$. To this end, we have seen that the genus $0$ Gromov-Witten invariants indeed capture this value, and having also confirmed the properties of these Gromov-Witten invariants, all that remains is to derive the formula. 

In our setting, $X=\mathbb{P}^2$, and if we set $T_0=1$, $T_1=h$, and $T_2=h^2$, then $T^k=T_{2-k}$. The key idea is to express this value recursively as a formula using [Proposition 6](#prop6){: data-lid="9d28y" }. For this purpose, we must use one fewer of the $3d-1$ conditions imposed by the incidence conditions, and when one point is omitted in this way, we must insert two lines so that the degree of the integral matches to yield a non-$0$ value. That is, given incidence conditions for $3d-2$ points and $2$ lines, we consider a class on the moduli space with $n=3d$ marked points. To use [Proposition 6](#prop6){: data-lid="a8kwg" }, let us place these two lines at the front and set the insertion classes to be

$$\gamma_1=\gamma_2=h^2,\qquad\gamma_3=\gamma_4=h,\qquad\gamma_5=\cdots=\gamma_n=h^2$$

Then the sum of the codimensions is indeed $2(3d-2)+2=6d-2$, and we can verify that this is equal to $\vdim\overline{\mathcal{M}}_{0,3d}(\mathbb{P}^2,d)-1=6d-2$.

::: Theorem 7 (Kontsevich)
For $d\geq2$,

$$N_d=\sum_{\substack{d_1+d_2=d\\ d_1,d_2\geq1}}N_{d_1}N_{d_2}\left[d_1^2d_2^2\binom{3d-4}{3d_1-2}-d_1^3d_2\binom{3d-4}{3d_1-1}\right]$$

holds.
:::
::: Proof
As stated above, we apply [Proposition 6](#prop6){: data-lid="lhuki" } to this setting. The set of remaining marked points $S=\{5,\ldots,n\}$ has $3d-4$ elements, and a partition $A\sqcup B$ is determined by combining a partition of the initial four-point set with a partition of the remaining points $S$ into $S_1\sqcup S_2$. 

{% diagram Math/Gromov_Witten_Theory/Gromov_Witten_Invariants-1.svg width="41.37em" alt="The splittings of the domain on the two sides of the WDVV equation" %}

First, considering the left-hand side of the identity with $A=\{1,2\}\sqcup S_1$, $B=\{3,4\}\sqcup S_2$, and the degree partitioned as $d_1+d_2=d$, each summand is of the form

$$\langle h^2,h^2,(h^2)_{S_1},T_k\rangle_{0,\lvert A\rvert+1,d_1}\langle T_{2-k},h,h,(h^2)_{S_2}\rangle_{0,\lvert B\rvert+1,d_2}$$

If $d_1=0$, then by [Proposition 2](#prop2){: data-lid="uzmtm" }, for the first factor not to be $0$, we must have $S_1=\emptyset$. However, even in this case, for dimension reasons the first factor is

$$\int h^2\smile h^2\smile T_k=0$$

so the case $d_1=0$ contributes nothing to this sum. If $d_2=0$, then for the same reason we must have $S_2=\emptyset$. The difference is that in this case a non-$0$ term appears: first, for the second factor not to be $0$, the integral

$$\int T_{2-k}\smile h\smile h$$

must not be $0$, so we must have $k=2$. Moreover, computing the first factor in the case $k=2$, since $T_2$ is the point class, this value is precisely the $N_d$ we seek. That is, the case $d_2=0$ contributes precisely $N_d$ to the left-hand side of [Proposition 6](#prop6){: data-lid="jvr2t" }, while the case $d_1=0$ makes no contribution to this left-hand side. 

Now let us consider the remaining case, that is, when $d_1,d_2$ are both non-$0$. Then by [Proposition 3](#prop3){: data-lid="w7b4c" }, the contribution from $k=0$ and the contribution from $k=2$ vanish, so only the term for $k=1$ remains. Matching the dimension condition in this case as well, from the dimension condition on the first factor,

$$4+2\lvert S_1\rvert+1=3d_1+2+\lvert S_1\rvert$$

we must have $\lvert S_1\rvert=3d_1-3$, and the value in this case is $d_1N_{d_1}$ by [Proposition 4](#prop4){: data-lid="ybjc8" }. Here, $\lvert S_1\rvert=3d_1-3$ forces $\lvert S_2\rvert=3d_2-1$, and in this situation, the second factor becomes $d_2^3N_{d_2}$ by applying [Proposition 4](#prop4){: data-lid="l70dv" } three times. Now, since the number of ways to choose the set $S_1$ is $\binom{3d-4}{3d_1-3}$, the left-hand side becomes

$$N_d+\sum_{\substack{d_1+d_2=d\\ d_1,d_2\geq1}}d_1d_2^3\binom{3d-4}{3d_1-3}N_{d_1}N_{d_2}$$

It remains to consider the right-hand side, where $A=\{1,3\}\sqcup S_1$ and $B=\{2,4\}\sqcup S_2$. In this case, similarly to what we saw above, each summand is given by

$$\langle h^2,h,(h^2)_{S_1},T_k\rangle_{0,\lvert A\rvert+1,d_1}\langle T_{2-k},h^2,h,(h^2)_{S_2}\rangle_{0,\lvert B\rvert+1,d_2}$$

If $d_1=0$, then the first factor is

$$\int h^2\smile h\smile T_k=0$$

and when $d_2=0$, the second factor also becomes $0$ by the same calculation, so only the case $d_1,d_2\neq 0$ contributes to the sum. In this case, as in the calculation for the left-hand side, only the part for $k=1$ remains, and the dimension conditions force $\lvert S_1\rvert=3d_1-2$ and $\lvert S_2\rvert=3d_2-2$. Now applying [Proposition 4](#prop4){: data-lid="oqs4h" } twice to each factor, the first factor gives $d_1^2N_{d_1}$ and the second factor gives $d_2^2N_{d_2}$; thus, including the number of choices for $S_1$, the right-hand side is

$$\sum_{\substack{d_1+d_2=d\\ d_1,d_2\geq1}}d_1^2d_2^2\binom{3d-4}{3d_1-2}N_{d_1}N_{d_2}$$

Comparing both sides now yields the claimed identity. 
:::

This entire post relied entirely on the fact that $X$ is convex, so that $\overline{\mathcal{M}}_{0,n}(X,\beta)$ is a smooth stack of the expected dimension and therefore the virtual fundamental class coincides with the usual fundamental class. On the other hand, for a general target or in positive genus, the moduli space may have components of dimension larger than the expected dimension, so the fundamental class in [Definition 1](#def1){: data-lid="5tj19" } must be replaced by the virtual fundamental class.

---

**References**

**[FP]** W. Fulton, R. Pandharipande, *Notes on stable maps and quantum cohomology*, in Algebraic Geometry — Santa Cruz 1995, Proc. Sympos. Pure Math. **62**, Part 2, AMS, 1997, pp. 45–96.  
**[CK]** D. A. Cox, S. Katz, *Mirror Symmetry and Algebraic Geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.
