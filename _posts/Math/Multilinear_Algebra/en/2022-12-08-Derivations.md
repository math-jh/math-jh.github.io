---
title: "Derivations"
description: "We define derivations on a graded algebra and develop their sign rules, given by a commutation factor, and the Leibniz rule for products. We then treat differential forms, brackets, and derivations of algebras."
excerpt: "Derivations on graded algebras, commutation factors, and differential forms"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/derivations
sidebar: 
    nav: "multilinear_algebra-en"

date: 2022-12-12
weight: 14
translated_at: 2026-06-26T22:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-22T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of Derivations

We now introduce the notion of a derivation. More precisely, what we have in mind is differential forms, and treating them requires graded algebras. From now on, $\Delta$ denotes the abelian group by which our algebras are graded. 

::: Definition 1
Let $(\Delta, +, 0)$ be an abelian group, and suppose that a function $\varepsilon : \Delta \times \Delta \rightarrow \{ \pm 1 \}$ satisfies the following three conditions. 

- $\varepsilon(\alpha + \alpha', \beta) = \varepsilon(\alpha, \beta)\varepsilon(\alpha', \beta)$  
- $\varepsilon(\alpha, \beta + \beta') = \varepsilon(\alpha, \beta)\varepsilon(\alpha, \beta')$  
- $\varepsilon(\beta, \alpha) = \varepsilon(\alpha, \beta)$

Then $\varepsilon$ is called a *commutation factor*. 
:::

In particular, $\varepsilon(2.\alpha, \beta) = \varepsilon(\alpha, 2.\beta) = 1$.

