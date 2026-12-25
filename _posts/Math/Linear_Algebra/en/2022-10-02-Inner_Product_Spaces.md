---
title: "Inner Product Spaces"
description: "We define inner products and norms on vector spaces, prove the Cauchy-Schwarz inequality, and examine the properties of norms induced by inner products. We then discuss orthonormal bases, orthogonal matrices, and the projection theorem."
excerpt: "Inner product spaces over the real numbers, the Cauchy-Schwarz inequality, orthonormal bases, and the projection theorem"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/inner_product_spaces
sidebar: 
    nav: "linear_algebra-en"


date: 2022-10-02

weight: 21
translated_at: 2026-06-25T06:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-17T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Inner Products and Norms

We now consider a more special case.

::: Definition 1
A symmetric bilinear form $\langle-,-\rangle$ on an $\mathbb{R}$-vector space $V$ is called an *inner product* if $\langle v,v\rangle\geq 0$ for all $v\in V$, with equality only when $v=0$. A space $V$ equipped with an inner product is simply called an *inner product space*.
:::

The condition $\langle v,v\rangle\geq 0$ in this definition requires the field $\mathbb{K}$ to have a notion of order, so it does not make sense over a general field $\mathbb{K}$. We therefore develop the theory only over $\mathbb{R}$, which does have a well-defined order, and in the next post we use this to define inner products over $\mathbb{C}$ as well. To avoid confusion, from now on we call an inner product space over the real numbers an $\mathbb{R}$-inner product space.

The standard example of an inner product is the *dot product*

$$\langle v,w\rangle=\sum_{i=1}^n v_iw_i$$

on $\mathbb{R}^n$. We already know that this is a non-degenerate bilinear form on $\mathbb{R}^n$, and it is obvious from the definition that $\langle -,-\rangle$ is symmetric. Finally, for any $v$,

$$\langle v,v\rangle=\sum_{i=1}^n v_i^2\geq 0$$

and equality holds only when $v=0$.

One of the best things about having an inner product on an $\mathbb{R}$-vector space is that the *size* of a vector is well defined.

::: Definition 2
A *norm* on an $\mathbb{R}$-vector space $V$ is a function $\lVert -\rVert:V\rightarrow\mathbb{R}$ satisfying the following conditions.

1. $\lVert v\rVert\geq 0$ for all $v$, with equality only when $v=0$.
2. $\lVert\alpha v\rVert=\lvert\alpha\rvert\lVert v\rVert$ for any $\alpha\in\mathbb{R}$ and $v\in V$.
3. (Triangle inequality) $\lVert u+v\rVert\leq\lVert u\rVert+\lVert v\rVert$ for any $u,v\in V$.
:::

The following proposition is already familiar from high school.

::: Proposition 3 (Cauchy-Schwarz)
For any vectors $u,v$ in an $\mathbb{R}$-inner product space $V$, we have

$$\lvert \langle u,v\rangle\rvert\leq\sqrt{\langle u,u\rangle}\sqrt{\langle v,v\rangle}$$

Equality holds when $v=0$ or when $u=\lambda v$ for some constant $\lambda$.
:::
::: Proof
If $v=0$, then both sides are 0, so the inequality holds. Assume that $v\neq 0$. Then $\langle v,v\rangle\neq 0$. If we define

$$\lambda=\frac{\langle u,v\rangle}{\langle v,v\rangle}$$

and expand the right-hand side of

$$0\leq \langle u-\lambda v, u-\lambda v\rangle$$

we obtain

$$0\leq \langle u,u\rangle-2\lambda\langle u,v\rangle+\lambda^2\langle v,v\rangle=\langle u,u\rangle-\frac{2\langle u,v\rangle^2}{\langle v,v\rangle}+\frac{\langle u,v\rangle^2}{\langle v,v\rangle}=\langle u,u\rangle-\frac{\langle u,v\rangle^2}{\langle v,v\rangle}$$

