---
title: "Monoid Objects"
description: "A monoid object is an object of a monoidal category equipped with multiplication and unit morphisms. This notion gives a unified categorical treatment of algebraic structures ranging from ordinary monoids to topological monoids, associative algebras, and differential graded algebras."
excerpt: "Monoid objects in a monoidal category, with examples"

categories: [Math / Category Theory]
permalink: /en/math/category_theory/monoid_objects
sidebar: 
    nav: "category_theory-en"

date: 2024-06-14
weight: 7
translated_at: 2026-08-19T17:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-03T11:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Monoid Objects

We can now define monoid objects.

::: Definition 1
A *monoid object* in a monoidal category $(\mathcal{A},\otimes, I)$ consists of the following data:
- an object $M$,
- a *multiplication* $\mu:M\otimes M \rightarrow M$,
- a *unit* $\eta:I \rightarrow M$.

These data satisfy the following conditions.

- (Associativity)[^1]
{% diagram Math/Category_Theory/Monoid_Objects-1.svg width="29.48em" alt="associativity" %}
- (Unit)
{% diagram Math/Category_Theory/Monoid_Objects-2.svg width="17.14em" alt="unit" %}
:::

In any monoidal category $(\mathcal{A},\otimes, I)$, the object $I$ is a monoid object. Moreover, if $M$ is a monoid object in a symmetric monoidal category, one easily verifies that $M\otimes M$ is also a monoid object.

::: Example 2
The following are all examples of monoid objects.

- A monoid object in the cartesian monoidal category $\Set$ is a monoid in the usual sense.
- A monoid object in $\Top$ is a *topological monoid*.
- For any commutative ring $A$, a monoid object in $(\lMod{A},\otimes_A, A)$ is an associative unital $A$-algebra.
- For any commutative ring $A$, a monoid object in $(\Ch(A),\otimes_A, A)$ is a differential graded $A$-algebra. Here the unit $A$ is the chain complex with $A$ in degree $0$ and $0$ in all other degrees.
:::

These examples deserve an explanation in the algebraic language we already know, rather than from the categorical point of view.

In the first example, a monoid object $(M,\mu,\eta)$ in $\Set$ can be regarded as an ordinary monoid in the following sense. The underlying set of the monoid $M$ is $M$, and the multiplication $\mu:M\times M \rightarrow M$ defines the operation on $M$. Since a terminal object in $\Set$ is a singleton, the image of the unit $\eta$ in $M$ is a single element of $M$, which can be regarded as the unit of the monoid. The second example can be explained similarly.

For the third example, it is best to look first at the symmetric monoidal structure on $\lMod{A}$. Unlike in a cartesian monoidal category, the monoidal product in $\lMod{A}$ is not the categorical product but the tensor product, and accordingly the unit object is not a terminal object but $A$. As for the unitors, for each $A$-module $M$, $\lambda_M$ is the isomorphism determined by

$$\lambda_M: A\otimes M \rightarrow M;\quad a\otimes m\mapsto am$$

and similarly, $\rho_M$ is the unique $A$-linear map determined by $m\otimes a\mapsto am$.

Every object of $\lMod{A}$ already has an addition. A monoid object $(M,\mu,\eta)$ in $\lMod{A}$ can be understood as equipping $M$ with a multiplication compatible with this addition, and in this way $M$ becomes an $A$-algebra. The compatibility of the addition and the multiplication, that is, properties such as the distributive laws, follows from the one-to-one correspondence between $A$-linear maps $M\otimes M \rightarrow M$ and $A$-bilinear maps from $M\times M$ to $M$.

What remains is an identity element for this multiplication, and this is provided by $\eta:A \rightarrow M$. In view of the left $A$-module structure on $A$, specifying $\eta$ is equivalent to specifying $\eta(1)$, and this element $\eta(1)\in M$ is the identity element for the new multiplication. Indeed, we have

