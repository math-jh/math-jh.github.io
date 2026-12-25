---
title: "Symmetric Tensors"
description: "We define symmetric tensors and symmetric powers using modules over group rings and group actions, and discuss properties of the relative trace and the invariance of tensor products under subgroup actions. We then look at the symmetric algebra, polynomial mappings, and symmetric functions."
excerpt: "Symmetric group actions, symmetric tensors, and symmetric powers"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/symmetric_tensors
sidebar: 
    nav: "multilinear_algebra-en"

date: 2025-05-07
weight: 13
translated_at: 2026-07-14T01:00:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-25T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
For any group $H$ and ring $A$, we have defined the group ring $AH$. ([\[Algebraic Structures\] §Algebras, ⁋Definition 5](/en/math/algebraic_structures/algebras#def5){: data-lid="n282q" }) Now fix an $AH$-module $M$, and define $M^H$ to be the set

$$M^H=\left\{x\in M\mid \text{$hx=x$ for all $h\in H$}\right\}$$

Here $hx$ is of course defined by viewing $h$ as an element of $AH$ via $h\mapsto \delta_h$ and using the $AH$-module structure. Then $M^H$ is an $A$-submodule of $M$. Also, if $G$ is a subgroup of $H$, then clearly $M^H\leq M^G$. 

Let $x\in M^G$ and $h\in H$, and let $\bar{h}=hG$ be the corresponding element of $H/G$. Clearly

$$\bar{h}x=(hG)x=\left\{hx\right\}$$

so by a slight abuse of notation we may identify $hx$ and $\bar{h}x$. Then for any $h'\in H$, we have

$$h'(\bar{h}x)=(h'\bar{h})x$$

Now assume that $[H:G]$ is finite. Then $H/G$ is a finite set, so the sum

$$\sum_{\bar{h}\in H/G}\bar{h}x$$

is well-defined. Moreover, this sum is an element of $M^H$, because for any $h'\in H$ we have

$$h'\left( \sum_{\bar{h}\in H/G}\bar{h}x\right)=\sum_{\bar{h}\in H/G}(h'\bar{h})x=\sum_{\bar{z}\in H/G}\bar{z}x$$

::: Definition 1
In the above setting, we define $\tr_{H/G}:M^G \rightarrow M^H$ by

$$\tr_{H/G}(x)=\sum_{\bar{h}\in H/G} \bar{h}x$$

and call it the *relative trace*. 
:::

It has the following properties. 

::: Proposition 2
The following hold.

1. For any $x\in M^G$ and $h\in H$, we have $hx\in M^{hGh^{-1}}$ and $\tr_{H/hGh^{-1}}(hx)=\tr_{H/G}(x)$. 
2. For subgroups $F\leq G\leq H$ with all relevant indices finite, we have $\tr_{H/G}\circ\tr_{G/F}=\tr_{H/F}$. 
3. For any $x\in M^H$, we have $\tr_{H/G}(x)=[H:G].x$. 
:::

## Symmetric Tensors

We now turn to the main definitions. First, for any $A$-module $M$, we can define an $S_n$-action on the $n$-th tensor power $\T^n(M)$ by

$$\sigma(x_1\otimes x_2\otimes \cdots \otimes x_n)=x_{\sigma^{-1}(1)}\otimes \cdots \otimes x_{\sigma^{-1}(n)}$$

::: Definition 3
In the above setting, the elements $z\in \T^nM$ satisfying

$$\sigma z=z\qquad\text{for all $\sigma\in S_n$}$$

are called $n$-th *symmetric tensors*, and their collection $\Sym^n(M)$ is called the $n$-th *symmetric power*. The (graded) direct sum of the symmetric powers is written as

$$\Sym(M)=\bigoplus_{d=0}^\infty \Sym^d(M)$$
:::

$\Sym(M)$ must be distinguished from the symmetric algebra $\S(M)$ defined earlier, but in favorable cases we can show that the two are isomorphic.

We first define the product of two symmetric tensors. In general, given any two symmetric tensors

$$x=x_1\otimes x_2\otimes \cdots \otimes x_p,\qquad y=y_1\otimes y_2\otimes \cdots \otimes y_q$$

there is no guarantee that their product as tensors

$$x\otimes y=x_1\otimes x_2\otimes \cdots \otimes x_p\otimes y_1\otimes y_2\otimes \cdots \otimes y_q$$

