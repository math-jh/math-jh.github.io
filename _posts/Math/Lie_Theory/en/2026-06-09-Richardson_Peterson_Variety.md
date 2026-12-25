---
title: "Richardson Varieties and Peterson Varieties"
description: "We define Richardson varieties and Peterson varieties. We then examine the dimensions of these two kinds of subvarieties and their stratifications by Bruhat cells."
excerpt: "Definitions, dimensions, intersection theory, and Peterson's theorem"

categories: [Math / Lie Theory]
permalink: /en/math/lie_theory/richardson_peterson_variety
sidebar:
    nav: "Lie_theory-en"

date: 2026-06-09
weight: 8
translated_at: 2026-06-26T19:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-13T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Bruhat Decomposition](/en/math/lie_theory/bruhat_decomposition){: data-lid="4vqmm" }, we saw that the partial flag variety $G/P$ decomposes into Bruhat cells, and that through the closures of these cells, the Schubert varieties, the geometry of $G/P$ is encoded in the combinatorics of the Weyl group. In this post we discuss two kinds of subvarieties that sit naturally on top of this decomposition. One is the *Richardson variety*, obtained as the intersection of two opposite Bruhat decompositions, and the other is the *Peterson variety*, cut out by a single regular nilpotent element.

## Richardson variety

