---
title: "Characters of Representations"
description: "We define characters of group representations and discuss their additive and multiplicative properties and their orthogonality. We then examine the regular representation and the projection formula, and work out an example of characters."
excerpt: "Definition of character functions and orthogonality of characters"

categories: [Math / Representation Theory]
permalink: /en/math/representation_theory/character_theory
sidebar: 
    nav: "representation_theory-en"

date: 2026-02-14
weight: 2
translated_at: 2026-09-25T19:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-25T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we define character functions and examine their properties. They will be of great help toward our goal of classifying representations. 

## Characters of Group Representations

::: Definition 1
For a representation $\rho:G\rightarrow\Aut(V)$ of $G$, we define the corresponding *character* $\rchi_\rho:G\rightarrow\mathbb{C}$ by

$$\rchi_\rho(g)=\tr(\rho(g))$$
:::

That is, this function takes each $g\in G$ to the trace of the linear map $\rho(g):V\rightarrow V$ that it defines. As we will see, this function plays an important role in describing the representations of $G$. For example, we see immediately that it encodes the dimension of $V$.

$$\rchi_\rho(e)=\tr(\rho(e))=\tr(\id_V)=\dim V.$$

Similarly, given two linear maps 

$$L_V:V\rightarrow V,\qquad L_W:W\rightarrow W$$

we know how to define their direct sum $L_V\oplus L_W: V\oplus W\rightarrow V\oplus W$, their tensor product $L_V\otimes L_W: V\otimes W \rightarrow V\otimes W$, and so on, and we also know their traces (for instance, by computing with matrices). This gives the following proposition. 

::: Proposition 2
For representations $V, W$, the following hold. 

1. $\rchi_{V\oplus W}=\rchi_V+\rchi_W$
2. $\rchi_{V\otimes W}=\rchi_V\rchi_W$
3. $\rchi_{V^\ast}=\overline{\rchi_V}$
:::

In particular, since any representation has an irreducible decomposition

$$V\cong V_1^{\oplus a_1}\oplus\cdots\oplus V_r^{\oplus a_r}$$

the first identity shows that its character can be written as

$$\rchi_V=a_1\rchi_{V_1}+\cdots+a_r\rchi_{V_r}$$

By definition, we also have

$$\rchi_\rho(hgh^{-1})=\tr(\rho(h)\rho(g)\rho(h)^{-1})=\tr(\rho(g))=\rchi_\rho(g)$$