with equality exactly when $u-\lambda v=0$. This gives the desired inequality.
:::


::: Proposition 4
For an $\mathbb{R}$-inner product space $V$, the function $\lVert-\rVert:V\rightarrow \mathbb{R}$ defined by

$$\lVert v\rVert:=\sqrt{\langle v,v\rangle}$$

is a norm.
:::
::: Proof
First, $\lVert v\rVert$ does define a function into $\mathbb{R}$, because $\langle v,v\rangle\geq 0$ always holds.

The first two conditions for a norm are obvious, so it suffices to verify the triangle inequality. For any $u,v\in V$,

$$\lVert u+v\rVert=\sqrt{\langle u+v,u+v\rangle}=\sqrt{\langle u,u\rangle+2\langle u,v\rangle+\langle v,v\rangle}$$

and applying the Cauchy-Schwarz inequality gives

$$\langle u,u\rangle+2\langle u,v\rangle+\langle v,v\rangle\leq \lVert u\rVert^2+2\lVert u\rVert\lVert v\rVert+\lVert v\rVert^2=(\lVert u\rVert+\lVert v\rVert)^2$$

which proves the triangle inequality.
:::

The converse of this proposition does not hold in general, however. That is, an inner product on $V$ defines a norm, but a given norm need not come from an inner product.