As in [§Bruhat Decomposition](/en/math/lie_theory/bruhat_decomposition){: data-lid="iy70d" }, we fix a connected reductive algebraic group $G$ over the field $\mathbb{C}$, a Borel subgroup $B$, and a parabolic subgroup $P$ containing $B$. Together with the opposite Borel subgroup $B^-$ ($B\cap B^-=T$), this gives the cell structures in two directions introduced in [§Bruhat Decomposition, ⁋Definition 16](/en/math/lie_theory/bruhat_decomposition#def16){: data-lid="2l18y" },

$$X_w^\circ=BwP/P,\qquad X^w_\circ=B^-wP/P\qquad(w\in W^P)$$

and their Zariski closures, the Schubert variety $X_w=\overline{X_w^\circ}$ and the opposite Schubert variety $X^w=\overline{X^w_\circ}$. The cells satisfy $X_w^\circ\cong\mathbb{A}^{\ell(w)}$ and $X^w_\circ\cong\mathbb{A}^{\dim(G/P)-\ell(w)}$, and a Richardson variety is an intersection of cells from the two directions.

::: Definition 1
For $u,w\in W^P$, the intersection of a Schubert variety and an opposite Schubert variety

$$R_{u,w}=X_w\cap X^u$$

is called a *Richardson variety*, and the intersection of the two open cells

$$\mathring{R}_{u,w}=X_w^\circ\cap X^u_\circ$$

is called an *open Richardson variety*.
:::

By definition, $R_{u,w}$ is a closed subvariety of $G/P$, and $\mathring{R}_{u,w}$ is a Zariski open subset of it. This intersection already appeared in the work of Kazhdan–Lusztig [KL80] and Deodhar [Deo85], and its general geometric properties were later studied by Richardson [Ric92].

We can see why this definition is useful in the Grassmannian $\Gr(k,n)$ (or more generally in a partial flag variety). Recall that once a reference flag $E_\bullet\colon E_1\subseteq E_2\subseteq\cdots\subseteq E_n=\mathbb{C}^n$ is fixed, each Schubert cell is determined by how the $k$-dimensional subspaces $V$ in it meet this flag, that is, by the positions where $\dim(V\cap E_j)$ jumps as $j$ increases. To compute the intersection of two Schubert cells in the Grassmannian is to find the incidence conditions that hold simultaneously. If the two Schubert cells are defined with respect to the same reference flag, however, the two conditions are not independent, and the intersection fails to have the expected dimension. We must therefore choose reference flags in generic position with respect to each other.

The example where this is easiest to compute is the *opposite flag* $\tilde{E}_j=\span\{e_n,\ldots,e_{n-j+1}\}$, which reads the given flag $E_i=\span\{e_1,\ldots,e_i\}$ in reverse. These two flags satisfy the transversality condition

$$\dim(E_i\cap\tilde{E}_j)=\max(0,i+j-n)$$

for all $i,j$. In other words, whichever pieces of the two flags we take, their intersection is as small as possible. A Richardson variety is the intersection of two Schubert cells obtained by imposing Schubert conditions with respect to two reference flags in generic position in this sense. In the definition, $X_w$ is a condition with respect to the standard flag fixed by $B$, and $X^u$ is a condition with respect to the opposite flag fixed by $B^-$; this corresponds precisely to the transversality above.

::: Proposition 2 (Richardson [Ric92])
The open Richardson variety $\mathring{R}_{u,w}$ is nonempty if and only if $u\leq w$ in the Bruhat order. When this condition holds, $\mathring{R}_{u,w}$ is a smooth irreducible affine variety of dimension $\ell(w)-\ell(u)$, and $R_{u,w}$ is its Zariski closure.
:::

Intuitively, recall that the Schubert varieties $X_w$ grow upward in dimension from the single point $X_e=\{eP\}$, while the opposite Schubert varieties $X^u$ descend in dimension from the whole of $G/P$. Concretely, $\dim X_w=\ell(w)$ and $\dim X^u=\dim(G/P)-\ell(u)$. For the expected dimension of the intersection to be nonnegative, the two dimensions must first of all add up to at least $\dim(G/P)$, that is, $\ell(u)\leq\ell(w)$, and the expected dimension is then

$$\ell(w)+\dim (G/P)-\ell(u)-\dim (G/P)=\ell(w)-\ell(u)$$

as in the proposition.

The dimension count alone, however, does not show that the intersection is nonempty. For instance, consider the incomparable pair $u=1423$, $w=2314$ from [§Bruhat Decomposition, ⁋Example 18](/en/math/lie_theory/bruhat_decomposition#ex18){: data-lid="jwdm4" }. They have the same length, so the expected dimension is $0$, and yet the intersection is not a set of points but empty. Let us see directly what happens in $\Gr(2,4)$. A point of $X_{2314}$ satisfies the rank condition $\dim(V\cap E_3)\geq2$, that is, $V\subseteq E_3$. On the other hand, every point of the opposite cell $X^{1423}_\circ=B^-\cdot\span\{e_1,e_4\}$ contains $e_4$ (lower triangular matrices fix $e_4$ up to a scalar), and since $e_4\in V$ is a closed condition, it persists in the closure $X^{1423}$. Because $e_4\notin E_3$, the two requirements are incompatible, and the two varieties miss each other even though their dimensions are large enough.

The reason is that $X_w$ and $X^u$ are not arbitrary subvarieties in general position. Both are in special position, being invariant under the action of the maximal torus $T$. Their intersection $X_w\cap X^u$ is therefore also a closed $T$-stable subvariety, and it is known that every nonempty closed $T$-stable subvariety contains a $T$-fixed point (the Borel fixed point theorem, see [Bri]). The only $T$-fixed points of $G/P$ are the coordinate points $vP$ ($v\in W^P$) ([§Bruhat Decomposition, ⁋Proposition 19](/en/math/lie_theory/bruhat_decomposition#prop19){: data-lid="iddu3" }). Now $vP\in X_w$ is equivalent to $v\leq w$ (by [§Bruhat Decomposition, ⁋Proposition 17](/en/math/lie_theory/bruhat_decomposition#prop17){: data-lid="ezved" }), and symmetrically $vP\in X^u$ is equivalent to $u\leq v$. Therefore

$$X_w\cap X^u\neq\emptyset\iff\text{there exists $v\in W^P$ with $u\leq v\leq w$}\iff u\leq w$$

In the example above, the jump set condition $\{1,4\}\leq\{v(1),v(2)\}\leq\{2,3\}$ requires $4\leq v(2)\leq3$, so no such $v$ exists. Conversely, if $u\leq w$, we can take $v=u$, and the fixed point $uP$ is already a point of $R_{u,w}$. This is the precise geometric content of the condition $u\leq w$ in [Proposition 2](#prop2){: data-lid="h05xg" }.

If we mark the fixed points $vP$ belonging to $X_w$ and $X^u$ on the Bruhat order of $\Gr(2,4)$, we get the following picture.

{% diagram Math/Lie_Theory/Richardson_Peterson_Variety-1.svg width="34.27em" alt="The fixed points contained in X_w and X^u in the Bruhat order of Gr(2,4)" %}

On the left, where $u=1324$ and $w=2413$, the two sets overlap in the four points with $u\leq v\leq w$, whereas on the right, where $u=1423$ and $w=2314$, they have no point in common.

It is then natural to expect the following proposition.

::: Proposition 3
For $u,w\in W^P$, we have

$$[X_w]\cdot[X^u]=[R_{u,w}]$$

in the cohomology ring $H^\ast(G/P)$ (if $u\not\leq w$, then $R_{u,w}=\emptyset$ and both sides are $0$). In particular, when $\ell(u)=\ell(w)$,

$$\int_{G/P}[X_w]\cdot[X^u]=\delta_{u,w}$$

so the opposite Schubert classes $\{[X^u]\}_{u\in W^P}$ form the Poincaré dual basis to the Schubert classes $\{[X_w]\}_{w\in W^P}$.
:::
::: Proof
Since $B$ and $B^-$ put $X_w$ and $X^u$ in generic position, the two meet transversally, so the class of their intersection is the product of the two classes. This is the formula $[X_w]\cdot[X^u]=[R_{u,w}]$ (see [Bri]). When $\ell(u)=\ell(w)$, the dimension of $R_{u,w}$ is $\ell(w)-\ell(u)=0$. By [Proposition 2](#prop2){: data-lid="6k8aa" }, it is a single reduced point if $u=w$, and it is empty if $u\neq w$, since then $u\leq w$ fails. Hence the degree of this 0-dimensional class, namely $\int_{G/P}[X_w]\cdot[X^u]$, is $\delta_{u,w}$.
:::

[Proposition 3](#prop3){: data-lid="p3064" } reduces the structure constants for multiplication in the Schubert basis to degrees of Richardson varieties. Integrating the product $[X_w]\cdot[X^u]\cdot[X_v]$ of three classes gives the intersection number of three Schubert varieties in generic position, and this is precisely the structure constant. For the Grassmannian it is the Littlewood–Richardson coefficient, and classical Schubert calculus develops from here.

Once again, the most tangible case is the Grassmannian $G/P=\Gr(k,n)\cong\GL_n(\mathbb{C})/P_k$. Here $W=S_n$, $W_{P_k}=S_k\times S_{n-k}$, and the minimal length coset representatives $W^{P_k}$ are the $(k,n-k)$-shuffles from [§Bruhat Decomposition, ⁋Proposition 14](/en/math/lie_theory/bruhat_decomposition#prop14){: data-lid="uk8zo" }. The Schubert variety $X_w$ is cut out by rank conditions of the form $\dim(V\cap E_{w(a)})\geq a$ with respect to the standard flag $E_\bullet$, and the opposite Schubert variety $X^u$ is cut out by symmetric rank conditions with respect to the opposite flag $\tilde{E}_\bullet$ ($\tilde{E}_j=\span\{e_n,\ldots,e_{n-j+1}\}$). The Richardson variety is obtained by imposing both conditions simultaneously.

::: Example 4
In $\Gr(2,4)$, take $u=1324$ and $w=2413$. In terms of the order on jump sets from [§Bruhat Decomposition, ⁋Example 18](/en/math/lie_theory/bruhat_decomposition#ex18){: data-lid="cdqfr" }, we have $1324\leftrightarrow\{1,3\}$ and $2413\leftrightarrow\{2,4\}$. Since $1\leq2$ and $3\leq4$, we get $u\leq w$, with $\ell(2413)-\ell(1324)=3-1=2$. The two Schubert conditions are, respectively,

$$X_{2413}=\{V\mid\dim(V\cap E_2)\geq1\},\qquad X^{1324}=\{V\mid\dim(V\cap\tilde{E}_2)\geq1\}$$

where $E_2=\span\{e_1,e_2\}$ and $\tilde{E}_2=\span\{e_3,e_4\}$ are two complementary planes. Thus

$$R_{1324,2413}=\{V\in\Gr(2,4)\mid V\cap E_2\neq0,\ V\cap\tilde{E}_2\neq0\}$$

is the set of planes spanned by a line in $E_2$ and a line in $\tilde{E}_2$. Since $E_2\cap\tilde{E}_2=0$, the two lines are always independent, and the correspondence $([p],[q])\mapsto\langle p,q\rangle$ gives an isomorphism

$$R_{1324,2413}\cong\mathbb{P}(E_2)\times\mathbb{P}(\tilde{E}_2)\cong\mathbb{P}^1\times\mathbb{P}^1$$

This is a variety of dimension $2$, exactly as [Proposition 2](#prop2){: data-lid="x2djg" } predicts. The matrices

$$V=\operatorname{rowspan}\begin{pmatrix}1&s&0&0\\0&0&1&t\end{pmatrix}\qquad(s,t)\in\mathbb{A}^2$$

give coordinates on its open part. When $s,t\neq0$, the jump set of this matrix is $\{2,4\}$, so $V\in X_{2413}^\circ$, and since the second row lies in $\tilde{E}_2$, we have $V\in X^{1324}_\circ$. Thus $\mathring{R}_{1324,2413}$ is an open subset of the $(s,t)$-plane, and the coordinates show at once that it is affine of dimension $2$.
:::

## Peterson variety

We now change our point of view somewhat and define a new variety, starting from a new way of looking at the flag variety $G/B$. Recall that $G$ acts on the set of its Borel subalgebras by conjugation

$$g\cdot\mathfrak{b}'=\Ad(g)\mathfrak{b}'$$

([§Borel Subgroups, ⁋Proposition 10](/en/math/lie_theory/borel_subgroup#prop10){: data-lid="3nwpn" }). Any two Borel subalgebras are conjugate, so this action is transitive, and the stabilizer of $\mathfrak{b}$ is its normalizer $N_G(\mathfrak{b})=B$. By the orbit-stabilizer theorem, $gB\mapsto\Ad(g)\mathfrak{b}$ is therefore a one-to-one correspondence between $G/B$ and the set of Borel subalgebras. That is, $G/B$ can be thought of as the variety of Borel subalgebras of $G$.

Now recall that $G/B$ is the flag variety, and that a point $gB$ of it determines a flag. The bijection above thus attaches to each flag in $G/B$ the corresponding Borel subalgebra $\Ad(g)\mathfrak{b}$. This can be generalized a little further. If $H\subseteq\mathfrak{g}$ is an $\ad(\mathfrak{b})$-stable subspace containing $\mathfrak{b}$, then $H$ is $B$-stable, so $\Ad(g)H$ also depends only on the coset $gB$. Hence we can assign to each flag a subspace $\Ad(g)H$.

Asking which of these subspaces contain a fixed element $X\in \mathfrak{g}$ then translates into an incidence condition of a suitable kind on the flag variety. Indeed, the condition $\Ad(g^{-1})X\in H$ is polynomial in the entries of $g$, so the set of $gB$ satisfying it is a closed subvariety of $G/B$.

This closed variety is our object of interest, and it naturally depends on the choices of $X$ and $H$. For instance, if $X=0$, the condition always holds, and we get the entire flag variety $G/B$. The dependence on $X$ can be gauged by the centralizer of $X$. Let $z\in G$ be an element centralizing $X$. When $z$ acts on $G/B$ by $gB\mapsto zgB$, the left-hand side of the incidence condition becomes

$$\Ad((zg)^{-1})X=\Ad(g^{-1})X$$

so the incidence condition is invariant under left translation by $z$, and the centralizer $C_G(X)$ acts on our closed variety. In other words, the closed variety is a union of $C_G(X)$-orbits, so intuitively we expect that the larger the centralizer, the larger the closed subvariety of $G/B$ cut out in this way. The case $X=0$, for example, was the extreme case where the centralizer is all of $G$. On the other hand, it is known that the dimension of the centralizer cannot drop below $\rank(\mathfrak{g})$ for any $X\in\mathfrak{g}$ ([Kos63]), so the opposite extreme consists of the elements achieving this minimum.

::: Definition 5
A nilpotent element $X\in\mathfrak{g}$ is *regular* if the dimension of its centralizer $\mathfrak{z}_{\mathfrak{g}}(X)=\{Z\in\mathfrak{g}\mid[Z,X]=0\}$ equals $\rank(\mathfrak{g})$.
:::

Regular nilpotents always exist, by a standard construction: choose $0\neq e_i\in\mathfrak{g}_{\alpha_i}$ for each simple root $\alpha_i$, and set $e=\sum_i e_i$.

In type $A_{n-1}$ this gives a familiar, concrete example, namely the principal nilpotent whose superdiagonal entries are all $1$:

$$N=\sum_{i=1}^{n-1}E_{i,i+1}=\begin{pmatrix}0&1&&\\&0&\ddots&\\&&\ddots&1\\&&&0\end{pmatrix}$$

Solving $[Z,N]=0$ entrywise, we find that the centralizer consists of polynomials in $N$:

$$\mathfrak{z}_{\mathfrak{sl}_n}(N)=\span\{N,N^2,\ldots,N^{n-1}\}$$

The dimension of this space is exactly $n-1=\rank(\mathfrak{sl}_n)$, so $N$ is regular. In terms of the Jordan canonical form, $N$ is the nilpotent with a single Jordan block, corresponding to the partition $(n)$. The more Jordan blocks there are, the larger the centralizer, so the regular nilpotents can be thought of as the conjugacy class of nilpotent elements with the smallest centralizer.

For general type, it is a classical result of Kostant [Kos] that $e=\sum_i e_i$ is regular, that all regular nilpotents are conjugate under the adjoint action of $G$, and that their centralizers are always abelian.

So far we have considered this closed subvariety with only $X$ in mind. We now bring in the dependence on $H$, first giving the variety a name for convenience.

::: Definition 6
Let $X\in\mathfrak{g}$, and let $H\subseteq\mathfrak{g}$ be an $\ad(\mathfrak{b})$-stable subspace (i.e. $[\mathfrak{b},H]\subseteq H$) containing $\mathfrak{b}$. The *Hessenberg variety* is the closed subvariety

$$\mathcal{B}(X,H)=\{gB\in G/B\mid\Ad(g^{-1})X\in H\}$$

of $G/B$.
:::

As we saw above, $X$ influences the size of the variety through its centralizer, and the subspace $H$ influences it as well. Consider the two extremes. If $H=\mathfrak{g}$, the condition $\Ad(g^{-1})X\in\mathfrak{g}$ holds trivially and the Hessenberg variety is all of $G/B$. If $H=\mathfrak{b}$, the condition $\Ad(g^{-1})X\in\mathfrak{b}$ says that the Borel subalgebra $\Ad(g)\mathfrak{b}$ contains $X$, and when $X$ is nilpotent, the resulting variety is called the *Springer fiber* of $X$.

The Peterson variety, which we are about to define, can be thought of as the closed subvariety obtained by making the conditions given by $X$ and $H$ as strong as possible. For $X$, the argument before [Definition 6](#def6){: data-lid="ne0op" } shows that regular nilpotents impose the strongest condition. In that case, however, $X$ belongs to exactly one Borel subalgebra, and the Springer fiber $\mathcal{B}(X, \mathfrak{b})$ shrinks to a single point. To define the Peterson variety, we therefore loosen the condition on $H$ slightly.

To see in which directions $H$ can be enlarged, it helps to work out the condition of [Definition 6](#def6){: data-lid="2652j" } directly in coordinates in type $A$.

::: Example 7
Let us return to type $A_{n-1}$. In this case, $G=\GL_n(\mathbb{C})$, $\mathfrak{b}$ is the space of upper triangular matrices, and the Cartan subalgebra of $\gl_n$ is the space $\mathfrak{h}$ of diagonal matrices.[^1]

Since $H$ is $\ad(\mathfrak{b})$-stable, it must also be $\ad(\mathfrak{h})$-stable. The bracket of any $Y\in H$ with a diagonal matrix $\diag(t_1,\ldots, t_n)$ is

$$\ad(\diag(t_1,\ldots, t_n))Y=[\diag(t_1,\ldots, t_n), Y]=((t_j-t_k)Y_{jk})_{1\leq j,k\leq n}$$

and $\ad(\mathfrak{h})$-stability requires this to belong to $H$ again.

The calculation also shows that the linear operator $\ad(\diag(t_1,\ldots, t_n))$ on $\gl_n$ has all the basis elements $E_{jk}$ of $\gl_n$ as eigenvectors. If we choose $t$ generically, the eigenvalues $t_j-t_k$ ($j\neq k$) are nonzero and pairwise distinct. A subspace $H$ invariant under this operator therefore splits into its intersections with the eigenspaces, which gives the weight decomposition

$$H=(H\cap \mathfrak{h})\oplus\bigoplus_{j\neq k}(H\cap \mathbb{C}E_{jk})$$

Hence $H$ is determined by the positions of the matrix entries it contains. That is, $H$ is the span of the entire diagonal ($\mathfrak{h}\subseteq\mathfrak{b}\subseteq H$) and the elementary matrices $E_{jk}$ that it contains. To see concretely which entries can occur in $H$, we compute brackets with the upper triangular directions. For $l\leq j$ and $k\leq m$,

$$[E_{lj},E_{jk}]=E_{lk}-\delta_{kl}E_{jj},\qquad[E_{jk},E_{km}]=E_{jm}-\delta_{jm}E_{kk}$$

The $\delta$ terms lie in $\mathfrak{h}\subseteq H$ anyway, so if $H$ contains the position $(j,k)$, then it must also contain all positions $(l,k)$ ($l\leq j$) above it in the same column and all positions $(j,m)$ ($m\geq k$) to its right in the same row. Thus each column is filled from the top without gaps, and the depth to which it is filled does not decrease as we move to the right. Writing $h(k)$ for the depth of the $k$-th column, we see that $H$ is the staircase

$$H_h=\{Y\in\mathfrak{gl}_n\mid YE_i\subseteq E_{h(i)}\ \forall i\}=\{Y\mid Y_{jk}=0\ \text{whenever $j>h(k)$}\}$$

determined by a nondecreasing function $h\colon\{1,\ldots,n\}\rightarrow\{1,\ldots,n\}$ satisfying $h(i)\geq i$ (a *Hessenberg function*), and the converse is also easily verified. For example, for $n=4$, the two staircases

$$\mathfrak{b}=H_{(1,2,3,4)}=\begin{pmatrix}\ast&\ast&\ast&\ast\\0&\ast&\ast&\ast\\0&0&\ast&\ast\\0&0&0&\ast\end{pmatrix},\qquad H_{(2,3,4,4)}=\begin{pmatrix}\ast&\ast&\ast&\ast\\\ast&\ast&\ast&\ast\\0&\ast&\ast&\ast\\0&0&\ast&\ast\end{pmatrix}$$

are the cases $h(i)=i$ and $h(i)=\min(i+1,n)$, respectively.

Returning to the language of flag varieties, let $V_\bullet=g\cdot E_\bullet$ be the flag corresponding to a coset $gB$ (that is, $V_i=\span\{ge_1,\ldots,ge_i\}$). Then for any $X\in\mathfrak{gl}_n$,

$$\Ad(g^{-1})X\in H_h\iff g^{-1}Xg\in H_h\iff XgE_i\subseteq gE_{h(i)}\iff XV_i\subseteq V_{h(i)}$$

That is, a Hessenberg variety of type $A$ is the variety of flags cut out by the condition that at each step $X$ lets the flag slide only as far as $h$ permits.
:::

The picture in [Example 7](#ex7){: data-lid="ozxbq" } carries over to the general case. As above, the positions that the staircase fills beyond $\mathfrak{b}$ are below the diagonal, that is, in the *negative* root directions. Indeed, $\mathfrak{b}=\mathfrak{h}\oplus\bigoplus_{\alpha>0}\mathfrak{g}_\alpha$ already contains all positive root directions, so enlarging $H$ beyond $\mathfrak{b}$ can only mean adding negative root directions. Here $\ad(\mathfrak{b})$-stability singles out the simple roots. For a positive root $\alpha=\beta+\gamma$ that is not simple, the direction of $-\alpha$ drags in shallower positions along with it via $[\mathfrak{g}_\beta,\mathfrak{g}_{-\alpha}]=\mathfrak{g}_{-\gamma}$, whereas for a negative simple root direction, $\mathfrak{b}\oplus\mathfrak{g}_{-\alpha_i}$ is already stable by itself. Thus the smallest steps by which $\mathfrak{b}$ can be enlarged are precisely the $\mathfrak{g}_{-\alpha_i}$, and in type $A$ these are the subdiagonal positions in the picture above. Adding these directions to $\mathfrak{b}$ gives the $H$ of the Peterson variety.

::: Definition 8
The *Peterson variety* $\mathcal{Y}$ is the closed subvariety of $G/B$ defined by

$$\mathcal{Y}=\{gB\in G/B\mid\Ad(g^{-1})e\in H\}$$

where $e=\sum_i e_i$ is a regular nilpotent element, $H=\mathfrak{b}\oplus\bigoplus_i\mathbb{C}f_i$, and $f_i\in\mathfrak{g}_{-\alpha_i}$ are root vectors for the negative simple roots.
:::

This definition appears to depend on several choices, but the result is essentially unique. The choice of $f_i$ does not affect $H$, since $\mathbb{C}f_i=\mathfrak{g}_{-\alpha_i}$ is $1$-dimensional, and replacing $e$ with another regular nilpotent merely translates $\mathcal{Y}$ inside $G/B$ (by the conjugacy in the discussion immediately following [Definition 5](#def5){: data-lid="mcty8" }).

As we saw above, $H$ adds one degree of freedom to $\mathfrak{b}$ for each simple root, $\rank(\mathfrak{g})$ in total. Since $H=\mathfrak{b}$ gave a single point (the discussion immediately following [Definition 6](#def6){: data-lid="37qud" }), we can expect the dimension of the Peterson variety to grow from $0$ by this amount. The following proposition says that this is indeed the case.

::: Proposition 9 (Tymoczko [Tym], Precup [Pre], Insko–Tymoczko [IT])
Intersecting the Peterson variety $\mathcal{Y}$ with the Bruhat decomposition gives an affine paving of $\mathcal{Y}$. That is, each $\mathcal{Y}\cap BwB/B$ is isomorphic to an affine space, and $\mathcal{Y}$ is their disjoint union. In particular, the largest piece has dimension $\rank(\mathfrak{g})$, so the dimension of $\mathcal{Y}$ also equals $\rank (\mathfrak{g})$.
:::

We omit the proof, but the affine paving itself is worth remembering. The key point is that it is indexed by the set $\mathcal{P}(\Delta)$ of subsets of the simple roots. For instance, the empty subset contains no simple root direction, so nothing is added to $\mathfrak{b}$, and by the argument following [Definition 6](#def6){: data-lid="l4yid" } the corresponding affine space is a point. The affine spaces above it are determined by the subsets of $\Delta$. This is not merely an analogy: the subsets of $\Delta$ really do determine the relative positions of these spaces as well.

More precisely, for $A\subseteq\Delta$, let $W_A$ be the subgroup of the Weyl group generated by the reflections in the simple roots in $A$, and let $w_A$ be its longest element. The piece corresponding to $A$ is the intersection with the Bruhat cell of $w_A$,

$$\mathcal{Y}\cap Bw_AB/B\cong \mathbb{A}^{\lvert A\rvert}$$

In this piece, among the degrees of freedom that $H$ adds to $\mathfrak{b}$, exactly those in the $A$ directions are active. Furthermore, under this indexing the closure relations among the pieces reproduce exactly the Boolean lattice of subsets of $\Delta$. That is,

$$\overline{\mathcal{Y}\cap Bw_AB/B}=\bigsqcup_{A'\subseteq A}\bigl(\mathcal{Y}\cap Bw_{A'}B/B\bigr)$$

In fact, this closure coincides with the intermediate Hessenberg variety $\mathcal{B}(e,\mathfrak{b}\oplus\bigoplus_{i\in A}\mathbb{C}f_i)$, obtained by enlarging $H$ only in the $A$ directions, and it is moreover isomorphic to the Peterson variety of the Levi subgroup generated by $A$ ([IT]). The Peterson variety is thus built from smaller Peterson varieties nested according to inclusion of subsets. From the point $B/B$ ($A=\emptyset$), which uses no degrees of freedom, up to the largest piece ($A=\Delta$), which is the intersection with the big Bruhat cell, all the relative positions are governed by the combinatorics of the simple roots.

::: Example 10
Let us see this structure in the type $A$ example discussed earlier. As in [Example 7](#ex7){: data-lid="m6kqi" }, take the Hessenberg function $h(i)=\min(i+1, n)$. Then $H$ consists of the matrices that are allowed to go exactly one step below the diagonal, and by the last chain of equivalences in that example, the Peterson variety is given inside the complete flag variety $\Fl_n=\GL_n(\mathbb{C})/B$ by

$$\Pet_n=\{V_\bullet\mid NV_i\subseteq V_{i+1},\ i=1,\ldots,n-1\}$$

Its dimension is

$$\sum_{j=1}^n\bigl(h(j)-j\bigr)=n-1$$

which equals $\rank(\mathfrak{sl}_n)$, in agreement with [Proposition 9](#prop9){: data-lid="k6miq" }.

To see the individual cells, let us look more concretely at the case $n=3$. We have $Ne_1=0$, $Ne_2=e_1$, $Ne_3=e_2$, and the last condition $NV_2\subseteq V_3=\mathbb{C}^3$ is automatic, so the definition above gives

$$\Pet_3=\{(V_1\subseteq V_2)\in \Fl_3\mid NV_1\subseteq V_2\}$$

Since $\dim_\mathbb{C}\Fl_3=3$ and the single condition lowers the dimension by $1$, we get $\dim\Pet_3=2$, as expected. This dimension is $\rank(\mathfrak{g})$, so by the description above, $\Pet_3$ should split into $2^2=4$ pieces. On the other hand, the Bruhat cells of $\GL_3$ are indexed by $w\in S_3$, so there are $6$ of them. Two of the $6$ cells therefore do not contribute to the affine paving of the Peterson variety. To identify them, consider the coordinate flag

$$E^w_\bullet:\qquad 0\subseteq \span\{e_{w(1)}\}\subseteq \span \{e_{w(1)}, e_{w(2)}\}\subseteq \span\{e_{w(1)}, e_{w(2)},e_{w(3)}\}=\mathbb{C}^3$$

For this flag to belong to $\Pet_3$, we need $Ne_{w(1)}\in\span\{e_{w(1)},e_{w(2)}\}$, and we can check that this leaves only the four elements

$$w\in\{e,s_1,s_2,w_0\}=\{123,213,132,321\}$$

Indeed, if we write down the points of the Bruhat cells corresponding to the two missing elements $231, 312$, it is easy to check that these cells do not meet $\Pet_3$.

The four flags obtained above are the $2^{n-1}=4$ coordinate flags given by assigning to each subset $A\subseteq\{\alpha_1,\alpha_2\}$ of the simple roots the longest element $w_A$ of the Weyl group $W_A$ that it defines. This shows that the Peterson variety remembers the combinatorics of the simple roots.
:::

The key idea of [Proposition 9](#prop9){: data-lid="nwq2m" } was to decompose $\mathcal{Y}$ by intersecting it with the Bruhat decomposition of $G/B$. In [§Bruhat Decomposition, ⁋Theorem 8](/en/math/lie_theory/bruhat_decomposition#thm8){: data-lid="81xjh" }, however, we also saw a decomposition that uses the opposite Borel subgroup, so we can study $\mathcal{Y}$ through the intersections $\mathcal{Y}\cap B^-wB/B$ as well.

The result is of a completely different nature. The pieces are no longer affine spaces; instead, each piece is an affine variety that is meaningful in its own right. Again there are exactly $2^{\rank(\mathfrak{g})}$ nonempty pieces, and even their indexing is the same as for the paving. That is, the nonempty pieces are the locally closed subvarieties

$$\mathcal{Y}\cap B^-w_AB/B$$

given, for each $A\subseteq\Delta$, by the intersection with the $B^-$-side Bruhat cell of the same longest element $w_A$ [Pet]. The subsets $A\subseteq\Delta$ are in one-to-one correspondence with the standard parabolic subgroups $B\subseteq P\subseteq G$ having $W_A$ as Weyl group, so (for reasons we will see shortly) we write $\mathcal{Y}_P$ for this piece and obtain the stratification

$$\mathcal{Y}=\bigsqcup_{P\supseteq B}\mathcal{Y}_P$$

of $\mathcal{Y}$. At one extreme, the stratum for $P=G$ ($A=\Delta$, $w_A=w_0$) is the single point $\{w_0B\}$. At the other, the stratum for $P=B$ ($A=\emptyset$, $w_A=e$) is the intersection

$$\mathcal{Y}_B=\mathcal{Y}\cap B^-B/B$$

with the opposite big cell, which is a Zariski dense open subset of $\mathcal{Y}$. In general, the dimension of $\mathcal{Y}_P$ is $\lvert\Delta\setminus A\rvert$, that is, the number of simple roots not contained in $P$. Thus the cells of the paving and the strata of the stratification come in pairs attached to the same $w_A$. There are equally many of each, and both members of a pair contain the point $w_AB$, but their dimensions $\lvert A\rvert$ and $\lvert\Delta\setminus A\rvert$ grow in complementary directions.

This decomposition is more than the result of replacing $B$ by $B^-$, because it carries information about quantum cohomology. In the following theorem, the *Langlands dual group* $G^\vee$ of the Lie group $G$ is the dual group obtained by interchanging the roots and coroots in the root datum. We write $\mathcal{Y}^\vee$ for the Peterson variety constructed from it as in [Definition 8](#def8){: data-lid="348l4" }, and $\mathcal{Y}^\vee_P$ for the stratum of $\mathcal{Y}^\vee$ corresponding to the Langlands dual $P^\vee$ of a parabolic subgroup $P$ of $G$.

::: Theorem 11 (Peterson)
In the Peterson variety of the Langlands dual $G^\vee$ of $G$, the coordinate ring of the stratum $\mathcal{Y}^\vee_P$ corresponding to a standard parabolic subgroup $P\supseteq B$ is isomorphic to the small quantum cohomology ring of the partial flag variety $G/P$.

$$\mathbb{C}[\mathcal{Y}^\vee_P]\cong QH^\ast(G/P)$$
:::

Peterson presented this theorem in his 1997 lectures at MIT. It was never published separately, but a proof can be found in, for example, the [lecture notes](https://math.soimeme.org/~arunram/Resources/PetersonGmodBcourse1997.pdf). For the Grassmannians, which have been our main example, the duality is hard to see, because $\GL_n$ is Langlands self-dual and so $G\cong G^\vee$.

Since introducing the flag variety in [§Borel Subgroups, ⁋Definition 12](/en/math/lie_theory/borel_subgroup#def12){: data-lid="cdyia" }, we have not made serious use of the language of algebraic geometry, but to understand the spirit of this theorem we can no longer put it off. The essential point is that algebraic geometry interprets a ring $A$ itself as a geometric space $\Spec A$ over $\mathbb{C}$, with $A$ as the ring of functions on that space. In this dictionary, the points of $\Spec A$ correspond to the maximal ideals of $A$, and a ring homomorphism $A\rightarrow B$ corresponds to a geometric function $\Spec B\rightarrow \Spec A$. Two special cases are important, $A=\mathbb{C}$ and $B=\mathbb{C}$. If $A=\mathbb{C}$, then on the algebraic side $\mathbb{C}\rightarrow B$ is the structure morphism that makes the ring $B$ a $\mathbb{C}$-algebra. On the geometric side, $\Spec \mathbb{C}$ is a single point, so $\Spec B\rightarrow \Spec A$ is a function to a point. If $A,B$ are both $\mathbb{C}$-algebras and there is a commutative diagram

{% diagram Math/Lie_Theory/Richardson_Peterson_Variety-2.svg width="12.12em" alt="If $A, B$ are $\mathbb{C}$-algebras, the unit gives structure morphisms $\mathbb{C}\rightarrow A$, $\mathbb{C}\rightarrow B$, and a ring homomorphism $\varphi\colon A\rightarrow B$ commuting with both of these (that is, fixing $\mathbb{C}$) is the condition for $\varphi$ to be a $\mathbb{C}$-algebra homomorphism." %}

then the $\mathbb{C}$-algebra homomorphism $A\rightarrow B$ translates into the commutative diagram

{% diagram Math/Lie_Theory/Richardson_Peterson_Variety-3.svg width="18.11em" alt="Applying $\Spec$ to the triangle above reverses all arrows, so that $\Spec\varphi\colon\Spec B\rightarrow\Spec A$ becomes a morphism over the single point $\Spec\mathbb{C}$." %}

When $B=\mathbb{C}$, on the other hand, a ring homomorphism $A\rightarrow \mathbb{C}$ translates geometrically to $\Spec \mathbb{C}\rightarrow\Spec A$, so the ring homomorphism itself is a point. Recall also that when $A$ is a $\mathbb{C}$-algebra, we have usually interpreted this ring homomorphism as an evaluation map. Finally, viewing $B$ as an $A$-algebra via a ring homomorphism $A\rightarrow B$ corresponds, as above, to a morphism $\Spec B\rightarrow\Spec A$, that is, to a relative space over the base $\Spec A$, and an $A$-module is viewed as a sheaf on $\Spec A$ (an object akin to a vector bundle). In particular, a free module of rank $N$ corresponds to a trivial bundle of rank $N$, so the $\Spec$ of such an $A$-algebra gives a finite morphism to the base whose fibers have $N$ points (counted by $\dim$). The most basic case is affine space: the $\Spec$ of the polynomial algebra $\mathbb{C}[\x_1,\ldots,\x_n]$ is affine $n$-space $\mathbb{A}^n$, and more generally $A[\x_1,\ldots,\x_n]$ corresponds to relative affine space over the base $\Spec A$.

To return to the interpretation of [Theorem 11](#thm11){: data-lid="1daba" }, let us first put $QH^\ast(G/P)$ in a geometric setting. Suppose there are $k$ quantum parameters, and for convenience write simply $q$ for the whole family. Then $QH^\ast(G/P)$ is, as a module, free of rank $N=\dim_\mathbb{C}H^\ast(G/P)$ over the polynomial ring $\mathbb{C}[q]$ in the quantum parameters. Geometrically, the structure morphism $\mathbb{C}[q]\rightarrow QH^\ast(G/P)$ defines $\Spec QH^\ast(G/P)\rightarrow \Spec\mathbb{C}[q]$, and by the discussion above, this is a finite morphism of rank $N$ from $\Spec QH^\ast(G/P)$ to $\mathbb{A}^k$.

Taking the fiber over a generic point $q_0$ of $\Spec \mathbb{C}[q]\cong\mathbb{A}^k$ then amounts exactly to the following diagram:

{% diagram Math/Lie_Theory/Richardson_Peterson_Variety-4.svg width="14.12em" alt="Commutative square corresponding to the fiber at $q=q_0$. For a point $y$, restricting its character $\rchi_y$ to $\mathbb{C}[q]$ gives the evaluation at $q_0$, namely $\operatorname{ev}_{q_0}$, meaning that $y$ lies over $q_0$." %}

Algebraically, this is the tensor product

$$QH^\ast(G/P)\otimes_{\mathbb{C}[q]}\mathbb{C}[q]/(q-q_0)\cong QH^\ast(G/P)/(q-q_0)$$

and a point of the fiber is again a ring homomorphism $QH^\ast(G/P)/(q-q_0)\rightarrow \mathbb{C}$. Similarly, applying the isomorphism of [Theorem 11](#thm11){: data-lid="sqkk7" }, we can consider the following commutative diagram:

{% diagram Math/Lie_Theory/Richardson_Peterson_Variety-5.svg width="24.12em" alt="Illustration of the Peterson isomorphism realizing the spectrum of quantum cohomology as flags. On $\mathcal{Y}^\vee_P$, a point $y$ (that is, a flag in $G^\vee/B^\vee$) gives an evaluation $\operatorname{ev}_y$, which lifts via the Peterson isomorphism $\Phi\colon a\mapsto f_a$ to the character $\rchi_y=\operatorname{ev}_y\circ\Phi$ (right square, $\rchi_y(a)=f_a(y)$), and restricting to $\mathbb{C}[q]$ gives for $y$ the evaluation at its quantum parameter value $q_0$ (left square). That is, a fiber point over $q_0$ $=$ a character over $q_0$ $=$ flag." %}

Here the last vertical map $\ev_y$ defines a point of $\mathcal{Y}^\vee_P$. Let us use the dictionary to work out what this point contains. First, $QH^\ast(G/P)/(q-q_0)$ is a finite-dimensional algebra over $\mathbb{C}$, on which each cohomology class $a$ gives the operator $a\qtimes-$ of quantum multiplication by $a$. The character $\rchi_y\colon QH^\ast(G/P)/(q-q_0)\rightarrow\mathbb{C}$ corresponding to the point $y$ above assigns a scalar $\rchi_y(a)$ to each $a$, and since it is a ring homomorphism, it satisfies $\rchi_y(a\qtimes b)=\rchi_y(a)\rchi_y(b)$ and $\rchi_y(1)=1$. This is the same as saying that $\rchi_y(a)$ is an eigenvalue of the operator $a\qtimes-$, and that these eigenvalues are assigned simultaneously and compatibly with the quantum product. In other words, a point of the fiber is a consistent way to assign one set of simultaneous eigenvalues to all the quantum multiplication operators at a generic $q_0$.

It is [Theorem 11](#thm11){: data-lid="x7ibo" } that tells us where these simultaneous eigenvalues live. Under the isomorphism $\mathbb{C}[\mathcal{Y}^\vee_P]\cong QH^\ast(G/P)$, each class $a$ corresponds to a regular function $f_a$ on $\mathcal{Y}^\vee_P$. In the language of the dictionary, the character $\rchi_y$ is therefore nothing other than evaluation $\rchi_y=\ev_y$ at the flag $y$, and thus $\rchi_y(a)=f_a(y)$. That is, the simultaneous eigenvalue $\rchi_y(a)$ is not a number floating in the abstract, but the value of the coordinate function $f_a$ at a concrete flag $y$ in $G^\vee/B^\vee$. In this way, the spectrum $\Spec QH^\ast(G/P)=\mathcal{Y}^\vee_P$ of the abstract algebra $QH^\ast(G/P)$ sits inside the flag variety $G^\vee/B^\vee$ as actual points, and each of these points (that is, flags) hands us one set of simultaneous eigenvalues of quantum multiplication.

For the smallest Grassmannian $\mathbb{P}^1=\Gr(1,2)$, we can see all of this by hand. For $n=2$, the Peterson condition $NV_1\subseteq V_2=\mathbb{C}^2$ is vacuous, so $\mathcal{Y}=\Fl_2=\mathbb{P}^1$ is the whole space, and the stratum $\mathcal{Y}_B$ is the intersection with the opposite big cell, $\mathbb{P}^1\setminus\{w_0B\}\cong\mathbb{A}^1$. On the other hand, $QH^\ast(\mathbb{P}^1)=\mathbb{C}[\sigma,q]/(\sigma^2-q)\cong\mathbb{C}[\sigma]$ is also a polynomial ring in one variable, in agreement with the isomorphism of the theorem, and under this isomorphism the quantum parameter is realized as the square of the affine coordinate, $q=\sigma^2$. The fiber over generic $q_0$ consists of the two points $\sigma=\pm\sqrt{q_0}$, that is, $\binom{2}{1}=2$ points. The fiber over $q_0=0$ is a double point, of length $2$, sitting at the single point $B/B$, and its coordinate ring is the classical cohomology $\mathbb{C}[\sigma]/(\sigma^2)=H^\ast(\mathbb{P}^1)$. Thus even the degeneration from quantum to classical takes place geometrically within the stratum.

Similarly, for general $\Gr(k,n)$, the fiber over a generic $q_0$ consists of $\binom{n}{k}$ distinct points. These finitely many points have another explicit model. One of the statements of mirror symmetry is that they are realized as the critical points of a certain Laurent polynomial, the superpotential, and constructing this correspondence for general $G/P$ remains an actively studied topic (see [Mirror Symmetry](/en/mirror_symmetry/)).

::: Remark 12
The affine paving of [Proposition 9](#prop9){: data-lid="q9kxv" } is also the starting point for cohomology computations. Because of the paving, the cohomology of $\mathcal{Y}$ is a free module with a basis indexed by the cells, and it vanishes in odd degrees. That is, the affine paving argument for flag varieties from [§Bruhat Decomposition, ⁋Proposition 6](/en/math/lie_theory/bruhat_decomposition#prop6){: data-lid="ru8lp" } works for the Peterson variety as well, and Insko–Tymoczko [IT] used it to develop the intersection theory of the Peterson variety.
:::

---

**References**

**[KL80]** D. Kazhdan, G. Lusztig, *Schubert varieties and Poincaré duality*, Geometry of the Laplace operator, Proc. Sympos. Pure Math. **36**, AMS, 1980.  
**[Deo85]** V. V. Deodhar, *On some geometric aspects of Bruhat orderings. I. A finer decomposition of Bruhat cells*, Invent. Math. **79** (1985), 499--511.  
**[Ric92]** R. W. Richardson, *Intersections of double cosets in algebraic groups*, Indag. Math. **3** (1992), 69--77.  
**[Bri]** M. Brion, *Lectures on the geometry of flag varieties*, in *Topics in cohomological studies of algebraic varieties*, Trends Math., Birkhäuser, 2005, 33--85.  
**[Kos]** B. Kostant, *The principal three-dimensional subgroup and the Betti numbers of a complex simple Lie group*, Amer. J. Math. **81** (1959), 973--1032.  
**[Kos63]** B. Kostant, *Lie group representations on polynomial rings*, Amer. J. Math. **85** (1963), 327--404.  
**[Kos96]** B. Kostant, *Flag manifold quantum cohomology, the Toda lattice, and the representation with highest weight $\rho$*, Selecta Math. (N.S.) **2** (1996), 43--91.  
**[LS]** T. Lam, M. Shimozono, *Quantum cohomology of $G/P$ and homology of affine Grassmannian*, Acta Math. **204** (2010), 49--90.  
**[Pet]** D. Peterson, Lecture notes, Massachusetts Institute of Technology, Spring 1997 (unpublished).  
**[Tym]** J. S. Tymoczko, *Paving Hessenberg varieties by affines*, Selecta Math. (N.S.) **13** (2007), 353--367.  
**[Pre]** M. Precup, *Affine pavings of Hessenberg varieties for semisimple groups*, Selecta Math. (N.S.) **19** (2013), 903--922.  
**[IT]** E. Insko, J. Tymoczko, *Affine pavings of regular nilpotent Hessenberg varieties and intersection theory of the Peterson variety*, J. Combin. Theory Ser. A **187** (2022), 105572.

---
[^1]: Note that the $\mathfrak{h}$ denoting the Cartan subalgebra, which comes from [§Root Systems, ⁋Definition 4](/en/math/lie_theory/root_systems#def4){: data-lid="bn5k1" }, is *unrelated* to the $H$ in our discussion.
