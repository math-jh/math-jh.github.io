---
title: "Symplectic Vector Spaces"
description: "We define symplectic vector spaces and symplectic forms, the foundations of symplectic geometry, and use skew-symmetry and nondegeneracy to prove that every symplectic vector space is even-dimensional."
excerpt: "The definition of symplectic forms, and symplectic quotients"

categories: [Math / Symplectic Geometry]
permalink: /en/math/symplectic_geometry/linear_symplectic_geometry
sidebar: 
    nav: "symplectic_geometry-en"

date: 2023-04-28
weight: 2
translated_at: 2026-06-02T23:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-07T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In physics, momentum is treated as a covector, so the natural mathematical description of phase space is the cotangent bundle $T^\ast M$ of a manifold $M$.

Even apart from physics, $T^\ast M$ is a far more natural setting for symplectic manifolds than the tangent bundle $TM$, because $T^\ast M$ carries a natural symplectic form. Before turning to what a symplectic form is, we first look at symplectic geometry in the setting of linear algebra.

## Symplectic form

::: Definition 1
A finite-dimensional vector space $(V,\omega)$ is called a *symplectic vector space* if the bilinear map $\omega:V\times V\rightarrow \mathbb{R}$ satisfies the following two conditions.

- (Skew-symmetry) For any $v,w\in V$, we have $\omega(v,w)=-\omega(w,v)$.
- (Nondegeneracy) If $\omega(v,w)=0$ for all $w\in V$, then $v=0$.

In this case, $\omega$ is called a *symplectic form*.
:::

It is not difficult to see that every symplectic vector space must be even-dimensional.

::: Lemma 2
Let $V$ be a finite-dimensional vector space and $\omega:V\times V\rightarrow \mathbb{R}$ any skew-symmetric bilinear map. Then there exists a basis $u_1,\ldots, u_k, e_1, \ldots,e_n,f_1,\ldots, f_n$ of $V$ satisfying all of the following conditions.

- For all $v\in V$, we have $\omega(u_i,v)=0$.
- For all $i,j$, we have $\omega(e_i,e_j)=\omega(f_i,f_j)=0$.
- For all $i,j$, we have $\omega(e_i,f_j)=\delta_{ij}$.
:::
::: Proof
First, one can easily check that the set

$$\{u\in V\mid \omega(u,v)=0\text{ for all $v\in V$}\}$$

is a subspace of $V$. We take $u_1,\ldots, u_k$ to be a basis of this subspace. Now write $V=U\oplus W$. We construct a basis $e_1,\ldots, e_n,f_1,\ldots, f_n$ of $W$ as follows.

If $W=\{0\}$, there is nothing more to do, so assume $W\neq\{0\}$ and choose a nonzero vector $e_1\in W$. Since $\omega$ is non-degenerate on $W$, there exists $f_1\in W$ with $\omega(e_1,f_1)\neq 0$, and after rescaling we may assume $\omega(e_1,f_1)=1$. Since $\omega$ is skew-symmetric, it is clear that $\omega(e_1,e_1)=\omega(f_1,f_1)=0$.

Repeating this process, suppose we are given vectors $e_1,\ldots, e_k, f_1,\ldots, f_k\in W$ satisfying the two conditions

- For all $i,j$, we have $\omega(e_i,e_j)=\omega(f_i,f_j)=0$.
- For all $i,j$, we have $\omega(e_i,f_j)=\delta_{ij}$.

Choose an arbitrary vector $e_{k+1}$ of $W$ not belonging to $\span\{e_1,\ldots, e_k,f_1,\ldots, f_k\}\leq W$. If

$$\omega(e_{k+1}, e_i)=\lambda_i,\qquad\omega(e_{k+1},f_i)=\eta_i$$

for each $i=1,\ldots, k$, then by replacing $e_{k+1}$ with the vector

$$e_{k+1}-\sum_{i=1}^k(\eta_i e_i-\lambda_i f_i)$$

we may assume that $e_{k+1}$ satisfies the conditions

$$\omega(e_{k+1},e_i)=\omega(e_{k+1},f_i)=0\qquad\text{for all $i=1,\ldots, k$}$$

Since $\omega$ is non-degenerate on $W$, there exists a vector $f_{k+1}\in W$ with $\omega(e_{k+1},f_{k+1})\neq 0$. Similarly, if

