---
title: "Geometric invariant theory"
description: "Reductive group의 action에 대한 affine quotient와 projective GIT quotient를 임의의 표수에서 구성하고, semistable point와 stable point를 one-parameter subgroup의 weight로 판정하는 Hilbert–Mumford criterion을 증명한다. Binary form과 plane cubic에서 이를 계산한다."
excerpt: "Affine quotient와 projective GIT quotient, Hilbert–Mumford criterion, binary form과 plane cubic"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/geometric_invariant_theory
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 13

published: false
---

곡선을 projective space에 넣어 parametrize하면 같은 곡선이 좌표의 선택만큼 여러 번 나타나므로, moduli space를 얻으려면 이 parameter space를 $\SL(n;\mathbb{K})$의 action으로 나누어야 한다. 그런데 orbit들의 집합에는 일반적으로 scheme 구조가 없다. Orbit이 닫혀 있지 않으면 그 boundary의 점과 orbit을 함수로 구별할 수 없기 때문이다. Mumford의 geometric invariant theory는 invariant section으로 볼 수 있는 점만 남기면 projective quotient가 존재함을 보이고, 어떤 점이 남는지를 one-parameter subgroup만으로 판정한다. 이번 글에서는 이 두 결과를 임의의 표수에서 증명하고, binary form과 plane cubic에 적용한다. 