will be a symmetric tensor. For instance, it need not be fixed by a permutation that swaps the positions of some $x_i$ and $y_j$.

Such a product is, however, invariant under the action of the subgroup $S_p\times S_q$ of $S_{p+q}$. Therefore, if we define

$$xy=\tr_{S_{p+q}/S_p\times S_q}(x\otimes y)$$

then $xy\in (\T^{p+q}M)^{S_{p+q}}=\Sym^{p+q}(M)$, and its value is

$$\sum_{\bar{\sigma}\in S_{p+q}/(S_p\times S_q)} \bar{\sigma}(x\otimes y)$$

Let $S_{p,q}$ be the subset of $S_{p+q}$ consisting of those $\sigma$ satisfying

$$\sigma(1)<\sigma(2)< \cdots < \sigma(p), \qquad \sigma(p+1)<\sigma(p+2)<\cdots< \sigma(p+q)$$

Then it is not difficult to find a bijection between $S_{p+q}/S_p\times S_q$ and $S_{p,q}$. This is quite natural: the elements of $S_p\times S_q$ fix the images of the two blocks and permute freely within them, whereas for the elements of $S_{p,q}$ the images of the two blocks are arbitrary, but the permutation within each block is fixed. Therefore, the above formula can be rewritten as

$$xy=\sum_{\sigma\in S_{p,q}}\sigma(x\otimes y)$$

::: Proposition 4
For any $A$-module $M$, the following hold.

1. $\Sym(M)$ is an associative, commutative unital $A$-algebra under the multiplication defined above. 
2. For positive integers $p_1,\ldots, p_n$ and $x_i\in \Sym^{p_i}(M)$, the formula
    
    $$x_1x_2\cdots x_n=\tr_{S_{p_1+\cdots+p_n}/S_{p_1}\times\cdots\times S_{p_n}}(x_1\otimes \cdots\otimes x_n)$$

    holds.
:::
::: Proof
We first show the second claim, by induction. The case $n=2$ is the definition, so assume inductively that

$$x_2\cdots x_n=\tr_{S_{p_2+\dots+p_n}/(S_{p_2}\times\cdots\times S_{p_n})}(x_2 \otimes \dots \otimes x_n)$$

Consider the tower of subgroups

$$S_{p_1+\cdots+p_n}\geq S_{p_1}\times S_{p_2+\cdots+p_n}\geq S_{p_1}\times S_{p_2}\times\cdots\times S_{p_n}$$