$$\omega(f_{k+1}, e_i)=\lambda_i',\qquad\omega(f_{k+1},f_i)=\eta_i'$$

then by replacing $f_{k+1}$ with the vector

$$f_{k+1}-\sum_{i=1}^k(\eta_i' e_i-\lambda_i' f_i)$$

we may assume that $f_{k+1}$ satisfies the conditions

$$\omega(f_{k+1},e_i)=\omega(f_{k+1},f_i)=0\qquad\text{for all $i=1,\ldots, k$}$$

Finally, after rescaling we may assume $\omega(e_{k+1},f_{k+1})=1$.
:::

In the lemma above, $\omega$ vanishes identically on the subspace $U=\span\{u_1,\ldots, u_k\}$, and it is therefore a symplectic form on the complement $W$ of this subspace. Conversely, if $\omega$ is a symplectic form on a vector space, then nondegeneracy forces $U=0$, and hence every symplectic vector space must be even-dimensional. In this case, the basis

$$e_1,\ldots, e_n, f_1,\ldots, f_n$$

obtained from the lemma is called a *symplectic basis*. We call a linear map preserving the symplectic form a *(linear) symplectomorphism*. By choosing a symplectic basis, one can then verify that any symplectic vector space is symplectomorphic to the space $(\mathbb{R}^{2n},\omega_0)$ from [§Classical Mechanics](/en/math/symplectic_geometry/classical_mechanics){: data-lid="a4c7o" }.

::: Definition 3
Let $(V,\omega)$ be a symplectic vector space and $W\leq V$ an arbitrary subspace. The *symplectic complement* of $W$ is the space

$$W^\omega=\{v\in V\mid\omega(v,w)=0\text{ for all $w\in W$}\}$$

1. If $W\subseteq W^\omega$, then $W$ is called an *isotropic subspace*.
2. If $W^\omega\subseteq W$, then $W$ is called a *coisotropic subspace*.
3. If $W\cap W^\omega=\{0\}$, then $W$ is called a *symplectic subspace*.
4. If $W=W^\omega$, then $W$ is called a *Lagrangian subspace*.
:::

::: Lemma 4
For a symplectic vector space $(V,\omega)$ and a subspace $W$, the following hold.

