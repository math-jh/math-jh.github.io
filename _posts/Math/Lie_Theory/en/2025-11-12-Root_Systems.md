---
title: "Root Systems"
description: "We characterize simple and semisimple Lie algebras through the properties of the Killing form, which is defined from the adjoint representation of a Lie algebra, and cover the foundations of root systems."
excerpt: "Root systems obtained from the adjoint representation, and the Weyl group"

categories: [Math / Lie Theory]
permalink: /en/math/lie_theory/root_systems
sidebar: 
    nav: "Lie_theory-en"

date: 2025-11-12
weight: 3
translated_at: 2026-05-31T16:30:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-12T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Adjoint representation

Every Lie group carries a natural (finite-dimensional) representation $\Ad: G \rightarrow \Aut(\mathfrak{g})$. ([§Lie Groups, ⁋Definition 19](/en/math/lie_theory/Lie_groups#def19){: data-lid="n5zii" }) It sends each $g\in G$ to the differential of the conjugation $h\mapsto ghg^{-1}$ at $h=e$. If we regard both $G$ and $\Aut(\mathfrak{g})$ as Lie groups and differentiate this map, we obtain a representation

$$\ad: \mathfrak{g}\rightarrow \Lie(\Aut(\mathfrak{g}))$$

of $\mathfrak{g}$, and in view of [§Lie Groups, ⁋Theorem 15](/en/math/lie_theory/Lie_groups#thm15){: data-lid="rakza" }, essentially all the information in $\Ad$ is contained in it. Since the Lie algebra of a vector space is just the space itself, we can think of $\mathfrak{g}$ as being represented on the representation space $\mathfrak{g}$, and $\ad$ is computed explicitly by

$$\ad(X)Y=[X,Y]$$

To use the results of representation theory, it was important that any finite-dimensional representation is unitary. The proof of this fact relied on choosing a $G$-invariant inner product on $V$. Strictly speaking, however, what we need is the orthogonal complement, so a non-degenerate symmetric form is enough. A Lie algebra does carry a natural bilinear form.

::: Definition 1
The symmetric bilinear form on a Lie algebra $\mathfrak{g}$ defined by

$$K(X,Y)=\tr(\ad(X)\ad(Y))$$

is called the *Killing form*.
:::

It is clear from the definition that the Killing form is symmetric and $\mathbb{C}$-bilinear. It is moreover already invariant under the adjoint action of $G$, without any further modification. That is, the formula

$$K(\Ad_g(X), \Ad_g(Y))=K(X,Y)$$

holds, and differentiating it at $g=e$ in the direction of $Z$ gives the $\ad$-invariance

$$0=\frac{d}{\dd{t}}\bigg\vert_{t=0}K(\Ad_{\exp(tZ)}X, \Ad_{\exp(tZ)}Y)=K([Z,X],Y)+K(X,[Z,Y])$$

It remains to ask when this form is non-degenerate.

::: Definition 2
A Lie algebra $\mathfrak{g}$ is called *simple* if it is non-abelian and its only ideals are $0$ and itself. A Lie algebra that can be written as a direct sum of simple Lie algebras is called *semisimple*.
:::

The following then holds.

::: Proposition 3
For a finite-dimensional Lie algebra $\mathfrak{g}$, the following are equivalent.

1. $\mathfrak{g}$ is semisimple.
2. The Killing form is non-degenerate.
3. $\mathfrak{g}$ has no nonzero abelian ideal.
4. $\mathfrak{g}$ has no nonzero solvable ideal.
5. The radical of $\mathfrak{g}$ is $0$.
:::

The proof is not important for our present purposes, so we skip it.

## Cartan subalgebra

One of the most powerful tools in linear algebra is diagonalization, and for Lie groups its counterpart was the weight decomposition. ([§Torus Actions, ⁋Definition 4](/en/math/lie_theory/torus_action#def4){: data-lid="59165" }) The corresponding notion for Lie algebras is as follows.

::: Definition 4
A *Cartan subalgebra* of a semisimple Lie algebra $\mathfrak{g}$ is a maximal one among the abelian subalgebras $\mathfrak{h}$ such that $\ad(H)$ is diagonalizable for all $H\in \mathfrak{h}$.
:::

Two diagonalizable operators $A,B$ are simultaneously diagonalizable if and only if they commute, so by definition all elements of $\mathfrak{h}$ are simultaneously diagonalizable. We now use the family $\{H\in \mathfrak{h}\}$ of simultaneously diagonalizable operators to decompose $\mathfrak{g}$. For a *finite* family $A_1,\ldots, A_n$ of simultaneously diagonalizable operators, the decomposition into simultaneous eigenspaces takes the form

$$V=\bigoplus V_\alpha,\qquad \text{$A_i v_\alpha=\lambda_i v_\alpha$ for all $v_\alpha\in V_\alpha$ for all $i$}$$

In our situation, however, $\mathfrak{h}$ is a vector space, so it is better to choose a linear functional $\alpha: \mathfrak{h}\rightarrow \mathbb{C}$ and let $\alpha(H)$ play the role of the eigenvalue of each $H$. This leads to the following definition.

::: Definition 5
Let $\mathfrak{g}$ be a semisimple Lie algebra and $\mathfrak{h}$ a Cartan subalgebra of $\mathfrak{g}$. The elements of

$$\Phi=\left\{\alpha\in \mathfrak{h}^\ast\setminus\{0\}\mid \mathfrak{g}_\alpha\neq 0\right\}$$

are called the *roots* of $\mathfrak{g}$, where

$$\mathfrak{g}_\alpha=\left\{X\in \mathfrak{g}\mid [H,X]=\alpha(H)X\text{ for all $H\in \mathfrak{h}$}\right\}$$

([§Lie Groups, ⁋Definition 19](/en/math/lie_theory/Lie_groups#def19){: data-lid="c0h8n" })
:::

By definition, $\mathfrak{h}$ acts on itself by $0$. That is, $\mathfrak{h}$ is the part with eigenvalue $0$ in the decomposition of $\mathfrak{g}$ into simultaneous eigenspaces, and we obtain the decomposition

$$\mathfrak{g}=\mathfrak{h}\oplus\bigoplus_{\alpha\in \Phi}\mathfrak{g}_\alpha$$

The following properties of this decomposition are immediate.

::: Proposition 6
Consider a semisimple Lie algebra $\mathfrak{g}$, a Cartan subalgebra $\mathfrak{h}$, and the root decomposition

$$\mathfrak{g}=\mathfrak{h}\oplus\bigoplus_{\alpha\in\Phi}\mathfrak{g}_\alpha$$

and let $K(-,-)$ be the Killing form on $\mathfrak{g}$. The following hold.

1. For any $\alpha,\beta\in \Phi$, $[\mathfrak{g}_\alpha,\mathfrak{g}_\beta]\subseteq \mathfrak{g}_{\alpha+\beta}$ holds.
2. If $\alpha+\beta\neq 0$, then $\mathfrak{g}_\alpha$ and $\mathfrak{g}_\beta$ are orthogonal with respect to $K$.
3. The restriction of the Killing form to $\mathfrak{g}_\alpha\otimes \mathfrak{g}_{-\alpha}$ is a non-degenerate pairing.
:::
::: Proof
1. For any $X\in \mathfrak{g}_\alpha, Y\in \mathfrak{g}_\beta$, and $H\in \mathfrak{h}$,
    
    $$[H,[X,Y]]=[[H,X],Y]+[X,[H,Y]]=[\alpha(H)X,Y]+[X,\beta(H)Y]=(\alpha+\beta)(H)[X,Y]$$

    holds.
2. For any $X\in \mathfrak{g}_\alpha, Y\in \mathfrak{g}_\beta$, and $H\in \mathfrak{h}$, the $\ad$-invariance of $K$ gives
    
    $$0=K([H,X],Y)+K(X,[H,Y])=K(\alpha(H)X,Y)+K(X,\beta(H)Y)=(\alpha+\beta)(H)K(X,Y)$$

    If $\alpha+\beta\neq 0$, this can hold for all $H$ only if $K(X,Y)=0$.
3. Since the Killing form is non-degenerate on $\mathfrak{g}$, for any $X\in \mathfrak{g}_\alpha$ there exists $Z\in \mathfrak{g}$ such that $K(X,Z)\neq 0$. We must show that $Z$ can be chosen in $\mathfrak{g}_{-\alpha}$. This is clear: if we take the root decomposition of $Z$, then by the second result every component other than the one for $-\alpha$ pairs with $X$ to give $0$.
:::

## Example: $\sl(2;\mathbb{C})$

By [§Lie Groups, ⁋Proposition 12](/en/math/lie_theory/Lie_groups#prop12){: data-lid="onk9i" }, $\sl(n;\mathbb{C})$ is the set of $n\times n$ *traceless* matrices. Thus the following three elements form a basis of $\sl(2;\mathbb{C})$.

$$H=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad E=\begin{pmatrix}0&1\\0&0\end{pmatrix},\quad F=\begin{pmatrix}0&0\\1&0\end{pmatrix}$$

The multiplicative structure of $\sl(2;\mathbb{C})$ is therefore given by the commutation relations

$$[H,E]=2E,\quad [H,F]=-2F,\quad [E,F]=H$$

We show that any $\sl(2;\mathbb{C})$-representation decomposes as a direct sum of irreducible representations. Recall that while this is a trivial result for compact Lie groups, for non-compact groups such as $\SL(n;\mathbb{C})$ the existence of a Haar measure is not guaranteed, so we cannot use ideas such as averaging an inner product by integration.

Let $V$ be an arbitrary finite-dimensional $\sl_2$-representation, and for each $\lambda\in \mathbb{C}$ define the weight space

$$V_\lambda=\{v\in V\mid H\cdot v=\lambda v\}$$

By the commutation relations above, we have

$$E\cdot V_\lambda\subseteq V_{\lambda+2},\qquad F\cdot V_\lambda\subseteq V_{\lambda-2}$$

For this reason, $E$ and $F$ are also called the *raising operator* and the *lowering operator*, respectively. Since $V$ is finite-dimensional, in the weight decomposition

$$V=\bigoplus_{\lambda} V_\lambda$$

there exists $\mu$ such that $V_\mu\neq 0$ but $V_{\mu+2}=0$. Such a $\mu$ is called a *highest weight*, and an element of $V_\mu$ is called a *highest weight vector*. A highest weight vector $v$ then satisfies the two equations

$$H\cdot v=\mu v,\qquad E\cdot v=0$$

::: Proposition 7
For any highest weight vector $v_0\in V_\mu$, define

$$v_j=\frac{1}{j!}F^j v_0$$

Then the following hold.

$$H\cdot v_j=(\mu-2j)v_j,\quad F\cdot v_j=(j+1)v_{j+1},\quad E\cdot v_j=(\mu-j+1)v_{j-1}.$$
:::
::: Proof
The first two identities are obvious, so it suffices to show the identity for $E$. We proceed by induction. The case $j=0$ is obvious. If the identity holds for $j$, then

$$E\cdot v_{j+1}=\frac{1}{j+1}EF\cdot v_j=\frac{1}{j+1}(FE+H)\cdot v_j$$

By the induction hypothesis,

$$E\cdot v_j=(\mu-j+1)v_{j-1}$$

and by the identity for $H$, $H\cdot v_j=(\mu-2j)v_j$. Substituting these gives the desired result.
:::

Since $V$ is finite-dimensional, there exists a smallest integer $m$ such that $v_{m+1}=0$. For this $m$, it follows from

$$0=E\cdot v_{m+1}=(\mu-m)v_m$$

and the minimality of $m$ that $\mu=m$. That is, a highest weight must be a non-negative integer.

::: Definition 8
For a fixed integer $m\geq 0$, we define the representation $V(m)$ of $\sl_2$ by taking $m+1$ vectors $v_0,\ldots, v_m$ with the action from [Proposition 7](#prop7){: data-lid="0dei6" }

$$H\cdot v_j=(m-2j)v_j,\quad F\cdot v_j=(j+1)v_{j+1},\quad E\cdot v_j=(m-j+1)v_{j-1}$$

where $v_{-1}=v_{m+1}=0$.
:::

It is not difficult to show that $V(m)$ is irreducible. Given an arbitrary $\sl_2$-representation $V$, we can find a highest weight of $V$, apply [Proposition 7](#prop7){: data-lid="wrcjp" } to a highest weight vector, and repeat this as long as highest weight vectors remain. In this way, we decompose $V$ into irreducible $\sl_2$-representations.

## Root systems

The above example of $\sl_2$-representations plays a major role in what follows. We begin with a definition.

::: Definition 9
Fix a finite-dimensional vector space $V$ and an inner product $( -,-)$ on it. A finite set $\Phi$ of nonzero vectors in $V$ is called a *root system* if the following conditions are satisfied.

1. The elements of $\Phi$ span $V$.
2. If $\alpha\in \Phi$ and $c\in \mathbb{R}$, then $c\alpha\in \Phi$ only if $c=\pm 1$.
3. For each root $\alpha\in\Phi$, $\Phi$ is closed under the reflection $s_\alpha$ in the hyperplane perpendicular to $\alpha$. That is, for any $\alpha,\beta\in \Phi$,
    
    $$s_\alpha(\beta):=\beta-2\frac{(\beta,\alpha)}{(\alpha,\alpha)}\alpha\in \Phi$$

    holds.
4. For any roots $\alpha,\beta\in\Phi$, the expression
    
    $$\langle \beta,\alpha\rangle:=2\frac{(\beta,\alpha)}{(\alpha,\alpha)}$$

    is always an integer.
:::

Now fix a Cartan subalgebra $\mathfrak{h}$ of a semisimple complex Lie algebra $\mathfrak{g}$. We first have the following lemma.

::: Lemma 10
For a semisimple Lie algebra $\mathfrak{g}$, a Cartan subalgebra $\mathfrak{h}$, and the root decomposition

$$\mathfrak{g}=\mathfrak{h}\oplus\bigoplus_{\alpha\in \Phi} \mathfrak{g}_\alpha$$

the following hold.

1. For any $\alpha,\beta\in \Phi$, $[\mathfrak{g}_\alpha,\mathfrak{g}_\beta]\subseteq \mathfrak{g}_{\alpha+\beta}$ holds.
2. If $\alpha+\beta\neq 0$, then $\mathfrak{g}_\alpha$ and $\mathfrak{g}_\beta$ are orthogonal.
3. The restriction to $\mathfrak{h}$ of the Killing form on $\mathfrak{g}$ is non-degenerate.
4. The Killing form on $\mathfrak{g}$ is non-degenerate when restricted to $\mathfrak{g}_\alpha\times \mathfrak{g}_{-\alpha} \rightarrow \mathbb{C}$.
:::
::: Proof
The first claim is obvious. For the second claim, the $\ad$-invariance of $K$ gives, for any $X_\alpha\in \mathfrak{g}_\alpha,X_\beta\in \mathfrak{g}_\beta$ and any $H\in \mathfrak{h}$,

$$0=K([H,X_\alpha],X_\beta)+K(X_\alpha, [H,X_\beta])=K(\alpha(H)X_\alpha, X_\beta)+K(X_\alpha,\beta(H)X_\beta)=(\alpha+\beta)(H)K(X_\alpha,X_\beta)$$

Therefore, if $\alpha+\beta\neq 0$, then $\mathfrak{g}_\alpha$ and $\mathfrak{g}_\beta$ are orthogonal with respect to $K$.

For the third claim, recall that for any nonzero $H\in \mathfrak{h}$, there exists $X\in \mathfrak{g}$ such that $K(H,X)\neq 0$. What is new here is that $X$ can be chosen in $\mathfrak{h}$. Write the root decomposition of $X$ as $\sum X_\alpha$. By the above result, $K(H,-)$ vanishes on every $X_\alpha$ except $X_0\in \mathfrak{h}$. Hence $K(H,X_0)\neq 0$.

The fourth claim is proved in exactly the same way as the third.
:::

Since the Killing form on $\mathfrak{g}$ is also non-degenerate on $\mathfrak{h}$, it induces an isomorphism

$$\mathfrak{h}\rightarrow \mathfrak{h}^\ast;\qquad H\mapsto K(H, -)$$

We claim that $\Phi\subseteq \mathfrak{h}^\ast$ spans $\mathfrak{h}^\ast$. If some element of $\mathfrak{h}^\ast$ is not a linear combination of elements of $\Phi$, then the corresponding element $H$ of $\mathfrak{h}$ must satisfy $\alpha(H)=0$ for all $\alpha\in \Phi$. On any root space $\mathfrak{g}_\alpha$, $H$ then acts by

$$[H,X]=\alpha(H)X=0\qquad\text{for all $X\in \mathfrak{g}_\alpha$}$$

and it also acts by $0$ on $\mathfrak{h}$, since $\mathfrak{h}$ is abelian. By the root decomposition, $H$ thus acts by $0$ on all of $\mathfrak{g}$, that is, $H$ commutes with every element of $\mathfrak{g}$ under the Lie bracket. But by [Proposition 3](#prop3){: data-lid="w0dv2" }, $\mathfrak{g}$ has no nonzero abelian ideal, so in particular $Z(\mathfrak{g})=0$, and hence $H=0$.

Therefore $\Phi$ spans $\mathfrak{h}^\ast$. However, $\mathfrak{h}^\ast$ is a complex vector space, and the Killing form on it is not guaranteed to be positive definite, so it is not an inner product. To resolve this, we consider the real span of the dual elements of $\Phi$ and show that the Killing form is positive definite when restricted to it. This requires a slightly more detailed analysis of the root decomposition.

For each root $\alpha\in\Phi$, the non-degeneracy of the Killing form gives an element $H_\alpha\in \mathfrak{h}$ satisfying

$$\alpha(X)=K(H_\alpha,X)\qquad\text{for all $X\in \mathfrak{h}$}$$

Our first observation is the following lemma.

::: Lemma 11
For any $E\in \mathfrak{g}_\alpha$ and $F\in \mathfrak{g}_{-\alpha}$, we have $[E,F]=K(E,F)H_\alpha$.
:::
::: Proof
By the $\ad$-invariance of $K$,

$$K([E,F],H)=K(F,[H,E])$$

holds for all $H\in \mathfrak{h}$. Since $E\in \mathfrak{g}_\alpha$, we also have

$$[H,E]=\alpha(H)E=K(H_\alpha,H)E$$

Substituting this into the above identity, we see that

$$K([E,F],H)=K(F,[H,E])=K(F, K(H_\alpha,H)E)=K(H_\alpha,H)K(F,E)=K(K(F,E)H_\alpha,H)$$

holds for all $H$, which gives the desired result.
:::

By [Lemma 10](#lem10){: data-lid="4edh1" }, we can choose $E\in \mathfrak{g}_\alpha$ and $F\in \mathfrak{g}_{-\alpha}$ such that $K(E,F)\neq 0$. By the above result, they satisfy the relations

$$[E,F]=K(E,F)H_\alpha,\quad [H_\alpha,E]=\alpha(H_\alpha)E=K(\alpha,\alpha)E,\quad [H_\alpha,F]=-\alpha(H_\alpha)F=-K(\alpha,\alpha)F$$

These resemble the commutation relations for $\sl_2$-representations examined above, and indeed it is not difficult to show that $(\alpha,\alpha)\neq 0$. We therefore define

$$h_\alpha=\frac{2}{K(\alpha,\alpha)}H_\alpha$$

Similarly, by rescaling $E$ and $F$ appropriately, we can choose $e_\alpha\in \mathfrak{g}_\alpha$ and $f_\alpha\in \mathfrak{g}_{-\alpha}$ satisfying

$$(e_\alpha,f_\alpha)(\alpha,\alpha)=2$$

and these satisfy the commutation relations

$$[e_\alpha,f_\alpha]=h_\alpha,\quad [h_\alpha,e_\alpha]=2e_\alpha,\quad [h_\alpha,f_\alpha]=-2f_\alpha$$

That is, they span a subalgebra of $\mathfrak{g}$ isomorphic to $\sl_2$, which we denote by $\sl_{2,\alpha}$. Via the adjoint action, we can then regard $\mathfrak{g}$ as an $\sl_{2,\alpha}$-representation.

In particular, let us examine how $h_\alpha$ acts on the elements of $\mathfrak{g}$. On a root space $\mathfrak{g}_\beta$ of $\mathfrak{g}$, the adjoint action of $h_\alpha$ is given by

$$[h_\alpha, x]=\beta(h_\alpha)x\qquad\text{for all $x\in \mathfrak{g}_\beta$}$$

so $\mathfrak{g}_\beta$ is a weight space of weight $\beta(h_\alpha)$ for this action. As we saw earlier, the weights of an $\sl_2$-representation are always integers, so the value $\beta(h_\alpha)=\frac{2K(\alpha,\beta)}{K(\alpha,\alpha)}$ must be an integer. Also, the sum $M$ of $\mathfrak{h}$ and the $\mathfrak{g}_{c\alpha}$ ($c\in\mathbb{C}^\times$) is an $\sl_{2,\alpha}$-subrepresentation, and its weight $0$ subspace is $\mathfrak{h}=\ker\alpha\oplus\mathbb{C}h_\alpha$. Here $\sl_{2,\alpha}$ acts trivially on $\ker\alpha$, and $h_\alpha$ belongs to the subrepresentation $\sl_{2,\alpha}$, so the only irreducible components of $M$ with even weights are $\sl_{2,\alpha}$ and the trivial representations in $\ker\alpha$. Therefore, the weight space $\mathfrak{g}_\alpha$ of weight $2$ equals $\mathbb{C}e_\alpha$, and since $\alpha$ was an arbitrary root, every $\mathfrak{g}_\beta$ is $1$-dimensional.

We saw earlier that the $H_\alpha$ span $\mathfrak{h}$, so their scalar multiples $h_\alpha$ span $\mathfrak{h}$ as well. As mentioned above, to obtain a root system structure, we consider the *real* vector space

$$\mathfrak{h}_\mathbb{R}=\span_\mathbb{R}\{h_\alpha\mid \alpha\in\Phi\}$$

spanned by the $h_\alpha$. On this space, for two basis elements $h_\alpha,h_\beta$,

$$K(h_\alpha,h_\beta)=\tr_\mathfrak{g}(\ad h_\alpha\ad h_\beta)=\sum_{\gamma\in\Phi}\gamma(h_\alpha)\gamma(h_\beta)$$

holds. We proved above that the $\gamma(h_\alpha),\gamma(h_\beta)$ are integers, and therefore so is $K(h_\alpha,h_\beta)$. Thus $K$ is real-valued on $\mathfrak{h}_\mathbb{R}$, and for any $h\in \mathfrak{h}_\mathbb{R}$ we have

$$K(h,h)=\tr(\ad_h\ad_h)=\sum_{\gamma\in\Phi}\gamma(h)^2\geq 0$$

If $K(h,h)=0$, then $\gamma(h)=0$ for all $\gamma\in\Phi$, and since $\Phi$ spans $\mathfrak{h}^\ast$, we have $h=0$. Therefore $K$ is positive definite on $\mathfrak{h}_\mathbb{R}$. Transferring this back to $\mathfrak{h}^\ast$, we see that the real span of $\Phi$ in $\mathfrak{h}^\ast$ is a Euclidean space, and along the way we have also shown that the roots satisfy the fourth condition of [Definition 9](#def9){: data-lid="8vflr" }. It remains to verify the other conditions.

First, we must show that the reflection

$$s_\alpha(\beta)=\beta-\frac{2K(\alpha,\beta)}{K(\alpha,\alpha)}\alpha$$

of $\beta$ is again a root. This is clear, because applying $\ad f_\alpha$ (if $\beta(h_\alpha)\geq 0$) or $\ad e_\alpha$ (if $\beta(h_\alpha)<0$) $\lvert \beta(h_\alpha)\rvert$ times gives an isomorphism between $\mathfrak{g}_\beta$ and $\mathfrak{g}_{s_\alpha(\beta)}$.

For the second condition, suppose that $\beta=c\alpha$. For

$$\frac{2K(\alpha,\beta)}{K(\alpha,\alpha)}=2c,\quad \frac{2K(\alpha,\beta)}{K(\beta,\beta)}=\frac{2}{c}$$

to both be integers, $c$ must be one of $\pm 1$, $\pm 2$, or $\pm 1/2$. Translating this back into $\sl_2$-representation theory and applying integrality gives the desired result. We have thus proved the following.

::: Proposition 12
The collection $\Phi$ of roots defined in [Definition 5](#def5){: data-lid="86hpa" } is a root system of the Euclidean space formed by its real span in $\mathfrak{h}^\ast$.
:::

## Examples

We now look at some examples.

::: Example 13
In the standard Euclidean space $\mathbb{R}^{n+1}$, consider the subspace

$$V_n=\left\{(x_1,\ldots, x_{n+1})\mid x_1+\cdots+x_{n+1}=0\right\}$$

and its subset

$$\Phi(A_n)=\left\{e_i-e_j\mid 1\leq i\neq j\leq n+1\right\}$$

This set satisfies all the conditions of [Definition 9](#def9){: data-lid="bwu4k" }. The first condition, that $\Phi(A_n)$ spans $V_n$, and the second condition are obvious. For the third condition, given any vector $\mathbf{x}=(x_1,\ldots, x_{n+1})$ and any $\mathbf{e}_{ij}=e_i-e_j$, we have

$$s_{ij}(\mathbf{x})=\mathbf{x}-\langle \mathbf{x}, \mathbf{e}_{ij}\rangle\mathbf{e}_{ij}=(x_1,\ldots, x_{n+1})-(x_i-x_j)\mathbf{e}_{ij}$$

which is $\mathbf{x}$ with its $i$th and $j$th components swapped. The third condition of [Definition 9](#def9){: data-lid="krlma" } therefore holds, and the fourth condition is obvious.
:::

The following example is similar.

::: Example 14
This time, in the standard Euclidean space $\mathbb{R}^n$, consider the set

$$\Phi(D_n)=\left\{\pm e_i\pm e_j\mid 1\leq i \neq j\leq n\right\}$$

These vectors obviously span $\mathbb{R}^n$. We need to examine which reflections the vectors $\mathbf{e}_{ij}^\pm =e_i\pm e_j$ define. We already know that $e_i-e_j$ swaps the $i$th and $j$th components of a vector $\mathbf{x}$, so it suffices to determine the reflection defined by $e_i+e_j$. The computation

$$s_{ij}^+(\mathbf{x})=\mathbf{x}-\langle\mathbf{x}, \mathbf{e}_{ij}^+\rangle\mathbf{e}_{ij}^+=(x_1,\ldots, x_n)-(x_i+x_j)\mathbf{e}_{ij}^+$$

shows that $s_{ij}^+$ swaps the $i$th and $j$th components of the given vector and then reverses their signs.
:::

As these examples show, not all roots are needed to describe a root system. In $\Phi(A_n)$, for instance,

$$e_i-e_k=(e_i-e_j)+(e_j-e_k)$$

holds, so to describe $\Phi(A_n)$ we need only the elements of the form $e_i-e_{i+1}$. With this in mind, we make the following definition.

::: Definition 15
A subset $\Phi^+$ of a root system $\Phi$ is called a set of *positive roots* if for each root $\alpha\in \Phi$, exactly one of $\alpha$ and $-\alpha$ belongs to $\Phi^+$, and for any two $\alpha,\beta\in \Phi^+$ such that $\alpha+\beta$ is a root, $\alpha+\beta\in \Phi^+$. Once a set $\Phi^+$ of positive roots is fixed, an element $\alpha$ of $\Phi^+$ is called a *simple root* if it cannot be written as a sum of two elements of $\Phi^+$.
:::

Therefore, once we know the integers

$$\langle\alpha_i,\alpha_j\rangle=2\frac{(\alpha_i,\alpha_j)}{(\alpha_j,\alpha_j)}$$

for the simple roots, we know how the reflection $s_j$ in any root $\alpha_j$ moves another root $\alpha_i$.

Now fix a root system $\Phi$ and a set of simple roots $\Delta=\left\{\alpha_1,\ldots, \alpha_l\right\}$. The *Cartan matrix* is then defined as follows.

::: Definition 16
In the above setting, the matrix

$$A=(a_{ij})_{1\leq i,j\leq l},\qquad a_{ij}=\langle \alpha_i,\alpha_j\rangle$$

is called the *Cartan matrix*.
:::

By the definition of a root system, each entry $a_{ij}$ is an integer. It is also obvious that $a_{ii}=2$ for each $i$.

From the identity

$$\langle\alpha,\beta\rangle \langle\beta,\alpha\rangle=4\frac{(\alpha,\beta)^2}{\lvert\alpha\rvert^2\lvert\beta\rvert^2}=4(\cos\theta)^2$$

and the fact that the left-hand side is an integer, it follows that for any two roots $\alpha,\beta$, the only possible values of $\langle\alpha,\beta\rangle$ are $0, \pm 1, \pm 2, \pm 3$. Here $\theta$ is the angle between $\alpha$ and $\beta$, and the possible values of $\cos\theta$ are

$$0, \pm \frac{1}{2}, \pm \frac{\sqrt{2}}{2}, \pm \frac{\sqrt{3}}{2}, \pm 1$$

The values $\pm 1$ are excluded by the second condition of [Definition 9](#def9){: data-lid="i7jp8" }, so the only possible angles between roots are $30$ degrees (or $150$ degrees), $45$ degrees (or $135$ degrees), $60$ degrees (or $120$ degrees), and $90$ degrees.

For example, suppose that the angle between two roots $\alpha,\beta$ is $30$ degrees or $150$ degrees. Since

$$\langle\alpha,\beta\rangle\langle\beta,\alpha\rangle=3$$

$\langle\alpha,\beta\rangle$ must be $\pm 1$ or $\pm 3$. The value of

$$\langle \alpha,\beta\rangle =2\frac{(\alpha,\beta)}{\lvert\beta\rvert^2}=\frac{2\lvert\alpha\rvert\lvert\beta\rvert\cos\theta}{\lvert\beta\rvert^2}=\frac{\pm \sqrt{3}\lvert\alpha\rvert}{\lvert\beta\rvert}$$

is therefore $\pm 1$ or $\pm 3$, so the ratio of the lengths of $\alpha$ and $\beta$ must be $\sqrt{3}$. Similarly, the ratio of the lengths must be $\sqrt{2}$ if the angle between $\alpha$ and $\beta$ is $45$ degrees or $135$ degrees, and $1$ if it is $60$ degrees or $120$ degrees.

All of these angles and length ratios actually occur. If we take two roots $\alpha,\beta$ in the plane whose angle $\theta$ is $120$, $135$, or $150$ degrees and draw the root system obtained by applying their reflections repeatedly, we get

{% diagram Math/Lie_Theory/Root_Systems-1.svg width="37.83em" alt="The rank 2 root systems A_2, B_2, G_2" %}

and these are said to be of type $A_2$, $B_2$, and $G_2$, respectively.

Note that the set $\Phi^+$ of [Definition 15](#def15){: data-lid="xkv60" } is not uniquely determined by $\Phi$.

{% interactive Math/Lie_Theory/Root_Systems-2 width="22em" alt="Positive roots and simple roots changing together as v rotates" %}

## Weyl group

For each root $\alpha$ of a root system $\Phi$, the reflection $s_\alpha$ defines an automorphism of $\Phi$. We consider the group generated by these reflections.

::: Definition 17
The *Weyl group* of a root system $\Phi$ is the subgroup of $\Aut(\Phi)$ generated by the reflections $s_\alpha$ ($\alpha\in\Phi$).

$$W(\Phi)=\langle s_\alpha\mid \alpha\in\Phi\rangle$$
:::

The Weyl group is finite. Indeed, $W$ is a subgroup of the orthogonal group of the Euclidean space containing $\Phi$, and since $\Phi$ is a finite set, $W$ is also finite. In addition, by the third condition of [Definition 9](#def9){: data-lid="3bli7" }, $s_\alpha$ is the reflection in the hyperplane perpendicular to $\alpha$, so $W$ has the structure of a Coxeter group.

::: Example 18
For the root system $\Phi(A_n)$ of [Example 13](#ex13){: data-lid="hy5hp" }, the reflection $s_{ij}$ corresponds to the transposition swapping the $i$th and $j$th coordinates. Hence $W(\Phi(A_n))\cong S_{n+1}$. For the root system $\Phi(D_n)$ of [Example 14](#ex14){: data-lid="aj3ir" }, the reflections involve both coordinate swaps and sign changes, so $W(\Phi(D_n))\cong(\mathbb{Z}/2\mathbb{Z})^{n-1}\rtimes S_n$.
:::

## Connection to Lie groups

So far, we have defined the root system $\Phi$ of a semisimple Lie algebra $\mathfrak{g}$, and the Weyl group, which captures its symmetry, as the finite group generated by the reflections $s_\alpha$. In [§Torus Actions, §§Maximal tori](/en/math/lie_theory/torus_action#maximal-tori){: data-lid="ncqba" }, on the other hand, we defined the Weyl group of a compact Lie group $G$ as $W=N(T)/T$. In this section, we show that the two definitions naturally coincide.

Let $\mathfrak{g}$ be the Lie algebra of a compact connected Lie group $G$. Then $\mathfrak{g}$ is semisimple if and only if the universal cover of $G$ does not have $\mathbb{R}^n$ as a factor. In this case, the complexification $\mathfrak{t}_\mathbb{C}$ of the Lie algebra $\mathfrak{t}$ of a maximal torus $T$ of $G$ is a Cartan subalgebra of $\mathfrak{g}_\mathbb{C}=\mathfrak{g}\otimes_\mathbb{R}\mathbb{C}$. In what follows, we consider roots and root spaces in this complexification, and we also extend $\Ad$ to $\mathfrak{g}_\mathbb{C}$.

We now examine how $N(T)$ acts on $\mathfrak{t}^\ast$. For any $n\in N(T)$, $\Ad(n)$ is an automorphism of $\mathfrak{g}$, and it preserves $\mathfrak{t}$ because $nTn^{-1}=T$. Therefore $\Ad(n)\vert_\mathfrak{t}$ is an automorphism of $\mathfrak{t}$, and dualizing it gives a linear action on $\mathfrak{t}^\ast$.

::: Proposition 19
The action of $N(T)$ on $\mathfrak{t}^\ast$ preserves the root system $\Phi$.
:::
::: Proof
It suffices to show that $\Ad(n)$ sends $\mathfrak{g}_\alpha$ to $\mathfrak{g}_{n\cdot\alpha}$ for any $n\in N(T)$ and $\alpha\in\Phi$. For any $X\in\mathfrak{g}_\alpha$ and $H\in\mathfrak{t}$,

$$[H,\Ad(n)X]=\Ad(n)[\Ad(n)^{-1}H,X]$$

and since $\Ad(n)^{-1}H\in\mathfrak{t}$ and $X\in\mathfrak{g}_\alpha$,

$$[\Ad(n)^{-1}H,X]=\alpha(\Ad(n)^{-1}H)X=(n\cdot\alpha)(H)\cdot X$$

Therefore

$$[H,\Ad(n)X]=(n\cdot\alpha)(H)\cdot\Ad(n)X$$

which means that $\Ad(n)X\in\mathfrak{g}_{n\cdot\alpha}$. That is, $\Ad(n)$ sends $\mathfrak{g}_\alpha$ to $\mathfrak{g}_{n\cdot\alpha}$, and it follows that $n\cdot\alpha\in\Phi$.
:::

Thus $W=N(T)/T$ has a well-defined action on $\mathfrak{t}^\ast$, and in particular on the root system $\Phi$. The key result is the following.

::: Proposition 20
For each root $\alpha\in\Phi$, there exists $n_\alpha\in N(T)$ satisfying $\Ad(n_\alpha)\vert_\mathfrak{t}=s_\alpha$. Therefore, the Weyl group $W=N(T)/T$ of the Lie group and the Weyl group of the root system are isomorphic.
:::
::: Proof
As we saw earlier, for any root $\alpha\in\Phi$, $\sl_{2,\alpha}=\langle e_\alpha, f_\alpha, h_\alpha\rangle$ is a subalgebra of $\mathfrak{g}_\mathbb{C}$ isomorphic to $\sl(2;\mathbb{C})$. The corresponding Lie subgroup $G_\alpha$ of $G$ is locally isomorphic to $\SU(2)$ or $\SO(3)$.

The intersection $T_\alpha=T\cap G_\alpha$ is a one-dimensional torus. We need to find an element of $N(T)$ whose $\Ad$-action induces the reflection $s_\alpha$ on $\mathfrak{t}$. For this, consider the element

$$n_\alpha=\exp(e_\alpha)\exp(-f_\alpha)\exp(e_\alpha)$$

By the computation in $\SU(2)$, this corresponds to

$$\begin{pmatrix}0&1\\-1&0\end{pmatrix}$$

which acts on $T_\alpha$ by $t\mapsto t^{-1}$. Therefore $\Ad(n_\alpha)$ sends $h_\alpha$ to $-h_\alpha$ and preserves $\ker\alpha$. That is, $\Ad(n_\alpha)\vert_\mathfrak{t}=s_\alpha$.

Finally, we verify that $n_\alpha\in N(T)$. Since $\Ad(n_\alpha)$ preserves $\mathfrak{t}$, $n_\alpha Tn_\alpha^{-1}$ and $T$ have the same Lie algebra, and since both are connected, $n_\alpha Tn_\alpha^{-1}=T$.
:::

The Weyl groups from the two perspectives are thus essentially the same object. On the Lie group side, $W=N(T)/T$ captures the conjugation action on the maximal torus, while on the Lie algebra side, $W$ captures the symmetry of the root system. The agreement of the two definitions is a concrete expression of the fact that the structure of a compact Lie group is completely determined by the root system of its Lie algebra.

Borel subgroups and flag varieties, the geometric objects that arise naturally from a root system when these two perspectives are combined, are treated in [§Borel Subgroups](/en/math/lie_theory/borel_subgroup){: data-lid="mro1u" }.

---

**References**

**[Hum]** J. E. Humphreys, *Introduction to Lie algebras and representation theory*, Graduate Texts in Mathematics, Springer, 1972.  
**[FH]** W. Fulton and J. Harris, *Representation theory: a first course*, Graduate Texts in Mathematics, Springer, 1991.
