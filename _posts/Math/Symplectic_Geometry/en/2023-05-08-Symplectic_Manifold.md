---
title: "Symplectic Manifolds"
description: "We define symplectic manifolds via symplectic forms on manifolds, and introduce their basic properties and structures, including symplectomorphisms, Hamiltonian vector fields, Poisson brackets, and Lagrangian submanifolds."
excerpt: "Definition of symplectic manifolds, symplectomorphisms, Hamiltonian vector fields, and Lagrangian submanifolds"

categories: [Math / Symplectic Geometry]
permalink: /en/math/symplectic_geometry/symplectic_manifold
sidebar: 
    nav: "symplectic_geometry-en"

date: 2023-05-08
weight: 3
translated_at: 2026-09-06T19:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-07T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
After introducing symplectic vector spaces, **[MS]** spends some more time on topics such as the Maslov class. We postpone these until we need them for Floer theory, and instead follow **[CdS]** and define symplectic manifolds first.

::: Definition 1
A *symplectic form* on a manifold $M$ is a differential $2$-form $\omega$ such that $\dd{\omega}=0$ and, for every $p\in M$, $\omega_p:T_pM\times T_pM\rightarrow \mathbb{R}$ is a linear symplectic form. In this case, $(M,\omega)$ is called a *symplectic manifold*. 
:::