of $S_{p_1+\cdots+p_n}$. By [Proposition 2](#prop2){: data-lid="pf1re" }, we have

$$\tr_{S_{p_1+\cdots +p_n}/(S_{p_1}\times\cdots\times S_{p_n})}(x_1\otimes\cdots\otimes x_n)=\tr_{S_{p_1+\cdots+p_n}/(S_{p_1}\times S_{p_2+\cdots+p_n})}\circ\tr_{(S_{p_1}\times S_{p_2+\cdots+p_n})/(S_{p_1}\times\cdots\times S_{p_n})}(x_1\otimes\cdots\otimes x_n)$$

To compute the right-hand side, note that by the above inclusions

$$\tr_{(S_{p_1}\times S_{p_2+\cdots+p_n})/(S_{p_1}\times\cdots\times S_{p_n})}(x_1\otimes\cdots\otimes x_n)=x_1\otimes\tr_{S_{p_2+\cdots+p_n}/(S_{p_2}\times\cdots\times S_{p_n})}(x_2\otimes\cdots\otimes x_n)=x_1\otimes (x_2\cdots x_n)$$

and therefore

$$\tr_{S_{p_1+\cdots +p_n}/(S_{p_1}\times\cdots\times S_{p_n})}(x_1\otimes\cdots\otimes x_n)=\tr_{S_{p_1+\cdots+p_n}/(S_{p_1}\times S_{p_2+\cdots+p_n})}(x_1\otimes (x_2\cdots x_n))=x_1(x_2\cdots x_n)$$

If we had started instead with the tower of subgroups

$$S_{p_1+\cdots+p_n}\geq S_{p_1+\cdots+p_{n-1}}\times S_{p_n}\geq S_{p_1}\times\cdots\times S_{p_n}$$

we would have obtained

$$\tr_{S_{p_1+\cdots +p_n}/(S_{p_1}\times\cdots\times S_{p_n})}(x_1\otimes\cdots\otimes x_n)=(x_1\cdots x_{n-1})x_n$$

and the case $n=3$ shows that $\Sym(M)$ is associative. For commutativity, let $\sigma\in S_{p_1+p_2}$ be the permutation that arranges the first $p_1$ and the last $p_2$ of the $p_1+p_2$ elements as

$$\underbrace{p_2+1,\cdots p_2+p_1}_\text{\scriptsize$p_1$ elements},\qquad \underbrace{1,\ldots, p_2}_\text{\scriptsize$p_2$ elements}$$

and apply the first part of [Proposition 2](#prop2){: data-lid="whrg3" }. The unit is of course $1\in \Sym^0(M)$.
:::

For any $x\in M$ and $k\in \mathbb{N}$, define

$$\gamma_k(x)=\underbrace{x\otimes\cdots\otimes x}_\text{\scriptsize $k$ times}$$

A computation using the above proposition then gives the following corollary.

::: Corollary 5
The following hold. 

1. The power $x^k$ of $x$ under the product of [Proposition 4](#prop4){: data-lid="8yg92" } equals $k!\gamma_k(x)$. 
2. For any $x_1,\ldots, x_n\in M$, the identity
    
    $$\gamma_p(x_1+\cdots+x_n)=\sum_{p_1+\cdots+p_n=p}\gamma_{p_1}(x_1)\cdots\gamma_{p_n}(x_n)$$

    holds. 
3. For any $x_1,\ldots, x_n\in M$, let $p=p_1+\cdots+p_n$, and consider the set of ordered partitions $\{1,\ldots, p\}=P_1\cup\cdots\cup P_n$ of the set $\{1,\ldots, p\}$,

    $$\mathcal{P}=\left\{(P_1,\ldots, P_n)\bigg\vert \bigcup_{k=1}^n P_k=\{1,\ldots, p\}, \lvert P_k\rvert=p_k, P_i\cap P_j=\emptyset\text{ for }i\neq j\right\}$$

    For each $P\in\mathcal{P}$, let $\phi:\{1,\ldots, p\} \rightarrow \{1,\ldots, n\}$ be the function such that $i\in P_{\phi(i)}$. Then the identity

    $$\gamma_{p_1}(x_1)\cdots\gamma_{p_n}(x_n)=\sum_{P\in \mathcal{P}}x_{\phi(1)}\otimes \cdots \otimes x_{\phi(p)}$$

    holds. 
4. For any $x\in M$ and natural numbers $p,q$, the identity
    
    $$\gamma_p(x)\gamma_q(x)=\frac{(p+q)!}{p!q!}\gamma_{p+q}(x)$$

    holds.
5. For any $x_1,\ldots, x_n\in M$, let $x_H=\sum_{i\in H}x_i$ for each subset $H\subseteq \{1,\ldots, n\}$. Then the identity
    
    $$(-1)^nx_1x_2\cdots x_n=\sum_{H\subseteq\{1,\ldots, n\}}(-1)^{\lvert H\rvert}\gamma_n(x_H)$$

    holds. 
:::

As with the tensor algebra, we are especially interested in the case where $M$ is a free $A$-module. We first prove the following lemma.

::: Lemma 6
Let $H$ be a finite group and $N$ a left $AH$-module with an $H$-invariant $A$-basis $B$, and consider the quotient set $\Omega=B/H$ of this action. Then the following hold. 

1. For each $\omega\in \Omega$, define $y_\omega=\sum_{b\in\omega}b$. Then $(y_\omega)_{\omega\in \Omega}$ is an $A$-basis of $N^H$. 
2. A supplementary submodule of $N^H$ in $N$ has as a basis the union $B'=\bigcup_{\omega\in\Omega} \omega'$, where $\omega'=\omega\setminus \{z_\omega\}$ is obtained from each $\omega\in\Omega$ by removing one element. 
:::
::: Proof
First, the $y_\omega$ together with the elements of $B'$ are obtained from $B$ by merely replacing one element $z_\omega$ of each $\omega$ with $y_\omega$, so by simple linear algebra they form an $A$-basis of $N$. That is, if we follow this decomposition and set

$$N_1=\sum_{\omega\in\Omega} Ay_\omega,\qquad N_2=\sum_{b'\in B'}Ab'$$

then $N=N_1\oplus N_2$. 

It remains to show that $N_1=N^H$. By assumption, clearly $N_1\subseteq N^H$. Conversely, let $y\in N^H$ be arbitrary, and write $y=\sum \alpha_b b$ as a linear combination of the $A$-basis $B$. Then $\alpha_{hb}=\alpha_b$ must hold for all $b\in B$ and all $h\in H$, and hence $y\in N_1$. 
:::

Using this lemma, we can prove the following proposition. 

::: Proposition 7
Let $M$ be a free $A$-module and $(e_i)_{i \in I}$ a basis of $M$.

1. The elements $e_\nu=\prod_{i\in I}\gamma_{\nu_i}(e_i)$, for $\nu\in\mathbb{N}^{(I)}$, form an $A$-basis of $\Sym(M)$.
2. For any $k$, $\Sym^k(M)$ is an $A$-direct factor of $\T^kM$. 
:::
::: Proof
1. This follows from the second identity of [Corollary 5](#cor5){: data-lid="9lo98" }.
2. For each $k$, apply [Lemma 6](#lem6){: data-lid="aos4n" } with $H=S_k$ and $N=\T^kM$. 
:::

## Functoriality

For an $A$-module homomorphism $u: M \rightarrow N$, the restriction

$$\T(u)\vert_{\Sym(M)}:\Sym(M) \rightarrow \Sym(N)$$

is well-defined. We write $\T(u)\vert_{\Sym(M)}$ simply as $\Sym(u)$. This makes $\Sym$ a functor. Moreover, by the corresponding properties in [§Tensor Algebra](/en/math/multilinear_algebra/tensor_algebras){: data-lid="qskm9" }, when each $M_i$ is a free $A$-module there is a natural isomorphism 

$$\bigotimes_{i\in I}\Sym(M_i)\rightarrow \Sym\left(\bigoplus_{i\in I} M_i\right)$$

If we define $u: M\oplus M \rightarrow M$ by $(x,y)\mapsto x+y$, then the composition

$$\Sym(M)\otimes\Sym(M) \rightarrow \Sym(M\oplus M)\overset{\Sym(u)}{\rightarrow} \Sym(M)$$

sends $x\otimes y$ to $xy$. 

## Symmetric Algebra and Symmetric Tensors

Consider the canonical injections $i: M \rightarrow \T(M)$ and $j: M \rightarrow \Sym(M)$. By [§Tensor Algebra, ⁋Proposition 2](/en/math/multilinear_algebra/tensor_algebras#prop2){: data-lid="4p4u3" }, there exists a unique $\mathbb{N}$-graded $A$-algebra homomorphism $s: \T(M)\rightarrow \Sym(M)$ such that $j=s\circ i$. This map is the identity on $\T^0(M)=\Sym^0(M)$, and from the definitions of the multiplications in $\T(M)$ and $\Sym(M)$, we see that $s:\T(M) \rightarrow \Sym(M)$ is precisely the *symmetrization* 

$$s:\T(M)\rightarrow \Sym(M);\qquad x\mapsto \sum_{\sigma\in S_n}\sigma x$$

Note that even if $x\in\Sym^k(M)\subseteq \T^k(M)$, $s(x)$ is not $x$ itself but $k!.x$.

::: Remark 8
For this reason, some references define the symmetric product from the start as

$$xy=\frac{p!q!}{(p+q)!}\tr_{S_{p+q}/(S_p\times S_q)}(x\otimes y)$$

The advantage is that one no longer needs to worry about coefficients like the one above, but for this expression to make sense, $\T(M)$ must have a $\mathbb{Q}$-vector space structure to begin with.

Any $A$-module has a $\mathbb{Z}$-module structure (so expressions like $k!.x$ are well-defined regardless of $A$), but in general there is no natural $\mathbb{Q}$-action, so we keep the original definition.
:::

Applying [§Tensor Algebra, ⁋Proposition 6](/en/math/multilinear_algebra/tensor_algebras#prop6){: data-lid="c32gr" } to the symmetrization map $s:\T(M) \rightarrow \Sym(M)$, we obtain a map $\bar{s}: \S(M) \rightarrow \Sym(M)$ satisfying

$$s=\bar{s}\circ p$$

where $p: \T(M) \rightarrow \S(M)$ is the canonical projection. It is not difficult to check that $\bar{s}$ is indeed a graded homomorphism.

There is also a map in the direction opposite to $\bar{s}$,

$$t: \Sym(M)\hookrightarrow \T(M)\overset{p}{\rightarrow}\S(M)$$

and our claim is that in many cases these two maps can be thought of as (almost) inverse to each other.

::: Proposition 9
The following hold.

1. If $x\in \S^n(M)$, then $(t\circ\bar{s})(x)=n!.x$.
2. If $x\in \Sym^n(M)$, then $(\bar{s}\circ t)(x)=n!.x$.
:::

The proof is a simple computation.

For reasons similar to those in [Remark 8](#rmk8){: data-lid="dxro4" } above, if $A$ is (not only a $\mathbb{Z}$-algebra but) a $\mathbb{Q}$-algebra, then $x\mapsto n!.x$ is a bijection, and one can check that the map $\bar{s}: \S(M) \rightarrow \Sym(M)$ defined above is an isomorphism.

## Polynomial Mappings

The symmetric algebra $\S(M)$ can be thought of as representing symmetric $n$-linear maps. Bringing in $\Sym(M)$ as well through [Proposition 9](#prop9){: data-lid="7smfc" } above, we obtain the following proposition.

::: Proposition 10
Let $M,N$ be two $A$-modules, $n$ a natural number, and $u: M \rightarrow N$ a map. If $M$ is a free $A$-module, then the following are all equivalent.

1. There exists an $n$-linear map $v: M^n \rightarrow N$ satisfying $u(x)=v(x,\ldots, x)$.
2. There exists a linear map $w: \Sym^n(M) \rightarrow N$ satisfying $u(x)=w(\gamma_n(x))$.
3. There exist a basis $(e_i)_{i\in I}$ of $M$ and an $(\mathbb{N}^{(I)})_n$-indexed family $(y_\nu)$ such that
    
    $$u\left(\sum_{i\in I}\lambda_i e_i\right)=\sum_{\nu\in(\mathbb{N}^{(I)})_n}\lambda^\nu y_\nu$$

    holds.
4. For every basis $(e_i)_{i\in I}$ of $M$, there is a family $(y_\nu)$ satisfying the formula in condition 3.
:::

The maps $u: M \rightarrow N$ satisfying these equivalent conditions are called *homogeneous polynomial mappings* of degree $n$, and their collection is denoted by $\Poly^n(M,N)$. The first and second conditions of the above proposition induce surjections onto $\Poly^n(M,N)$ from the collection of $n$-linear maps from $M$ to $N$ and from $\Hom_A(\Sym^n(M), N)$, respectively, while the third and fourth conditions justify the name *polynomial mapping*.

::: Example 11
Let $N$ be an $A$-module and $A^{(I)}$ a free $A$-module, and fix a homogeneous polynomial $u\in N[\x_i]_{i\in I}$ of degree $n$. Then the map

$$(x_i)_{i\in I} \mapsto u(x_i)\in N$$

is a homogeneous polynomial mapping of degree $n$ between $A$-modules.
:::

It is not difficult to show that the composition of two polynomial mappings is again a homogeneous mapping.

::: Proposition 12
Assume all the conditions of [Proposition 10](#prop10){: data-lid="7rykx" }, and additionally assume that $y\mapsto n!.y$ is an automorphism of $N$. Then for any $u\in\Poly^n(M,N)$, there exists a *unique* symmetric $n$-linear map $v:M^n \rightarrow N$ satisfying

$$u(x)=v(x,\ldots, x)$$

Moreover, for any $x_1,\ldots, x_n\in M$, the explicit formula

$$v(x_1,\ldots, x_n)=\frac{1}{n!}\sum_{H\subseteq \{1,\ldots, n\}}(-1)^{n-\lvert H\rvert}u\left(\sum_{i\in H} x_i\right)$$

holds.
:::

This is a consequence of [Corollary 5](#cor5){: data-lid="8g6xk" }. Combining it with the observation in [Remark 8](#rmk8){: data-lid="lzu75" }, we obtain the following result.

::: Proposition 13
In the setting of [Proposition 10](#prop10){: data-lid="3rpqm" }, consider the canonical homomorphism $\Hom_A(\Sym^n(M), N) \rightarrow \Poly^n(M,N)$. Then the following hold.

1. If $A$ is an infinite integral domain and $N$ is torsion-free, then this homomorphism is an isomorphism.
2. If $y\mapsto n!.y$ is an injective endomorphism of $N$, then this homomorphism is an isomorphism.
:::

## Symmetric Functions

When $M$ is a finitely generated free $A$-module, we know that $\S(M)$ is isomorphic to the polynomial algebra $A[\x_1,\ldots, \x_n]$. We now examine this situation in a little more detail.

First, for a natural number $n$ and $\sigma\in S_n$, we can define an endomorphism of the polynomial ring $A[\x_1,\ldots, \x_n]$ by

$$\x_i\mapsto \x_{\sigma(i)}$$

We can then consider the collection of invariants under this action,

$$A[\x_1,\ldots, \x_n]^{S_n}=\{p\in A[\x_1,\ldots, \x_n]\mid \sigma\cdot p=p\}$$

One can check that it is generated as an $A$-algebra by the elements

$$s_k=\sum_{\substack{H\subseteq \{1,\ldots, n\}\\\lvert H\rvert=k}}\prod_{i\in H} \x_i$$

Explicitly, they are given by

$$s_0=1,\quad s_1=\sum_{i=1}^n \x_i,\quad s_2=\sum_{1\leq i< j\leq n} \x_i\x_j,\quad \cdots \quad s_n=\x_1\cdots\x_n$$

One can then show by induction that $s_1,\ldots, s_n$ are algebraically independent over $A$. That is, there is no nonzero $u\in A[\x_1,\ldots, \x_n]$ satisfying

$$u(s_1,\ldots, s_n)=0$$

One can also check that the monomials $\x^\nu$ of the form

$$\x^\nu=\x_1^{\nu(1)}\cdots\x_n^{\nu(n)},\qquad 0\leq\nu(i)< i$$

generate $A[\x_1,\ldots, \x_n]$ as an $A[\x_1,\ldots, \x_n]^{S_n}$-module. A useful tool here is the identity

$$\prod_{i=1}^n(T_1+\x_iT_2)=\sum_{k=0}^n T_1^{n-k}T_2^ks_k$$

in the polynomial ring $A[\x_1,\ldots, \x_n, T_1, T_2]$, which in particular gives the two identities

$$\prod_{i=1}^n(1+\x_iT)=\sum_{k=0}^n s_kT^k,\qquad \prod_{i=1}^n(\x-\x_i)=\sum_{k=0}^n(-1)^{n-k}s_{n-k}\x^k$$

The second identity resembles the relation between roots and coefficients. With this in mind, for any polynomial

$$f(\x)=\x^n+a_{n-1}\x^{n-1}+\cdots +a_1\x +a_0$$

we can consider the $A$-algebra

$$E_f=A[\x_1,\ldots,\x_n]/\mathfrak{a},\qquad \mathfrak{a}=(s_k+(-1)^{k+1}a_{n-k})$$

Once the coefficients are extended from $A$ to $E_f$, $f$ factors completely into a product of linear polynomials. Moreover, $E_f$ is universal among the $A$-algebras with this property. The precise statement is as follows.

::: Proposition 14
Let $A,B$ be arbitrary commutative rings, and fix a ring homomorphism $\rho: A \rightarrow B$ and elements $\xi_1,\ldots, \xi_n$ of $B$. If the identity

$$\rho(f)(\x)=\prod_{i=1}^n (\x-\xi_i)$$

holds in $B[\x]$, then there exists a unique ring homomorphism $u: E_f \rightarrow B$ such that $\rho(a)=u(a.1)$ and $u(\x_i)=\xi_i$.
:::

The generators $s_k$ above are standardly called the *elementary symmetric polynomials* and denoted by $e_k$. The structure of the ring of symmetric functions becomes much clearer once we also define the other symmetric polynomials that pair with these, and they play a central role in, for example, the Schubert calculus of Grassmannians.

::: Definition 15
For a natural number $k$, define the *complete homogeneous symmetric polynomial* $h_k$ of degree $k$ by

$$h_k = \sum_{1 \leq i_1 \leq i_2 \leq \cdots \leq i_k \leq n} \x_{i_1} \x_{i_2} \cdots \x_{i_k}$$

That is, $h_k$ is the sum of all monomials of degree $k$, with $h_0 = 1$, and by convention $h_k = 0$ for $k < 0$.
:::

Just as the elementary symmetric polynomials are generated by $\prod_{i=1}^n (1 + \x_i T) = \sum_{k=0}^n e_k T^k$, the complete homogeneous symmetric polynomials have the generating function

$$\prod_{i=1}^n \frac{1}{1 - \x_i T} = \sum_{k \geq 0} h_k T^k$$

Replacing $T$ by $-T$ in the first generating function gives $\prod_{i=1}^n (1 - \x_i T)$, whose product with the second generating function is $1$. This yields the relation $\sum_{j=0}^k (-1)^j e_j h_{k-j} = 0$ ($k \geq 1$) between $e$ and $h$, and $h_1, \ldots, h_n$, like $e_1, \ldots, e_n$, generate the ring of symmetric polynomials $A[\x_1, \ldots, \x_n]^{S_n}$.

::: Definition 16
For a weakly decreasing sequence of non-negative integers $\lambda = (\lambda_1 \geq \lambda_2 \geq \cdots \geq \lambda_n \geq 0)$ (called a *partition*), define the *Schur polynomial* $s_\lambda$ as the ratio of two alternating polynomials

$$s_\lambda(\x_1, \ldots, \x_n) = \frac{\det\bigl(\x_i^{\lambda_j + n - j}\bigr)_{1 \leq i, j \leq n}}{\det\bigl(\x_i^{n - j}\bigr)_{1 \leq i, j \leq n}}$$

The denominator is the Vandermonde determinant $\prod_{i < j} (\x_i - \x_j)$, and the numerator is divisible by the same factors, so $s_\lambda$ is a well-defined polynomial. It is symmetric, that is, invariant under permutations of the variables.
:::

For example, if $\lambda = (0, \ldots, 0)$, then $s_\lambda = 1$. In $n = 2$ variables with $\lambda = (2,1)$, dividing the numerator $\det\begin{pmatrix} \x_1^3 & \x_1 \\ \x_2^3 & \x_2 \end{pmatrix} = \x_1 \x_2 (\x_1^2 - \x_2^2)$ by the Vandermonde determinant $\x_1 - \x_2$ yields $s_{(2,1)} = \x_1 \x_2 (\x_1 + \x_2)$.

::: Remark 17
Schur polynomials can be described in several equivalent ways. First, in terms of the $h_k$ of [Definition 15](#def15){: data-lid="vmzkl" }, they are given by the *Jacobi–Trudi identity*

$$s_\lambda = \det\bigl(h_{\lambda_i - i + j}\bigr)_{1 \leq i, j \leq \ell}$$

Here $\ell$ is the number of parts of $\lambda$ not equal to $0$. Second, view $\lambda$ as a *Young diagram*, that is, left-aligned rows of boxes with $\lambda_i$ boxes in the $i$-th row. A filling of these boxes with values from $\{1, \ldots, n\}$ that is weakly increasing along each row and strictly increasing along each column is called a *Young tableau*. Then, summing over all such Young tableaux $T$, we also have

$$s_\lambda = \sum_T \x^T,\qquad \x^T=\x_1^{m_1(T)} \cdots \x_n^{m_n(T)}$$

Here $m_i(T)$ is the number of boxes of $T$ filled with the value $i$. For instance, if $n=2$ and $\lambda=(2,1)$, there are only the two Young tableaux below, and the sum of their monomials is the polynomial $s_{(2,1)}=\x_1\x_2(\x_1+\x_2)$ computed above.

{% diagram Math/Multilinear_Algebra/Symmetric_Tensors-1.svg width="13.69em" alt="The Young tableaux for n=2, λ=(2,1)" %}

As special cases, for a single row $\lambda = (k)$ we have $s_{(k)} = h_k$, and for a single column $\lambda = (1^k)$ we have $s_{(1^k)} = e_k$. Furthermore, the $s_\lambda$ with $\ell(\lambda) \leq n$ form an $A$-basis of the ring of symmetric polynomials. The structure constants $c_{\lambda\mu}^\nu$ obtained by expanding products in this basis,

$$s_\lambda s_\mu = \sum_\nu c_{\lambda\mu}^\nu s_\nu$$

are called *Littlewood–Richardson numbers*.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