$$\mu(\eta(1)\otimes m)=\mu((\eta\otimes\id_M)(1\otimes m))=\lambda_M(1\otimes m)=m$$

and similarly, using the right unitor, one can show that $\mu(m\otimes\eta(1))=m$.

For any monoidal category $\mathcal{A}$, one can also define morphisms between monoid objects in it, and hence consider the category of monoid objects. We will not pursue this direction, however.

## Group Objects

We can define group objects in a similar way. As with monoid objects, this requires expressing each property of a group as a diagram. A group $(G, \mu, e,(-)^{-1})$ satisfies precisely the following conditions.

- $(G,\mu,e)$ is a monoid.
- For all $g\in G$, the map $(-)^{-1}:G \rightarrow G$ satisfies the following equation:

  $$\mu(g^{-1},g)=\mu(g,g^{-1})=e$$

There is a problem, however, in translating this into the language of monoidal categories. Written as a diagram, the second condition should be

{% diagram Math/Category_Theory/Monoid_Objects-3.svg width="9.80em" alt="group_axiom" %}

Here $e_G$ is the group homomorphism sending every element of $G$ to the identity element of $G$, and $((-)^{-1},\id_G)$ is the morphism jointly determined by the two maps $(-)^{-1}:G \rightarrow G$ and $\id_G:G \rightarrow G$, that is, the map sending an element $g$ to $(g^{-1},g)$. One could of course add both of these to the data and call the result a group object, but this would not be a good solution. For example, the unit $\eta:I \rightarrow G$ (of the monoid object) and the newly introduced morphism $e_G$ would then be completely unrelated.

If, however, the original category is not just a monoidal category but a cartesian monoidal category, all these problems are resolved cleanly. First, $e_G$ is given by the composition

$$G\overset{\epsilon_G}{\rightarrow}\{e\}\overset{\eta}{\rightarrow}G$$

where $\epsilon_G$ is the unique morphism from $G$ to the terminal object $\{e\}$, and $\eta$ is the unit of $G$ as a monoid object. Furthermore, since the monoidal product in a cartesian monoidal category is the categorical product, the morphism $((-)^{-1},\id_G)$ is well-defined by the following diagram.

{% diagram Math/Category_Theory/Monoid_Objects-4.svg width="12.04em" alt="inverse_morphism" %}

::: Definition 3
A *group object* in a cartesian monoidal category $(\mathcal{A},\times, I)$ consists of the following data:
- an object $G$,
- a *multiplication* $\mu:G\times G \rightarrow G$,
- a *unit* $\eta:I \rightarrow G$,
- an *inverse* $\iota:G \rightarrow G$.

Writing $e_G$ for the composite $G\rightarrow I\overset{\eta}{\rightarrow}G$, we require these data to satisfy the following conditions.

- (Associativity) The following diagram
  {% diagram Math/Category_Theory/Monoid_Objects-5.svg width="12.24em" alt="associative_group_law" %}
  commutes.
- (Unit element) The following diagram
  {% diagram Math/Category_Theory/Monoid_Objects-6.svg width="11.92em" alt="identity_element" %}
  commutes. 
- (Inverse element) The following diagram
  {% diagram Math/Category_Theory/Monoid_Objects-7.svg width="11.19em" alt="inverse_element" %}
  commutes.
:::