If $(M,\omega)$ is a symplectic manifold, then each vector space $T_pM$ carries the linear symplectic form $\omega_p$ ([§Symplectic Vector Spaces, ⁋Definition 1](/en/math/symplectic_geometry/linear_symplectic_geometry#def1){: data-lid="38ndb" }), so $\dim T_pM$ is even, and therefore $M$ must also be even-dimensional. 

## Examples

::: Example 2
1. Give Euclidean space $\mathbb{R}^{2n}$ coordinates $(x_1,\ldots, x_n,y_1,\ldots, y_n)$ and define 

	$$\omega_0=\sum_{i=1}^n \dd{x_i}\wedge \dd{y_i}$$

	This $2$-form has constant coefficients, so $\dd{\omega_0}=0$, and it is nondegenerate because it gives the standard linear symplectic form at each point. We call it the *canonical symplectic form* on $\mathbb{R}^{2n}$. It is precisely the form that appeared on phase space in [§Classical Mechanics](/en/math/symplectic_geometry/classical_mechanics){: data-lid="c2d2r" }.

2. Consider the cotangent bundle $M=T^\ast Q$ of an arbitrary manifold $Q$, with projection $\pi:T^\ast Q\rightarrow Q$. At a point $(q,p)\in T^\ast Q$ (that is, $p\in T_q^\ast Q$), define the *tautological $1$-form* $\lambda$ by 

	$$\lambda_{(q,p)}(\xi)=p\bigl(\dd{\pi_{(q,p)}}(\xi)\bigr),\qquad \xi\in T_{(q,p)}(T^\ast Q)$$

	and set $\omega=-\dd{\lambda}$. In local coordinates $(q_1,\ldots, q_n)$ on $Q$ and the corresponding fiber coordinates $(p_1,\ldots, p_n)$, we have $\lambda=\sum_i p_i\dd{q_i}$, so 

	$$\omega=-\dd{\lambda}=\sum_{i=1}^n \dd{q_i}\wedge \dd{p_i}$$

	This has the same form as in item 1 and is therefore nondegenerate, and $\omega=-\dd{\lambda}$ is closed because it is exact. Thus a cotangent bundle always carries a canonical symplectic structure, and this is the phase space of classical mechanics. 

3. Let $\sigma$ be a nowhere-vanishing $2$-form (i.e., an area form) on an orientable surface $\Sigma$. Since $\Sigma$ is $2$-dimensional, the $3$-form $\dd{\sigma}$ is $0$, and since $\sigma$ is nonzero at each point, it is nondegenerate. Therefore every orientable surface equipped with an area form is a symplectic manifold.
:::

Kähler manifolds, in particular $\mathbb{CP}^n$ with the Fubini--Study form, are also important examples, but they require the language of complex geometry, so we treat them later. 

## Volume Form and Orientation

Nondegeneracy ensures that the top power of $\omega$ does not vanish, which gives a symplectic manifold a natural orientation.

::: Proposition 3
For a $2n$-dimensional symplectic manifold $(M,\omega)$, the $n$-fold wedge product

$$\omega^n=\underbrace{\omega\wedge\cdots\wedge\omega}_{n}$$

is a nowhere-vanishing $2n$-form, that is, a volume form. Therefore, $M$ is orientable.
:::
::: Proof
At each point $p\in M$, $\omega_p$ is a linear symplectic form on $T_pM$, so by [§Symplectic Vector Spaces, ⁋Lemma 2](/en/math/symplectic_geometry/linear_symplectic_geometry#lem2){: data-lid="izpm2" } there exists a basis $e_1,\ldots, e_n,f_1,\ldots, f_n$ of $T_pM$ such that, in terms of the dual basis $e_1^\ast,\ldots, f_n^\ast$,

$$\omega_p=\sum_{i=1}^n e_i^\ast\wedge f_i^\ast$$

(By nondegeneracy, the degenerate part $u_j$ of the lemma does not appear.) Then 

$$\omega_p^n=n!e_1^\ast\wedge f_1^\ast\wedge\cdots\wedge e_n^\ast\wedge f_n^\ast\neq 0$$

Therefore $\omega^n$ is a nowhere-vanishing form of top degree $2n$, that is, a volume form, and so it defines an orientation on $M$. ([\[Manifolds\] §Orientation](/en/math/manifolds/orientation){: data-lid="k5qna" }) 
:::

::: Remark 4
If $M$ is a compact symplectic manifold without boundary, then $\omega$ can never be exact. Indeed, if $\omega=\dd{\alpha}$, then since $\omega$ is closed, 

$$\omega^n=\dd{\alpha}\wedge\omega^{n-1}=\dd{(\alpha\wedge\omega^{n-1})}$$

is exact, so by Stokes' theorem ([\[Manifolds\] §Stokes' Theorem, ⁋Corollary 2](/en/math/manifolds/stokes_theorem#cor2){: data-lid="chdli" }), we have $\int_M\omega^n=0$. This is a contradiction, because $\omega^n$ is a volume form by [Proposition 3](#prop3){: data-lid="10788" } and its integral cannot be $0$. It follows that a closed manifold whose second cohomology vanishes, such as $S^{2n}$ for $n\geq 2$, admits no symplectic structure. 
:::

## Symplectomorphism

The structure-preserving morphisms between symplectic manifolds are the following. 

::: Definition 5
A diffeomorphism $\varphi:M\rightarrow M'$ between two symplectic manifolds $(M,\omega)$ and $(M',\omega')$ is called a *symplectomorphism* if $\varphi^\ast\omega'=\omega$. 
:::

Unlike isometries in Riemannian geometry, symplectomorphisms are always abundant locally, as we will see in the next section and in [Remark 8](#rmk8){: data-lid="z8xyz" }. This is a fundamental difference between symplectic and Riemannian geometry. 

## Hamiltonian Vector Fields and Poisson Brackets

The most important use of nondegeneracy is to turn the differential of a function into a vector field. For each vector field $X$, define the $1$-form $\iota_X\omega$ by $(\iota_X\omega)(Y)=\omega(X,Y)$. Since $\omega$ is nondegenerate, the correspondence $X\mapsto\iota_X\omega$ is an isomorphism between vector fields and $1$-forms (as $C^\infty(M)$-modules).

::: Definition 6
For a symplectic manifold $(M,\omega)$ and a function $H\in C^\infty(M)$, the *Hamiltonian vector field* $X_H$ of $H$ is the unique vector field satisfying 

$$\iota_{X_H}\omega=\dd{H}$$
:::

Since the correspondence above is an isomorphism, such an $X_H$ indeed exists and is unique. When $M=\mathbb{R}^{2n}$ carries the canonical form $\omega_0$, this definition recovers the vector field defined by Hamilton's equations in [§Classical Mechanics, ⁋Proposition 1](/en/math/symplectic_geometry/classical_mechanics#prop1){: data-lid="a02qy" }, so the integral flow of $X_H$ describes the motion of an object with energy $H$. 

This flow preserves $\omega$. Indeed, from Cartan's formula in [\[Manifolds\] §Lie Derivative, ⁋Proposition 4](/en/math/manifolds/Lie_derivative#prop4){: data-lid="v5x0c" } and $\dd{\omega}=0$, we have 

$$\mathcal{L}_{X_H}\omega=\iota_{X_H}\dd{\omega}+\dd{(\iota_{X_H}\omega)}=\dd{(\dd{H})}=0$$

If $\varphi^t$ is the flow of $X_H$, then the derivative of $(\varphi^t)^\ast\omega$ with respect to $t$ is $(\varphi^t)^\ast(\mathcal{L}_{X_H}\omega)$, so $(\varphi^t)^\ast\omega=\omega$ wherever the flow is defined. In other words, each function $H\in C^\infty(M)$ gives rise to a $1$-parameter family of symplectomorphisms. 

::: Definition 7
For a symplectic manifold $(M,\omega)$ and two functions $f,g\in C^\infty(M)$, we define their *Poisson bracket* $\{f,g\}$ by 

$$\{f,g\}=\omega(X_f,X_g)$$
:::

By definition, $\{f,g\}=(\iota_{X_f}\omega)(X_g)=\dd{f}(X_g)=X_g f$, so the Poisson bracket is also the rate of change of $f$ along the flow of $g$. Since $\omega$ is antisymmetric, $\{f,g\}=-\{g,f\}$, and since $X_f$ is a derivation, the Leibniz rule $\{f,gh\}=\{f,g\}h+g\{f,h\}$ holds in each argument. Furthermore, one can show that the condition $\dd{\omega}=0$ is precisely equivalent to the Jacobi identity $\{f,\{g,h\}\}+\{g,\{h,f\}\}+\{h,\{f,g\}\}=0$, and therefore $(C^\infty(M),\{-,-\})$ is a Lie algebra. 

::: Remark 8
Item 1 of [Example 2](#ex2){: data-lid="h1d65" } is not merely a local model. *Darboux's theorem*, which we will discuss in the next post, shows that any symplectic manifold $(M,\omega)$ is symplectomorphic to $(\mathbb{R}^{2n},\omega_0)$ in a neighborhood of each point. In other words, symplectic manifolds have no local invariants such as curvature, and they all look the same locally. This is the precise meaning of the *local abundance* mentioned after [Definition 5](#def5){: data-lid="m18f4" }. 
:::

## Lagrangian Submanifolds

Lagrangian submanifolds are the manifold-level counterpart of the Lagrangian subspaces of linear symplectic geometry ([§Symplectic Vector Spaces, ⁋Definition 3](/en/math/symplectic_geometry/linear_symplectic_geometry#def3){: data-lid="ivmt9" }). They are the most important class of submanifolds in symplectic geometry.

::: Definition 9
A submanifold $L\subseteq M$ of a $2n$-dimensional symplectic manifold $(M,\omega)$ is called a *Lagrangian submanifold* if $\iota^\ast\omega=0$ for the inclusion map $\iota:L\hookrightarrow M$ and $\dim L=n=(\dim M)/2$.
:::

The condition $\iota^\ast\omega=0$ means that at each point $p\in L$, $\omega_p$ is identically $0$ on the tangent space $T_pL\subseteq T_pM$, that is, $T_pL$ is an isotropic subspace. Together with the dimension condition, this implies by [§Symplectic Vector Spaces, ⁋Lemma 4](/en/math/symplectic_geometry/linear_symplectic_geometry#lem4){: data-lid="l47i3" } that each $T_pL$ is a Lagrangian subspace. In short, a Lagrangian submanifold is a submanifold whose tangent space at each point is a Lagrangian subspace.

::: Example 10
1. On a surface, that is, a $2$-dimensional symplectic manifold, any smooth curve (1-dimensional submanifold) is Lagrangian. Indeed, an alternating $2$-form on a $1$-dimensional space is always $0$, so $\iota^\ast\omega=0$ is automatic, and $\dim=1=(1/2)\cdot 2$.

2. Each fiber $T_q^\ast Q$ of the cotangent bundle $T^\ast Q$ ([Example 2](#ex2){: data-lid="9t45b" }) is Lagrangian. In local coordinates, the fiber is $\{q=\text{const}\}$ and its tangent space is spanned by the $\partial/\partial p_i$. Every $\dd{q_i}$ vanishes on this space, so the restriction of $\omega=\sum_i \dd{q_i}\wedge \dd{p_i}$ is $0$. The dimension is also $n=(\dim T^\ast Q)/2$.
:::

In a cotangent bundle, the submanifolds lying along the base $Q$ correspond precisely to $1$-forms, and among them only those given by closed forms are Lagrangian.

::: Proposition 11
For a $1$-form $\alpha$ on a manifold $Q$, the graph

$$\Gamma_\alpha=\{(q,\alpha_q)\mid q\in Q\}\subseteq T^\ast Q$$

is a Lagrangian submanifold with respect to the standard symplectic form $\omega=-\dd{\lambda}$ ([Example 2](#ex2){: data-lid="bv193" }) if and only if $\alpha$ is a closed form ($\dd{\alpha}=0$). In particular, the zero section is always Lagrangian.
:::
::: Proof
Viewing the $1$-form $\alpha$ as a section $s_\alpha:Q\rightarrow T^\ast Q$, $q\mapsto(q,\alpha_q)$, we have $\Gamma_\alpha=s_\alpha(Q)$, and $s_\alpha$ is a diffeomorphism between $Q$ and $\Gamma_\alpha$. The key point is that the tautological $1$-form $\lambda$ ([Example 2](#ex2){: data-lid="dle42" }) pulls back to $s_\alpha^\ast\lambda=\alpha$. Indeed, for any $\xi\in T_qQ$, we have

$$(s_\alpha^\ast\lambda)(\xi)=\lambda_{(q,\alpha_q)}\bigl(\dd{s_\alpha}(\xi)\bigr)=\alpha_q\bigl(\dd{\pi}(\dd{s_\alpha}(\xi))\bigr)=\alpha_q\bigl(\dd{(\pi\circ s_\alpha)}(\xi)\bigr)=\alpha_q(\xi)$$

where the last equality holds because $\pi\circ s_\alpha=\id_Q$. Therefore

$$s_\alpha^\ast\omega=s_\alpha^\ast(-\dd{\lambda})=-\dd{(s_\alpha^\ast\lambda)}=-\dd{\alpha}$$

Since $s_\alpha$ is a diffeomorphism between $Q$ and $\Gamma_\alpha$, the restriction of $\omega$ to $\Gamma_\alpha$ is $0$ if and only if $s_\alpha^\ast\omega=0$, that is, $\dd{\alpha}=0$. The condition $\dim\Gamma_\alpha=\dim Q=n=(\dim T^\ast Q)/2$ always holds, so $\Gamma_\alpha$ is Lagrangian precisely when $\alpha$ is a closed form. In particular, $\alpha=0$ satisfies $\dd{\alpha}=0$, and hence the zero section $\Gamma_0\cong Q$ is Lagrangian.
:::

::: Remark 12
Lagrangian submanifolds even subsume morphisms between symplectic manifolds. Given two symplectic manifolds $(M,\omega)$ and $(M',\omega')$, equip the product $M\times M'$ with the symplectic form $\Omega=\pi^\ast\omega-\pi'^\ast\omega'$, where $\pi,\pi'$ are the projections onto the factors. Then a diffeomorphism $\varphi:M\rightarrow M'$ is a symplectomorphism ([Definition 5](#def5){: data-lid="c6aco" }) if and only if its graph $\Gamma_\varphi=\{(m,\varphi(m))\}$ is a Lagrangian submanifold of $(M\times M',\Omega)$. Indeed, for $j:M\rightarrow M\times M'$, $m\mapsto(m,\varphi(m))$, we have $j^\ast\Omega=j^\ast\pi^\ast\omega-j^\ast\pi'^\ast\omega'=\omega-\varphi^\ast\omega'$ and $\dim\Gamma_\varphi=\dim M=(\dim(M\times M'))/2$, so $\Gamma_\varphi$ is Lagrangian if and only if $\varphi^\ast\omega'=\omega$. That even symplectic morphisms reduce to Lagrangians in this way is summed up in Weinstein's slogan that "a morphism in the symplectic category is a Lagrangian."
:::

---

**References**

**[CdS]** A. Cannas da Silva, *Lectures on Symplectic Geometry*, Lecture Notes in Mathematics 1764, Springer, 2008.  
**[MS]** D. Mcduff and D. Salamon. *Introduction to symplectic topology*. Oxford graduate texts in mathematics. Oxford University Press, 2017.
