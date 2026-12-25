---
title: "Artin-Wedderburn Theorem"
description: "We define semisimple rings and show that a ring is semisimple if and only if all of its modules are semisimple. We then prove the Artin-Wedderburn theorem, which states that a semisimple ring decomposes uniquely as a finite product of matrix rings over division rings."
excerpt: "Semisimple ring structure theorem: unique decomposition into matrix rings over division rings"

categories: [Math / Ring Theory]
permalink: /en/math/ring_theory/artin_wedderburn
sidebar: 
    nav: "ring_theory-en"

date: 2026-09-23

weight: 8
translated_at: 2026-09-23T15:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-27T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Semisimple Modules](/en/math/ring_theory/semisimple_modules){: data-lid="bkiu1" }, we studied modules that decompose into direct sums of simple modules. One of the most interesting applications is to *semisimple rings*, that is, rings $A$ that are semisimple as modules over themselves. The main result of this post is that such a ring decomposes into a product of finitely many matrix rings.

As before, rings have an identity but are not assumed to be commutative, and an $A$-module always means a left $A$-module.

## Semisimple Rings

::: Definition 1
If a ring $A$ is semisimple as a left $A$-module over itself, then $A$ is called a *semisimple ring*.
:::

Since the submodules of the left $A$-module $A$ are precisely the left ideals of $A$, this definition is simply [§Semisimple Modules, ⁋Definition 2](/en/math/ring_theory/semisimple_modules#def2){: data-lid="apyw2" } applied to $M=A$. Semisimple rings are characterized as follows.

::: Proposition 2
A ring $A$ is semisimple if and only if every left $A$-module is semisimple.
:::
::: Proof
If every left $A$-module is semisimple, then in particular the left $A$-module $A$ is semisimple, so it suffices to show the converse. Suppose $A$ is a semisimple ring. Any left $A$-module $M$ is a quotient of some free module $A^{(I)}$ ([\[Multilinear Algebra\] §Bases, ⁋Proposition 2](/en/math/multilinear_algebra/basis_of_free_modules#prop2){: data-lid="451t5" }). Since $A$ is semisimple, $A^{(I)}$ is also a semisimple $A$-module by [§Semisimple Modules, ⁋Theorem 5](/en/math/ring_theory/semisimple_modules#thm5){: data-lid="sgjq3" }, and hence so is its quotient $M$ ([§Semisimple Modules, ⁋Corollary 6](/en/math/ring_theory/semisimple_modules#cor6){: data-lid="cx5wl" }).
:::

We also have the following.

::: Proposition 3
If $A$ is a semisimple ring, then $A$ is a direct sum of finitely many simple left ideals.
:::
::: Proof
Write $A=\bigoplus_{i\in I}\mathfrak{a}_i$ as a direct sum of simple left ideals. As an element of this direct sum, the identity $1$ can have nonzero components only at a *finite* set of indices $J\subseteq I$. For any $a\in A$ we then have $a=a\cdot 1\in\sum_{i\in J}\mathfrak{a}_i$, and therefore $A=\bigoplus_{i\in J}\mathfrak{a}_i$.
:::

## Matrix Rings over Division Rings

We begin with a definition.

::: Definition 4
For a ring $A$, the ring with the same underlying abelian group as $A$ and multiplication $a\ast^\op b=ba$ is called the *opposite ring* of $A$ and is denoted by $A^\op$.
:::

It is immediate from the definition that $(A^\op)^\op=A$ and that a right $A$-module is the same as a left $A^\op$-module. Also, if $D$ is a division ring, then the inverse of any nonzero element is still its inverse in $D^\op$, so $D^\op$ is also a division ring.

::: Proposition 5
Let $D$ be a division ring and $n\geq 1$. Endow the space of column vectors $D^n$ with the left $\Mat_n(D)$-module structure given by matrix multiplication. Then the following hold:

1. $D^n$ is a simple $\Mat_n(D)$-module.
2. For the left ideals of matrices that vanish outside the $k$-th column,
    
    $$C_k=\left\{\begin{pmatrix}0&\cdots&a_{1k}&\cdots&0\\\vdots&\ddots&\vdots&\ddots&\vdots\\0&\cdots&a_{nk}&\cdots&0\end{pmatrix}\middle\vert a_{1k},\ldots,a_{nk}\in D\right\}$$
    
    there exists a direct sum decomposition $\Mat_n(D)=\bigoplus_{k=1}^nC_k$, where each $C_k$ is isomorphic to $D^n$ as a $\Mat_n(D)$-module. In particular, $\Mat_n(D)$ is a semisimple ring.
:::
::: Proof
We start with the second statement. Splitting matrices into their columns gives $\Mat_n(D)=\bigoplus_kC_k$. A simple computation shows that $C_k$ is a left ideal, and it is also clear that $C_k\rightarrow D^n$ is a module isomorphism.

We now prove the first statement. Let $0\neq v\in D^n$ and let $w\in D^n$ be arbitrary. Choose an index $k$ with $v_k\neq 0$, and define the matrix $A$ by $A_{ik}=w_iv_k^{-1}$, with all other entries $0$. Then

$$(Av)_i=A_{ik}v_k=w_iv_k^{-1}v_k=w_i$$

so $Av=w$. Thus every nonzero element generates all of $D^n$, and $D^n$ is simple. By the second statement, $\Mat_n(D)$ is then a direct sum of simple modules, so it is a semisimple ring.
:::

The endomorphism ring of this module is as follows.

::: Proposition 6
In the setting of [Proposition 5](#prop5){: data-lid="dx93u" }, $\End_{\Mat_n(D)}(D^n)\cong D^\op$.
:::
::: Proof
For any $d\in D$, consider the map $\rho_d(v)=vd$ that multiplies each component of a column vector by $d$ on the right. For any matrix $A$,

$$(A(vd))_i=\sum_jA_{ij}(v_jd)=(Av)_id$$

so $\rho_d$ is a module endomorphism. Furthermore, the identity

$$\rho_d\circ\rho_{d'}(v)=vd'd=\rho_{d'd}(v)$$

shows that $d\mapsto\rho_d$ defines a ring homomorphism $D^\op\rightarrow\End_{\Mat_n(D)}(D^n)$. It is clearly injective, since $\rho_d$ sends the first standard column vector $e_1$ to $e_1d$.

It remains to show that this map is surjective. Let $\varphi$ be an arbitrary endomorphism and let $E_{ij}$ be the matrix units. Since $E_{11}e_1=e_1$, we have

$$E_{11}\varphi(e_1)=\varphi(E_{11}e_1)=\varphi(e_1)$$

The left-hand side keeps only the first component of $\varphi(e_1)$, so $\varphi(e_1)=e_1d$ for some $d\in D$. For any $v\in D^n$, let $A_i$ be the matrix whose $(i,1)$-entry is $v_i$ and whose other entries are $0$. Then $v=\sum_iA_ie_1$, so

$$\varphi(v)=\sum_iA_i\varphi(e_1)=\sum_iA_i(e_1d)=vd=\rho_d(v)$$

Therefore $\varphi=\rho_d$, and the map is surjective.
:::

As mentioned at the beginning, our goal is to show that any semisimple ring decomposes into a product of finitely many matrix rings, and the two propositions above provide the basic properties of matrix rings needed for this. We now turn to rings and their endomorphisms.

::: Lemma 7
For any ring $A$, we have $\End_A(A)\cong A^\op$.
:::
::: Proof
Define $\Phi:\End_A(A)\rightarrow A^\op$ by $\Phi(f)=f(1)$. It is easy to show that this is a ring homomorphism into $A^\op$. Conversely, for any $a\in A$, right multiplication $x\mapsto xa$ is a left module endomorphism, and this assignment gives the inverse of $\Phi$, so $\Phi$ is an isomorphism.
:::

Our next observation concerns linear operators on semisimple modules. Intuitively, it says that the simple modules making up a semisimple module cannot mix (unless they are of the same type), and the proof naturally uses [§Division Rings, ⁋Lemma 10](/en/math/ring_theory/division_rings#lem10){: data-lid="rdgn9" }.

::: Lemma 8
Let $S_1,\ldots,S_k$ be pairwise non-isomorphic simple modules and let $n_1,\ldots,n_k\geq 1$. Then for $M=\bigoplus_{i=1}^kS_i^{n_i}$, we have

$$\End_A(M)\cong\prod_{i=1}^k\Mat_{n_i}\big(\End_A(S_i)\big)$$
:::
::: Proof
Let $\iota_{i,a}$ and $\pi_{i,a}$ denote the inclusions of and projections onto the direct summands, respectively. For an endomorphism $\varphi$, the component $\pi_{i,a}\circ\varphi\circ\iota_{j,b}$ is a homomorphism from $S_j$ to $S_i$, which must be $0$ if $i\neq j$ by [§Division Rings, ⁋Lemma 10](/en/math/ring_theory/division_rings#lem10){: data-lid="wccwq" }. Therefore giving $\varphi$ is precisely the same as giving, for each $i$, the matrix $\varphi^{(i)}=(\pi_{i,a}\circ\varphi\circ\iota_{i,b})_{a,b}\in\Mat_{n_i}(\End_A(S_i))$.

We must verify that this correspondence is a ring isomorphism, that is, that it preserves addition and multiplication. Addition is clear. For multiplication, since $\sum_{j,b}\iota_{j,b}\circ\pi_{j,b}=\id_M$, we have

$$\pi_{i,a}\circ(\varphi\circ\psi)\circ\iota_{i,c}=\sum_{b}(\pi_{i,a}\circ\varphi\circ\iota_{i,b})\circ(\pi_{i,b}\circ\psi\circ\iota_{i,c})$$

which is precisely the $(a,c)$-entry of the matrix product.
:::

We also need the following lemma on opposite rings.

::: Lemma 9
For any ring $A$, the transpose gives an isomorphism $\Mat_n(A)^\op\cong\Mat_n(A^\op)$.
:::
::: Proof
The map $T(X)=X^t$ is an additive bijection and preserves the identity matrix. For the product $X\ast^\op Y=YX$ of $\Mat_n(A)^\op$, we have

$$T(X\ast^\op Y)_{ij}=(YX)_{ji}=\sum_k Y_{jk}X_{ki}$$

which agrees with the product in $\Mat_n(A^\op)$, namely

$$\big(T(X)T(Y)\big)_{ij}=\sum_k(X^t)_{ik}\ast^\op(Y^t)_{kj}=\sum_k(Y^t)_{kj}(X^t)_{ik}=\sum_k Y_{jk}X_{ki}$$
:::

The final ingredient is the module theory of product rings.

::: Proposition 10
Let $A=A_1\times\cdots\times A_k$, and let $e_i\in A$ be the element whose $i$-th component is $1$ and whose other components are $0$.

1. $\{e_1,\ldots,e_k\}$ is a complete set of central orthogonal idempotents, and any left $A$-module $M$ decomposes as $M=\bigoplus_ie_iM$. Each $e_iM$ is an $A_i$-module on which $A$ acts via the $i$-th component, and its $A$-submodules coincide with its $A_i$-submodules. In particular, the simple left $A$-modules are precisely the simple left $A_i$-modules, for some $i$, viewed as $A$-modules via the action of the $i$-th component.
2. If each $A_i$ is a semisimple ring, then $A$ is also a semisimple ring.
:::
::: Proof
1. A componentwise calculation shows directly that the $e_i$ form a complete set of central orthogonal idempotents. ([§Idempotents and Product Decomposition, ⁋Theorem 5](/en/math/ring_theory/idempotents#thm5){: data-lid="e0b4o" }) The equations
    
    $$1=\sum e_i,\qquad e_ie_j=\delta_{ij}e_i$$
    
    then give $M=\bigoplus_i e_iM$. By centrality, only the $i$-th component $A_i$ acts on $e_iM$, while the other components act as $0$, so the $A$-submodules and the $A_i$-submodules of $e_iM$ are the same. In particular, if $M\neq 0$ is simple, exactly one summand in this decomposition is nonzero, so $M$ is a simple left $A$-module if and only if it is a simple $A_i$-module for some $i$.

2. If each $A_i$ is a semisimple ring, then each $A_i$ is a direct sum of simple left ideals. Hence $A\cong\bigoplus_i A_i$ is also a direct sum of simple left ideals, so it is a semisimple ring.
:::

## Artin-Wedderburn Theorem

All the ingredients are now in place.

::: Theorem 11 (Artin-Wedderburn)
For a ring $A$, the following are equivalent.

1. $A$ is a semisimple ring.
2. There are division rings $D_1,\ldots,D_k$ and natural numbers $n_1,\ldots,n_k$ such that
    
    $$A\cong\Mat_{n_1}(D_1)\times\cdots\times\Mat_{n_k}(D_k)$$

Moreover, the data $k$ and $(n_i,D_i)$ of such a decomposition of a semisimple ring are unique up to permutation and isomorphism.
:::
::: Proof
The second condition implies the first by the second statement of [Proposition 10](#prop10){: data-lid="l9ws8" }, since each factor is a semisimple ring by [Proposition 5](#prop5){: data-lid="aw3ne" }.

Now assume the first condition. By [Proposition 3](#prop3){: data-lid="jyozf" }, $A$ is a direct sum of finitely many simple left ideals. Grouping the summands by isomorphism class, we obtain pairwise non-isomorphic simple modules $S_1,\ldots,S_k$ and natural numbers $n_i\geq 1$ such that $A\cong\bigoplus_iS_i^{n_i}$ as left modules. Then $C_i=\End_A(S_i)$ is a division ring by [§Division Rings, ⁋Lemma 10](/en/math/ring_theory/division_rings#lem10){: data-lid="uauah" }, and [Lemma 7](#lem7){: data-lid="reb59" } and [Lemma 8](#lem8){: data-lid="m01xr" } give

$$A^\op\cong\End_A(A)\cong\prod_{i=1}^k\Mat_{n_i}(C_i)$$

Applying $(-)^\op$ to both sides and using [Lemma 9](#lem9){: data-lid="2hk1d" }, we obtain

$$A\cong\prod_{i=1}^k\Mat_{n_i}(C_i)^\op\cong\prod_{i=1}^k\Mat_{n_i}(C_i^\op)$$

Since $D_i=C_i^\op$ is a division ring, this is the desired decomposition.

To prove uniqueness, let $A\cong\prod_{j=1}^l\Mat_{m_j}(E_j)$ be any decomposition of this kind. The argument essentially traces the above construction in reverse. First, we view $W_j=E_j^{m_j}$ as a left $A$-module on which $A$ acts by matrix multiplication through the $j$-th component $\Mat_{m_j}(E_j)$, with the other components acting as $0$. By [Proposition 5](#prop5){: data-lid="qlrxy" }, each $W_j$ is simple and the $j$-th factor is isomorphic to $W_j^{m_j}$, so $A\cong\bigoplus_jW_j^{m_j}$ as left modules. By the first statement of [Proposition 10](#prop10){: data-lid="yl0q8" }, the $W_j$ belong to different components and are thus pairwise non-isomorphic. It then follows from [§Semisimple Modules, ⁋Proposition 10](/en/math/ring_theory/semisimple_modules#prop10){: data-lid="wprdz" } that the two decompositions $\bigoplus_iS_i^{n_i}\cong\bigoplus_jW_j^{m_j}$ give the same data. Finally, $\End_A(W_i)=\End_{\Mat_{m_i}(E_i)}(E_i^{m_i})$ by the first statement of [Proposition 10](#prop10){: data-lid="c9hgr" }, and this is isomorphic to $E_i^\op$ by [Proposition 6](#prop6){: data-lid="wlly1" }, so

$$E_i\cong\End_A(W_i)^\op\cong\End_A(S_i)^\op=C_i^\op=D_i$$
:::

Intuitively, this theorem can be understood as a kind of block diagonalization: the action of a semisimple ring splits into blocks that do not mix with each other, and on each block it acts like a matrix ring over a division ring. The module theory of a semisimple ring $A$ is therefore particularly simple.

::: Corollary 12
Let $A\cong\prod_{i=1}^k\Mat_{n_i}(D_i)$ be a semisimple ring. Then, up to isomorphism, the simple left $A$-modules are precisely the $V_i=D_i^{n_i}$, and every left $A$-module is a direct sum of modules isomorphic to these.
:::
::: Proof
By [Proposition 2](#prop2){: data-lid="c2mpv" }, every $A$-module is semisimple, so it is a direct sum of simple $A$-modules, and by [Proposition 5](#prop5){: data-lid="pg0b4" } and [Proposition 10](#prop10){: data-lid="zkbod" }, each $V_i$ is simple.

Conversely, let $M$ be any simple $A$-module. For $0\neq x\in M$ we have $M=Ax$, so there is a surjection $A\rightarrow M$. In the left module decomposition $A\cong\bigoplus_iV_i^{n_i}$ given by the second statement of [Proposition 5](#prop5){: data-lid="npt9u" }, this surjection is nonzero on some summand $V_i$ of $A$. This gives a nonzero homomorphism $V_i\rightarrow M$ between simple modules, so $M\cong V_i$ by [§Division Rings, ⁋Lemma 10](/en/math/ring_theory/division_rings#lem10){: data-lid="aib2j" }.
:::

Although [Definition 1](#def1){: data-lid="dw004" } was stated in terms of left modules, using right modules instead yields the same rings. Since a right $A$-module is the same as a left $A^\op$-module, $A$ is right semisimple exactly when $A^\op$ is a semisimple ring. If $A$ is a semisimple ring, applying [Lemma 9](#lem9){: data-lid="t2e0p" } to the decomposition in [Theorem 11](#thm11){: data-lid="gy0gw" } shows that $A^\op\cong\prod_i\Mat_{n_i}(D_i^\op)$ is also a product of matrix rings and thus a semisimple ring, and the converse holds similarly. Therefore the notion of a semisimple ring does not depend on the choice of left or right.

---

**References**

**[DF]** D. S. Dummit and R. M. Foote, *Abstract algebra*, 3rd ed., Wiley, 2004.  
**[Rot]** J. J. Rotman, *An introduction to homological algebra*, 2nd ed., Universitext, Springer, 2009.
