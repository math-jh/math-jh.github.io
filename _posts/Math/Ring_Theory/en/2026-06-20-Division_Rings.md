---
title: "Division Rings"
description: "We define division rings, show that they have no zero divisors, and prove Wedderburn's little theorem, which states that every finite division ring is a field. We then verify the example of the quaternions and use Schur's lemma to study endomorphism rings of simple modules."
excerpt: "Division rings, quaternions, Wedderburn's little theorem, and Schur's lemma"

categories: [Math / Ring Theory]
permalink: /en/math/ring_theory/division_rings
sidebar: 
    nav: "ring_theory-en"

date: 2026-06-20

weight: 5
translated_at: 2026-07-30T20:45:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-26T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
This post is a closer study of *division rings*, that is, rings in which every nonzero element has a multiplicative inverse.

Unless otherwise stated, a ring is assumed to have an identity $1\neq 0$, and a division ring is *not* assumed to be commutative.

## Division Rings and Zero Divisors

Division rings have already been defined, but we begin by restating the definition. ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 3](/en/math/algebraic_structures/field_of_fractions#def3){: data-lid="b3gmq" })

::: Definition 1
A ring $D\neq 0$ is called a *division ring* or *skew field* if every nonzero element of $D$ has a two-sided multiplicative inverse. A commutative division ring is called a *field*.
:::

We saw in [§Units and Zero Divisors, ⁋Definition 1](/en/math/ring_theory/units_and_zero_divisors#def1){: data-lid="8ud4t" } that the unit group $D^\times$ is a group under multiplication. For a division ring, $D^\times=D\setminus\{0\}$ by definition, so the nonzero elements form a group under multiplication, called the *multiplicative group* of $D$.

The first property of division rings is the following.

::: Proposition 2
A division ring $D$ has no nonzero zero divisors. That is, if $ab=0$ then $a=0$ or $b=0$. In particular, every field is an integral domain.
:::
::: Proof
Let $a,b\in D$ satisfy $ab=0$ and $a\neq 0$. Since $D$ is a division ring, $a$ has an inverse $a^{-1}$, and multiplying both sides of $ab=0$ on the left by $a^{-1}$ gives

$$b=1\cdot b=(a^{-1}a)b=a^{-1}(ab)=a^{-1}\cdot 0=0$$

Thus $a\neq 0$ forces $b=0$, so $ab=0$ implies $a=0$ or $b=0$. Hence $D$ has no nonzero zero divisors. If $D$ is a field, then it is also commutative with $0\neq 1$, so it is an integral domain ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 5](/en/math/algebraic_structures/field_of_fractions#def5){: data-lid="1x1pe" }).
:::

## Wedderburn's Little Theorem

[Proposition 2](#prop2){: data-lid="86if1" } also follows immediately from [§Units and Zero Divisors, ⁋Proposition 4](/en/math/ring_theory/units_and_zero_divisors#prop4){: data-lid="8aebo" }: every nonzero element of a division ring is a unit, which leaves no room for nonzero zero divisors. The converse is false in general, and $\mathbb{Z}$ is a counterexample, as we observed right after that proposition.

In the same post we also proved a partial converse of [Proposition 2](#prop2){: data-lid="57g8t" }, namely that a *finite* integral domain is always a field. ([§Units and Zero Divisors, ⁋Corollary 6](/en/math/ring_theory/units_and_zero_divisors#cor6){: data-lid="75o9q" }) The proof of this corollary does *not* use commutativity in any essential way. We nevertheless assumed commutativity there because dropping it gains nothing: there are no finite noncommutative rings without zero divisors.

To explain this phenomenon, we first collect some properties of the center $Z(D)$ of a division ring $D$. It is a commutative subring of $D$ ([\[Algebraic Structures\] §Definition of a Ring, ⁋Definition 8](/en/math/algebraic_structures/rings#def8){: data-lid="qozsj" }), and in fact a field. Indeed, any nonzero $z\in Z(D)$ has an inverse $z^{-1}$ in $D$, and for any $x\in D$ we have

$$z^{-1}x=z^{-1}xzz^{-1}=z^{-1}zxz^{-1}=xz^{-1}$$

so $z^{-1}\in Z(D)$. Hence if $D$ is finite, then $Z(D)$ is a finite field, and the number $q$ of its elements satisfies $q\geq 2$.

Continue to assume that $D$ is finite, and view it as a vector space over $Z(D)$. With $n=\dim_{Z(D)} D$, we have $\lvert D\rvert=q^n$. More generally, a division subring $D'$ of $D$ containing $Z(D)$ is also a vector space over $Z(D)$, so it has $q^d$ elements for some $d$, and if $D$ has dimension $m$ over $D'$, then $q^n=(q^d)^m$ gives $d\mid n$. In a similar vein, the proof of the main result of this section requires the following cyclotomic polynomials.

::: Definition 3
For a positive integer $n$, the *$n$th cyclotomic polynomial* $\Phi_n(\x)$ is defined by

$$\Phi_n(\x)=\prod_{\substack{1\leq m\leq n\\ \gcd(m,n)=1}}\bigl(\x-\zeta^m\bigr),\qquad \zeta=e^{2\pi i/n}$$

That is, $\Phi_n(\x)$ is the monic polynomial whose roots are the primitive $n$th roots of unity.
:::

A detailed study of cyclotomic polynomials is not our concern here, so we postpone it to [\[Field Theory\] §Cyclotomic Extensions, ⁋Definition 1](/en/math/field_theory/cyclotomic_extensions#def1){: data-lid="2gg0k" } and use only two basic properties. First, every root of $\x^n-1$ is a primitive $d$th root of unity for some $d\mid n$, so

$$\x^n-1=\prod_{d\mid n}\Phi_d(\x)$$

Applying the division of [§Polynomial Rings, ⁋Proposition 5](/en/math/ring_theory/polynomial_rings#prop5){: data-lid="6hf3r" } inside $\mathbb{Z}[\x]$, we see by induction that each $\Phi_d(\x)$ has integer coefficients. Second, for a proper divisor $d$ of $n$, the right-hand side of

$$\x^n-1=(\x^d-1)\cdot\prod_{e\mid n\text{ but }e\nmid d}\Phi_e(\x)$$

contains the factor $\Phi_n(\x)$, so $\Phi_n(\x)$ divides $(\x^n-1)/(\x^d-1)$ in $\mathbb{Z}[\x]$. In particular, substituting an integer $q$ into these integer polynomials shows that the integer $\Phi_n(q)$ divides both $q^n-1$ and $(q^n-1)/(q^d-1)$.

We also need one analytic inequality, which we state separately.

::: Proposition 4
For integers $q\geq 2$ and $n\geq 2$, we have $\lvert\Phi_n(q)\rvert>q-1$.
:::
::: Proof
Substituting $q$ into the cyclotomic polynomial of [Definition 3](#def3){: data-lid="oxsio" } gives

$$\Phi_n(q)=\prod_{\substack{1\leq m\leq n\\ \gcd(m,n)=1}}(q-\zeta^m)$$

We claim that each factor has absolute value at least $q-1$, and that the desired inequality follows from this. Writing $\zeta=\cos\theta+i\sin\theta$, we have

$$\lvert q-\zeta^m\rvert^2=(q-\cos m\theta)^2+\sin^2 m\theta=q^2-2q\cos m\theta+1$$

and therefore

$$\lvert q-\zeta^m\rvert^2-(q-1)^2=q^2-2q\cos m\theta+1-(q^2-2q+1)=2q(1-\cos m\theta)\geq 0$$

Geometrically, this says that the circle with center $q$ and radius $q-1$ is tangent to the unit circle at $1$, and that all other points of the unit circle lie outside it.

{% diagram Math/Ring_Theory/Division_Rings-1.svg width="24.07em" alt="The unit circle and the circle with center q and radius q-1" %}

Now for every primitive root $\zeta^m$, we have $\lvert q-\zeta^m\rvert\geq q-1\geq 1$, and in particular

$$\lvert\Phi_n(q)\rvert=\prod_{\substack{1\leq m\leq n\\ \gcd(m,n)=1}}\lvert q-\zeta^m\rvert\geq\lvert q-\zeta\rvert\geq q-1$$

Since $\zeta\neq 1$, that is, $\cos\theta\neq 1$, the last inequality is strict, and this gives the strict inequality of the proposition.
:::

We now prove the theorem.

::: Theorem 5 (Wedderburn)
Every finite division ring is a field. That is, every finite division ring is commutative.
:::
::: Proof
Let $D$ be a finite division ring and $Z=Z(D)$ its center. As we saw above, $Z$ is a finite field. Let $q\geq 2$ be the number of its elements. Then $D$ is a finite-dimensional vector space over $Z$, so $\lvert D\rvert=q^n$ for some $n$. We claim that $n=1$, so that $D=Z$ is commutative.

To this end, we write down the class equation of the multiplicative group $D^\times=D\setminus\{0\}$. ([\[Algebraic Structures\] §Group Action, ⁋Theorem 14](/en/math/algebraic_structures/group_actions#thm14){: data-lid="zj5ue" }) For the conjugation action of [\[Algebraic Structures\] §Group Action, ⁋Proposition 9](/en/math/algebraic_structures/group_actions#prop9){: data-lid="874le" }, the class equation of $D^\times$ is

$$\lvert D^\times\rvert=\lvert Z(D^\times)\rvert+\sum_{x}\bigl[D^\times:C_{D^\times}(x)\bigr]$$

where $C_{D^\times}(x)$ is the centralizer of $x$ defined right after [\[Algebraic Structures\] §Group Action, ⁋Definition 12](/en/math/algebraic_structures/group_actions#def12){: data-lid="6xd4d" }, and the sum runs over all representatives not in $Z(D^\times)$. Since $Z(D^\times)=Z^\times=Z\setminus\{0\}$, we have $\lvert Z(D^\times)\rvert=q-1$.

For each $x\in D^\times$, the set $C_D(x)=\{y\in D\mid xy=yx\}$ is a division subring of $D$ containing $Z$. As we have seen, $C_D(x)$ is then a $Z$-vector space, and since $\lvert Z\rvert=q$, we have $\lvert C_D(x)\rvert=q^{d(x)}$ for some $d(x)$. Moreover, $d(x)\mid n$ because $D$ is a vector space over $C_D(x)$. Since $C_{D^\times}(x)=C_D(x)\setminus\{0\}$, we have

$$\bigl[D^\times:C_{D^\times}(x)\bigr]=\frac{q^n-1}{q^{d(x)}-1}$$

and for this to be an integer we must have $d(x)\mid n$. If $x$ is not in the center, then $C_D(x)\neq D$, so $d(x)<n$. Hence the class equation takes the form

$$q^n-1=(q-1)+\sum_{x}\frac{q^n-1}{q^{d(x)}-1}\tag{$\ast$}$$

where each $d(x)$ in the sum is a proper divisor of $n$.

Suppose now that $n\geq 2$; we derive a contradiction. The value $\Phi_n(q)$ of the cyclotomic polynomial divides $q^n-1$, and for each proper divisor $d=d(x)<n$ it also divides $\frac{q^n-1}{q^d-1}$. By $(\ast)$, it must therefore divide $q-1$ as well. Since $\Phi_n(q)\mid q-1$ and $q-1\geq 1$, we have $\lvert\Phi_n(q)\rvert\leq q-1$. But [Proposition 4](#prop4){: data-lid="69hcj" } gives $\lvert\Phi_n(q)\rvert>q-1$ for $n\geq 2$, a contradiction.
:::

As a first consequence of this theorem, we recover the result on finite integral domains.

::: Corollary 6
If $A$ is a finite ring with $0\neq 1$ and no nonzero zero divisors, then $A$ is a field.
:::
::: Proof
Let $A$ be a finite ring with no zero divisors other than $0$. For any nonzero $a\in A$, consider the left multiplication morphism $\lambda_a:A\rightarrow A$, $\lambda_a(x)=ax$. If $ax=ay$, then $a(x-y)=0$, and since $a$ is not a zero divisor, $x=y$. Thus $\lambda_a$ is injective. Since $A$ is a finite set, $\lambda_a$ is also surjective, so $av=1$ for some $v$. The same argument for right multiplication gives $wa=1$ for some $w$, and $w=w(av)=(wa)v=v$ shows that $v$ is a two-sided inverse of $a$. Therefore every nonzero element is a unit, so $A$ is a division ring. A finite division ring is a field by [Theorem 5](#thm5){: data-lid="etup8" }.
:::

The essential difference from [§Units and Zero Divisors, ⁋Corollary 6](/en/math/ring_theory/units_and_zero_divisors#cor6){: data-lid="3kdoc" } is that $A$ is not assumed to be commutative. Had we assumed commutativity from the outset, the corollary would not have required [Theorem 5](#thm5){: data-lid="61glb" }. The strength of the theorem is that it yields the same conclusion from finiteness alone, without commutativity.

## Quaternions

By [Theorem 5](#thm5){: data-lid="hmkyl" }, a noncommutative division ring is necessarily infinite, so examples must be sought among infinite rings. The most classical one is the space of *quaternions* introduced by Hamilton, a $4$-dimensional vector space over the real field $\mathbb{R}$ equipped with a multiplication.

::: Definition 7
The *quaternion algebra* $\mathbb{H}$ is the $4$-dimensional vector space over $\mathbb{R}$ with basis $1,i,j,k$. Its elements are of the form

$$q=a+bi+cj+dk\qquad(a,b,c,d\in\mathbb{R})$$

and its multiplication has $1$ as the identity and is defined by extending the relations

$$i^2=j^2=k^2=-1,\qquad ij=k,\quad jk=i,\quad ki=j,\qquad ji=-k,\quad kj=-i,\quad ik=-j$$

on the basis elements $\mathbb{R}$-bilinearly.
:::

Extending the relations bilinearly does not by itself make this multiplication associative, so associativity must be checked separately. The simplest way is to realize $\mathbb{H}$ inside the ring of $2\times 2$ complex matrices $\Mat_2(\mathbb{C})$. For a given quaternion $q=a+bi+cj+dk$, set $z=a+bi$, $w=c+di$ and define the $\mathbb{R}$-linear map $\varphi:\mathbb{H}\rightarrow\Mat_2(\mathbb{C})$ by

$$\varphi(q)=\begin{pmatrix}z&w\\ -\bar{w}&\bar{z}\end{pmatrix}$$

Then the images of the basis elements are

$$\varphi(1)=I,\qquad\varphi(i)=\begin{pmatrix}i&0\\ 0&-i\end{pmatrix},\qquad\varphi(j)=\begin{pmatrix}0&1\\ -1&0\end{pmatrix},\qquad\varphi(k)=\begin{pmatrix}0&i\\ i&0\end{pmatrix}$$

and a direct computation shows that these four matrices satisfy all the relations of [Definition 7](#def7){: data-lid="87q8s" }. Since both sides are bilinear in $q,q'$, it follows that $\varphi(qq')=\varphi(q)\varphi(q')$ for all quaternions, and since the four matrices above are linearly independent over $\mathbb{R}$, $\varphi$ is injective. Thus the associativity of multiplication in $\Mat_2(\mathbb{C})$ carries over to $\mathbb{H}$, and $\mathbb{H}$ becomes a ring isomorphic to the subring $\varphi(\mathbb{H})\subseteq\Mat_2(\mathbb{C})$. The determinant of this matrix,

$$\lvert z\rvert^2+\lvert w\rvert^2=a^2+b^2+c^2+d^2$$

defines the norm of the quaternion.

::: Definition 8
For a quaternion $q=a+bi+cj+dk$, we define its *conjugate* by

$$\bar{q}=a-bi-cj-dk$$

and its *norm* by

$$N(q)=q\bar{q}$$
:::

For any quaternion $q=a+bi+cj+dk$, one checks that in the product with the conjugate $\bar{q}$ the coefficients of $i,j,k$ all cancel by the relations of [Definition 7](#def7){: data-lid="bq7yw" }, so that

$$N(q)=q\bar{q}=a^2+b^2+c^2+d^2\in\mathbb{R}$$

In particular, $N(q)=0$ if and only if $a=b=c=d=0$, that is, $q=0$. Also, since the conjugate of $\bar{q}$ is again $q$, we have $\bar{q}q=\bar{q}\bar{\bar{q}}=N(\bar{q})=a^2+(-b)^2+(-c)^2+(-d)^2=N(q)$, and therefore both $q\bar{q}$ and $\bar{q}q$ are equal to $N(q)$.

The norm is also multiplicative. Indeed, one easily checks that conjugation satisfies $\overline{q_1q_2}=\bar{q}_2\bar{q}_1$, and hence

$$N(q_1q_2)=q_1q_2\overline{q_1q_2}=q_1q_2\bar{q}_2\bar{q}_1=q_1N(q_2)\bar{q}_1=N(q_2)q_1\bar{q}_1=N(q_1)N(q_2)$$

Written out in coordinates, this becomes

$$(a_1^2+b_1^2+c_1^2+d_1^2)(a_2^2+b_2^2+c_2^2+d_2^2)=(\cdots)^2+(\cdots)^2+(\cdots)^2+(\cdots)^2$$

This is Euler's [four-square identity](https://en.wikipedia.org/wiki/Euler%27s_four-square_identity), which says that the product of two sums of four squares is again a sum of four squares. What matters for us, in any case, is that the norm can be used to prove that $\mathbb{H}$ is a division ring.

::: Proposition 9
The quaternion algebra $\mathbb{H}$ is a noncommutative division ring.
:::
::: Proof
We verified above that $\mathbb{H}$ is a ring with $1\neq 0$, and it is clearly not commutative since $ij=k\neq -k=ji$. It remains to show that every nonzero $q\in\mathbb{H}$ has a two-sided multiplicative inverse.

Let $q=a+bi+cj+dk\neq 0$. As we saw above, $N(q)=a^2+b^2+c^2+d^2$ is a positive real number. Viewed as an element of $\mathbb{H}$, it commutes with every element of $\mathbb{H}$, and so does its inverse $N(q)^{-1}$. Therefore

$$q\cdot\bigl(N(q)^{-1}\bar{q}\bigr)=N(q)^{-1}(q\bar{q})=N(q)^{-1}N(q)=1$$

and in the same way

$$\bigl(N(q)^{-1}\bar{q}\bigr)\cdot q=N(q)^{-1}(\bar{q} q)=N(q)^{-1}N(q)=1$$

Thus $q^{-1}=N(q)^{-1}\bar{q}$ is a two-sided inverse of $q$, which proves the claim.
:::

## Endomorphism Rings of Simple Modules

Division rings are useful in the study of endomorphisms of modules. A nonzero module $M$ over a ring $A$ is called a *simple module* if it has no submodules other than $0$ and itself. For convenience, we take $M$ to be a left module. Then the following holds.

::: Lemma 10 (Schur)
For simple modules $M,N$ over a ring $A$, the following hold.

1. Any $A$-module homomorphism $f:M\rightarrow N$ is either the zero map or an isomorphism.
2. In particular, the endomorphism ring $\End_A(M)$ of a simple module $M$ is a division ring.
:::
::: Proof
Let $f:M\rightarrow N$ be a nonzero $A$-module homomorphism. The kernel $\ker f$ is a submodule of $M$, and since $f\neq 0$, we have $\ker f\neq M$. Since $M$ is simple, $\ker f=0$, i.e. $f$ is injective. Also $\im f$ is a nonzero submodule of $N$, and since $N$ is simple, $\im f=N$, i.e. $f$ is surjective. Hence $f$ is an isomorphism, which proves the first statement.

Now consider the case $M=N$. Then $\End_A(M)$ is a ring with composition of morphisms as multiplication and the identity map $\id_M$ as identity. Since $M$ is nonzero, $\id_M\neq 0$, so this ring is nonzero. By the first statement, any nonzero $f\in\End_A(M)$ is an isomorphism, and its inverse $f^{-1}$ is also an $A$-module homomorphism, hence an element of $\End_A(M)$. Moreover $f\circ f^{-1}=f^{-1}\circ f=\id_M$, so $f$ is a unit. Thus every nonzero element is a unit, and $\End_A(M)$ is a division ring.
:::

This lemma supplies an abundance of division rings, namely the endomorphism rings of simple modules. Conversely, if we view a division ring as a vector space over a smaller field, its elements appear as matrices in the ring of linear endomorphisms over that field. The matrix representation of the quaternions $\mathbb{H}$ that we wrote down by hand right after [Definition 7](#def7){: data-lid="6k04p" } also arises in this way. Let the subfield $\mathbb{C}=\mathbb{R}+\mathbb{R}i$ of $\mathbb{H}$ act by left multiplication, so that $\mathbb{H}$ becomes a $\mathbb{C}$-vector space. With $z=a+bi$ and $w=c+di$, a quaternion $q=a+bi+cj+dk$ is written uniquely as

$$q=z+wj$$

so $\{1,j\}$ is a basis of this vector space and $\dim_{\mathbb{C}}\mathbb{H}=2$. For each $q\in\mathbb{H}$, consider right multiplication $\rho_q(x)=xq$. Since

$$\rho_q(ux)=uxq=u\rho_q(x)\qquad(u\in\mathbb{C})$$

the map $\rho_q$ is $\mathbb{C}$-linear, i.e. an element of $\End_{\mathbb{C}}(\mathbb{H})$, and if $\rho_q=0$ then $q=\rho_q(1)=0$, so $q\mapsto\rho_q$ is injective. By associativity, $\rho_{qq'}=\rho_{q'}\circ\rho_q$, so this correspondence reverses the order of multiplication. If, however, we write coordinates as row vectors and represent a $\mathbb{C}$-linear map by a matrix $M_q$ multiplied on the right, the order is reversed once more, so

$$\mathbb{H}\rightarrow\Mat_2(\mathbb{C});\quad q\mapsto M_q$$

is an injective ring homomorphism. The two rows of $M_q$ are the coordinates of $\rho_q(1)$ and $\rho_q(j)$, respectively. The relations of [Definition 7](#def7){: data-lid="76vnm" } give $ji=-ij$, hence $ju=\bar{u}j$ for any $u\in\mathbb{C}$. Thus from $\rho_q(1)=q=z+wj$ and

$$\rho_q(j)=jq=jz+jwj=\bar{z}j+\bar{w}j^2=-\bar{w}+\bar{z}j$$

we obtain

$$M_q=\begin{pmatrix}z&w\\ -\bar{w}&\bar{z}\end{pmatrix}$$

This is the matrix representation written down earlier. Its determinant $\lvert z\rvert^2+\lvert w\rvert^2$ is precisely the norm $N(q)$, so the invertibility of $M_q$ for nonzero $q$ has the same content as [Proposition 9](#prop9){: data-lid="ab0ch" }.

---

**References**

**[DF]** D. S. Dummit and R. M. Foote, *Abstract algebra*, 3rd ed., Wiley, 2004.  
**[Her]** I. N. Herstein, *Noncommutative rings*, Carus Mathematical Monographs 15, Mathematical Association of America, 1968.  
**[Lam]** T. Y. Lam, *A first course in noncommutative rings*, 2nd ed., Graduate Texts in Mathematics 131, Springer, 2001.