([\[Linear Algebra\] §Characteristic Polynomial, ⁋Corollary 5](/en/math/linear_algebra/characteristic_polynomial#cor5){: data-lid="yowsd" }), so $\rchi_\rho$ is constant on the *conjugacy classes* of $G$. Such functions also have a name. 

::: Definition 3
A function $\rchi:G\rightarrow\mathbb{C}$ is a *class function* if $\rchi(hgh^{-1})=\rchi(g)$ for all $g,h\in G$. We denote the collection of all class functions on $G$ by $\mathbb{C}_\class(G)$. 
:::

By definition, a class function is determined by its values on the conjugacy classes, so the dimension of the vector space $\mathbb{C}_\class(G)$ is the number of conjugacy classes of $G$. An important idea in the previous post was that averaging a given value over all of $G$ yields a $G$-invariant value. Using this, we can make the following definition on $\mathbb{C}_\class(G)$.

::: Definition 4
For any class functions $\rchi_1,\rchi_2: G\rightarrow \mathbb{C}$, we define

$$\langle \rchi_1,\rchi_2\rangle=\frac{1}{\lvert G\rvert}\sum_{g\in G} \rchi_1(g)\overline{\rchi_2(g)}$$
:::

This merely transfers the standard Hermitian product on the target space $\mathbb{C}$ to $\mathbb{C}_\class(G)$. For the character $\rchi_\rho$ of a representation $\rho$, we may take $\rho$ to be unitary by [§Representation Theory of Finite Groups, ⁋Proposition 6](/en/math/representation_theory/representations_of_finite_groups#prop6){: data-lid="qd9uh" }, so for any $g\in G$ we have

$$\rchi_\rho(g^{-1})=\tr(\rho(g^{-1}))=\tr(\rho(g)^{-1})=\tr(\rho(g)^\dagger)=\overline{\tr(\rho(g))}=\overline{\rchi_\rho(g)}$$

Therefore, for two characters $\rchi_1,\rchi_2$, we have

$$\langle \rchi_1,\rchi_2\rangle=\frac{1}{\lvert G\rvert}\sum_{g\in G}\rchi_1(g)\overline{\rchi_2(g)}=\frac{1}{\lvert G\rvert}\sum_{g\in G}\rchi_1(g^{-1})\overline{\rchi_2(g^{-1})}=\frac{1}{\lvert G\rvert}\sum_{g\in G}\overline{\rchi_1(g)}\rchi_2(g)=\langle \rchi_2,\rchi_1\rangle$$

That is, when restricted to characters, this inner product takes real values.

## Orthogonality of Characters

As we saw in the previous post, any representation $U$ has the subspace of fixed points

$$U^G=\{u\in U\mid g\cdot u=u\text{ for all $g\in G$}\}$$

and

$$p:U\rightarrow U^G;\qquad u\mapsto \frac{1}{\lvert G\rvert}\sum_{g\in G}g\cdot u$$

defines a $G$-invariant projection from $U$ to $U$ whose image is $U^G$. By definition, the subrepresentation on $U^G$ is precisely the trivial representation

$$G\rightarrow \Aut(U^G);\quad g\mapsto \id_{U^G}$$

so we can decompose $U$ into the trivial representation $U^G$ and the remaining part $W$ as

$$U=U^G\oplus W$$

We can also compute the dimension of $U^G$. With suitable bases of $U^G$ and $W$ in the above decomposition, $p$ is represented by the block matrix

$$\begin{pmatrix}\id_{U^G}&0\\0&0\end{pmatrix}$$

so the trace of $p: U\rightarrow U$ equals $\dim U^G$. Now by definition,

$$\dim U^G=\tr(p)=\tr\left(\frac{1}{\lvert G\rvert}\sum_{g\in G}\rho(g)\right)=\frac{1}{\lvert G\rvert}\sum_{g\in G}\tr(\rho(g))=\frac{1}{\lvert G\rvert}\sum_{g\in G}\rchi(g)\tag{1}$$

More generally, in [§Representation Theory of Finite Groups, ⁋Definition 3](/en/math/representation_theory/representations_of_finite_groups#def3){: data-lid="fxp7g" }, for any $G$-representations $V,W$, we defined a $G$-action on the $\Hom$-set $\Hom_\mathbb{C}(V,W)$ (of the underlying $\mathbb{C}$-vector spaces) by

$$(g\cdot f)(v)=g\cdot f(g^{-1}\cdot v)\qquad\text{for all $v\in V$}$$

Then

$$\Hom_\mathbb{C}(V,W)^G=\Hom_G(V,W)$$

and thus, applying equation (1) to $U=\Hom(V,W)$ and the corresponding projection $p$, we obtain

$$\dim \Hom_G(V,W)=\tr(p)=\frac{1}{\lvert G\rvert}\sum_{g\in G}\rchi_{\Hom(V,W)}(g)$$

Since $\Hom_\mathbb{C}(V,W)\cong V^\ast\otimes W$, the character on the right-hand side is

$$\rchi_{\Hom_\mathbb{C}(V,W)}(g)=\overline{\rchi_V(g)}\rchi_W(g)$$

so the equation above can be rewritten as

$$\dim\Hom_G(V,W)=\frac{1}{\lvert G\rvert}\sum_{g\in G}\overline{\rchi_V(g)}\rchi_W(g)=\langle \rchi_W, \rchi_V\rangle$$

Finally, assume that $V,W$ are irreducible representations. By [§Representation Theory of Finite Groups, ⁋Lemma 8](/en/math/representation_theory/representations_of_finite_groups#lem8){: data-lid="cn3dy" }, $\Hom_G(V,W)$ is $1$-dimensional if $V\cong W$ and $0$-dimensional otherwise, so

$$\dim \Hom_\mathbb{C}(V,W)^G=\dim \Hom_G(V,W)=\begin{cases}1&\text{if $V\cong W$,}\\0&\text{otherwise}\end{cases}$$

and hence

$$\langle \rchi_W,\rchi_V\rangle=\delta_{VW}$$

That is, the irreducible characters form an orthonormal set with respect to the inner product of [Definition 4](#def4){: data-lid="0euwm" }. Since the dimension of $\mathbb{C}_\class(G)$ is the number of conjugacy classes of $G$, there cannot be more irreducible representations than conjugacy classes of $G$. Moreover, we can compute the multiplicity of a fixed irreducible representation $V_i$ in any representation $V$ by taking the inner product of the characters $\rchi_V$ and $\rchi_{V_i}$.

## Regular representation

In this section, we use characters to obtain the Artin-Wedderburn decomposition considered in [§Representation Theory of Finite Groups, §§Maschke's Theorem](/en/math/representation_theory/representations_of_finite_groups#maschkes-theorem){: data-lid="b18uv" }. First observe that $\mathbb{C}[G]$ is a left $\mathbb{C}[G]$-module over itself, and thus, by the categorical equivalence

$$\Rep_\mathbb{C}(G)\cong \lMod{\mathbb{C}[G]}$$

it is also a representation of $G$. This representation is obtained simply by restricting to $G$ the module structure on $\mathbb{C}[G]$, that is, its multiplication as a ring. Explicitly, using the image $\delta_g=\sum_{x\in G}\delta_g(x)x$ of $g\in G$ in $\mathbb{C}[G]$, we can write

$$g\cdot \left(\sum_{y\in G} \phi(y)y\right)=\left(\sum_{x\in G}\delta_g(x)x\right)\left(\sum_{y\in G}\phi(y)y\right)=\sum_{z\in G}\left(\sum_{x\in G}\delta_g(x)\phi(x^{-1}z)\right)z=\sum_{z\in G}\phi(g^{-1}z)z=\sum_{z\in G}\phi(z)(gz)$$

and this representation is called the *regular representation*.

To decompose $\mathbb{C}[G]$, we consider the character theory of the regular representation. As above, view $\mathbb{C}[G]$ as a vector space with the elements $g\in G$ (more precisely, the $\delta_g$) as a basis. Writing each linear operator $\rho_\reg(g)$ of the regular representation $\rho_\reg$ as a matrix and taking its trace, we have

$$\rchi_{\mathbb{C}[G]}(g)=\begin{cases}\lvert G\rvert&\text{if $g=e$}\\0&\text{otherwise}\end{cases}\tag{2}$$

Now if $V_i$ is an irreducible subrepresentation of $\mathbb{C}[G]$, then

$$\langle\rchi_{\mathbb{C}[G]}, \rchi_{V_i}\rangle=\frac{1}{\lvert G\rvert}\sum_{g\in G}\rchi_{\mathbb{C}[G]}(g)\overline{\rchi_{V_i}(g)}=\frac{1}{\lvert G\rvert} \rchi_{\mathbb{C}[G]}(e)\overline{\rchi_{V_i}(e)}=\dim V_i$$

That is, we obtain the decomposition

$$\mathbb{C}[G]\cong \bigoplus_{i=1}^r V_i^{\oplus\dim V_i}$$

Furthermore, $\mathbb{C}[G]$ acts on itself by multiplication, and under this action $V_i$ is mapped only to $V_i$ by [§Representation Theory of Finite Groups, ⁋Lemma 8](/en/math/representation_theory/representations_of_finite_groups#lem8){: data-lid="8laa2" }. It follows that each $V_i^{\oplus\dim V_i}$ is precisely the matrix algebra $\Mat_{d_i}(\mathbb{C})$, and by the uniqueness in the Artin-Wedderburn theorem, the above decomposition is the same as

$$\mathbb{C}[G]\cong \bigoplus_{i=1}^r\Mat_{d_i}(\mathbb{C})$$

## Projection formula

We saw above that the characters of irreducible representations form an orthonormal set in $\mathbb{C}_\class(G)$. We now show that they form an orthonormal basis of $\mathbb{C}_\class(G)$.

::: Lemma 5
For an arbitrary function $\phi:G\rightarrow \mathbb{C}$ and an arbitrary representation $\rho:G\rightarrow\Aut(V)$, define

$$\rho_\phi=\sum_{g\in G} \phi(g)\rho(g): V\rightarrow V$$

If $\phi$ is a class function, then $\rho_\phi$ is a $G$-map. 
:::
::: Proof
For $\rho_\phi$ to be a $G$-map, the equation

$$\rho_\phi(h\cdot v)=h\cdot\rho_\phi(v)$$

must hold for any $h\in G$ and any $v\in V$. The left-hand side is

$$\rho_\phi(h\cdot v)=\sum_{g\in G}\phi(g)\rho(g)(h\cdot v)$$

and since summing over $hgh^{-1}$ instead gives the same sum, we can write

$$\rho_\phi(hv)=\sum_{g\in G}\phi(hgh^{-1})\rho(hgh^{-1})(h\cdot v)=\sum_{g\in G}\phi(hgh^{-1})\rho(h)\rho(g)(v)=\rho(h)\left(\sum_{g\in G}\phi(hgh^{-1})\rho(g)v\right)$$

Since $\phi$ is a class function, $\phi(hgh^{-1})=\phi(g)$, so this is equal to

$$h\cdot\rho_\phi(v)=\rho(h)\rho_\phi(v)=\rho(h)\left(\sum_{g\in G}\phi(g)\rho(g)(v)\right)$$

as desired. 
:::

Using this, we now show that every class function is a linear combination of irreducible characters. That is, we must show that if a class function $\phi$ satisfies $\langle \rchi_V,\phi\rangle=0$ for all irreducible characters $\rchi_V$, then $\phi=0$. 

To this end, let us apply the above lemma to the class function $\phi$ and an irreducible representation $\rho:G\rightarrow\Aut(V)$. Since $\phi$ is a class function, so is $\overline{\phi}$. Thus $\rho_{\overline{\phi}}$ is a $G$-map, and by [§Representation Theory of Finite Groups, ⁋Lemma 8](/en/math/representation_theory/representations_of_finite_groups#lem8){: data-lid="kyv69" } it is of the form $\lambda\id_V$. Taking the trace, we obtain

$$(\dim V)\lambda=\tr(\rho_{\overline{\phi}})=\tr\left(\sum_{g\in G}\overline{\phi(g)}\rho(g)\right)=\sum_{g\in G}\overline{\phi(g)}\rchi_V(g)=\lvert G\rvert\langle \rchi_V,\phi\rangle=0$$

Since every representation has an irreducible decomposition, $\sum \overline{\phi(g)}g$ must act as $0$ on every representation, and in particular on the regular representation $\mathbb{C}[G]$. But applying this element to $\delta_e$ in the regular representation gives

$$\left(\sum\overline{\phi(g)}g\right)\cdot \delta_e=\sum_{g\in G}\overline{\phi(g)}g$$

and therefore $\overline{\phi(g)}=0$ for all $g$. 

## Example: $S_3$

We conclude this post with an example illustrating the theory developed since the previous post. If $G$ is an *abelian* group and $\rho:G\rightarrow\Aut(V)$ is an irreducible representation, then each $\rho(h)$ is a $G$-map and thus acts as a scalar by [§Representation Theory of Finite Groups, ⁋Lemma 8](/en/math/representation_theory/representations_of_finite_groups#lem8){: data-lid="vzycy" }. Every subspace of $V$ is then a subrepresentation, so $V$ is $1$-dimensional. Therefore, to test our theory, we need a non-abelian group. For ease of computation, we take the smallest one, $S_3$. Explicitly,

$$S_3=\{(),(1\quad 2),(1\quad 3),(2\quad 3),(1\quad 2\quad 3),(1\quad 3\quad 2)\}$$

First, it is clear that

$$\rho_0: S_3 \rightarrow \Aut(\mathbb{C})\qquad \sigma\mapsto \id_\mathbb{C}$$

and 

$$\rho_\sgn: S_3 \rightarrow \Aut(\mathbb{C})\qquad \sigma\mapsto \sgn(\sigma)\id_\mathbb{C}$$

are two irreducible representations of $S_3$. The group $S_3$ also acts on $\mathbb{C}^3$ by permutations,

$$\sigma\cdot(x_1,x_2,x_3)=(x_{\sigma^{-1}(1)},x_{\sigma^{-1}(2)},x_{\sigma^{-1}(3)})$$

This action is trivial along the line spanned by $(1,1,1)$, so all of the action can be regarded as taking place on the subspace

$$V_\std=\{(x_1,x_2,x_3)\mid x_1+x_2+x_3=0\}$$

orthogonal to this line. One can verify that this subrepresentation is irreducible. We call it the *standard representation* of $S_3$. 

These three representations have dimensions $1,1,2$, respectively, and since

$$\lvert S_3\rvert=6=1^2+1^2+2^2$$

the dimensions in the irreducible decomposition match. Going a step further, let us compute the characters of these three irreducible representations. Consider the conjugacy classes of $S_3$

$$A_1=\{()\},\qquad A_2=\{(1\quad 2),(1\quad 3),(2\quad 3)\},\qquad A_3=\{(1\quad 2\quad 3),(1\quad 3\quad 2)\}$$

For notational convenience, if a character $\rchi$ takes the values $a_1,a_2,a_3$ on $A_1,A_2,A_3$, we write it as the vector $(a_1,a_2,a_3)$. 

- $\rho_0$ sends every element of $S_3$ to $\id_\mathbb{C}\in \Aut(\mathbb{C})$, and since the trace of this $1\times 1$ matrix is $1$, $\rchi_0$ is $(1,1,1)$. 
- $\rho_\sgn$ sends only the odd permutations of $S_3$ (i.e. the elements of $A_2$) to $-\id_\mathbb{C}\in\Aut(\mathbb{C})$, and sends the remaining elements to $\id_\mathbb{C}\in \Aut(\mathbb{C})$, so $\rchi_\sgn$ is $(1,-1,1)$. 

There are two ways to compute the character $\rchi_\std$ of the standard representation $\rho_\std$, and we present both.

To compute it directly, choose the basis

$$\{e_1=(1,0,-1), e_2=(0,1,-1)\}$$

of $V_\std$. Then $()$ fixes this basis, so of course $\rchi_\std$ takes the value $2$ on $A_1$. On $A_2$, the element $(1\quad 2)$, for instance, swaps the two basis elements, so it corresponds to the matrix

$$\rho_\std((1\quad 2))=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$

whose trace is $0$. Similarly, $(1\quad 3)$ sends $e_1$ to $-e_1$ and $e_2$ to $(-1,1,0)=-e_1+e_2$, so it corresponds to the matrix

$$\rho_\std((1\quad 3))=\begin{pmatrix}-1&-1\\0&1\end{pmatrix}$$

whose trace is also $0$, which confirms by calculation that the character function is a class function. On $A_3$, $e_1$ is sent to $(-1,1,0)=-e_1+e_2$ and $e_2$ to $(-1,0,1)=-e_1$, so we have

$$\rho_\std((1\quad 2\quad 3))=\begin{pmatrix}-1&-1\\1&0\end{pmatrix}$$

and $\rchi_\std$ is $(2,0,-1)$. 

Let $1,2,3$ denote the orthogonal projections onto $V_\std$ of the standard basis vectors $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ of $\mathbb{R}^3$, respectively. These three points form an equilateral triangle, and $S_3$ acts on the real part of $V_\std$ as the symmetries of this triangle, as shown below.

{% diagram Math/Representation_Theory/Character_Theory-1.svg width="17.81em" alt="The action of S_3 on V_std" %}

The elements of $A_2$ are reflections across an axis through a vertex, so their trace is $0$, and the elements of $A_3$ are $120^\circ$ rotations, so their trace is $2\cos 120^\circ=-1$.

A more convenient method is to use the decomposition

$$V_\perm=V_0\oplus V_\std$$

where $V_0$ and $V_\perm$ are the representation spaces of $\rho_0$ and the permutation representation, respectively. We already know that the character of $V_0$ is $(1,1,1)$. The action on $V_\perm$ is given by

$$\rho_\perm(())=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix},\quad \rho_\perm((1\quad 2))=\begin{pmatrix}0&1&0\\1&0&0\\0&0&1\end{pmatrix},\quad \rho_\perm((1\quad 2\quad 3))=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$$

so $\rchi_\perm$ is $(3,1,0)$. Since $\rchi_\perm=\rchi_0+\rchi_\std$ by [Proposition 2](#prop2){: data-lid="j4xpb" }, we see that $\rchi_\std$ is $(2,0,-1)$. The three characters obtained in this way,

$$\rchi_0=(1,1,1),\qquad \rchi_\sgn=(1,-1,1),\qquad \rchi_\std=(2,0,-1)$$

are orthonormal (as expected).

By our computation of the character of the regular representation in equation (2), we have

$$\rchi_{\mathbb{C}[S_3]}(g)=\begin{cases}6&\text{if $g=e$}\\0&\text{otherwise}\end{cases}$$

This must be a $\mathbb{Z}_{\geq 0}$-linear combination of the three characters above, and indeed one can check that

$$\rchi_{\mathbb{C}[S_3]}=\rchi_0+\rchi_\sgn+2\rchi_\std$$

This agrees with the discussion above, by which the multiplicity of each irreducible factor in the regular representation must equal its dimension. 

---

**References**

**[FH]** W. Fulton and J. Harris, *Representation theory: a first course*, Springer, 1991.