::: Proposition 5
Let $V$ be an $\mathbb{R}$-inner product space. If $\lVert -\rVert$ is the norm obtained from the inner product of $V$ via the formula in [Proposition 4](#prop4){: data-lid="dtbso" }, then the *parallelogram law*

$$\lVert u+v\rVert^2+\lVert u-v\rVert^2=2\lVert u\rVert^2+2\lVert v\rVert^2$$

holds for all $u,v$.
:::

The proof is a simple computation. The parallelogram law also lets us find an example of a norm that does not come from an inner product.

::: Example 6
Define $\lVert-\rVert_1:\mathbb{R}^n\rightarrow\mathbb{R}$ by

$$\lVert v\rVert_1=\sum_{i=1}^n \lvert v_i\rvert$$

Then $\lVert-\rVert_1$ satisfies all the conditions for a norm. If there were an inner product $\langle-,-\rangle_1$ such that $\lVert -\rVert_1$ could be written in the form

$$\lVert v\rVert_1=\sqrt{\langle v,v\rangle_1}$$

then by [Proposition 5](#prop5){: data-lid="kb94f" }, the identity

$$\lVert u+v\rVert_1^2+\lVert u-v\rVert_1^2=2\lVert u\rVert^2_1+2\lVert v\rVert^2_1$$

would have to hold. However, substituting $u=(1,0,\ldots, 0)$ and $v=(0,1,\ldots, 0)$ shows that the parallelogram law is not satisfied. Therefore, $\lVert -\rVert_1$ is not induced by an inner product.
:::

In fact, the converse of [Proposition 5](#prop5){: data-lid="7ic9l" } also holds. That is, if $\lVert-\rVert$ satisfies the parallelogram law, then the $\langle-,-\rangle$ defined by

$$\langle u,v\rangle:=\frac{1}{4}\left(\lVert u+v\rVert^2-\lVert u-v\rVert^2\right)$$

is an inner product. The proof is not very difficult, but it relies on the topology that the norm $\lVert-\rVert$ induces on $V$. Since we have no use for this result at the moment, we omit the proof.

## Orthonormal Bases

Since $\ch\mathbb{R}=0$, [§Bilinear Forms, ⁋Proposition 12](/en/math/linear_algebra/bilinear_form#prop12){: data-lid="67ck0" } tells us that every $\mathbb{R}$-inner product space $V$ has an orthogonal basis.

Let $V$ be an arbitrary $\mathbb{R}$-inner product space with a basis $\mathcal{B}=\{x_1,\ldots, x_n\}$. We first set

$$\hat{x}_1:=x_1$$

and then define

$$\hat{x}_k:=x_k-\sum_{i=1}^{k-1}\frac{\langle \hat{x}_i,x_k\rangle}{\langle \hat{x}_i,\hat{x}_i\rangle}\hat{x}_i$$

One can check that the set $\{\hat{x}_1,\ldots, \hat{x}_n\}$ obtained at the end of this process is an orthogonal basis. This method of obtaining an orthogonal basis from an arbitrary basis is called the *Gram–Schmidt process*.

{% diagram Math/Linear_Algebra/Inner_Product_Spaces-1.svg width="15.19em" alt="Subtracting the projection from x_2 to obtain x̂_2" %}

Sometimes we also want each element of the resulting basis to have norm 1, which can be arranged by dividing each vector by its own norm. A basis with this property is called an *orthonormal basis*. If $\mathcal{B}=\{x_1, \ldots, x_n\}$ is an orthonormal basis and

$$v=v_1x_1+\cdots+v_nx_n$$

is any element $v\in V$, then each component $v_i$ can be found by applying $\langle -, x_i\rangle$ to both sides. The left-hand side becomes $\langle v, x_i\rangle$, while on the right-hand side only $v_i\langle x_i,x_i\rangle=v_i$ remains because $\langle x_j,x_i\rangle=\delta_{ij}$. That is, we always have

$$v=\langle v, x_1\rangle x_1+\cdots+\langle v, x_n\rangle x_n$$

If $\mathcal{B}$ were merely an orthogonal basis, these coefficients would have to be rescaled appropriately.

## Orthogonal Matrices

Consider an $\mathbb{R}$-inner product space $V$ and a linear operator $L:V\rightarrow V$ on it. In [§Dual Space](/en/math/linear_algebra/dual_space){: data-lid="c78fo" }, we defined the dual $L^\ast:V^\ast\rightarrow V^\ast$ of $L$ to be the linear operator satisfying

$$(Lv,f)=(v,L^\ast f)\qquad\text{for all $v\in V$, $f\in V^\ast$}$$

for the canonical pairing $(-,-)$. Now suppose that $V$ carries an inner product. Then $\langle v,v\rangle>0$ for any $0\neq v\in V$, so the inner product is non-degenerate, and by [§Dual Space, ⁋Proposition 4](/en/math/linear_algebra/dual_space#prop4){: data-lid="ef1g9" } the function $V\rightarrow V^\ast$ defined by

$$v\mapsto\langle v,-\rangle$$

is injective. Since $\dim V=\dim V^\ast$, it is an isomorphism, and through it the inner product identifies $V$ with its dual space $V^\ast$. The operator on $V$ obtained by transferring $L^\ast$ back along this isomorphism is called the *adjoint* of $L$, and it is customary to write it as $L^t$ to distinguish it from the dual $L^\ast$. That is, $L^t:V\rightarrow V$ is the operator defined so that

$$\langle L^t v,-\rangle=L^\ast\bigl(\langle v,-\rangle\bigr)$$

for any $v\in V$. The right-hand side is the functional $\langle v,-\rangle\circ L$, namely $w\mapsto\langle v,Lw\rangle$, so this is equivalent to requiring that

$$\langle v,Lw\rangle=\langle L^t v,w\rangle$$

for all $v,w\in V$.

In particular, if we choose an orthonormal basis $\mathcal{B}=\{x_1,\ldots, x_n\}$ of $V$, then since $\langle x_i,x_j\rangle=\delta_{ij}$, the set $\{\langle x_1,-\rangle,\ldots,\langle x_n,-\rangle\}$ is precisely the dual basis of $\mathcal{B}$. Thus the isomorphism above sends an orthonormal basis to its dual basis, so the matrix representation of $L^t$ with respect to $\mathcal{B}$ coincides with that of $L^\ast$ with respect to the dual basis. As we saw in [§Dual Space](/en/math/linear_algebra/dual_space){: data-lid="yr4si" }, the latter is the transpose of $[L]_\mathcal{B}^\mathcal{B}$. Hence, with respect to an orthonormal basis, the matrix of the adjoint $L^t$ is the transpose of the matrix of $L$, which is where the notation $L^t$ comes from.

Now, if a linear map $L$ preserves $\langle-,-\rangle$, then for any $v,w$ we have

$$\langle v,w\rangle=\langle Lv,Lw\rangle=\langle v, L^t Lw\rangle$$

and therefore $L^t L=I$. This leads to the following definition.

::: Definition 7
A matrix $A\in\Mat_n(\mathbb{R})$ is called an *orthogonal matrix* if

$$A^tA=AA^t=I$$
:::

By the rank-nullity theorem, $A^tA=I$ already implies $AA^t=I$. Therefore, the matrix representation of any linear map preserving $\langle-,-\rangle$ is an orthogonal matrix.

Consider two orthonormal bases $\mathcal{B}=\{x_1,\ldots, x_n\}$, $\mathcal{C}=\{x'_1,\ldots, x'_n\}$ of $V$. The $i$-th column of the matrix $[\id]_\mathcal{C}^\mathcal{B}$ is the matrix representation of $x_i$ with respect to $\mathcal{C}$. From

$$x_i=\langle x_i, x'_1\rangle x'_1+\cdots+\langle x_i, x'_n\rangle x'_n$$

we have

$$[\id]_\mathcal{C}^\mathcal{B}=\begin{pmatrix}\langle x_1,x'_1\rangle&\langle x_2, x'_1\rangle&\cdots&\langle x_n,x'_1\rangle\\ \langle x_1,x'_2\rangle&\langle x_2,x'_2\rangle&\cdots&\langle x_n,x'_2\rangle\\ \vdots&\vdots&\ddots&\vdots\\ \langle x_1, x'_n\rangle&\langle x_2, x'_n\rangle&\cdots&\langle x_n,x'_n\rangle\end{pmatrix}$$

Interchanging the roles of $\mathcal{B}$ and $\mathcal{C}$ gives

$$[\id]_\mathcal{B}^\mathcal{C}=\begin{pmatrix}\langle x'_1,x_1\rangle&\langle x'_2, x_1\rangle&\cdots&\langle x'_n,x_1\rangle\\ \langle x'_1,x_2\rangle&\langle x'_2,x_2\rangle&\cdots&\langle x'_n,x_2\rangle\\ \vdots&\vdots&\ddots&\vdots\\ \langle x'_1, x_n\rangle&\langle x'_2, x_n\rangle&\cdots&\langle x'_n,x_n\rangle\end{pmatrix}$$

so the symmetry of $\langle-,-\rangle$ shows that the change-of-basis matrix between two orthonormal bases is always an orthogonal matrix. Conversely, any orthogonal matrix can be interpreted as a change-of-basis matrix between orthonormal bases.

## Projection theorem

Now let $V$ be an $\mathbb{R}$-inner product space and $U\subseteq V$ a subspace. If $U\neq \{0\}$, then $\langle u,u\rangle>0$ for every $u\in U$ with $u\neq 0$, so in particular the restriction of the inner product $\langle -,-\rangle$ of $V$ to $U$ is non-degenerate and therefore defines a bilinear form on $U$. It is almost obvious that this bilinear form is an inner product, so any subspace of an $\mathbb{R}$-inner product space has a natural $\mathbb{R}$-inner product space structure. Therefore $U$ has an orthonormal basis $\mathcal{B}=\{x_1,\ldots, x_k\}$. Moreover, choosing a basis of $V$ that contains $\mathcal{B}$ and applying the Gram–Schmidt process starting from $x_1,\ldots, x_k$, we see that $V$ has an orthonormal basis containing $\mathcal{B}$.

For any $v\in V$, we now define the *projection* $\proj_U v$ of $v$ onto $U$ by

$$\proj_U v=\sum_{i=1}^k \langle v, x_i\rangle x_i$$

For this definition to make sense, the vector above must not depend on the choice of the orthonormal basis $\mathcal{B}$ of $U$.

::: Lemma 8
In the situation above, if $\mathcal{B}=\{x_1,\ldots, x_k\},\mathcal{B}'=\{x_1',\ldots, x_k'\}$ are two orthonormal bases of $U$, then for any $v\in V$ we have

$$\sum_{i=1}^k \langle v, x_i\rangle x_i=\sum_{i=1}^k\langle v, x'_i\rangle x_i'$$
:::
::: Proof
Expanding the element $x_j'$ of $U$ with respect to the orthonormal basis $\mathcal{B}$ gives $x_j'=\sum_{i=1}^k\langle x_j', x_i\rangle x_i$, and similarly $x_i=\sum_{j=1}^k\langle x_i, x_j'\rangle x_j'$, so

$$\sum_{j=1}^k\langle v, x'_j\rangle x'_j=\sum_{j=1}^k\sum_{i=1}^k\langle v, x'_j\rangle\langle x'_j, x_i\rangle x_i=\sum_{i=1}^k\left\langle v, \sum_{j=1}^k\langle x_i, x'_j\rangle x'_j\right\rangle x_i=\sum_{i=1}^k\langle v, x_i\rangle x_i$$
:::

The following *projection theorem* tells us that the vector $\proj_Uv$ defined in this way is the element of $U$ closest to $v$.

::: Theorem 9
Let $V$ be an $\mathbb{R}$-inner product space and $U\subseteq V$ a subspace. Then for any $v\in V$, $\proj_Uv$ satisfies

$$\lVert \proj_Uv-v\rVert=\min_{w\in U}\lVert v-w\rVert$$

and moreover, $\proj_Uv$ is the only vector satisfying this equation.
:::
::: Proof
First, suppose that $u,u'\in U$ both minimize $\lVert v-w\rVert$. By minimality,

$$\lVert v-u\rVert=\lVert v-u'\rVert\leq\left\lVert v-\frac{u+u'}{2}\right\rVert$$

Therefore,

$$\lVert v-u\rVert+\lVert v-u'\rVert=\lVert (v-u)+(v-u')\rVert$$

By the equality condition of the triangle inequality, there exists a constant $\lambda$ such that

$$v-u=\lambda (v-u')$$

In particular,

$$(1-\lambda)v=u-\lambda u'\in U$$

so either $\lambda=1$ or $v\in U$. If $\lambda=1$, then $v-u=v-u'$ and hence $u=u'$. If $v\in U$, then only $w=v$ minimizes $\lVert v-w\rVert$, so again $u=u'$. Therefore, the vector minimizing this expression is unique.

It remains to show that $\proj_Uv$ does minimize $\lVert v-w\rVert$. Choose an orthonormal basis $\{x_1,\ldots, x_k\}$ of $U$, and let $\{x_1,\ldots, x_n\}$ be an orthonormal basis of $V$ containing it. Writing $v=\sum_{i=1}^n v_i x_i$ and $w=\sum_{i=1}^k w_i x_i$, we have

$$\lVert v-w\rVert^2=\left\lVert\sum_{i=1}^k(v_i-w_i)x_i+\sum_{i=k+1}^n v_ix_i\right\rVert^2=\sum_{i=1}^k (v_i-w_i)^2+\sum_{i=k+1}^n v_i^2\geq \sum_{i=k+1}^n v_i^2$$

with equality when $v_i=w_i$ for all $1\leq i\leq k$. In that case

$$\proj_Uv=\sum_{i=1}^k v_ix_i=\sum_{i=1}^k w_ix_i=w$$

which gives the desired conclusion.
:::

{% interactive Math/Linear_Algebra/Inner_Product_Spaces-2 width="20em" alt="Distance from v to a point of U" %}

Moreover, it is obvious from the definition of $\proj_Uv$ that $v-\proj_Uv$ is perpendicular to $U$. This fact will be useful in the next post.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
