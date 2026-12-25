---
title: "Connected Spaces"
description: "We define connected spaces and study their basic properties. We prove that connectedness is preserved by continuous functions and that a union of intersecting connected sets is connected."
excerpt: "Connected spaces, path-connectedness, and connected components"

categories: [Math / Topology]
permalink: /en/math/topology/connected_spaces
sidebar: 
    nav: "topology-en"

date: 2024-12-15
weight: 20
translated_at: 2026-07-21T07:45:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-10T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post we study connectedness, one of the important concepts in topology.

::: Definition 1
A topological space $X$ is a *connected space* if $X$ cannot be written as the union of two disjoint nonempty open sets. More generally, a subset $A$ of $X$ is connected if $A$ equipped with the subspace topology is connected.
:::

That is, a topological space $X$ is disconnected if there exist two disjoint nonempty open sets $U,V$ such that $X=U\cup V$. In this case $U$ and $V$ are complements of each other, so both are open and closed. Hence replacing open sets by closed sets in the condition above yields the same concept. For a subset $A\subseteq X$, unpacking the definition of the subspace topology shows that $A$ is disconnected if there exist two open sets $U,V$ of $X$ such that

$$A=(U\cap A)\cup (V\cap A),\qquad U\cap V\cap A=\emptyset$$

and both $U\cap A$ and $V\cap A$ are nonempty.

::: Proposition 2
If $A\subseteq X$ is a connected set and $A\subseteq B \subseteq \cl(A)$, then $B$ is connected.
:::
::: Proof
Under these assumptions,

$$\cl_B(A)=B\cap \cl_X(A)=B$$