The example of greatest interest to us is $\Delta=\mathbb{Z}$. In this case, [Definition 1](#def1){: data-lid="3tkp7" } shows that $\varepsilon$ is completely determined by the value $\varepsilon(1,1)$, so the only commutation factors on $\Delta=\mathbb{Z}$ are

$$\varepsilon(p,q)=1,\qquad \varepsilon(p,q)=(-1)^{pq}$$

The commutation factor will appear as the sign that arises when we interchange the factors in a product of an element of degree $p$ and an element of degree $q$. 

Now consider a commutative ring $A$, $\Delta$-graded $A$-modules $E$, $E'$, $E''$, $F$, $F'$, $F''$, and $A$-bilinear maps

$$\mu: E \times E' \rightarrow E'', \qquad \lambda_1: F \times E' \rightarrow F'', \qquad \lambda_2: E \times F' \rightarrow F''$$

together with the $A$-linear maps they induce

$$E \otimes_A E' \rightarrow E'', \qquad F \otimes_A E' \rightarrow F'', \qquad E \otimes_A F' \rightarrow F''$$

and suppose that these three $A$-linear maps are all graded homomorphisms of degree $0$. Each of them plays the role of a multiplication, and we will write, for instance, simply $xx'$ for the image of $x\otimes x'$ in $E''$. Since the element $x\otimes x'$ of $E\otimes_A E'$ has degree $\degree(x)+\degree(x')$, the above assumption implies that $xx'$ lies in the degree $\degree(x)+\degree(x')$ component of $E''$. 

We now make the following definition.

::: Definition 2
In the above situation, suppose in addition that a commutation factor $\varepsilon: \Delta \times \Delta \rightarrow \{ \pm 1 \}$ is given. An *$(A, \varepsilon)$-derivation* of degree $\delta$ from $(E, E', E'')$ to $(F, F', F'')$, or simply an *$\varepsilon$-derivation*, is a triple of graded $A$-module homomorphisms $d: E \rightarrow F$, $d': E' \rightarrow F'$, $d'': E'' \rightarrow F''$ of degree $\delta$ satisfying the condition

$$d''(xx') = (\dd{x})x' + \varepsilon(\delta, \deg(x))x(d'x')$$

If $\varepsilon$ is identically $1$, so that it can be dropped from the above formula, we simply call $(d,d',d'')$ a *derivation*.
:::

To avoid confusion, it is worth checking where each term of this definition lives: for example, $(\dd{x})x'$ on the right-hand side is the element of $F''$ obtained by multiplying $\dd{x}\in F$ and $x'\in E'$ via $\lambda_1$. In practice, however, we are interested in the following two special cases.

1. $E=F$, $E'=F'$, $E''=F''$, and the three bilinear maps $\mu, \lambda_1, \lambda_2$ are all the same.
2. $E=E'=E''$ and $F=F'=F''$, so that $\mu:E\otimes_A E \rightarrow E$ makes $E$ a *graded* algebra and the other two maps are

    $$\lambda_1: F \otimes_A E \rightarrow F, \qquad \lambda_2: E \otimes_A F \rightarrow F$$

    In this case, a *single* map $d:E \rightarrow F$ satisfying

    $$\dd{(xy)}=(\dd{x})y+\varepsilon(\delta, \deg(x))x(\dd{y})$$

    for all $x,y\in E$ is called an $\varepsilon$-derivation from $E$ to $F$.

Motivated by the second case, we often use the same letter $d$ for all of $d, d', d''$ for notational convenience. The formula of [Definition 2](#def2){: data-lid="xzt8b" } then becomes

$$\dd{(xx')}=(\dd{x})x'+\varepsilon(\delta,\deg(x))x (\dd{x}')$$

and in most of the cases we treat, this abuse of notation will cause no confusion.

The most common situation is that both of the above cases hold, so that $E=E'=E''=F=F'=F''$, the maps $\lambda_1, \lambda_2$ are the multiplication of $E$, and the derivation is a single graded endomorphism $d: E \rightarrow E$. An $\varepsilon$-derivation is then a function from $E$ to $E$, and we simply call it an $\varepsilon$-derivation of $E$.

As noted earlier, our main interest is the case $\Delta=\mathbb{Z}$. If we take the non-trivial commutation factor $\varepsilon(p,q)=(-1)^{pq}$, then $\varepsilon$ plays no role for $\varepsilon$-derivations of even degree. For those of odd degree, the formula

$$\dd{(xx')}=(\dd{x})x'+(-1)^{\deg x}x(\dd{x}')$$

holds for any homogeneous element $x\in E$. In this case we call $d$ an *antiderivation*.

## Differential Forms

To see how the discussion so far applies, let us look at a simple example. Let $\mathbb{K}$ be a field and let $E=\mathbb{K}[\x_1,\ldots, \x_n]$ be the polynomial algebra.

The commutation factor plays no role for derivations of degree $0$, so if we view $E$ as a non-graded $\mathbb{K}$-algebra and consider derivations from $E$ to $E$, then $\varepsilon$ does not appear. For each $i$, define $\partial_i:E \rightarrow E$ to be the partial derivative $\partial/\partial \x_i$. Then the equality of [Definition 2](#def2){: data-lid="sl6o3" } holds by the Leibniz rule.

Next, let us look at an example with a graded algebra. For the polynomial algebra $E$ above, let $M$ be the free $E$-module generated by the elements

$$\dd{\x_1},\dd{\x_2},\ldots, \dd{\x_n}$$

and consider its exterior algebra $\bigwedge(M)$. This is the $\mathbb{Z}$-graded $E$-algebra

$$\bigwedge(M)=\bigoplus_{d=0}^n{\bigwedge}^d(M)$$

where $\bigwedge^0(M)=E$ and, for each $k$, $\bigwedge^k(M)$ is the free $E$-module generated by the elements

$$\dd{\x_J}=\dd{\x_{j_1}}\wedge \dd{\x_{j_2}}\wedge\cdots\wedge \dd{\x_{j_k}},\qquad j_1<\cdots< j_k$$

([§Tensor Algebra, ⁋Proposition 13](/en/math/multilinear_algebra/tensor_algebras#prop13){: data-lid="5d9yv" }). Now, for each element

$$f\dd{\x_{j_1}}\wedge \dd{\x_{j_2}}\wedge\cdots\wedge \dd{\x_{j_k}}\in {\bigwedge}^k(M)$$

we define

$$\dd{(f\dd{\x_{j_1}}\wedge \dd{\x_{j_2}}\wedge\cdots\wedge \dd{\x_{j_k}})}=\sum_{i=1}^n\frac{\partial f}{\partial \x_i}\dd{\x_i}\wedge \dd{\x_{j_1}}\wedge \dd{\x_{j_2}}\wedge\cdots\wedge \dd{\x_{j_k}}\in{\bigwedge}^{k+1}(M)$$

and extend this to a map $d: \bigwedge M \rightarrow \bigwedge M$. Then $d$ is an antiderivation of $\bigwedge(M)$ of degree $1$.

## Bracket

Now assume that we are in the first of the two cases above. Then $d=(d,d',d'')$ can be regarded as a function from $(E,E',E'')$ to itself, so we can also compose $\varepsilon$-derivations. However, by the formula of [Definition 2](#def2){: data-lid="7dx3t" }, for arbitrary $\varepsilon$-derivations $d_1,d_2$ of degrees $\delta_1$, $\delta_2$ and any $x\in E$, $x'\in E'$, we have

$$\begin{aligned}(d_2\circ d_1)(xx')&=d_2((d_1x)x'+\varepsilon(\delta_1, \deg(x))x(d_1'x'))\\&=(d_2d_1x)x'+\varepsilon(\delta_2,\deg(d_1x))(d_1x)(d_2'x')+\varepsilon(\delta_1, \deg(x))(d_2x)(d_1'x')+\varepsilon(\delta_1, \deg(x))\varepsilon(\delta_2, \deg(x))x(d_2' d_1'x')\end{aligned}$$

so a composition of $\varepsilon$-derivations is not an $\varepsilon$-derivation in general. In other words, if we consider the category of triples of $\Delta$-graded $A$-modules and, in it, the endomorphism algebra of a fixed triple $(E,E',E'')$

$$\End_{\bgr_\Delta \lMod{A}^3}(E, E', E'')$$

then the $\varepsilon$-derivations do not form a subalgebra of this endomorphism algebra. However, the above computation also makes clear what kind of multiplication we should define on it to accommodate the $\varepsilon$-derivations: if we eliminate the middle two of the four terms on the right-hand side, $d_2d_1$ becomes an $\varepsilon$-derivation of degree $\delta_1+\delta_2$.

To this end, we first work in full generality. For an arbitrary $\Delta$-graded algebra $G$ and a fixed commutation factor $\varepsilon$, we define the *$\varepsilon$-bracket* of two homogeneous elements $x,y$ of $G$ by

$$[x,y]_\varepsilon=xy-\varepsilon(\deg(x),\deg(y))yx$$

In particular, this defines the $\varepsilon$-bracket on $G=\End_{\bgr_\Delta \lMod{A}^3}(E, E', E'')$.

::: Proposition 3
Let $d_1, d_2$ be $\varepsilon$-derivations on $(E, E', E'')$ of degrees $\delta_1$, $\delta_2$, respectively. Then their $\varepsilon$-bracket

$$[d_1, d_2]_\varepsilon = d_1 \circ d_2 - \varepsilon_{\delta_1, \delta_2} d_2 \circ d_1$$

is again an $\varepsilon$-derivation, of degree $\delta_1 + \delta_2$. In particular, if $d$ is an $\varepsilon$-derivation of degree $\delta$ and $\varepsilon_{\delta, \delta} = -1$, then $d^2 = d \circ d$ is a derivation.
:::

This is immediate from the expansion of $(d_2\circ d_1)(xx')$ computed above. 

In the case $\Delta=\mathbb{Z}$, the proposition has the following corollary. 

::: Corollary 4
Let $\Delta = \mathbb{Z}$. Then the following hold.

1. The square of an antiderivation is a derivation.  
2. The bracket of two derivations is a derivation.  
3. The bracket of an antiderivation and an even-degree derivation is an antiderivation.  
4. If $d_1$, $d_2$ are antiderivations, then $d_1 d_2 + d_2 d_1$ is a derivation.
:::

The partial derivatives on the polynomial algebra satisfy $\partial_i\partial_j=\partial_j\partial_i$ for any $i,j$. If we write $D=\partial_i+\partial_j$, as with ordinary differential operators, then $D^2$ expands as

$$D^2=(\partial_i+\partial_j)^2=\partial_i^2+\partial_i\partial_j+\partial_j\partial_i+\partial_j^2$$

and since $\partial_i$ and $\partial_j$ commute, this simplifies to 

$$D^2=\partial_i^2+2\partial_i\partial_j+\partial_j^2$$

The following proposition generalizes this further. 

::: Proposition 5
With the above assumptions and notation, let $D_1, \dots, D_n$ be mutually commuting derivations of $(E, E', E'')$ and write $D=(D_1, \dots, D_n)$. Let $F \in A[T_1, \dots, T_n]$ be a polynomial in the indeterminates $T_1, \dots, T_n$. Here $F(T)$ and $F(T')$ mean

$$F(T) = F(T_1, \dots, T_n), \qquad F(T') = F(T_1', \dots, T_n')$$

respectively. Similarly, define 

$$F(T + T') = F(T_1 + T_1', \dots, T_n + T_n')$$

If the polynomial $F$ satisfies

$$F(T + T') = \sum_i Q_i(T) R_i(T')$$

then

$$F(D)(x x') = \sum_i (Q_i(D) x)(R_i(D) x')$$

holds for any $x\in E$, $x'\in E'$. 
:::

## Derivations of $A$-Algebras

We now examine the second of the two special cases discussed after [Definition 2](#def2){: data-lid="vto0t" }. That is, suppose that we are given a $\Delta$-graded $A$-algebra $E$, a graded $A$-module $F$, and two multiplications $E\otimes_AF \rightarrow F$ and $F\otimes_AE \rightarrow F$. 

::: Proposition 6
For an $\varepsilon$-derivation $d:E \rightarrow F$ of degree $\delta$, $\ker(d)$ is a graded subalgebra of $E$. If $E$ has $1$, then $1 \in \ker(d)$.
:::
::: Proof
Clearly $\ker(d)$ is an $A$-submodule of $E$, so we only need to show that it is closed under multiplication. For any homogeneous $x, y \in \ker(d)$,

$$\dd{(xy)} = (\dd{x})y + \varepsilon(\delta, \deg(x))x(\dd{y}) = 0$$

so $xy \in \ker(d)$. Therefore $\ker(d)$ is a graded subalgebra.

Now suppose that $E$ has $1$. Since $1$ has degree $0$,

$$\dd{(1)} = \dd{(1 \cdot 1)} = (d1) \cdot 1 + \varepsilon_{\delta, 0} \cdot 1 \cdot (d1) = d1 + d1 = 2d1$$

so $\dd{(1)} = 0$.
:::

Therefore, if $d_1,d_2$ are $\varepsilon$-derivations from $E$ to $F$ of degree $\delta$ that agree on a set of generators of $E$ as an $A$-algebra, then $d_1=d_2$. For inverses, the following holds.

::: Proposition 7
Let $E$ be a $\Delta$-graded $A$-algebra with $1$, and let $d:E \rightarrow F$ be an $\varepsilon$-derivation of degree $\delta$. If $x$ is an invertible homogeneous element of $E$, then for its inverse $x^{-1}$, the formula

$$\dd{(x^{-1})} = -\varepsilon_{\delta, \deg(x)} x^{-1}(\dd{(x)})x^{-1}
= -\varepsilon_{\delta, \deg(x)} (\dd{(x)}) x^{-2}$$

holds.
:::
::: Proof
By [Proposition 6](#prop6){: data-lid="duuoc" } we have $\dd{(1)} = 0$, so

$$0 = \dd{(xx^{-1})} = (\dd{(x)})x^{-1} + \varepsilon_{\delta, \deg(x)}x(\dd{(x^{-1})})$$

Multiplying both sides on the left by $x^{-1}$ gives

$$0 = x^{-1}(\dd{(x)})x^{-1} + \varepsilon_{\delta, \deg(x)} \dd{(x^{-1})}$$

and rearranging yields

$$\dd{(x^{-1})} = -\varepsilon_{\delta, \deg(x)} x^{-1}(\dd{(x)})x^{-1}.
$$

The second equality follows by computing $\dd{(x^{-1}x)}$, using that $x^{-1}$ has degree $-\deg(x)$.
:::

::: Proposition 8
Let $E$ be an $A$-algebra that is an integral domain, and let $K=\Frac E$ be its field of fractions. Regard an arbitrary $K$-vector space $F$ as an $E$-module. Then any $A$-derivation $d:E \rightarrow F$ extends uniquely to an $A$-derivation from $K$ to $F$.
:::

::: Proof
Let $d:E \rightarrow F$ be an arbitrary derivation, and suppose that $d$ has an extension $\bar{d}$ to $K$. By [Proposition 7](#prop7){: data-lid="m8qfk" }, the formula

$$\bar{d}(u/v) = v^{-1} \dd{(u)} - v^{-2} u\dd{(v)}$$

must hold, so $\bar{d}$ is unique if it exists.

Let us show that this definition does not depend on how we write an element of $K$ as $u/v$. That is, we show that whenever $u/v = u'/v'$,

$$v^{-1} \dd{(u)} - v^{-2} u\dd{(v)} = v'^{-1} \dd{(u')} - v'^{-2} u'\dd{(v')}$$

also holds.

Suppose that $uv' = u'v$. Applying $d$ to both sides gives

$$v' \dd{(u)} + u\dd{(v')} = v\dd{(u')} + u'\dd{(v)}$$

so multiplying both sides by $vv'$ yields

$$v v'^2 \dd{(u)} + u v v' \dd{(v')} = v^2 v' \dd{(u')} + u' v v' \dd{(v)}$$

Rearranging using $uv' = u'v$ and dividing both sides by $v^2 v'^2$, we obtain

$$v^{-1} \dd{(u)} - v^{-2} u \dd{(v)} = v'^{-1} \dd{(u')} - v'^{-2} u' \dd{(v')}$$

Thus $\bar{d}$ is well defined, independently of the expression of an element of $K$ as $u/v$. That $\bar{d}$ is indeed an $A$-derivation from $K$ to $F$ is a straightforward computation.
:::

For notational convenience in the next proposition, given any $\varepsilon$-derivation $d:E \rightarrow F$ of degree $\delta$, we define

$$Z_\varepsilon=\{a\in E\mid \text{$xa_d=\varepsilon(d,\deg(x))a_dx$ for all homogeneous component $a_d$ of $a$ and for all homogeneous $x\in F$.}\}$$

::: Proposition 9
Let $E$ be a unital graded associative $A$-algebra and let $F$ be a graded $(E, E)$-bimodule. Let $d: E \rightarrow F$ be an $\varepsilon$-derivation of degree $\delta$, and let $a$ be a homogeneous element of $Z_\varepsilon$ of degree $\alpha$. Then the morphism

$$x \mapsto a (\dd{x})$$

is an $\varepsilon$-derivation of degree $\delta + \alpha$.
:::
::: Proof
Write $d'$ for the given morphism; it is clearly $A$-linear. To show that $d'$ is an $\varepsilon$-derivation, let $x$ be any homogeneous element of degree $\delta'$ and let $y\in E$ be arbitrary. Then

$$\begin{aligned}d'(xy)&=a(\dd{x})y+\varepsilon(\delta, \delta')a(x(\dd{y}))\\&=a(\dd{x})y+\varepsilon(\delta, \delta')\varepsilon(\alpha,\delta')xa(\dd{y})\\&=(d'x)y+\varepsilon(\delta+\alpha,\delta')x(d'y)\end{aligned}$$

so $d'$ is an $\varepsilon$-derivation of degree $\delta + \alpha$.
:::

If $E$ is a $\Delta$-graded (associative) $A$-algebra equipped with an $\varepsilon$-bracket, then it carries natural $\varepsilon$-derivations.

::: Definition 10
For a homogeneous element $z\in E$ of a graded $A$-algebra $E$, we denote the morphism

$$x\mapsto [z,x]_\varepsilon$$

by $\ad_\varepsilon(z)$.
:::

Then the following holds.

::: Proposition 11
Let $E$ be a graded $A$-algebra. 

1. For any $\varepsilon$-derivation $d : E \rightarrow E$ and every homogeneous element $z$ of $E$, ${[d, \ad(z)]_\varepsilon = \ad(\dd{z})}$ holds. 
2. If $E$ is associative, then $\ad(z)$ is an $\varepsilon$-derivation of $E$ of degree $\deg(z)$.
:::

::: Proof
1. Let $d$ be an $\varepsilon$-derivation of degree $\delta$, and let $\zeta = \deg(z)$. Put $f = [d, \ad(z)]_\varepsilon$. Then for every homogeneous element $x \in E$ of degree $\xi$, 

    $$\begin{aligned}f(x)&=\dd{(z x - \varepsilon(\zeta, \xi) x z)} - \varepsilon(\delta, \zeta) (z (\dd{x}) - \varepsilon(\zeta, \delta+\xi) (\dd{x}) z) \\&= \dd{(z x)} - \varepsilon(\zeta, \xi) \dd{(x z)} - \varepsilon(\delta, \zeta) z (\dd{x}) + \varepsilon(\zeta,2.\delta+\xi) \dd{(x)} z \\&=(\dd{z})x+\varepsilon(\delta, \zeta)z(\dd{x})-\varepsilon(\zeta,\xi)((\dd{x})z+\varepsilon(\delta, \xi)x(\dd{z}))- \varepsilon(\delta, \zeta) z (\dd{x}) + \varepsilon(\zeta,2.\delta+\xi) (\dd{x}) z\\&=(\dd{z})x+\varepsilon(\delta,\zeta)z(\dd{x})-\varepsilon(\zeta,\xi)(\dd{x})z-\varepsilon(\delta+\zeta,\xi)x(\dd{z})-\varepsilon(\delta,\zeta)z (\dd{x})+\varepsilon(\zeta,\xi)(\dd{x})z\\&=(\dd{z})x-\varepsilon(\delta+\zeta,\xi)x(\dd{z})=[\dd{z},x]_\varepsilon=\ad_\varepsilon(\dd{z})(x)\end{aligned}$$

    so we obtain the desired result. 
2. For every homogeneous element $x \in E$ of degree $\xi$ and homogeneous element $y \in E$ of degree $\eta$,  
    
    $$\begin{aligned}\ad(z)(x y) &= z(x y) - \varepsilon(\zeta, \xi + \eta)(x y) z \\&= (z x) y - \varepsilon(\zeta, \xi) x z y + \varepsilon(\zeta, \xi) x z y - \varepsilon(\zeta, \xi + \eta) x y z \\&= (z x-\varepsilon(\zeta,\xi)x z)y+\varepsilon(\zeta,\xi)x(z y-\varepsilon(\zeta,\eta)y z)\\&=\ad(z)(x) \cdot y + \varepsilon(\zeta, \xi) x \cdot \ad(z)(y)\end{aligned}$$

    holds.
:::

Therefore, if $E$ is an associative graded $A$-algebra, then any homogeneous element of $E$ defines, via [Definition 10](#def10){: data-lid="6kzg0" }, an $\varepsilon$-derivation from $E$ to itself, which we call an *inner $\varepsilon$-derivation*. 

In this case, taking $d$ in the above formula to be an inner $\varepsilon$-derivation yields the following corollary. 

::: Corollary 12
For any two homogeneous elements $x,y$ of an associative graded algebra $E$, the formula

$${[\ad_\varepsilon(x), \ad_\varepsilon(y)]_\varepsilon = \ad_\varepsilon([x,y]_\varepsilon)}$$

holds. 
:::

The equality in this corollary can be checked by evaluating both sides at an arbitrary homogeneous $z\in E$. Hence, if $x,y,z$ are homogeneous elements of degrees $\xi,\eta,\zeta$ respectively, then the formula

$${\varepsilon}_{\xi, \zeta} [x, [y,z]_{\varepsilon}]_{\varepsilon} + \varepsilon_{\eta,\xi} [y, [z,x]_{\varepsilon}]_{\varepsilon} + \varepsilon_{\zeta,\eta} [z, [x,y]_{\varepsilon}]_{\varepsilon} = 0$$

holds, and we call this the *Jacobi identity*. 

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