1. $\dim W+\dim W^\omega=\dim V$, and $(W^\omega)^\omega=W$.
2. $W$ is a symplectic subspace if and only if $W^\omega$ is a symplectic subspace.
3. $W$ is isotropic if and only if $W^\omega$ is coisotropic. Also, $W$ is coisotropic if and only if $W^\omega$ is isotropic.
4. $W$ is Lagrangian if and only if $W$ is isotropic and $\dim W=\frac{1}{2}\dim V$.
:::
::: Proof
1. Since $\omega$ is a non-degenerate pairing, $v\mapsto \omega(v,-)$ defines an injective linear map from $V$ to $V^\ast$ ([\[Linear Algebra\] §Dual Space, ⁋Proposition 4](/en/math/linear_algebra/dual_space#prop4){: data-lid="70m05" }), and since $\dim V=\dim V^\ast$, this is an isomorphism. 
    
    Let the annihilator of $W$ be $W^\perp\subseteq V^\ast$. ([\[Linear Algebra\] §Dual Space, ⁋Definition 7](/en/math/linear_algebra/dual_space#def7){: data-lid="pp42c" }) For any $u\in W^\omega$, we have
    
    $$\omega(u,w)=0\qquad\text{for all $w\in W$}$$
    
    and therefore $\omega(u,-)$ belongs to $W^\perp$. Conversely, for every $\varphi\in V^\ast$ there exists a unique $u\in V$ such that $\varphi=\omega(u,-)$, and if $\varphi\in W^\perp$, then
    
    $$0=\varphi(w)=\omega(u,w)\qquad\text{for all $w\in W$}$$
    
    so $u\in W^\omega$. Thus the isomorphism above restricts to an isomorphism between $W^\omega$ and $W^\perp$. The first equality of 1 is now immediate from

    $$\dim V=\dim W+\dim W^\perp=\dim W+\dim W^\omega$$

    and the equality $(W^\omega)^\omega=W$ follows because $W\subseteq(W^\omega)^\omega$ and, by the first equality, $\dim (W^\omega)^\omega=\dim W$.

2. Since $(W^\omega)^\omega=W$, we have $W\cap W^\omega=(W^\omega)^\omega\cap W^\omega$.
3. If $W\subseteq W^\omega$, then $(W^\omega)^\omega\subseteq W^\omega$, so $W^\omega$ is coisotropic.
4. If $W$ is Lagrangian, then $W=W^\omega$, so $W$ is isotropic, and $\dim W+\dim W^\omega=\dim V$ gives $\dim W=\frac{1}{2}\dim V$. Conversely, if $\dim W=\frac{1}{2}\dim V$, then $\dim W^\omega$ is also $\frac{1}{2}\dim V$, and therefore an isotropic subspace of this dimension is Lagrangian.
:::

## Symplectic quotient

For an $\mathbb{R}$-vector space $V$ and any subspace $W$, the quotient space $V/W$ is always well defined. However, even if $V$ is a symplectic vector space, $V/W$ need not carry the structure of a symplectic vector space in general. For example, if $W$ is odd-dimensional, then so is $V/W$, which therefore cannot be a symplectic vector space.

The same problem arises even if $W$ is even-dimensional. We may try to define a symplectic form on the quotient space $V/W$ by

$$\overline{\omega}([v_1],[v_2])=\omega(v_1,v_2)$$

but for this to be well defined, the value of

$$\omega(v_1+w_1,v_2+w_2)=\omega(v_1,v_2)+\omega(v_1,w_2)+\omega(w_1,v_2)+\omega(w_1,w_2)$$

must coincide with $\omega(v_1,v_2)$. If no condition is imposed on $W$, there is no reason for the last three terms on the right-hand side to be $0$, so in general this does not give a well-defined symplectic form on $V/W$. Assuming that $W$ is isotropic is still not enough, since only the last term $\omega(w_1,w_2)$ then vanishes.

To make this work, we define the quotient space as follows.

::: Lemma 5
Let $(V,\omega)$ be a symplectic vector space and $W$ a coisotropic subspace. Then there exists a unique symplectic structure $\overline{\omega}$ on $W/W^\omega$ such that the pullback of $\overline{\omega}$ under the projection $W\rightarrow W/W^\omega$ coincides with the restriction of $\omega$ to $W$.
:::
::: Proof
For arbitrary $[w_1],[w_2]\in W/W^\omega$, define $\overline{\omega}([w_1],[w_2])=\omega(w_1,w_2)$. Once we know that this formula gives a well-defined symplectic form, the desired property is obvious. First, for any $u_1,u_2\in W^\omega$, we have

$$\omega(w_1+u_1,w_2+u_2)=\omega(w_1,w_2)+\omega(w_1,u_2)+\omega(u_1,w_2)+\omega(u_1,u_2)$$

Since $w_1,w_2,u_1,u_2$ are all elements of $W$ and $u_1,u_2$ are elements of $W^\omega$, the last three terms on the right-hand side are all 0. Therefore $\overline{\omega}$ is well defined. It is skew-symmetric by definition, so it remains to show that $\overline{\omega}$ is non-degenerate. If $[w]\in W/W^\omega$ satisfies $\overline{\omega}([w],[w'])=0$ for all $[w']\in W/W^\omega$, then

$$0=\overline{\omega}([w],[w'])=\omega(w,w')\qquad\text{for all $w'\in W$}$$

so by definition $w\in W^\omega$, and therefore $[w]=0$. Hence $\overline{\omega}$ is non-degenerate.
:::

Every 1-dimensional subspace of a symplectic vector space is isotropic, so by [Lemma 4](#lem4){: data-lid="v63xr" } every codimension-1 subspace $W$ is coisotropic. Applying [Lemma 5](#lem5){: data-lid="kunuo" } to $W$, we obtain a new symplectic vector space whose dimension is 2 less than that of the original space.

---

**References**

**[CdS]** A. Cannas da Silva, *Lectures on Symplectic Geometry*, Lecture Notes in Mathematics 1764, Springer, 2008.  
**[MS]** D. Mcduff and D. Salamon. *Introduction to symplectic topology*. Oxford graduate texts in mathematics. Oxford University Press, 2017.