so $A$ is a dense subset of $B$. ([§Subspaces, ⁋Proposition 5](/en/math/topology/subspaces#prop5){: data-lid="1azsh" }) Now suppose, toward a contradiction, that there exist two disjoint open sets $U,V$ of $B$ such that $U\cup V=B$. Since $A$ is dense in $B$, both $U\cap A$ and $V\cap A$ are nonempty, and $U\cap V\cap A=\emptyset$. This contradicts the assumption that $A$ is connected.
:::

The following proposition is also intuitively plausible.

::: Proposition 3
Let $(A_i)$ be a family of connected sets. If $A_i\cap A_j\neq\emptyset$ for all $i,j$, then $A=\bigcup A_i$ is also connected.
:::
::: Proof
Suppose, toward a contradiction, that there exist two open sets $U,V$ satisfying the two conditions

$$A=(U\cap A)\cup (V\cap A),\qquad U\cap V\cap A=\emptyset$$

For any $i$, since $A_i$ is connected, exactly one of $A_i\subseteq U$ and $A_i\subseteq V$ must hold. If $A_i\subseteq U$ and $A_j\subseteq V$, then

$$A_i\cap A_j\subseteq (U\cap A)\cap (V\cap A)=U\cap V\cap A=\emptyset$$

which is a contradiction. Hence either all of the $A_i$ are contained in $U$ or all of them are contained in $V$, and so $U\cap A=\emptyset$ or $V\cap A=\emptyset$.
:::

## Properties of Connected Sets

Connectedness is preserved by continuous functions.

::: Proposition 4
For any continuous function $f:X \rightarrow Y$ and any connected subset $A\subseteq X$, the image $f(A)$ is also connected.
:::
::: Proof
Suppose, toward a contradiction, that $f(A)$ is not connected, and choose open sets $V_1,V_2$ of $Y$ such that

$$f(A)=(V_1\cap f(A))\cup (V_2\cap f(A)), \qquad V_1\cap V_2\cap f(A)=\emptyset$$

Then $f^{-1}(V_1),f^{-1}(V_2)$ are open sets in $X$, and

$$A=(A\cap f^{-1}(V_1))\cup (A\cap f^{-1}(V_2)),\qquad f^{-1}(V_1)\cap f^{-1}(V_2)\cap A=\emptyset$$

Since $A$ is connected, we must have $V_1\cap f(A)=\emptyset$ or $V_2\cap f(A)=\emptyset$.
:::

From this we obtain the following corollary.

::: Corollary 5
A quotient space of a connected space is connected.
:::
::: Proof
Let $R$ be an equivalence relation on a connected space $X$. The canonical projection $p:X \rightarrow X/R$ is a continuous surjection. ([§Quotient Spaces, ⁋Definition 3](/en/math/topology/quotient_spaces#def3){: data-lid="7pbe8" }) Therefore, by [Proposition 4](#prop4){: data-lid="3zh41" }, $X/R=p(X)$ is also connected.
:::

Connectedness is also compatible with products.

::: Proposition 6
A product of connected spaces is connected. Conversely, if a nonempty product is connected, then each of its factors is connected.
:::
::: Proof
For the converse, note that $\pr_i$ is surjective if the product is nonempty, so we can apply [Proposition 4](#prop4){: data-lid="m7qlj" } to $\pr_i$.

Now assume that each $X_i$ is connected, and suppose, toward a contradiction, that $X=\prod X_i$ is not connected. Write $X=U\cup V$ with $U\cap V=\emptyset$ and $U,V\neq\emptyset$. Then the function $f:X \rightarrow \{0,1\}$ defined by

$$f(x)=\begin{cases}1&\text{if $x\in U$}\\0&\text{if $x\in V$}\end{cases}$$

is continuous, where $\{0,1\}$ carries the discrete topology.

Fix an element $a=(a_i)\in X$, and let $\iota_i: X_i \rightarrow X$ be the function whose $i$-th component is $x$ and whose remaining components are those of $a$. We can define $\iota_i$ in the same way with any point of $X$ as the base point in place of $a$. Each component function of $\iota_i$ is either the identity function or a constant function, so $\iota_i$ is continuous. ([§Product Spaces, ⁋Proposition 2](/en/math/topology/product_spaces#prop2){: data-lid="slta3" }) Hence $f\circ\iota_i$ is a continuous function from $X_i$ to $\{0,1\}$, and since $X_i$ is connected, it must be constant. By induction, $f(x)=f(a)$ for every point $x$ of $X$ that agrees with $a$ in all but finitely many components. Such points form a dense subset of $X$, so $f$ must be constant on all of $X$, which is a contradiction.
:::

## Connected Components

For a fixed $x\in X$, the collection of connected sets containing $x$ satisfies the hypothesis of [Proposition 3](#prop3){: data-lid="22cxz" }, so it makes sense to speak of the largest connected set containing $x$.

::: Definition 7
The *connected component* containing a point $x\in X$ is the largest connected subset of $X$ containing $x$. If the connected component containing $x$ is just $\{x\}$ for every point $x$ of $X$, we call $X$ *totally disconnected*.
:::

By definition, if $X$ is connected, then $X$ has a unique connected component. More generally, any $X$ can be written as the union of its connected components

$$X=\bigcup_{i\in I} U_i$$

By [Proposition 2](#prop2){: data-lid="9crha" }, each $U_i$ must be closed. If $I$ is finite, it follows that every $U_i$ is both open and closed. This argument does not apply when there are infinitely many connected components, but a clopen set in any topological space is always a union of connected components. Otherwise some connected component $C$ would meet both a clopen set $A$ and the complement of $A$, and then $C\cap A$ and $C\setminus A$ would be two open sets partitioning $C$.

Furthermore, we have the following.

::: Proposition 8
On a topological space $X$, define an equivalence relation $\sim$ by

$$x\sim y\iff \text{$x$ and $y$ lie in the same component}$$

Then $X/{\sim}$ is totally disconnected.
:::
::: Proof
Let $p:X \rightarrow X/{\sim}$ be the canonical projection. By the definition of the quotient space, a subset $S$ of $X/{\sim}$ is open if and only if $p^{-1}(S)$ is open in $X$. ([§Quotient Spaces, ⁋Definition 3](/en/math/topology/quotient_spaces#def3){: data-lid="i496s" }) Taking complements, we also see that a subset $S$ of $X/{\sim}$ is closed if and only if $p^{-1}(S)$ is closed in $X$.

It suffices to show that every connected component $C$ of $X/{\sim}$ is a singleton. First, we show that $p^{-1}(C)$ is connected. By [Proposition 2](#prop2){: data-lid="5na2j" }, connected components are always closed, so $C$ is closed in $X/{\sim}$, and by the observation above, $p^{-1}(C)$ is closed in $X$. Suppose, toward a contradiction, that $p^{-1}(C)$ is the union of two disjoint nonempty closed sets $Z_1,Z_2$. Since $p^{-1}(C)$ is closed in $X$, so are $Z_1,Z_2$. ([§Subspaces, ⁋Lemma 3](/en/math/topology/subspaces#lem3){: data-lid="1b669" }) For any $c\in C$, the set $p^{-1}(c)$ is a connected component of $X$, and $Z_1\cap p^{-1}(c)$ and $Z_2\cap p^{-1}(c)$ divide this connected set into two disjoint closed sets, so one of them must be empty. That is, each $p^{-1}(c)$ is entirely contained in exactly one of $Z_1$ and $Z_2$. Let $C_1$ be the set of all $c$ with $p^{-1}(c)\subseteq Z_1$, and $C_2$ the set of all $c$ with $p^{-1}(c)\subseteq Z_2$. Then $C_1,C_2$ are disjoint, $C=C_1\cup C_2$, and $p^{-1}(C_i)=Z_i$. By the observation in the first paragraph, $C_1,C_2$ are both nonempty closed sets in $X/{\sim}$, contradicting the connectedness of $C$.

Therefore $p^{-1}(C)$ is connected, and it is nonempty since $p$ is surjective. Choose a point $x\in p^{-1}(C)$ and let $K$ be the connected component of $x$. Since $p^{-1}(C)$ is a connected set containing $x$, we have $p^{-1}(C)\subseteq K$. Conversely, $p^{-1}(C)$ is a union of equivalence classes of $\sim$, and the equivalence class of $x$ is precisely $K$, so $K\subseteq p^{-1}(C)$. Hence $p^{-1}(C)=K$, and since $p$ is surjective, $C=p(p^{-1}(C))=p(K)$ is a single point.
:::

## Locally Connected Spaces

Connectedness, as studied so far, is a property of the space as a whole, but we are often interested in whether it also holds around each point.

::: Definition 9
A topological space $X$ is called *locally connected* at a point $x\in X$ if every neighborhood $U$ of $x$ contains a connected neighborhood of $x$. A space that is locally connected at every point is simply called a locally connected space.
:::

This condition can be characterized as follows.

::: Proposition 10
$X$ is locally connected if and only if every component of every open set in $X$ is open.
:::
::: Proof
First, suppose $X$ is locally connected. Let $U$ be an open set and $C$ a connected component of $U$, and choose $x\in C$. Since $U$ is a neighborhood of $x$, by assumption there exists a connected neighborhood $N$ of $x$ contained in $U$. Then $N$ is a connected subset of $U$ containing $x$, so $N\subseteq C$, and since $N$ is a neighborhood of $x$, so is $C$. Since $x$ was an arbitrary point of $C$, the set $C$ is open by [§Open Sets, ⁋Proposition 5](/en/math/topology/open_sets#prop5){: data-lid="vv7qq" }.

Conversely, suppose every component of every open set in $X$ is open. Given a point $x\in X$ and a neighborhood $U$ of $x$, by the definition of a neighborhood there exists an open neighborhood $V$ of $x$ such that $V\subseteq U$. Let $C$ be the connected component of $V$ containing $x$. By assumption $C$ is open, and hence $C$ is a connected neighborhood of $x$ contained in $U$. Therefore $X$ is locally connected.
:::

In particular, if $X$ is locally connected, then the connected components of $X$ itself are all open. Since the complement of each component is the union of the remaining ones, the connected components are in this case both open and closed. By contrast, the connected components of a general topological space are merely closed.

## Path-Connected Spaces

Connectedness was defined by a negative condition, namely that the space cannot be split into two pieces. We can also express the intuition that a space is in one piece in a positive way, by requiring that any two points of the space can be joined continuously within the space. Making this precise yields the following definition.

::: Definition 11
For a topological space $X$, a continuous function $\gamma:[0,1]\rightarrow X$ is called a *path* in $X$ from $\gamma(0)$ to $\gamma(1)$. A space $X$ is called *path-connected* if for any two points $x,y\in X$ there exists a path from $x$ to $y$.
:::

Just as in [Definition 1](#def1){: data-lid="0ffma" }, a subset $A\subseteq X$ is path-connected if $A$ with the subspace topology is path-connected, which means that any two points of $A$ can be joined by a path whose image is contained in $A$. For example, if a subset $A$ of $\mathbb{R}^n$ contains the entire line segment joining any two points $x,y\in A$, then $A$ is path-connected. Indeed, the parametrization $\gamma(t)=(1-t)x+ty$ of the segment is continuous because each component function $t\mapsto(1-t)x_i+ty_i$ is continuous ([§Product Spaces, ⁋Proposition 2](/en/math/topology/product_spaces#prop2){: data-lid="qwx7k" }), and it remains continuous when its codomain is restricted to $A$. ([§Subspaces, §§Subspaces and Continuous Functions](/en/math/topology/subspaces#subspaces-and-continuous-functions){: data-lid="i33oa" }) In particular, $\mathbb{R}^n$ itself is path-connected.

Path-connectedness and connectedness are related through the closed interval $[0,1]$, the domain of a path. We first show that closed intervals are connected. This relies on the completeness of the real numbers, that is, the fact that every nonempty subset of $\mathbb{R}$ that is bounded above has a supremum. ([\[Set Theory\] §Elements of Ordered Sets, ⁋Definition 6](/en/math/set_theory/elements_in_ordered_set#def6){: data-lid="oppw1" })

::: Lemma 12
For any real numbers $a\leq b$, the closed interval $[a,b]$ is a connected subset of $\mathbb{R}$.
:::
::: Proof
Suppose, toward a contradiction, that there exist two open sets $U,V$ of $\mathbb{R}$ such that

$$[a,b]=(U\cap[a,b])\cup(V\cap[a,b]),\qquad U\cap V\cap[a,b]=\emptyset$$

and both $U\cap[a,b]$ and $V\cap[a,b]$ are nonempty. Without loss of generality assume $b\in V$. The set $U\cap[a,b]$ is nonempty and $b$ is an upper bound, so by the completeness of the real numbers the supremum $s=\sup(U\cap[a,b])$ exists and satisfies $a\leq s\leq b$.

First suppose $s\in U$. Since $b\in V$ and $U\cap V\cap[a,b]=\emptyset$, we have $s\neq b$, i.e. $s<b$. As $U$ is open, for some $\epsilon>0$ the open interval $(s-\epsilon,s+\epsilon)$ is contained in $U$. Any $t$ with $s<t<\min(s+\epsilon,b)$ then satisfies $t\in U\cap[a,b]$, contradicting the fact that $s$ is an upper bound of $U\cap[a,b]$.

Now suppose $s\in V$. Similarly, for some $\epsilon>0$ we have $(s-\epsilon,s+\epsilon)\subseteq V$. Any $t\in U\cap[a,b]$ satisfies $t\leq s$, and since $U\cap V\cap[a,b]=\emptyset$, we cannot have $t\in(s-\epsilon,s]$, so $t\leq s-\epsilon$. Thus $s-\epsilon$ is also an upper bound of $U\cap[a,b]$, contradicting the fact that $s$ is the least upper bound.

Since $s\in[a,b]\subseteq U\cup V$, one of the two cases must occur, and both lead to a contradiction. Hence $[a,b]$ is connected.
:::

We can now show that, as the intuition above suggests, path-connectedness is a stronger condition than connectedness.

::: Proposition 13
A path-connected space is connected.
:::
::: Proof
Suppose, toward a contradiction, that a path-connected space $X$ is not connected, and write $X=U\cup V$ for two disjoint nonempty open sets $U,V$. Choose $x\in U$ and $y\in V$. By assumption there exists a path $\gamma:[0,1]\rightarrow X$ from $x$ to $y$. By [Lemma 12](#lem12){: data-lid="d6vff" } and [Proposition 4](#prop4){: data-lid="2lpi0" }, $\gamma([0,1])$ is connected. However, $U\cap\gamma([0,1])$ and $V\cap\gamma([0,1])$ are nonempty, since they contain $x$ and $y$ respectively. As $\gamma([0,1])\subseteq U\cup V$ and $U\cap V\cap\gamma([0,1])=\emptyset$, this contradicts the connectedness of $\gamma([0,1])$.
:::

In particular, $\mathbb{R}^n$ is connected. The converse of this proposition, however, does not hold. The following is the classic example of a space that is connected but not path-connected.

::: Example 14
Consider the two subsets of the plane $\mathbb{R}^2$

$$S=\{(x,\sin(1/x))\mid 0<x\leq 1\},\qquad T=S\cup(\{0\}\times[-1,1])$$

That is, $T$ is the curve $S$ together with the vertical line segment on which the oscillations of $S$ accumulate. We call $T$ the *topologist's sine curve*, and we show that it is connected but not path-connected.

First we show that $T$ is connected. The function $\phi:(0,1]\rightarrow\mathbb{R}^2$ defined by $\phi(x)=(x,\sin(1/x))$ is continuous, since both of its component functions are. ([§Product Spaces, ⁋Proposition 2](/en/math/topology/product_spaces#prop2){: data-lid="tq1f7" }) Moreover, $(0,1]=\bigcup_{n\geq 1}[1/n,1]$, where each $[1/n,1]$ is connected by [Lemma 12](#lem12){: data-lid="gensu" } and all of them contain $1$, so $(0,1]$ is connected by [Proposition 3](#prop3){: data-lid="o2wd0" }. Therefore $S=\phi((0,1])$ is also connected. ([Proposition 4](#prop4){: data-lid="115ke" })

Next we verify that $\{0\}\times[-1,1]\subseteq\cl(S)$. Given $y\in[-1,1]$, choose $\theta_0\in[\pi/2,5\pi/2]$ with $\sin\theta_0=y$. Then for each natural number $n$, the number $x_n=1/(\theta_0+2\pi n)$ belongs to $(0,1]$ and $\sin(1/x_n)=\sin\theta_0=y$, so $(x_n,y)\in S$. Any neighborhood of the point $(0,y)$ contains the open ball $\{z\in\mathbb{R}^2: \lVert z-(0,y)\rVert<\epsilon\}$ for some $\epsilon>0$. The distance between $(x_n,y)$ and $(0,y)$ is $x_n$, and $x_n<\epsilon$ for sufficiently large $n$, so this neighborhood must meet $S$. Therefore $(0,y)\in\cl(S)$. ([§Interior, Closure, and Boundary, ⁋Proposition 6](/en/math/topology/other_concepts#prop6){: data-lid="9eihp" }) Thus $S\subseteq T\subseteq\cl(S)$, and $T$ is connected by [Proposition 2](#prop2){: data-lid="742gw" }.

Now we show that $T$ is not path-connected. Suppose, toward a contradiction, that there exists a path $\gamma:[0,1]\rightarrow T$ with $\gamma(0)\in\{0\}\times[-1,1]$ and $\gamma(1)\in S$. Let $u=\pr_1\circ\gamma$ and $v=\pr_2\circ\gamma$ be the two component functions of $\gamma$, which are continuous as compositions of continuous functions. The points of $T$ with positive first coordinate are precisely the points of $S$, so $v(t)=\sin(1/u(t))$ whenever $u(t)>0$.

The set $P=\{t\in[0,1]\mid u(t)>0\}$ is nonempty, since it contains $1$, and $0$ is a lower bound, so by the completeness of the real numbers the infimum $t_0=\inf P$ exists. We first verify that $u(t_0)=0$. If $t_0=0$, this is immediate because the first coordinate of $\gamma(0)$ is $0$. Suppose $t_0>0$. If $u(t_0)>0$, then by the continuity of $u$ the preimage $u^{-1}((0,\infty))$ contains an open neighborhood of $t_0$, so $u(t)>0$ for some $t$ smaller than $t_0$, contradicting the fact that $t_0$ is a lower bound of $P$. Therefore $u(t_0)=0$ and $\gamma(t_0)\in\{0\}\times[-1,1]$.

Let $B=\{z\in\mathbb{R}^2:\lVert z-\gamma(t_0)\rVert<1/2\}$ be the open ball of radius $1/2$. Since $\gamma$ is continuous at $t_0$, the preimage $\gamma^{-1}(B\cap T)$ contains an open neighborhood of $t_0$, and thus there exists $\delta>0$ such that $t\in[t_0,t_0+\delta)$ implies $\lVert\gamma(t)-\gamma(t_0)\rVert<1/2$. Since $t_0$ is the infimum of $P$, there exists an element $t_1$ of $P$ in $[t_0,t_0+\delta)$, and since $u(t_0)=0$, we have $t_0<t_1$. Write $a=u(t_1)>0$. By [Lemma 12](#lem12){: data-lid="kb5tn" } and [Proposition 4](#prop4){: data-lid="yx8e0" }, $u([t_0,t_1])$ is connected. If some real number $c$ with $0<c<a$ did not belong to $u([t_0,t_1])$, then the two open sets $(-\infty,c)$ and $(c,\infty)$ would partition $u([t_0,t_1])$ into two parts containing $u(t_0)=0$ and $u(t_1)=a$ respectively, both therefore nonempty, a contradiction. Hence $[0,a]\subseteq u([t_0,t_1])$.

{% diagram Math/Topology/Connected_Spaces-1.svg width="12.96em" alt="The topologist's sine curve and the ball B of radius 1/2" %}

Now choose a natural number $k$ large enough that $2/((4k+1)\pi)$ and $2/((4k-1)\pi)$ both lie in $(0,a]$. Then there exist $t',t''\in[t_0,t_1]$ such that $u(t')=2/((4k+1)\pi)$ and $u(t'')=2/((4k-1)\pi)$. Since their first coordinates are positive, $\gamma(t')$ and $\gamma(t'')$ are points of $S$, and their second coordinates are respectively

$$v(t')=\sin((4k+1)\pi/2)=1,\qquad v(t'')=\sin((4k-1)\pi/2)=-1$$

However, since $t',t''\in[t_0,t_0+\delta)$, by the triangle inequality

$$\lVert\gamma(t')-\gamma(t'')\rVert\leq\lVert\gamma(t')-\gamma(t_0)\rVert+\lVert\gamma(t_0)-\gamma(t'')\rVert<1$$

whereas the difference of the second coordinates alone gives $\lVert\gamma(t')-\gamma(t'')\rVert\geq 2$. This is a contradiction, so $T$ is connected but not path-connected.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