Since [Definition 3](#def3){: data-lid="8hyeh" } starts from a cartesian monoidal category, the universal property of the categorical product allows us to omit the associator and unitors from the diagrams above. If we write them all out, the first two diagrams are precisely the conditions for a monoid object, and only the last condition is new.

::: Example 4
The following are all group objects.

- A group object in $\Set$ is a group.
- A group object in $\Top$ is a topological group.
- A group object in $\Man^\infty$ is a Lie group.
- A group object in $\Var$ is an algebraic group.
- A group object in $\Sch$ is a group scheme.
- A group object in $\Grp$ is an abelian group.
:::

Only the last example may seem less obvious. It follows from the condition that the multiplication $\mu:G\times G \rightarrow G$ must be a group homomorphism. Since the terminal object of $\Grp$ is the trivial group, the image of the unit $\eta$ is the identity element $e$ of $G$, and by the second condition of [Definition 3](#def3){: data-lid="zzp4i" }, $e$ is also the identity element for $\mu$. Since the operation on $G\times G$ is defined componentwise, $\mu$ being a group homomorphism means that $\mu(xz,yw)=\mu(x,y)\mu(z,w)$ for all $x,y,z,w\in G$, which is precisely the interchange law between $\mu$ and the original product of $G$. Since the two operations have the same identity element and satisfy the interchange law, the Eckmann–Hilton argument shows that $\mu$ coincides with the original product and that this product is commutative.

## Hopf monoid

What we needed to formulate [Definition 3](#def3){: data-lid="n0xkl" } above was precisely the diagonal map $\Delta: G \rightarrow G\otimes G$, the augmentation map $G \rightarrow I$, and the inverse map $\iota: G \rightarrow G$. Separating these ingredients leads first to the following definition.

::: Definition 5
Let $(\mathcal{A},\otimes,I)$ be a monoidal category. An object $M$ of $\mathcal{A}$ is a *comonoid* if it is a monoid object in $\mathcal{A}^\op$.
:::

Explicitly, a comonoid carries a *comultiplication* $\Delta: M \rightarrow M\otimes M$ and a *counit* $\epsilon:M \rightarrow I$, which satisfy the duals of the two conditions in [Definition 1](#def1){: data-lid="egwxw" }.

::: Definition 6
Let $(\mathcal{A},\otimes,I)$ be a symmetric monoidal category. Then $(M,\mu,\eta,\Delta,\epsilon)$ is a *bimonoid* if the following hold.

- $(M,\mu,\eta)$ is a monoid object.
- $(M,\Delta,\epsilon)$ is a comonoid.
- The comultiplication and the counit are both monoid morphisms.
:::

Symmetry plays an essential role in giving $M\otimes M$ a monoid structure for a monoid object $M$, so bimonoids are generally defined only in symmetric monoidal categories. We now define Hopf monoids as follows.

::: Definition 7
In a symmetric monoidal category $(\mathcal{A},\otimes,I)$, a tuple $(H,\mu,\eta,\Delta,\epsilon,\iota)$ is a *Hopf monoid* if $(H,\mu,\eta,\Delta,\epsilon)$ is a bimonoid and $\iota$ satisfies the same condition as in the last diagram of [Definition 3](#def3){: data-lid="13tfg" }.
:::

To write the condition on $\iota$ explicitly, we need to express the whole diagram in [Definition 3](#def3){: data-lid="m2rzb" } in terms of the data of a Hopf monoid. For instance, one of the triangles expands to the diagram

{% diagram Math/Category_Theory/Monoid_Objects-8.svg width="14.50em" alt="Hopf_inverse" %}

and similarly, using $\iota\otimes\id_H$, one obtains the other triangle.

::: Example 8
The following are all examples of Hopf monoids.

- Any monoid object in a cartesian monoidal category has a natural bimonoid structure, and hence every group object in a cartesian monoidal category is a Hopf monoid.
- A Hopf monoid in $\Vect$ is a Hopf algebra.
:::

---

**References**

**[nLab]** nLab. *Monoidal category*. ([Link](https://ncatlab.org/nlab/show/monoidal+category))  
**[Rie]** Emily Riehl. *Category Theory in Context*. Dover Publications, 2016.

---

[^1]: In the associativity diagram for a monoid that served as motivation in the previous post, we identified $(M\times M)\times M$ with $M\times(M\times M)$, so the diagram was a square. Here $(M\otimes M)\otimes M$ and $M\otimes(M\otimes M)$ are different objects, so the diagram is a pentagon.