$\mathbb{K}$는 임의의 표수의 algebraically closed field이고, scheme은 모두 $\mathbb{K}$ 위에서 separated이고 finite type이다. $G$는 affine algebraic group이며 ([\[대수다양체\] §대수적 군, ⁋정의 9](/ko/math/algebraic_varieties/algebraic_groups#def9){: data-lid="4me9h" }), 점이라 하면 $\mathbb{K}$-point를 뜻한다. 벡터공간 $V$에 대하여 $\mathbb{P}(V)$는 $V$의 $1$차원 부분공간들의 공간이다. Categorical quotient와 geometric quotient는 [\[토릭 기하학\] §Cox 구성과 GIT quotient, ⁋정의 1](/ko/math/toric_geometry/cox_construction#def1){: data-lid="28a1h" }과 [⁋정의 2](/ko/math/toric_geometry/cox_construction#def2){: data-lid="ag29x" }의 뜻으로 쓴다. 

## Affine quotient

$G$가 유한차원이 아닐 수도 있는 벡터공간 $M$에 작용할 때, $M$의 임의의 유한차원 부분공간이 유한차원 $G$-invariant 부분공간에 포함되고 그 위의 action이 representation이면 $M$을 $G$-module이라 부르자. $G$가 affine scheme $X=\Spec A$에 작용하면 $(g\cdot f)(x)=f(g^{-1}x)$를 통해 $A$는 $G$-module이 된다. ([\[대수다양체\] §대수적 군, ⁋명제 15](/ko/math/algebraic_varieties/algebraic_groups#prop15){: data-lid="mr488" }) Quotient의 후보는 $\Spec A^G$인데, 이것이 orbit을 제대로 분류하려면 서로 만나지 않는 invariant 닫힌집합들을 구별할 만큼 $A^G$에 함수가 많아야 한다. 이를 보장하는 것이 $G$에 대한 다음 조건이다. 

::: 정의 1
Affine algebraic group $G$에 대하여 다음을 정의한다. 

1. 임의의 유한차원 representation $V$와 $0\neq v\in V^G$에 대하여 $\ell(v)\neq 0$인 $\ell\in(V^\vee)^G$가 존재하면 $G$를 *linearly reductive*라 부른다. 
2. 임의의 유한차원 representation $V$와 $0\neq v\in V^G$에 대하여 $F(v)\neq 0$인 $F\in(\Sym^dV^\vee)^G$가 어떤 $d>0$에 대하여 존재하면 $G$를 *geometrically reductive*라 부른다. 
:::

첫째 조건은 모든 representation이 irreducible representation들의 direct sum으로 분해된다는 것과 동치이다. Torus는 임의의 표수에서 linearly reductive이다. $V$를 weight space들로 분해하면 $V^G$는 weight $0$인 성분이고, 그 위로의 projection이 $G$-equivariant이기 때문이다. 

연결된 normal unipotent closed subgroup이 trivial뿐인 group을 *reductive*라 부르며, $\GL(n;\mathbb{K})$와 $\SL(n;\mathbb{K})$, 그리고 torus가 그러하다. 표수 $0$에서는 reductive group이 linearly reductive라는 것이 Weyl의 정리이다. 그러나 표수 $p>0$에서 linearly reductive인 $G$는 identity component $G^\circ$가 torus이고 $[G:G^\circ]$가 $p$와 서로소인 것뿐이므로 (Nagata), $\SL(n;\mathbb{K})$를 다루려면 둘째 조건이 필요하다. 

::: 예시 2
$\mathbb{K}$의 표수가 $p>0$이고 $G=\SL(p;\mathbb{K})$가 $V=\Mat_p(\mathbb{K})$에 conjugation으로 작용한다 하자. $V$는 trace form $(A,B)\mapsto\tr(AB)$를 통해 $V^\vee$와 isomorphic하고, $\SL(p;\mathbb{K})$와 commute하는 matrix는 scalar matrix뿐이므로 $(V^\vee)^G$는 $\tr$이 생성하는 $1$차원 공간이다. Identity matrix $I\in V^G$에 대하여 $\tr(I)=p=0$이므로 $G$는 linearly reductive가 아니다. 반면 $p$차 invariant인 $\det$은 $\det(I)=1$을 만족한다. 
:::

이 글에서는 다음 두 정리를 증명 없이 받아들인다. 첫째는 reductive group이 임의의 표수에서 geometrically reductive라는 Haboush의 정리이다. 둘째는 geometrically reductive group $G$가 finitely generated $\mathbb{K}$-algebra $A$에 $\Spec A$ 위의 action을 통해 작용하면 $A^G$도 finitely generated라는 Nagata의 정리이다. 표수가 $p$일 때 이들에 기대는 것은 이 두 문장과 아래의 보조정리를 통해서만이다. 앞으로 $G$는 reductive라 가정한다. 

::: 보조정리 3
$\psi:M\rightarrow N$을 $G$-module들 사이의 $G$-equivariant 선형사상이라 하고, $0\neq n\in N^G$가 $\psi$의 image에 속한다 하자. 그럼 어떤 $d>0$와 $F\in(\Sym^dM)^G$가 존재하여 $\Sym^d\psi(F)=n^d$이다. 
:::
::: 증명
$\psi(m)=n$인 $m$을 택하고 $W$를 $\{gm\mid g\in G\}$가 생성하는 유한차원 부분공간, $W'=W\cap\ker\psi$라 하자. $\psi(gm-m)=gn-n=0$이므로 $W=\mathbb{K}m\oplus W'$이고, $W'$은 $G$-invariant이다. $\ell(m)=1$과 $\ell\vert_{W'}=0$으로 정해지는 $\ell\in W^\vee$는 $\ell(gm)=1$을 만족하므로 $G$-invariant이다. $W^\vee$와 $\ell$에 [정의 1](#def1){: data-lid="oke49" }의 둘째 조건을 적용하면 $F(\ell)=1$인 $F\in(\Sym^dW)^G$를 얻는다. $F=cm^d+F'$, $F'\in W'\cdot\Sym^{d-1}W$로 쓰면 $F(\ell)=c$이므로 $c=1$이고, $\Sym^d\psi$는 $F'$을 $0$으로 보내므로 $\Sym^d\psi(F)=\psi(m)^d=n^d$이다. 
:::

$\psi$가 $\mathbb{K}$-algebra homomorphism $A\rightarrow B$이면 $F$의 $A$에서의 곱을 생각하여, $b\in B^G$가 $\psi$의 image에 속할 때 어떤 $b^d$가 $A^G$의 image에 속함을 얻는다. 

::: 정리 4
$G$가 affine scheme $X=\Spec A$에 작용한다 하고, $\varphi:X\rightarrow Y=\Spec A^G$를 inclusion $A^G\hookrightarrow A$가 정의하는 morphism이라 하자. 다음이 성립한다. 

1. $Y$는 finite type이고 $\varphi$는 전사이며, $\mathcal{O}_Y=(\varphi_\ast\mathcal{O}_X)^G$이다. 
2. $Z\subseteq X$가 $G$-invariant 닫힌집합이면 $\varphi(Z)$는 닫힌집합이다. $Z_1,Z_2\subseteq X$가 서로 만나지 않는 $G$-invariant 닫힌집합이면 $\varphi(Z_1)\cap\varphi(Z_2)=\emptyset$이다. 
3. 두 점 $x,x'\in X$에 대하여 $\varphi(x)=\varphi(x')$인 것과 $\overline{Gx}\cap\overline{Gx'}\neq\emptyset$인 것은 동치이고, $Y$의 각 점 위의 fiber는 closed orbit을 정확히 하나 포함한다. 
4. $\varphi$는 $X$의 categorical quotient이다. 
:::
::: 증명
1. $Y$가 finite type인 것은 Nagata의 정리이다. $f\in A^G$이고 $a/f^k\in(A_f)^G$이면 $\{ga-a\}$들이 유한차원 부분공간에 속하므로 하나의 $l$에 대하여 $f^l(ga-a)=0$이 모든 $g$에 대하여 성립하고, $f^la\in A^G$이다. 따라서 $(A_f)^G=(A^G)_f$이고 이것이 마지막 주장이다. 
   
   전사인 것을 보이자. $\mathfrak{m}=(f_1,\ldots,f_s)$를 $A^G$의 maximal ideal이라 하고 $\mathfrak{m}A=A$라 가정하자. $\psi:A^{\oplus s}\rightarrow A$를 $\psi(a_1,\ldots,a_s)=\sum f_ia_i$로 정의하면 이는 $G$-equivariant이고 $1$이 image에 속하므로, [보조정리 3](#lem3){: data-lid="6m21e" }에 의하여 $\Sym^d\psi(F)=1$인 $F\in(\Sym^dA^{\oplus s})^G$가 존재한다. $(a_i)\mapsto\sum a_iT_i$가 정의하는 $G$-equivariant algebra homomorphism $\Sym A^{\oplus s}\rightarrow A[T_1,\ldots,T_s]$에 의한 $F$의 image를 $P$라 하면, $P$는 계수가 $A^G$에 속하는 $d$차 homogeneous polynomial이고 $P(f_1,\ldots,f_s)=\Sym^d\psi(F)=1$이다. 그럼 $1\in\mathfrak{m}$이 되어 모순이다. 따라서 $\mathfrak{m}A\neq A$이고, $\varphi$의 image는 $Y$의 모든 closed point를 포함한다. Image는 constructible이므로 ([\[스킴\] §평탄사상, ⁋정리 13](/ko/math/scheme_theory/flat_morphisms#thm13){: data-lid="uuvfe" }) $\varphi$는 전사이다. 
2. 둘째 주장부터 보인다. $Z_1,Z_2$의 radical ideal을 $I_1,I_2$라 하면 $I_1+I_2=A$이므로 $A\rightarrow A/I_1\times A/I_2$는 전사이다. $(0,1)$은 $G$-invariant이고 그 거듭제곱은 자기 자신이므로, [보조정리 3](#lem3){: data-lid="ez43s" } 직후의 관찰에 의하여 $Z_1$에서 $0$이고 $Z_2$에서 $1$인 $a\in A^G$가 존재한다. 따라서 두 image는 만나지 않는다. 이제 closed point $y\in\overline{\varphi(Z)}$가 $\varphi(Z)$에 속하지 않는다 하면 $Z$와 $\varphi^{-1}(y)$는 만나지 않는 $G$-invariant 닫힌집합이고 $\varphi^{-1}(y)\neq\emptyset$이므로, $Z$에서 $0$이고 $\varphi^{-1}(y)$에서 $1$인 $a\in A^G$가 존재한다. 그럼 $\varphi(Z)\subseteq V(a)$이고 $y\not\in V(a)$이므로 모순이다. $\varphi(Z)$는 constructible이고 그 closure의 closed point를 모두 포함하므로 닫힌집합이다. 
3. $\varphi$는 $\overline{Gx}$에서 상수이므로 두 closure가 만나면 $\varphi(x)=\varphi(x')$이고, 만나지 않으면 둘째 결과에 의하여 $\varphi(x)\neq\varphi(x')$이다. Fiber는 $G$-invariant 닫힌집합이므로 closed orbit을 포함하고 ([\[대수다양체\] §대수적 군, ⁋명제 22](/ko/math/algebraic_varieties/algebraic_groups#prop22){: data-lid="8mhsn" }), 서로 다른 두 closed orbit은 만나지 않으므로 하나뿐이다. 
4. $\psi:X\rightarrow Z$를 $G$-orbit에서 상수인 morphism, 즉 action과 projection $G\times X\rightrightarrows X$에 합성한 것이 같은 morphism이라 하자. $Z$의 affine open cover $\{V_i\}$를 택하고 $Z_i=X\setminus\psi^{-1}(V_i)$라 하면 $Z_i$는 $G$-invariant 닫힌집합이고 $\bigcap Z_i=\emptyset$이다. $U_i=Y\setminus\varphi(Z_i)$는 열린집합이고 $\varphi^{-1}(U_i)\subseteq\psi^{-1}(V_i)$이다. 만일 closed point $y$가 모든 $\varphi(Z_i)$에 속하면, $Z_i\cap\varphi^{-1}(y)$는 공집합이 아닌 $G$-invariant 닫힌집합이므로 $\varphi^{-1}(y)$의 유일한 closed orbit을 포함하고, 이 orbit은 $\bigcap Z_i$에 속하게 되어 모순이다. 따라서 $U_i$들은 $Y$를 덮는다. $Y_f\subseteq U_i$인 $f\in A^G$에 대하여 $\mathcal{O}(V_i)\rightarrow\mathcal{O}(X_f)$의 image는 $\mathcal{O}(X_f)^G=\mathcal{O}(Y_f)$에 속하므로, $\psi\vert_{X_f}$는 유일한 morphism $Y_f\rightarrow V_i$를 거친다. 유일성에 의하여 이들은 $Y\rightarrow Z$로 붙는다. 
:::

셋째 결과에서 인용한 명제는 connected group에 대한 것이지만, $G$-orbit은 유한 개의 $G^\circ$-orbit의 합집합이므로 orbit이 그 closure의 열린집합이고 boundary의 orbit들이 더 작은 차원을 갖는다는 것은 일반적인 $G$에 대해서도 성립한다. $\mathbb{C}$ 위에서 complete reducibility를 써서 같은 결과를 얻은 것이 [\[토릭 기하학\] §Cox 구성과 GIT quotient, ⁋명제 3](/ko/math/toric_geometry/cox_construction#prop3){: data-lid="ytzm7" }이다. $\Spec A^G$를 $X/\mkern-6mu/G$로 적는다. 

## Projective GIT quotient

Projective scheme $X$에는 상수가 아닌 함수가 없으므로 line bundle의 section을 함수 대신 사용한다. 그러려면 $G$가 section에도 작용해야 한다. 

::: 정의 5
$G$가 scheme $X$에 작용하고 $L$이 $X$ 위의 line bundle이라 하자. $L$의 *$G$-linearization*은 $L$의 total space 위의 $G$-action으로, projection $L\rightarrow X$가 $G$-equivariant이고 각각의 $L_x\rightarrow L_{gx}$가 선형인 것이다. 
:::

$L$에 linearization이 주어지면 $L^n$에도 linearization이 유도되고, $G$는 $(g\cdot s)(x)=g\cdot s(g^{-1}x)$를 통해 $H^0(X,L^n)$에 작용한다. $V$가 $G$의 representation이면 $\mathbb{P}(V)$의 $\mathcal{O}(-1)$은 $V\times\mathbb{P}(V)$의 invariant subbundle이므로 $\mathcal{O}(1)$은 linearization을 갖고, $H^0(\mathbb{P}(V),\mathcal{O}(n))=\Sym^nV^\vee$이다. 역으로 $L$이 very ample이고 linearize되어 있으면 $X\hookrightarrow\mathbb{P}(H^0(X,L)^\vee)$는 $G$-equivariant이다. 

::: 예시 6
$\PGL(2;\mathbb{K})$는 $\mathbb{P}^1$에 작용하지만 $\mathcal{O}(1)$에는 linearization이 없다. 만일 있다면 $H^0(\mathbb{P}^1,\mathcal{O}(1))^\vee\cong\mathbb{K}^2$ 위의 action이 projection $\GL(2;\mathbb{K})\rightarrow\PGL(2;\mathbb{K})$의 section인 homomorphism $\sigma$를 준다. $\sigma$는 $\diag(t,1)$의 class를 어떤 정수 $k$에 대한 $\diag(t^{k+1},t^k)$로 보낸다. $\diag(t,1)$의 class는 두 좌표를 바꾸는 원소에 의하여 $\diag(1,t)$, 즉 $\diag(t^{-1},1)$의 class와 conjugate이므로 집합으로서

$$\{t^{k+1},t^k\}=\{t^{-k-1},t^{-k}\}$$

이어야 한다. 그럼 $k+1=-k$이어야 하므로 모순이다. 반면 $\mathcal{O}(2)$는 $\mathbb{P}^1$의 tangent bundle과 isomorphic하므로 $\PGL(2;\mathbb{K})$-linearization을 갖는다. $\SL(2;\mathbb{K})$에 대해서는 $\mathcal{O}(1)$도 linearize된다. 
:::

이제 $X$를 $G$가 작용하는 projective scheme, $L$을 $G$-linearization이 주어진 ample line bundle이라 하자. $n>0$일 때 $s\in H^0(X,L^n)$이 $0$이 아닌 점들의 열린집합을 $X_s$라 적으면 이는 affine이다. 

::: 정의 7
점 $x\in X$에 대하여 다음을 정의한다. 

1. $s(x)\neq 0$인 $s\in H^0(X,L^n)^G$가 어떤 $n>0$에 대하여 존재하면 $x$를 *semistable*이라 하고, 이러한 점들의 열린집합을 $X^\mathrm{ss}$로 적는다. 
2. $x$가 semistable이고 orbit $Gx$가 $X^\mathrm{ss}$에서 닫혀 있으며 stabilizer $G_x$가 유한하면 $x$를 *stable*이라 하고, 이러한 점들의 집합을 $X^\mathrm{s}$로 적는다. 
3. Semistable이 아닌 점을 *unstable*이라 부른다. 
:::

Stabilizer가 유한하다는 조건을 빼고 stable이라 부르고 이를 넣은 것을 properly stable이라 부르는 문헌도 있다. $X^\mathrm{ss}$와 $X^\mathrm{s}$는 $L$과 linearization에 의존하지만, $L$을 $L^n$으로 바꾸어도 달라지지 않는다. 

::: 정리 8
$R=\bigoplus_{n\geq 0}H^0(X,L^n)^G$는 finitely generated이고, projective scheme $Y=\Proj R$과 $G$-orbit에서 상수인 morphism $\varphi:X^\mathrm{ss}\rightarrow Y$가 존재하여 다음을 만족한다. 

1. 양의 차수의 homogeneous element $s\in R$에 대하여 $\varphi^{-1}(Y_s)=X_s$이고, $X_s\rightarrow Y_s$는 [정리 4](#thm4){: data-lid="p3aa9" }의 affine quotient이다. $\varphi$는 $X^\mathrm{ss}$의 categorical quotient이고, $\varphi(x)=\varphi(x')$인 것과 $Gx$와 $Gx'$의 $X^\mathrm{ss}$에서의 closure가 만나는 것은 동치이다. 
2. $X^\mathrm{s}=\varphi^{-1}(Y^\mathrm{s})$인 열린집합 $Y^\mathrm{s}\subseteq Y$가 존재하고, $X^\mathrm{s}\rightarrow Y^\mathrm{s}$는 geometric quotient이다. 
:::
::: 증명
$S=\bigoplus_{n\geq 0}H^0(X,L^n)$은 $L$이 ample이므로 finitely generated $\mathbb{K}$-algebra이고, 따라서 $R=S^G$도 그러하다. $R_0$은 유한차원 $\mathbb{K}$-algebra이므로 $\Proj R$은 projective이다. 

1. $X_s=\Spec S_{(s)}$이고 $Y_s=\Spec R_{(s)}$이다. ([\[스킴\] §사영공간과 Proj 구성, ⁋보조정리 8](/ko/math/scheme_theory/projective_schemes#lem8){: data-lid="fnz66" }) [정리 4](#thm4){: data-lid="24z9v" }의 첫째 결과의 증명과 같이 $(S_{(s)})^G=R_{(s)}$이므로 $X_s\rightarrow Y_s$는 affine quotient이다. $X_s$들은 $X^\mathrm{ss}$를 덮고 $Y_s$들은 $Y$를 덮으며, $X_s\cap X_{s'}=X_{ss'}$ 위에서 두 morphism은 같으므로 이들은 $\varphi$로 붙고 $\varphi^{-1}(Y_s)=X_s$이다. 두 점이 같은 image를 가지면 하나의 $X_s$에 속하므로 orbit closure에 대한 주장은 [정리 4](#thm4){: data-lid="0etim" }의 셋째 결과에서 나온다. $G$-invariant 닫힌집합의 image가 닫혀 있다는 것과 각 fiber가 유일한 closed orbit을 갖는다는 것은 $Y$ 위에서 local한 성질이므로, categorical quotient인 것은 [정리 4](#thm4){: data-lid="yneu6" }의 넷째 결과와 같은 논증으로 얻는다. 
2. $\Sigma=\{(g,x)\in G\times X^\mathrm{ss}\mid gx=x\}$라 하자. $\Sigma\rightarrow X^\mathrm{ss}$의 $x$ 위의 fiber는 $G_x$이고, fiber의 한 점에서의 local dimension은 $\Sigma$ 위에서 upper semicontinuous이다. 이를 $x\mapsto(e,x)$로 당기면 $\mathcal{Z}=\{x\in X^\mathrm{ss}\mid\dim G_x>0\}$이 닫힌집합임을 안다. $\mathcal{Z}$는 $G$-invariant이므로 $\varphi(\mathcal{Z})$도 닫힌집합이고, $Y^\mathrm{s}=Y\setminus\varphi(\mathcal{Z})$라 하자. 
   
   $\varphi(x)\in Y^\mathrm{s}$라 하자. $\varphi$의 $\varphi(x)$ 위의 fiber의 점은 모두 유한한 stabilizer를 가지므로 그 안의 orbit은 모두 차원이 $\dim G$이다. $Gx$가 $X^\mathrm{ss}$에서 닫혀 있지 않으면 같은 fiber에 차원이 더 작은 orbit이 있어 모순이므로 $x$는 stable이다. 역으로 $x$가 stable이고 $z\in\mathcal{Z}$에 대하여 $\varphi(x)=\varphi(z)$라 하면, $Gx$가 닫혀 있으므로 $Gx\subseteq\overline{Gz}$이고 $\dim Gx\leq\dim Gz<\dim G$가 되어 $G_x$가 유한하다는 데에 모순이다. 따라서 $X^\mathrm{s}=\varphi^{-1}(Y^\mathrm{s})$이다. 이 fiber들 안의 orbit은 모두 닫혀 있으므로 fiber는 하나의 orbit이다. $W\subseteq Y^\mathrm{s}$의 preimage가 열린집합이면 $X^\mathrm{ss}\setminus\varphi^{-1}(W)$는 $G$-invariant 닫힌집합이고, $\varphi$는 전사이므로 그 image $Y\setminus W$도 닫힌집합이다. 전사라는 것, categorical quotient라는 것과 $\mathcal{O}_{Y^\mathrm{s}}=(\varphi_\ast\mathcal{O}_{X^\mathrm{s}})^G$는 첫째 결과를 $Y^\mathrm{s}$로 제한한 것이다. 
:::

$Y$를 $X/\mkern-6mu/_LG$로 적고 *GIT quotient*라 부른다. $Y$의 점은 $X^\mathrm{ss}$에서 닫힌 orbit들과 일대일로 대응한다. 특히 $X^\mathrm{ss}=X^\mathrm{s}$이면 $Y$는 $X^\mathrm{s}$의 orbit들을 점으로 갖는 projective scheme이다. 

## Hilbert–Mumford criterion

정의대로 semistable point를 찾으려면 모든 invariant를 알아야 하는데, 이는 대개 불가능하다. 이제 $V$를 $G$의 representation, $X$를 $\mathbb{P}(V)$의 $G$-invariant closed subscheme, $L=\mathcal{O}_X(1)$이라 하자. $L$이 ample이면 어떤 거듭제곱이 very ample이므로 이는 일반성을 잃지 않는다. $x\in X$에 대하여 $\hat{x}\in V\setminus\{0\}$을 $x$를 생성하는 벡터라 하자. 다음의 명제는 stability를 $\hat{x}$의 orbit에 대한 조건으로 옮긴다. 

::: 명제 9
$x\in X$에 대하여 다음이 성립한다. 

1. $x$가 semistable인 것은 $0\not\in\overline{G\hat{x}}$인 것과 동치이다. 
2. $x$가 stable인 것은 $G\hat{x}$가 $V$에서 닫혀 있고 $G_{\hat{x}}$가 유한한 것과 동치이다. 
:::
::: 증명
1. $0\not\in\overline{G\hat{x}}$라 하면 [정리 4](#thm4){: data-lid="xpx4c" }의 둘째 결과의 증명에 의하여 $F(0)=0$이고 $\overline{G\hat{x}}$에서 $1$인 $F\in(\Sym V^\vee)^G$가 존재한다. $F$의 homogeneous 성분은 모두 $G$-invariant이고, 그 가운데 어떤 양의 차수의 성분은 $\hat{x}$에서 $0$이 아니다. 이를 $X$로 제한하면 $x$에서 $0$이 아닌 invariant section을 얻는다. 
   
   역으로 $s\in H^0(X,\mathcal{O}(n))^G$가 $x$에서 $0$이 아니라 하자. 충분히 큰 $k$에 대하여 $\Sym^{kn}V^\vee\rightarrow H^0(X,\mathcal{O}(kn))$은 전사이므로, [보조정리 3](#lem3){: data-lid="vjo4s" } 직후의 관찰에 의하여 $s^k$의 어떤 거듭제곱은 양의 차수의 homogeneous $F\in(\Sym V^\vee)^G$의 image이다. $F$는 $\overline{G\hat{x}}$에서 $0$이 아닌 상수 $F(\hat{x})$이고 $F(0)=0$이므로 $0\not\in\overline{G\hat{x}}$이다. 
2. 어느 쪽을 가정하든 $x$는 semistable이므로 $n$차 homogeneous $F\in(\Sym V^\vee)^G$가 있어 $c=F(\hat{x})\neq 0$이다. 여기서 $n>0$이다. $V_c=\{F=c\}$는 $V$의 $G$-invariant 닫힌집합이고, $\pi:V_c\rightarrow\mathbb{P}(V)_F$는 $n$th root of unity들의 group $\mu_n$의 orbit을 fiber로 갖는 전사이다. $\ell\in V^\vee$의 $V_c$로의 제한은 $\ell^n=c\cdot(\ell^n/F)$를 만족하므로 $\pi$는 finite이다. 
   
   $G_x$의 원소는 $\hat{x}$에 $\mu_n$의 원소를 곱하므로 $G_{\hat{x}}$는 $G_x$의 finite index subgroup이다. $G\hat{x}$가 닫혀 있으면 그 image $Gx$도 $\mathbb{P}(V)_F$에서 닫혀 있다. 역으로 $Gx$가 $\mathbb{P}(V)_F$에서 닫혀 있으면 $\pi^{-1}(Gx)=\bigcup_{\zeta\in\mu_n}\zeta G\hat{x}$는 닫혀 있고, 차원이 같은 유한 개의 orbit의 합집합이므로 각각의 orbit이 닫혀 있다. 마지막으로 $Gx$가 $X_F$에서 닫혀 있는 것은 $X^\mathrm{ss}$에서 닫혀 있는 것과 동치이다. $Gx$의 $X^\mathrm{ss}$에서의 closure는 $x$를 지나는 $\varphi$의 fiber에 포함되고, 이 fiber는 $X_F$에 포함되기 때문이다. 
:::

*One-parameter subgroup*은 homomorphism $\lambda:\mathbb{G}_m\rightarrow G$이다. $\lambda$가 주어지면 $V$는 $\lambda(t)$가 $t^m$배로 작용하는 부분공간 $V_m$들의 direct sum이 되고, $\hat{x}_m$을 $\hat{x}$의 $V_m$ 성분이라 하자. 

::: 정의 10
$x\in\mathbb{P}(V)$와 one-parameter subgroup $\lambda$에 대하여 

$$\mu(x,\lambda)=\max\{-m\mid\hat{x}_m\neq 0\}$$

으로 정의한다. 
:::

$\lambda(t)\hat{x}=\sum_mt^m\hat{x}_m$이므로 극한 $\lim_{t\rightarrow 0}\lambda(t)\hat{x}$가 $V$에 존재하는 것은 $\mu(x,\lambda)\leq 0$인 것과 동치이고, 그 극한이 $0$인 것은 $\mu(x,\lambda)<0$인 것과 동치이다. 또 $g\in G$에 대하여 $\mu(gx,\lambda)=\mu(x,g^{-1}\lambda g)$이다. 따라서 [명제 9](#prop9){: data-lid="0o2gj" }에 의하여 $\mu(x,\lambda)<0$인 $\lambda$가 있으면 $x$는 unstable이다. Hilbert–Mumford criterion은 그 역, 즉 $0$이 orbit의 closure에 속하면 이미 어떤 one-parameter subgroup을 따라 $0$에 도달할 수 있다는 것이다. 이를 위해 우선 임의의 곡선을 따라 closure의 점에 도달하고, 그 곡선을 one-parameter subgroup으로 바꾼다. 

$\mathcal{O}=\mathbb{K}[[t]]$, $K=\mathbb{K}((t))$라 하고 $V(\mathcal{O})=V\otimes\mathcal{O}$로 적자. $G(\mathcal{O})\subseteq G(K)$이고, $g\in G(\mathcal{O})$의 $t=0$에서의 값을 $g(0)\in G$로 적는다. 

::: 보조정리 11
$0\neq v\in V$라 하자. 

1. $0\in\overline{Gv}$이면 $gv\in tV(\mathcal{O})$인 $g\in G(K)$가 존재한다. 
2. $Gv$가 닫혀 있지 않거나 $G_v$가 무한이면 $gv\in V(\mathcal{O})$인 $g\in G(K)\setminus G(\mathcal{O})$가 존재한다. 
:::
::: 증명
$w\in\overline{Gv}\setminus Gv$라 하자. $Gv$는 $\overline{Gv}$에서 열려 있으므로 $w$를 지나면서 $Gv$와 만나는 irreducible curve $C\subseteq\overline{Gv}$가 존재한다. $C\cap Gv$의 orbit morphism $G\rightarrow Gv$에 의한 preimage에서 $C$로 dominant하게 가는 irreducible curve $D\subseteq G$를 택하자. $C$와 $D$의 normalization의 smooth projective completion을 각각 $\overline{C}$, $\overline{D}$라 하면 $\overline{D}\rightarrow\overline{C}$는 finite 전사이므로, $w$ 위에 놓인 $\overline{C}$의 점 위에 점 $p\in\overline{D}$가 있다. $\overline{D}$의 $p$에서의 completed local ring은 $\mathcal{O}$와 isomorphic하고, $D$의 generic point는 이를 통해 $g\in G(K)$를 정의한다. $gv$는 $\Spec\mathcal{O}\rightarrow C$로 연장되고 $t=0$에서의 값이 $w$이므로 $gv\in V(\mathcal{O})$이다. 만일 $g\in G(\mathcal{O})$라면 $w=g(0)v\in Gv$가 되어 모순이다. $w=0$으로 두면 첫째 주장을, 일반적인 $w$에서 둘째 주장의 앞 경우를 얻는다. 

$G_v$가 무한이면 $H=(G_v)^\circ$는 차원이 양수인 affine algebraic group이다. Closed irreducible curve $D\subseteq H$와 그 completion $\overline{D}$를 앞에서와 같이 택하자. $D$는 affine이고 $\overline{D}$는 projective이므로 $D$의 어떤 좌표함수는 $\overline{D}$의 어떤 점 $p$에서 pole을 갖는다. $p$에서의 completion이 정의하는 $g\in H(K)$는 $G(\mathcal{O})$에 속하지 않고 $gv=v\in V(\mathcal{O})$이다. 
:::

이제 $g\in G(K)$를 one-parameter subgroup으로 바꾸는 것이 다음의 분해이다. One-parameter subgroup $\lambda$는 $\mathbb{K}[t^{\pm 1}]\subseteq K$를 통해 $\lambda(t)\in G(K)$를 정의한다. 

::: 보조정리 12 (Cartan decomposition)
$G$가 $\GL(n;\mathbb{K})$, $\SL(n;\mathbb{K})$ 또는 torus이면, 임의의 $g\in G(K)$는 $a,b\in G(\mathcal{O})$와 one-parameter subgroup $\lambda$에 대하여 $g=a\lambda(t)b$의 꼴이다. 
:::
::: 증명
$K^\times=\{t^mu\mid m\in\mathbb{Z},u\in\mathcal{O}^\times\}$이므로 torus의 경우는 자명하다. $g\in\GL(n;K)$라 하면 어떤 $k$에 대하여 $t^kg$의 성분은 $\mathcal{O}$에 속한다. $\mathcal{O}$는 principal ideal domain이고 그 $0$이 아닌 원소는 단위원과 $t$의 거듭제곱의 곱이므로, elementary divisor 정리에 의하여 $g=a\diag(t^{m_1},\ldots,t^{m_n})b$인 $a,b\in\GL(n;\mathcal{O})$와 정수 $m_i$가 존재한다. $\det g=1$이면 $\sum m_i=0$이고 $\det a\det b=1$이다. 이 때 $u=\det a$에 대하여 $a$를 $a\diag(u^{-1},1,\ldots,1)$로, $b$를 $\diag(u,1,\ldots,1)b$로 바꾸면 곱은 그대로이고 $a,b\in\SL(n;\mathcal{O})$이다. 
:::

임의의 connected reductive group에 대해서도 같은 분해가 성립한다는 것이 Iwahori의 정리이다. 이 과목에서 쓰는 것은 $\SL(n;\mathbb{K})$의 경우뿐이므로, 일반적인 경우는 받아들이기로 한다. 

::: 정리 13 (Hilbert–Mumford)
$G$를 connected reductive group, $X\subseteq\mathbb{P}(V)$를 $G$-invariant closed subscheme이라 하자. $x\in X$에 대하여 다음이 성립한다. 

1. $x$가 semistable인 것은 모든 one-parameter subgroup $\lambda$에 대하여 $\mu(x,\lambda)\geq 0$인 것과 동치이다. 
2. $x$가 stable인 것은 모든 nontrivial one-parameter subgroup $\lambda$에 대하여 $\mu(x,\lambda)>0$인 것과 동치이다. 
:::
::: 증명
$\mu(x,\lambda)<0$이면 $x$가 unstable임은 위에서 보았다. $x$가 stable이고 nontrivial $\lambda$에 대하여 $\mu(x,\lambda)\leq 0$이라 하자. $w=\lim_{t\rightarrow 0}\lambda(t)\hat{x}$는 $G\hat{x}$가 닫혀 있으므로 $G\hat{x}$에 속한다. 그런데 $\lambda(s)w=\lim_{t\rightarrow 0}\lambda(st)\hat{x}=w$이므로 $G_w$는 무한하고, 이와 conjugate인 $G_{\hat{x}}$도 무한하여 모순이다. 

이제 역을 보인다. $x$가 semistable이 아니라 하자. [명제 9](#prop9){: data-lid="45q0k" }와 [보조정리 11](#lem11){: data-lid="a916a" }에 의하여 $g\hat{x}\in tV(\mathcal{O})$인 $g\in G(K)$가 있고, 이를 $g=a\lambda(t)b$로 쓰자. $a^{-1}\in G(\mathcal{O})$는 $tV(\mathcal{O})$를 보존하므로 $\lambda(t)b\hat{x}\in tV(\mathcal{O})$이다. $\lambda$에 대한 weight $m$ 성분을 보면 $t^m(b\hat{x})_m\in tV_m\otimes\mathcal{O}$이므로, $m\leq 0$이면 $(b\hat{x})_m\in tV_m\otimes\mathcal{O}$이다. $b_0=b(0)$이라 하면 $m\leq 0$일 때 $(b_0\hat{x})_m=0$이고, 따라서

$$\mu(x,b_0^{-1}\lambda b_0)=\mu(b_0x,\lambda)<0$$

이다. $x$가 stable이 아닌 경우에는 $g\hat{x}\in V(\mathcal{O})$인 $g\in G(K)\setminus G(\mathcal{O})$가 있다. $g=a\lambda(t)b$로 쓰면 $\lambda$는 nontrivial이고, 같은 논증으로 $m<0$일 때 $(b_0\hat{x})_m=0$을 얻으므로 $\mu(x,b_0^{-1}\lambda b_0)\leq 0$이다. 
:::

[보조정리 12](#lem12){: data-lid="kg7eo" }의 group에 대해서는 위의 정리가 Iwahori의 정리에 의존하지 않는다. $T$가 torus이면 이 판정은 convex hull로 적힌다. $M=\Hom(T,\mathbb{G}_m)$을 character lattice라 하고, $\hat{x}$의 weight 분해에서 $0$이 아닌 성분을 갖는 character들의 유한집합을 $\operatorname{wt}(x)\subseteq M$이라 하자. 

::: 명제 14
Torus $T$의 action에 대하여 $x$가 semistable인 것은 $0$이 $M_\mathbb{R}$에서의 $\operatorname{wt}(x)$의 convex hull에 속하는 것과 동치이고, stable인 것은 $0$이 이 convex hull의 interior에 속하는 것과 동치이다. 
:::
::: 증명
One-parameter subgroup은 $M$의 dual lattice $N$의 원소 $\lambda$와 같고, $\mu(x,\lambda)=-\min_{m\in\operatorname{wt}(x)}\langle m,\lambda\rangle$이다. $0$이 convex hull에 속하면 모든 $\lambda$에 대하여 이 최솟값은 $0$ 이하이다. 속하지 않으면 $\{u\in N_\mathbb{R}\mid\langle m,u\rangle>0\text{ for all }m\in\operatorname{wt}(x)\}$는 공집합이 아닌 open cone이므로 $N$의 원소를 포함하고, 그 원소에 대하여 $\mu<0$이다. $0$이 interior에 속하면 $\lambda\neq 0$에 대하여 최솟값은 음수이다. Interior에 속하지 않으면 rational polyhedral cone $\{u\in N_\mathbb{R}\mid\langle m,u\rangle\geq 0\text{ for all }m\in\operatorname{wt}(x)\}$는 $\{0\}$이 아니므로 $N$의 $0$이 아닌 원소를 포함하고, 그 원소에 대하여 $\mu\leq 0$이다. 
:::

$\SL(n;\mathbb{K})$의 one-parameter subgroup $\lambda$에 대하여 $\mathbb{K}^n$을 weight space들로 분해하고 각각의 basis를 determinant가 $1$이 되도록 고르면, $\lambda$는 diagonal matrix들의 torus $T$의 one-parameter subgroup과 conjugate임을 안다. 따라서 $x$가 $\SL(n;\mathbb{K})$에 대하여 semistable인 것은 모든 $g$에 대하여 $gx$가 $T$에 대하여 semistable인 것과 동치이고, stable에 대해서도 같다. 실제의 계산은 언제나 이 형태로, 즉 모든 좌표에서 diagonal one-parameter subgroup의 weight를 보는 것으로 이루어진다. 

같은 분해를 stable locus의 두 점에 적용하면 quotient stack $[X^\mathrm{s}/G]$가 ([\[스택\] §대수적 스택, ⁋정의 7](/ko/math/stacks/algebraic_stacks#def7){: data-lid="uomgy" }) 분리되어 있음을 얻는다. 이로써 GIT quotient는 moduli theory에서 말하는 coarse moduli space와 연결된다. 

::: 명제 15
$G$를 connected reductive group이라 하자. $\Phi(g,x)=(gx,x)$로 주어지는 $\Phi:G\times X^\mathrm{s}\rightarrow X^\mathrm{s}\times X^\mathrm{s}$는 finite이고, $Y^\mathrm{s}$는 $[X^\mathrm{s}/G]$의 coarse moduli space이다. 
:::
::: 증명
$\Phi$의 fiber는 공집합이거나 유한한 stabilizer의 coset이므로 $\Phi$가 proper임을 보이면 된다. $\mathbb{K}$ 위의 finite type scheme들 사이의 morphism이므로 valuative criterion은 ([\[스킴\] §값매김환, ⁋정리 11](/ko/math/scheme_theory/valuative_criteria#thm11){: data-lid="1xo9z" }) smooth curve의 점에서의 completion인 $\mathcal{O}$에 대해서만 확인하면 된다. 즉 $x,y\in X^\mathrm{s}(\mathcal{O})$와 $g\in G(K)$가 $y=gx$를 만족할 때 $g\in G(\mathcal{O})$임을 보인다. $g=a\lambda(t)b$로 쓰고 $x$와 $y$를 $bx$와 $a^{-1}y$로 바꾸면 $y=\lambda(t)x$라 할 수 있다. $\lambda$가 nontrivial이라 가정하자. $x,y$를 $t=0$에서 $0$이 아닌 $\hat{x},\hat{y}\in V(\mathcal{O})$로 올리면, $\hat{y}$에 $\mathcal{O}^\times$의 원소를 곱하여 어떤 정수 $k$에 대하여

$$\hat{y}_m=t^{k+m}\hat{x}_m\qquad\text{for all }m$$

이라 할 수 있다. $x(0)$이 stable이므로 $\mu(x(0),\lambda)>0$이고, $\hat{x}_m(0)\neq 0$인 $m<0$이 존재한다. $\hat{y}_m\in V(\mathcal{O})$이므로 $k\geq -m>0$이다. $y(0)$도 stable이므로 $\mu(y(0),\lambda^{-1})>0$이고, $\hat{y}_m(0)\neq 0$인 $m>0$이 존재한다. 그런데 이 $m$에 대하여 $k+m>0$이므로 $\hat{y}_m(0)=0$이 되어 모순이다. 따라서 $\lambda$는 trivial이고 $g=ab\in G(\mathcal{O})$이다. 

$\mathcal{X}=[X^\mathrm{s}/G]$의 diagonal은 $X^\mathrm{s}\times X^\mathrm{s}$로 당기면 $\Phi$이므로 finite이다. 따라서 $\mathcal{X}$는 분리되어 있고 inertia가 finite이며, [\[스택\] §모듈라이 공간, ⁋정리 8](/ko/math/stacks/moduli_spaces#thm8){: data-lid="qmt3c" }에 의하여 coarse moduli space $\pi:\mathcal{X}\rightarrow M$이 존재한다. $\pi$는 universal homeomorphism이므로 $M$의 diagonal은 $\mathcal{X}$의 diagonal과 같이 universally closed이고, 따라서 $M$도 분리되어 있다. $\varphi$는 morphism $f:M\rightarrow Y^\mathrm{s}$를 유도하고, $M$과 $Y^\mathrm{s}$의 점은 모두 $X^\mathrm{s}$의 orbit이므로 $f$는 점들의 전단사이다. $f$는 분리되어 있고 quasi-finite이므로 $M$은 scheme이다. 또 $M$의 open subset 위의 함수는 그 $\mathcal{X}$에서의 preimage 위의 함수와 같으므로, 열린집합 $U\subseteq Y^\mathrm{s}$에 대하여

$$\mathcal{O}(f^{-1}(U))=\mathcal{O}([\varphi^{-1}(U)/G])=\mathcal{O}(\varphi^{-1}(U))^G=\mathcal{O}(U)$$

이다. 즉 $f_\ast\mathcal{O}_M=\mathcal{O}_{Y^\mathrm{s}}$이고, Zariski의 main theorem에 의하여 $f$는 $M$에서 $\Spec f_\ast\mathcal{O}_M=Y^\mathrm{s}$로의 open immersion이다. $f$는 전사이므로 isomorphism이다. 
:::

증명에서 $\lambda$의 양쪽 끝에서의 stability를 모두 사용하였다. Stable이 아닌 semistable point가 있으면 그 fiber의 closed orbit은 차원이 양수인 affine stabilizer를 가지므로, $X^\mathrm{ss}$에서 정의한 $\Phi$는 proper가 아니다. 한편 $\Phi$가 closed embedding이면 $[X^\mathrm{s}/G]$는 algebraic space이므로 자신의 coarse moduli space와 같고, 따라서 $X^\mathrm{s}\rightarrow Y^\mathrm{s}$는 $G$-torsor이다. 이 때 $X^\mathrm{s}$의 equivariant Chow group은 $Y^\mathrm{s}$의 Chow group이다. ([\[교차이론\] §Equivariant Chow group, ⁋명제 7](/ko/math/intersection_theory/equivariant_chow_groups#prop7){: data-lid="yrg6w" }) 

## Binary form

$d\geq 1$에 대하여 $V_d$를 $\x,\y$의 $d$차 homogeneous polynomial들의 공간이라 하고, $\SL(2;\mathbb{K})$가 $(gF)(v)=F(g^{-1}v)$로 작용한다 하자. $0\neq F\in V_d$는 상수배를 무시하면 $\mathbb{P}^1$ 위의 $d$개의 점을 중복도와 함께 세어 놓은 것과 같으므로, $\mathbb{P}(V_d)/\mkern-6mu/\SL(2;\mathbb{K})$는 $\mathbb{P}^1$ 위의 순서 없는 $d$개의 점의 moduli이다. 

::: 명제 16
$F\in\mathbb{P}(V_d)$가 semistable인 것은 $\mathbb{P}^1$의 모든 점에서 $F$의 중복도가 $d/2$ 이하인 것과 동치이고, stable인 것은 모든 점에서 중복도가 $d/2$보다 작은 것과 동치이다. 
:::
::: 증명
$\lambda_0(t)=\diag(t,t^{-1})$이라 하면 $\lambda_0(t)$는 $\x$를 $t^{-1}\x$로, $\y$를 $t\y$로 보내므로 $\x^{d-i}\y^i$의 weight는 $2i-d$이다. $F=\sum a_i\x^{d-i}\y^i$의 $[1:0]$에서의 중복도는 $a_i\neq 0$인 최소의 $i$이므로

$$\mu(F,\lambda_0)=d-2\mult_{[1:0]}(F)$$

이다. $\SL(2;\mathbb{K})$의 nontrivial one-parameter subgroup은 적당한 $g$와 $k>0$에 대하여 $g^{-1}\lambda_0^kg$의 꼴이고, 이에 대한 $\mu$의 값은 $k\mu(gF,\lambda_0)=k(d-2\mult_{g^{-1}[1:0]}(F))$이다. $g^{-1}[1:0]$은 $\mathbb{P}^1$의 모든 점을 지나므로 [정리 13](#thm13){: data-lid="degw7" }에서 결론을 얻는다. 
:::

$d$가 홀수이면 $X^\mathrm{ss}=X^\mathrm{s}$이다. $d$가 짝수이면 $\x^{d/2}\y^{d/2}$가 semistable이지만 stable이 아니다. $F$가 $[1:0]$에서 중복도 $d/2$를 가지면 $\lim_{t\rightarrow 0}\lambda_0(t)F$는 $\x^{d/2}\y^{d/2}$의 $0$이 아닌 상수배이므로, stable이 아닌 semistable point들은 GIT quotient의 한 점으로 간다. 

::: 예시 17
$\mathbb{K}$의 표수가 $2,3$이 아니라 하고 binary quartic을

$$F=a\x^4+4b\x^3\y+6c\x^2\y^2+4d\x\y^3+e\y^4$$

으로 적자. 직접 계산하면

$$I=ae-4bd+3c^2,\qquad J=ace+2bcd-ad^2-b^2e-c^3$$

은 $\x\mapsto\x+p\y$와 $\y\mapsto\y+p\x$를 대입하여도 변하지 않으므로 $\SL(2;\mathbb{K})$-invariant이다. $F=\x\y(\x-\y)(\x-l\y)$에서의 값은

$$I=\frac{l^2-l+1}{12},\qquad J=\frac{(l-2)(l+1)(2l-1)}{432},\qquad I^3-27J^2=\frac{l^2(l-1)^2}{256}$$

이다. $I=J=0$인 것과 $F$가 unstable인 것은 동치이다. $F$가 중복도 $3$ 이상인 점을 가지면 $a=b=c=0$으로 옮길 수 있으므로 $I=J=0$이다. 서로 다른 세 점 이상에서 $0$이 되는 $F$는 상수배를 무시하면 위의 꼴로 옮겨지고, $J=0$인 $l=2,-1,1/2$에서 $l^2-l+1$은 $3,3,3/4$이므로 $I$와 $J$가 동시에 $0$일 수 없다. 남은 semistable point는 $\x^2\y^2$의 orbit으로, 이 때 $I=3c^2\neq 0$이다. 

따라서 $(I^3:J^2)$은 $\mathbb{P}(V_4)^\mathrm{ss}\rightarrow\mathbb{P}^1$을 정의하고, 이는 $\mathbb{P}(V_4)/\mkern-6mu/\SL(2;\mathbb{K})\rightarrow\mathbb{P}^1$을 유도한다. $\mathbb{P}^1$의 좌표를

$$j=\frac{1728I^3}{I^3-27J^2}=\frac{256(l^2-l+1)^3}{l^2(l-1)^2}$$

으로 잡으면 이는 네 점에서 branch되는 $\mathbb{P}^1$의 double cover의 $j$-invariant이고, $j$가 같은 것은 네 점의 집합이 projectively equivalent인 것과 동치이다. $j=\infty$는 stable이 아닌 semistable point들에 해당한다. 그러므로 위의 morphism은 전단사인 finite morphism이고, 표수가 $0$이면 isomorphism이다. 
:::

## Plane cubic

이제 $\SL(3;\mathbb{K})$가 $\x,\y,\z$의 $3$차 homogeneous polynomial들의 공간 $V=\Sym^3$에 작용하는 경우를 본다. 좌표를 고르면 one-parameter subgroup은 $w_0+w_1+w_2=0$인 정수 $w=(w_0,w_1,w_2)$로 주어져 $\x^i\y^j\z^k$에 weight $w_0i+w_1j+w_2k$를 준다. 좌표의 순서를 바꾸어 $w_0\leq w_1\leq w_2$라 하자. $\mu(F,\lambda)$의 부호는 $F$에 나타나는 monomial들의 weight의 최솟값의 부호의 반대이므로, stable이 아닌 $F$는 어떤 좌표에서 weight가 $0$ 이상인 monomial만으로, unstable인 $F$는 weight가 양수인 monomial만으로 이루어진다. 아래 그림은 결정적인 두 $w$에 대하여 이 monomial들을 검은 점으로 나타낸 것이고, 직선은 weight가 $0$인 곳이다. 

{% diagram Math/Moduli_of_Curves/Geometric_Invariant_Theory-1.svg width="44.51em" alt="plane cubic의 monomial과 weight: 왼쪽은 weight가 0 이상인 monomial, 오른쪽은 weight가 양수인 monomial" %}

::: 정리 18
$0\neq F\in V$가 정의하는 plane cubic을 $C\subseteq\mathbb{P}^2$라 하자. 임의의 표수에서 다음이 성립한다. 

1. $F$가 stable인 것은 $C$가 smooth인 것과 동치이다. 
2. $F$가 semistable인 것은 $C$의 singular point가 모두 node인 것과 동치이다. 
:::
::: 증명
$F=c\x^3+\x^2L(\y,\z)+\x Q(\y,\z)+E(\y,\z)$로 쓰자. $L,Q,E$의 차수는 $1,2,3$이다. $C$가 $p=[1:0:0]$에서 singular인 것은 $c=0$이고 $L=0$인 것이고, 이 때 $p$가 node인 것은 $Q$가 서로 다른 두 일차식의 곱인 것이다. 

1. $C$가 singular이면 singular point를 $p$로 옮겨 $c=0$, $L=0$이라 하자. $w=(-2,1,1)$에 대하여 $\x Q$의 weight는 $0$이고 $E$의 weight는 $3$이므로 $\mu(F,\lambda)\leq 0$이고, [정리 13](#thm13){: data-lid="dg9iz" }에 의하여 $F$는 stable이 아니다. 역으로 $F$가 stable이 아니면 적당한 좌표와 $w\neq 0$에 대하여 $F$의 monomial의 weight는 모두 $0$ 이상이다. $\x^3$과 $\x^2\y$의 weight $3w_0$과 $2w_0+w_1=w_0-w_2$는 음수이고, $\x^2\z$의 weight는 $2w_0+w_2=w_0-w_1$이다. $w_0<w_1$이면 $c=0$, $L=0$이므로 $C$는 $p$에서 singular이다. $w_0=w_1$이면 $w$는 $(-1,-1,2)$의 양의 배수이고 $\x^i\y^j\z^k$의 weight의 부호는 $k-1$의 부호와 같다. 따라서 $F$는 $\z$로 나누어떨어지고, $C$는 직선과 conic의 합집합이므로 둘이 만나는 점에서 singular이다. 
2. $C$가 node가 아닌 singular point를 가지면 이를 $p$로 옮기고 $Q=q\z^2$이라 할 수 있다. $F$에 나타날 수 있는 monomial은 $\x\z^2,\y^3,\y^2\z,\y\z^2,\z^3$이고, $w=(-5,1,4)$에 대한 이들의 weight는 $3,3,6,9,12$이므로 $F$는 unstable이다. 역으로 $F$가 unstable이면 적당한 좌표와 $w$에 대하여 $F$의 monomial의 weight는 모두 양수이다. $\x^3,\x^2\y,\x^2\z$의 weight는 $0$ 이하이므로 $C$는 $p$에서 singular이다. $\x\y^2$과 $\x\y\z$의 weight는 $w_0+2w_1=w_1-w_2\leq 0$과 $0$이므로 $Q$는 $\z^2$의 상수배이고, $p$는 node가 아니다. 
:::

Node만을 singular point로 갖는 singular plane cubic은 nodal cubic, 두 점에서 만나는 conic과 직선, 한 점에서 만나지 않는 세 직선이다. Cusp를 갖는 cubic, conic과 그 접선, 한 점에서 만나는 세 직선은 unstable이다. 

::: 따름정리 19
$\mathbb{P}(V)/\mkern-6mu/\SL(3;\mathbb{K})$는 $Y^\mathrm{s}$에 한 점을 더한 것이고, 이 점의 closed orbit은 $\x\y\z$의 orbit이다. $Y^\mathrm{s}$의 점은 smooth plane cubic의 isomorphism class와 일대일로 대응한다. 
:::
::: 증명
$F$가 semistable이고 stable이 아니면 $C$의 node를 $p$로, $Q$를 $\y\z$로 옮길 수 있다. $w=(-2,1,1)$에 대한 one-parameter subgroup으로 극한을 취하면 $F=\x\y\z+E(\y,\z)$는 $\x\y\z$로 간다. 따라서 이러한 $F$는 모두 $\x\y\z$와 같은 점으로 간다. 이 점 위의 fiber의 유일한 closed orbit도 stable이 아닌 점들로 이루어져 있으므로 그 closure는 $\x\y\z$를 포함하고, 따라서 $\x\y\z$의 orbit이다. 

$Y^\mathrm{s}$의 점은 smooth plane cubic의 projective equivalence class이다. Isomorphism $\alpha:C\rightarrow C'$이 주어졌다 하고, $L$과 $L'$을 $C$ 위의 $\mathcal{O}_C(1)$과 $\alpha^\ast\mathcal{O}_{C'}(1)$이라 하자. $C$의 한 점을 원점으로 하는 group 구조에서 점 $a$에 의한 translation $\tau_a$를 생각하면 $\tau_a^\ast L\otimes L^{-1}$은 degree $0$이고 이에 대응하는 점은 $-3a$이다. $3$을 곱하는 morphism은 전사이므로 $\tau_a^\ast L\cong L'$인 $a$가 존재한다. $\tau_a$와 $\alpha^{-1}$을 합성하면 $\mathcal{O}_C(1)$을 $\mathcal{O}_{C'}(1)$로 당기는 isomorphism $C'\rightarrow C$를 얻고, 두 곡선은 complete linear system으로 $\mathbb{P}^2$에 들어 있으므로 이는 $\mathbb{P}^2$의 automorphism으로 연장된다. 
:::

Smooth plane cubic $C$의 $\PGL(3;\mathbb{K})$에서의 stabilizer는 flex 하나를 원점으로 둘 때 $3$-torsion에 의한 translation들을 포함한다. 표수가 $3$이면 $3$-torsion의 subgroup scheme은 reduced가 아니므로 $[X^\mathrm{s}/G]$는 Deligne–Mumford stack이 아니다. [명제 15](#prop15){: data-lid="w123v" }에서 finite inertia만을 사용한 것은 이러한 경우를 포함하기 위해서이다. 

---

**참고문헌**

**[MFK]** D. Mumford, J. Fogarty, F. Kirwan, *Geometric invariant theory*, 3rd ed., Springer, 1994.

**[New]** P. E. Newstead, *Introduction to moduli problems and orbit spaces*, Tata Institute of Fundamental Research, 1978.

**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Graduate Texts in Mathematics 187, Springer, 1998.
