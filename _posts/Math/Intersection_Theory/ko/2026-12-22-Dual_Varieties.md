---
title: "Dual variety와 class formula"
description: "Projective variety에 접하는 hyperplane들의 dual variety를 conormal variety를 사용하여 정의하고, separability 가정 아래에서 reflexivity theorem을 증명한다. Smooth variety의 dual의 degree를 Chern class와 Euler characteristic으로 나타내고, isolated singularity를 갖는 hypersurface에 대하여 Milnor number로 보정된 class formula를 증명한다."
excerpt: "Conormal variety와 reflexivity, dual variety의 degree, isolated singularity와 Milnor number"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/dual_varieties
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 27

published: false
---

Projective variety $X\subseteq\mathbb{P}^N$에 접하는 hyperplane들은 hyperplane들의 공간 안에서 다시 하나의 variety를 이룬다. $X$가 plane curve이면 이는 접선들이 이루는 곡선이고, 그 degree는 일반적인 점을 지나는 접선의 수이다. 이번 글에서는 이 dual variety의 degree를 $X$의 Chern class로 나타내고, $X$가 singular인 경우 singular point들이 이 값을 얼마나 바꾸는지를 계산한다. 

$V=\mathbb{K}^{N+1}$이라 하고 $\mathbb{P}^N=\mathbb{P}(V)$라 하자. $\mathbb{P}(V^\vee)$의 점은 $V$ 위의 $0$이 아닌 linear functional을 상수배를 무시하고 본 것이므로 $\mathbb{P}^N$의 hyperplane과 같다. 이를 $\mathbb{P}^{N\vee}$로 적는다. 

## Conormal variety

$X\subseteq\mathbb{P}^N$을 $n$차원 subvariety라 하고 $X\neq\mathbb{P}^N$이라 하자. $X$의 smooth point $x$에 대하여 $\mathbb{T}_xX\subseteq\mathbb{P}^N$을 $x$에서 $X$에 접하는 $n$차원 linear subspace라 하자. 즉 $X$를 정의하는 homogeneous polynomial $f$들에 대하여 $\mathbb{T}_xX$는 $\sum_i\frac{\partial f}{\partial\x_i}(x)\x_i=0$들로 정의된다. $\mathbb{T}_xX$를 포함하는 hyperplane을 $x$에서 $X$에 *접한다*고 말한다. 

::: 정의 1
다음의 집합 

$$C_X^\circ=\{(x,H)\mid x\in X_\sm,\mathbb{T}_xX\subseteq H\}\subseteq\mathbb{P}^N\times\mathbb{P}^{N\vee}$$

의 closure $C_X$를 $X$의 *conormal variety*라 부르고, $C_X$의 $\mathbb{P}^{N\vee}$로의 image $X^\vee$를 $X$의 *dual variety*라 부른다. 
:::

$x\in X_\sm$에서 $\mathbb{T}_xX$를 포함하는 hyperplane들은 $N-n-1$차원 linear subspace를 이루고, 이는 conormal bundle $N_{X_\sm/\mathbb{P}^N}^\vee$의 fiber 안의 직선들과 같다. 즉 $C_X^\circ=\mathbb{P}(N_{X_\sm/\mathbb{P}^N}^\vee)$는 $X_\sm$ 위의 projective bundle이므로 $C_X$는 variety이고, $n$에 상관없이 

$$\dim C_X=n+(N-n-1)=N-1$$

이다. Projection $C_X\rightarrow X^\vee$는 proper이므로 $X^\vee$는 closed subvariety이고 그 차원은 $N-1$ 이하이다. 앞으로 이 projection을 $\gamma:C_X\rightarrow X^\vee$로 적는다. 일반적으로 $X^\vee$는 hypersurface일 것으로 기대되지만 항상 그런 것은 아니다. 가령 $X$가 $n$차원 linear subspace이면 $X^\vee$는 $X$를 포함하는 hyperplane들로 이루어진 $N-n-1$차원 linear subspace이다. 

$\mathbb{P}^{N\vee}$의 hyperplane은 다시 $\mathbb{P}^N$의 점이므로 $C_{X^\vee}$ 또한 $\mathbb{P}^N\times\mathbb{P}^{N\vee}$의 subvariety로 볼 수 있다. 

::: 정리 2 (Reflexivity)
$\gamma:C_X\rightarrow X^\vee$가 separable, 즉 extension $K(X^\vee)\subseteq K(C_X)$가 separable이라 하자. 그럼 $\mathbb{P}^N\times\mathbb{P}^{N\vee}$의 subvariety로서 $C_{X^\vee}=C_X$이고, 특히 $(X^\vee)^\vee=X$이다. 이 가정은 $\operatorname{char}\mathbb{K}=0$이면 항상 성립한다. 
:::
::: 증명
$X$, $X^\vee$의 $V\setminus\{0\}$, $V^\vee\setminus\{0\}$에서의 preimage를 $\widehat{X}$, $\widehat{X}^\vee$이라 하고, $C_X$의 $(V\setminus\{0\})\times(V^\vee\setminus\{0\})$에서의 preimage를 $\widehat{C}$라 하자. $\widehat{C}$는 $N+1$차원 variety이다. $x=[v]\in X_\sm$이면 $\mathbb{T}_xX=\mathbb{P}(T_v\widehat{X})$이므로, $C_X^\circ$의 preimage의 점 $(v,h)$는 $h\vert_{T_v\widehat{X}}=0$을 만족한다. 또 $v\in T_v\widehat{X}$이므로 $\widehat{C}$ 위에서 

$$\langle h,v\rangle=0$$

이다. 이제 $(v,h)$를 $C_X^\circ$의 preimage의 점이라 하고 $(\dot{v},\dot{h})\in T_{(v,h)}\widehat{C}$라 하자. $\dot{v}\in T_v\widehat{X}$이므로 $\langle h,\dot{v}\rangle=0$이고, 위의 식을 미분하면 $\langle\dot{h},v\rangle+\langle h,\dot{v}\rangle=0$이므로 $\langle\dot{h},v\rangle=0$이다. 가정에 의하여 $\widehat{C}\rightarrow\widehat{X}^\vee$은 dominant이고 separable이므로, 일반적인 $(v,h)\in\widehat{C}$에 대하여 $h$는 $\widehat{X}^\vee$의 smooth point이고 $T_{(v,h)}\widehat{C}\rightarrow T_h\widehat{X}^\vee$은 전사이다. 따라서 $v$는 $T_h\widehat{X}^\vee$ 위에서 $0$인 $V^\vee$ 위의 linear functional이다. 즉 $C_X$의 일반적인 점은 $C_{X^\vee}$에 속하고, $C_X$와 $C_{X^\vee}$는 모두 $N-1$차원 variety이므로 $C_X=C_{X^\vee}$이다. 이들의 $\mathbb{P}^N$으로의 image를 비교하면 $X=(X^\vee)^\vee$이다. 
:::

$C_{X^\vee}$의 정의에 의하여, smooth point $H\in X^\vee$ 위의 $C_{X^\vee}\rightarrow X^\vee$의 fiber는 $\mathbb{T}_HX^\vee$를 포함하는 $\mathbb{P}^{N\vee}$의 hyperplane들로 이루어진 linear subspace이다. 따라서 다음을 얻는다. 

::: 따름정리 3
$\gamma:C_X\rightarrow X^\vee$가 separable이라 하자. 그럼 임의의 $H\in(X^\vee)_\sm$에 대하여 $\gamma^{-1}(H)$는 $\mathbb{P}^N$의 $N-1-\dim X^\vee$차원 linear subspace이다. 특히 $X^\vee$가 hypersurface이면 $\gamma$는 birational이다. 
:::
::: 증명
첫째 주장은 [정리 2](#thm2){: data-lid="q002q" }와 위의 논의이다. $X^\vee$가 hypersurface이면 $\gamma$의 일반적인 fiber는 한 점이고 $\gamma$는 separable이므로 $[K(C_X):K(X^\vee)]=1$이다. 
:::

즉 $X^\vee$가 hypersurface이면 일반적인 접하는 hyperplane은 정확히 한 점에서 $X$에 접하고, 그 점은 $H$에서의 $X^\vee$의 접평면이 정하는 점이다. $\operatorname{char}\mathbb{K}>0$이면 separable이라는 가정은 성립하지 않을 수 있고, 이 때에는 정리의 두 결론이 모두 실패하거나 둘째 결론만 성립할 수 있다. 

::: 예시 4
1. $\operatorname{char}\mathbb{K}=2$이고 $X\subseteq\mathbb{P}^2$가 smooth conic $\x_0\x_1+\x_2^2=0$이라 하자. 편미분은 $\x_1,\x_0,0$이므로 점 $[x_0:x_1:x_2]$에서의 접선은 $x_1\x_0+x_0\x_1=0$이고, 이는 항상 점 $P=[0:0:1]$을 지난다. 따라서 $X^\vee$는 $P$를 지나는 직선들로 이루어진 $\mathbb{P}^{2\vee}$의 직선이고, $(X^\vee)^\vee=\{P\}\neq X$이다. $X$를 $[s:t]\mapsto[s^2:t^2:st]$로 매개화하면 $\gamma$는 $[s:t]\mapsto[t^2:s^2]$이므로 degree $2$의 purely inseparable morphism이다. 
2. $\operatorname{char}\mathbb{K}=p>0$, $N\geq2$이고 $X\subseteq\mathbb{P}^N$이 $\sum_{i=0}^N\x_i^{p+1}=0$이 정의하는 hypersurface라 하자. 편미분은 $\x_i^p$이므로 이는 smooth이고, $\gamma$는 $[x_i]\mapsto[x_i^p]$이다. $\sum_ix_i^{p(p+1)}=(\sum_ix_i^{p+1})^p=0$이므로 $X^\vee$는 $\mathbb{P}^{N\vee}$에서 $X$와 같은 식으로 정의되고, 따라서 $(X^\vee)^\vee=X$이다. 그러나 $C_{X^\vee}$는 $X^\vee$의 점 $[y_i]$와 $\mathbb{P}^N$의 점 $[y_i^p]$의 쌍들로 이루어지고, $y_i=x_i^p$이면 $[y_i^p]=[x_i^{p^2}]$은 일반적으로 $[x_i]$와 다르다. 즉 $C_{X^\vee}\neq C_X$이고, $(X^\vee)^\vee=X$는 [정리 2](#thm2){: data-lid="cns2p" }의 첫째 등식보다 약한 조건이다. 
:::

::: 예시 5
$2\leq e\leq f$라 하고, $1\leq r\leq e-1$에 대하여 rank가 $r$ 이하인 $f\times e$ matrix들이 이루는 $\mathbb{P}^{ef-1}$의 subvariety를 $X_r$이라 하자. ([§Degeneracy locus, ⁋보조정리 2](/ko/math/intersection_theory/degeneracy_loci#lem2){: data-lid="xcy65" }) $e\times f$ matrix $B$를 linear functional $A\mapsto\operatorname{tr}(BA)$로 보아 $\mathbb{P}^{ef-1}$의 dual을 $e\times f$ matrix들의 projective space와 identify하고, $X_r'$을 rank가 $r$ 이하인 $e\times f$ matrix들의 subvariety라 하자. 

Rank가 정확히 $r$인 $M$에서 $X_r$의 cone의 tangent space는 $A(\ker M)\subseteq\im M$인 $A$들로 이루어진다. 실제로 $M=I_r\oplus0$이라 하면 $M$의 근방에서 rank가 $r$ 이하라는 조건을 $M+\begin{pmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{pmatrix}$에 대하여 적으면 $A_{22}=A_{21}(I_r+A_{11})^{-1}A_{12}$이고, 이 식의 선형 부분은 $A_{22}=0$이다. 이러한 $A$들은 $MP+QM$ 꼴의 matrix들과 같으므로, $B$가 이들 위에서 $0$인 것은 모든 $P,Q$에 대하여 $\operatorname{tr}(BMP)=\operatorname{tr}(MBQ)=0$인 것, 즉 

$$BM=0,\qquad MB=0$$

인 것과 같다. 이는 $\im M\subseteq\ker B$이고 $\im B\subseteq\ker M$이라는 뜻이므로 $B$의 rank는 $\dim\ker M=e-r$ 이하이다. 거꾸로 rank가 $e-r$인 $B$가 주어지면 $\ker M=\im B$이고 $\im M\subseteq\ker B$인 rank $r$의 $M$이 존재한다. $\dim\ker B=f-e+r\geq r$이기 때문이다. 따라서 $X_r^\vee=X_{e-r}'$이고, 위의 두 식은 $M$과 $B$를 바꾸어도 변하지 않으므로 임의의 characteristic에서 $C_{X_r}=C_{X_r^\vee}$이다. 

$X_{e-r}'$의 codimension은 $r(f-e+r)$이므로 $X_r^\vee$가 hypersurface인 것은 $r=1$이고 $e=f$인 경우뿐이다. 이 때 $X_1$은 Segre embedding $\mathbb{P}^{e-1}\times\mathbb{P}^{e-1}\rightarrow\mathbb{P}^{e^2-1}$의 image이고 $X_1^\vee$는 determinant가 정의하는 degree $e$의 hypersurface이다. $e<f$이면 $\mathbb{P}^{e-1}\times\mathbb{P}^{f-1}$의 dual은 codimension이 $f-e+1\geq2$이다. 
:::

## Smooth variety의 class formula

$\mathbb{P}^{N\vee}$ 위의 $\mathcal{O}(1)$의 first Chern class를 $h^\vee$로 적고, 다음의 정수 

$$\delta_X=\deg\bigl((h^\vee)^{N-1}\cap\gamma_\ast[C_X]\bigr)$$

를 정의하자. $\dim C_X=N-1$이므로 $X^\vee$가 hypersurface이면 $\delta_X=[K(C_X):K(X^\vee)]\cdot\deg X^\vee$이고, 그렇지 않으면 $\delta_X=0$이다. [따름정리 3](#cor3){: data-lid="51usx" }에 의하여 $\operatorname{char}\mathbb{K}=0$이고 $X^\vee$가 hypersurface이면 $\delta_X=\deg X^\vee$이다. 

$X$가 smooth이면 $C_X$는 $X$ 전체 위의 projective bundle이므로 $\delta_X$를 $X$의 Chern class로 계산할 수 있다. Smooth projective scheme $Y$에 대하여 $\chi(Y)=\deg(c_{\dim Y}(T_Y)\cap[Y])$라 하자. $\mathbb{K}=\mathbb{C}$이면 이는 topological Euler characteristic이다. ([\[대수다양체\] §천 특성류, ⁋명제 10](/ko/math/algebraic_varieties/chern_classes#prop10){: data-lid="7etqx" }) 

::: 정리 6
$X\subseteq\mathbb{P}^N$을 $n$차원 smooth closed subvariety, $X\neq\mathbb{P}^N$이라 하고 $h=c_1(\mathcal{O}_X(1))$이라 하자. 

1. 다음의 식 

    $$\delta_X=\sum_{i=0}^n(i+1)\deg\bigl(h^ic_{n-i}(\Omega_X)\cap[X]\bigr)=(-1)^n\deg\biggl(\frac{c(T_X)}{(1+h)^2}\cap[X]\biggr)$$

    이 성립한다. $X^\vee$가 hypersurface인 것은 이 수가 $0$이 아닌 것과 동치이다. 
2. 일반적인 hyperplane $H,H'$에 대하여 

    $$\delta_X=(-1)^n\bigl(\chi(X)-2\chi(X\cap H)+\chi(X\cap H\cap H')\bigr)$$

    이다. 
:::
::: 증명
1. $\mathbb{P}^N$의 점 $x$ 위에서 $0$인 linear functional들은 $V^\vee\otimes\mathcal{O}\rightarrow\mathcal{O}(1)$의 kernel의 fiber를 이루고, Euler exact sequence에 의하여 ([\[스킴\] §미분과 여접층, ⁋정리 10](/ko/math/scheme_theory/sheaf_of_differentials#thm10){: data-lid="zc79i" }) 이 kernel은 $\Omega_{\mathbb{P}^N}(1)$이다. 따라서 $X$ 위의 두 exact sequence 

    $$\begin{gathered}0\rightarrow\Omega_{\mathbb{P}^N}(1)\vert_X\rightarrow V^\vee\otimes\mathcal{O}_X\rightarrow\mathcal{O}_X(1)\rightarrow0,\\0\rightarrow N_{X/\mathbb{P}^N}^\vee(1)\rightarrow\Omega_{\mathbb{P}^N}(1)\vert_X\rightarrow\Omega_X(1)\rightarrow0\end{gathered}$$

    에서 $N_{X/\mathbb{P}^N}^\vee(1)$의 $x$에서의 fiber는 $\mathbb{T}_xX$ 위에서 $0$인 linear functional들의 공간이다. $\mathcal{N}=N_{X/\mathbb{P}^N}^\vee(1)$이라 하면 $C_X=\mathbb{P}(\mathcal{N})$이고, tautological line bundle은 $V^\vee$의 직선을 준 것이므로 $\mathcal{O}_{\mathbb{P}(\mathcal{N})}(1)$은 $\mathbb{P}^{N\vee}$ 위의 $\mathcal{O}(1)$의 pullback이다. $\mathcal{N}$의 rank는 $N-n$이므로 Segre class의 정의로부터 

    $$\delta_X=\deg\bigl(c_1(\mathcal{O}_{\mathbb{P}(\mathcal{N})}(1))^{N-1}\cap[\mathbb{P}(\mathcal{N})]\bigr)=\deg(s_n(\mathcal{N})\cap[X])$$

    이다. 위의 두 exact sequence에 의하여 $s(\mathcal{N})=c(\Omega_X(1))c(\mathcal{O}_X(1))=c((\Omega_X\oplus\mathcal{O}_X)\otimes\mathcal{O}_X(1))$이고, $\Omega_X\oplus\mathcal{O}_X$는 rank $n+1$이므로 [§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="ighzk" }의 셋째 결과로부터 

    $$s_n(\mathcal{N})=\sum_{j=0}^n\binom{n+1-j}{n-j}c_j(\Omega_X)h^{n-j}=\sum_{i=0}^n(i+1)h^ic_{n-i}(\Omega_X)$$

    를 얻는다. $c_{n-i}(\Omega_X)=(-1)^{n-i}c_{n-i}(T_X)$이고 $(1+h)^{-2}=\sum_i(-1)^i(i+1)h^i$이므로 둘째 등식도 성립한다. 마지막 주장은 $\delta_X$의 정의로부터 나온다. 
2. $X\cap H$와 $X\cap H\cap H'$은 smooth이고 ([\[대수다양체\] §선형계, ⁋명제 11](/ko/math/algebraic_varieties/linear_systems#prop11){: data-lid="ukrrn" }) 그 normal bundle은 $\mathcal{O}(1)$과 $\mathcal{O}(1)^{\oplus2}$의 restriction이다. 따라서 

    $$\chi(X\cap H)=\deg\biggl(\frac{hc(T_X)}{1+h}\cap[X]\biggr),\qquad\chi(X\cap H\cap H')=\deg\biggl(\frac{h^2c(T_X)}{(1+h)^2}\cap[X]\biggr)$$

    이고, $1-\frac{2h}{1+h}+\frac{h^2}{(1+h)^2}=\frac{1}{(1+h)^2}$이므로 주장은 첫째 결과이다. 
:::

$\operatorname{char}\mathbb{K}=0$이고 $X^\vee$가 hypersurface이면, $\mathbb{P}^{N\vee}$의 일반적인 직선은 $X^\vee$와 서로 다른 $\delta_X$개의 점에서 만난다. 즉 $\delta_X$는 $X$의 hyperplane section들의 일반적인 pencil에 속하는 singular member의 개수이다. 

::: 예시 7
1. $X\subseteq\mathbb{P}^N$이 genus $g$, degree $a$인 smooth curve이면 $\delta_X=\deg c_1(\Omega_X)+2\deg h=2a+2g-2$이다. 
2. $a\geq2$라 하고 $X=\mathbb{P}^m$을 $\mathcal{O}(a)$가 정의하는 Veronese embedding으로 $\mathbb{P}^N$에 embed하자. $\mathbb{P}^N$의 hyperplane은 $\mathbb{P}^m$의 degree $a$인 hypersurface $D$와 같고, 이것이 $x\in X$에서 접하는 것은 $D$가 $x$에서 singular인 것과 같다. 따라서 $X^\vee$는 singular hypersurface들로 이루어진 discriminant이다. $l=c_1(\mathcal{O}_{\mathbb{P}^m}(1))$이라 하면 Euler exact sequence로부터 

    $$c(\Omega_{\mathbb{P}^m}\otimes\mathcal{O}(a))c(\mathcal{O}(a))=c(\mathcal{O}(a-1))^{m+1}=(1+(a-1)l)^{m+1}$$

    이고, [정리 6](#thm6){: data-lid="62ans" }의 증명에 의하여 그 $m$차 성분의 degree인 

    $$\delta_X=(m+1)(a-1)^m$$

    을 얻는다. $a=2$이면 이는 $(m+1)\times(m+1)$ symmetric matrix의 determinant의 degree이다. $m=2$, $a=3$이면 $\delta_X=12$이므로, $\operatorname{char}\mathbb{K}=0$일 때 plane cubic들의 일반적인 pencil은 $12$개의 singular cubic을 포함한다. 
3. [예시 5](#ex5){: data-lid="mvbe0" }의 $\mathbb{P}^{e-1}\times\mathbb{P}^{f-1}$에 대하여 [정리 6](#thm6){: data-lid="v4iuu" }의 식을 계산하면 $e<f$일 때 $0$, $e=f$일 때 $e$가 되어야 한다. $e=2$, $f=3$이면 두 factor의 hyperplane class $\alpha$, $\beta$에 대하여 $c(T_X)=(1+\alpha)^2(1+\beta)^3$이고 $h=\alpha+\beta$이다. $\chi(X)=6$이고, $X\cap H$는 $\mathbb{P}^2$를 한 점에서 blowup한 surface이므로 $\chi(X\cap H)=4$이며, $X\cap H\cap H'$은 twisted cubic이므로 $\chi=2$이다. 따라서 실제로 $\delta_X=-(6-8+2)=0$이다. 
:::

## Singular hypersurface

이제 $X\subseteq\mathbb{P}^{n+1}$을 degree $a\geq2$인 irreducible homogeneous polynomial $f$가 정의하는 hypersurface라 하자. $X$가 singular이면 접하는 hyperplane을 주는 $X_\sm\rightarrow\mathbb{P}^{(n+1)\vee}$은 $X$ 전체로 확장되지 않으므로, $\delta_X$를 계산하려면 편미분들의 공통의 zero를 고려해야 한다. 편미분 $\partial f/\partial\x_i$들이 $X$에서 정의하는 closed subscheme을 $J$라 하자. $J$의 support는 $X$의 singular locus이고, $J$는 $X$ 위의 $\mathcal{O}(a-1)$의 section들인 $\partial f/\partial\x_0,\ldots,\partial f/\partial\x_{n+1}$이 생성하는 linear system의 base scheme이다. 

::: 명제 8
위의 상황에서 다음의 식 

$$\delta_X=a(a-1)^n-\deg\bigl(c(\mathcal{O}_X(a-1)\vert_J)^n\cap s(J,X)\bigr)$$

이 성립한다. 특히 $X$가 smooth이면 $\delta_X=a(a-1)^n$이고, $J$가 유한하면 $\delta_X=a(a-1)^n-\sum_{x\in J}(e_JX)_x$이다. 
:::
::: 증명
$\pi:\widetilde{X}=\Bl_JX\rightarrow X$라 하고 편미분들이 정의하는 morphism을 $\varphi:\widetilde{X}\rightarrow\mathbb{P}^{(n+1)\vee}$이라 하자. $\pi$는 $X_\sm$ 위에서 isomorphism이고, $x\in X_\sm$에 대하여 $\varphi(x)$는 $\mathbb{T}_xX$이다. 따라서 $(\pi,\varphi):\widetilde{X}\rightarrow\mathbb{P}^{n+1}\times\mathbb{P}^{(n+1)\vee}$의 image는 $C_X^\circ$의 closure인 $C_X$이고 $\widetilde{X}\rightarrow C_X$는 birational이다. 그러므로 $\delta_X=\deg(c_1(\mathcal{O}(1))^n\cap\varphi_\ast[\widetilde{X}])$이다. 편미분들이 일차종속이면 $\varphi$의 image는 이들이 생성하는 linear system이 주는 linear subspace에 포함되고, 이 subspace 위에서 $\mathcal{O}(1)$의 restriction은 $\mathcal{O}(1)$이다. 따라서 첫째 식은 $\mathcal{L}=\mathcal{O}_X(a-1)$에 대한 [§Segre class의 계산, ⁋명제 1](/ko/math/intersection_theory/computing_segre_classes#prop1){: data-lid="k7crk" }이다. $X$가 smooth이면 $J=\emptyset$이고, $J$가 유한하면 $s(J,X)=\sum_x(e_JX)_x[x]$이다. 
:::

$\operatorname{char}\mathbb{K}=0$이고 $X$의 singular point가 모두 isolated인 경우, 각 점에서의 보정항은 더 잘 알려진 불변량으로 나타난다. $\mathbb{P}^{n+1}$의 점 $x$의 affine 근방에서 $X$를 정의하는 polynomial을 $g(\x_1,\ldots,\x_{n+1})$이라 하자. $X$의 isolated singular point $x$에 대하여 

$$\mu_x(X)=\length\bigl(\mathcal{O}_{\mathbb{P}^{n+1},x}/(\partial g/\partial\x_1,\ldots,\partial g/\partial\x_{n+1})\bigr)$$

을 $x$에서의 $X$의 *Milnor number*라 부른다. 또 $x$를 지나는 일반적인 hyperplane $H$에 대하여 $H$의 hypersurface $X\cap H$의 $x$에서의 Milnor number를 $\mu_x'(X)$로 적는다. $\partial g/\partial\x_i$들이 $x$를 지나는 어떤 curve 위에서 모두 $0$이면 $g$는 그 위에서 상수이고 $g(x)=0$이므로, 이 curve는 $X$의 singular locus에 포함된다. $x$는 isolated singular point이므로 이러한 curve는 없고, 따라서 $\mu_x(X)$는 유한하다. $\mu_x'(X)$가 유한하다는 것은 다음 정리의 증명에서 함께 얻어진다. 

Milnor number는 affine 근방과 $g$의 선택에 의존하지 않는다. $R=\mathcal{O}_{\mathbb{P}^{n+1},x}$에서 $g$의 편미분들이 생성하는 ideal은 coordinate의 선택에 의존하지 않으므로, $g$를 unit $u\in R$에 대한 $ug$로 바꾸는 경우만 보면 된다. $g$와 $ug$의 편미분들이 생성하는 ideal을 각각 $\mathfrak{j}$, $\mathfrak{j}'$이라 하자. $x$를 지나는 formal curve $\x_i=\x_i(t)$, $\x_i(0)=0$ 위에서 $\dd{g(t)}/\dd{t}$는 $\partial g/\partial\x_i$들의 일차결합이고 $g(0)=0$이다. $\operatorname{char}\mathbb{K}=0$이므로 $g(t)$의 order는 $\mathfrak{j}$의 order보다 크거나, $\mathfrak{j}$와 $g$가 이 curve 위에서 모두 $0$이다. $\partial(ug)/\partial\x_i=u\partial g/\partial\x_i+g\partial u/\partial\x_i$이므로 이 curve 위에서 $\mathfrak{j}$와 $\mathfrak{j}'$의 order는 같다. 이제 $x$의 근방을 $\mathfrak{j}\mathfrak{j}'$을 따라 blowup한 뒤 normalization을 취한 variety를 $Y$라 하면, $\mathfrak{j}$와 $\mathfrak{j}'$은 $Y$ 위에서 effective Cartier divisor를 정의한다. $x$ 위에 있는 $Y$의 codimension $1$ subvariety의 일반적인 점을 지나고 이에 transverse한 curve를 생각하면 그 계수들이 서로 같으므로, $Y$가 normal이라는 것으로부터 두 divisor는 $x$의 근방에서 같다. 따라서 [§Cone과 Segre class, ⁋정리 9](/ko/math/intersection_theory/cones_and_segre_classes#thm9){: data-lid="fvth4" }에 의하여 $\mathfrak{j}$와 $\mathfrak{j}'$이 정의하는 closed subscheme들의 Segre class의 $[x]$의 계수가 같다. $R$은 $n+1$차원 regular local ring이고 두 ideal은 모두 $n+1$개의 원소로 생성되므로, 이 계수는 [§Intersection multiplicity, ⁋명제 2](/ko/math/intersection_theory/intersection_multiplicities#prop2){: data-lid="v1im5" }에 의하여 $R/\mathfrak{j}$와 $R/\mathfrak{j}'$의 length이다. 

::: 정리 9 (Teissier)
$\operatorname{char}\mathbb{K}=0$이라 하고, $X\subseteq\mathbb{P}^{n+1}$을 singular point가 유한한 degree $a\geq2$의 irreducible hypersurface, $n\geq1$이라 하자. 그럼 

$$\delta_X=a(a-1)^n-\sum_{x\in X\setminus X_\sm}\bigl(\mu_x(X)+\mu_x'(X)\bigr)$$

이다. 
:::
::: 증명
일반적인 $n$차원 부분공간 $U\subseteq V=\mathbb{K}^{n+2}$를 택하고, $U$의 basis $v_1,\ldots,v_n$에 대한 $f$의 방향미분 $D_{v_j}f=\sum_i(v_j)_i\partial f/\partial\x_i$들을 $\mathcal{O}_X(a-1)$의 section으로 보자. 이들의 공통의 zero scheme을 $Z\subseteq X$라 하자. $\widetilde{X}$와 $\varphi$를 [명제 8](#prop8){: data-lid="sifyg" }의 증명에서와 같이 정의하면, $v_1,\ldots,v_n$은 $\mathbb{P}^{(n+1)\vee}$의 일반적인 $n$개의 hyperplane에 대응된다. $\pi$의 exceptional divisor $E$에 대하여 $\dim\varphi(E)\leq n-1$이므로 이 hyperplane들의 교집합은 $\varphi(E)$와 만나지 않는다. 또 $\dim\varphi(\widetilde{X})<n$이면 교집합은 $\varphi(\widetilde{X})$와 만나지 않고, $\dim\varphi(\widetilde{X})=n$이면 $\varphi$의 fiber가 유한하지 않은 점들의 차원은 $n-1$ 이하이므로 교집합은 이러한 점을 포함하지 않는다. 따라서 이 교집합의 $\varphi$에 의한 preimage는 유한하다. 이 preimage는 $\widetilde{X}\setminus E\cong X\setminus J$에서 $Z\setminus J$와 같다. $X$는 smooth variety의 hypersurface이므로 Cohen–Macaulay이고, 유한한 zero scheme을 갖는 $n$개의 section은 regular section을 이룬다. 따라서 [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="2610d" }을 $\widetilde{X}$와 $X$에 각각 적용하면 

$$\delta_X=\sum_{x\in Z\setminus J}\length(\mathcal{O}_{Z,x}),\qquad a(a-1)^n=\sum_{x\in Z}\length(\mathcal{O}_{Z,x})$$

이다. 그러므로 각각의 $x\in J$에 대하여 $\length(\mathcal{O}_{Z,x})=\mu_x(X)+\mu_x'(X)$임을 보이면 된다. 

$x\in J$를 고정하자. $U$가 일반적이므로 $x\not\in\mathbb{P}(U)$이고, $x$와 $\mathbb{P}(U)$가 생성하는 hyperplane $H$는 $x$를 지나는 일반적인 hyperplane이다. $x=[1:0:\cdots:0]$이고 $U$가 $e_1,\ldots,e_n$으로 생성되도록 coordinate을 택하면 $H=\{\x_{n+1}=0\}$이다. $\x_0=1$로 두어 얻은 $x$의 affine 근방에서 $X$를 정의하는 polynomial을 $g(\x_1,\ldots,\x_{n+1})$, $R=\mathcal{O}_{\mathbb{P}^{n+1},x}$라 하고 $g_i=\partial g/\partial\x_i$로 적으면 

$$\mathcal{O}_{Z,x}=R/(g,g_1,\ldots,g_n)$$

이다. 이 ring의 length가 유한하고 $R$은 $n+1$차원 regular local ring이므로 $g_1,\ldots,g_n$은 regular sequence이고, $A=R/(g_1,\ldots,g_n)$은 $1$차원 Cohen–Macaulay local ring이다. 

$A$의 minimal prime ideal $\mathfrak{p}$마다 $A/\mathfrak{p}$의 normalization의 maximal ideal들은 유한히 많고, 이들에서의 localization은 residue field가 $\mathbb{K}$인 discrete valuation ring이다. 이렇게 얻은 모든 valuation $v$에 대하여 $m_v=\length(A_\mathfrak{p})$라 하자. $A/uA$가 유한한 length를 갖는 $u\in A$는 $A$의 non-zerodivisor이므로, [§Cycle과 rational equivalence, ⁋보조정리 1](/ko/math/intersection_theory/cycles_and_rational_equivalence#lem1){: data-lid="scpxp" }의 넷째 결과와 [§Cycle과 rational equivalence, ⁋명제 5](/ko/math/intersection_theory/cycles_and_rational_equivalence#prop5){: data-lid="8c8q1" }에 의하여 

$$\length(A/uA)=\sum_vm_vv(u)\tag{1}$$

이다. $v$의 discrete valuation ring의 completion은 $\mathbb{K}[[t]]$이므로, $v$는 $x$를 지나는 formal curve $\x_i=\x_i(t)$, $\x_i(0)=0$을 주고 이 위에서 $g_1,\ldots,g_n$은 $0$이다. 따라서 $g(t)=g(\x_1(t),\ldots,\x_{n+1}(t))$를 미분하면 

$$\frac{\dd{g(t)}}{\dd{t}}=g_{n+1}(t)\frac{\dd{\x_{n+1}(t)}}{\dd{t}}$$

이다. $A/gA=\mathcal{O}_{Z,x}$의 length가 유한하므로 $g(t)\neq0$이고, $g(0)=0$이며 $\operatorname{char}\mathbb{K}=0$이므로 좌변은 $0$이 아니고 그 order는 $v(g)-1$이다. 따라서 $g_{n+1}(t)$와 $\x_{n+1}(t)$도 $0$이 아니고, $\x_{n+1}(0)=0$이므로 $\dd{\x_{n+1}(t)}/\dd{t}$의 order는 $v(\x_{n+1})-1$이다. 즉 

$$v(g)=v(g_{n+1})+v(\x_{n+1})$$

이다. 이것이 모든 $v$에 대하여 성립하므로 $A/g_{n+1}A$와 $A/\x_{n+1}A$의 length도 유한하고, 식 (1)에 의하여 

$$\length(\mathcal{O}_{Z,x})=\length(A/g_{n+1}A)+\length(A/\x_{n+1}A)$$

이다. 첫째 항은 $R/(g_1,\ldots,g_{n+1})$의 length인 $\mu_x(X)$이고, 둘째 항은 $R/(\x_{n+1},g_1,\ldots,g_n)$의 length, 즉 $g\vert_H$의 편미분들로 정의되는 $\mu_x'(X)$이다. 
:::

$X$가 plane curve이고 $x$에서의 multiplicity가 $m$이면, $x$를 지나는 일반적인 직선에 $g$를 제한한 것의 order는 $m$이므로 $\mu_x'(X)=m-1$이다. 따라서 $n=1$일 때 [정리 9](#thm9){: data-lid="0m0c4" }는 다음의 식 

$$\delta_X=a(a-1)-\sum_x\bigl(\mu_x(X)+m_x-1\bigr)$$

이 된다. Node에서는 $\mu=1$, $m=2$이므로 보정항은 $2$이고, cusp에서는 $\mu=2$, $m=2$이므로 보정항은 $3$이다. 

::: 예시 10
$\operatorname{char}\mathbb{K}=0$이고 $X$가 plane curve라 하자. 

1. $X$가 $x$의 근방에서 서로소인 $2\leq p<q$에 대한 $\y^p=\x^q$로 정의되면 $\mu_x=(p-1)(q-1)$이고 $m_x=p$이므로 보정항은 $(p-1)(q-1)+(p-1)=(p-1)q$이다. 
2. $X$가 nodal cubic이면 $\deg X^\vee=6-2=4$이다. [정리 2](#thm2){: data-lid="svhpv" }에 의하여 $X^\vee$의 dual은 다시 $X$이므로, quartic curve $X^\vee$에 [정리 9](#thm9){: data-lid="lkb1k" }를 적용하면 그 singular point들의 보정항의 합은 $4\cdot3-3=9$이다. 이를 $\y^2\z=\x^3+\x^2\z$에 대하여 확인하자. $[t^2-1:t(t^2-1):1]$로 $X$를 매개화하면 $\gamma$는 

    $$t\mapsto[1-3t^2:2t:(t^2-1)^2]$$

    이다. 이 매개화의 미분이 $0$이 되는 점은 $3t^2+1=0$인 두 점과 $t=\infty$이며, 이들의 image는 $X^\vee$의 서로 다른 세 점이다. 이러한 점에서 $\mu\geq2$이고 $m\geq2$이므로 보정항은 각각 $3$ 이상이다. 그 합이 $9$이므로 각각은 정확히 $3$, 즉 cusp이고 $X^\vee$는 다른 singular point를 갖지 않는다. 
3. $X$가 cuspidal cubic이면 $\deg X^\vee=6-3=3$이다. 
:::

::: 예시 11
$\operatorname{char}\mathbb{K}=0$이라 하자. Surface의 node $x$에서는 $\mu_x=1$이고, 일반적인 plane section은 $x$에서 plane curve의 node를 가지므로 $\mu_x'=1$이다. 따라서 singular point가 $\nu$개의 node뿐인 degree $a$의 surface $X\subseteq\mathbb{P}^3$에 대하여 $\delta_X=a(a-1)^2-2\nu$이다. 

$\mathbb{P}^3$의 homogeneous coordinate을 $\x,\y,\z,\t$라 하고 다음의 symmetric matrix 

$$M=\begin{pmatrix}\t&\z&\y\\\z&\t&\x\\\y&\x&\t\end{pmatrix},\qquad\det M=\t^3-\t(\x^2+\y^2+\z^2)+2\x\y\z$$

의 determinant가 정의하는 cubic surface $X$를 생각하자. $X$의 점 $M_0$의 rank가 $2$이고 $\ker M_0$이 $w=(p,q,r)$로 생성되면, $M_0$에서의 $\det$의 미분은 $0$이 아닌 상수배를 무시하고 

$$M\mapsto w^\mathsf{T}Mw=2qr\x+2pr\y+2pq\z+(p^2+q^2+r^2)\t$$

이다. $qr=pr=pq=p^2+q^2+r^2=0$인 $w\neq0$은 없으므로 이 미분은 $0$이 아니고, $M_0$은 smooth point이다. Rank가 $1$인 점은 $[1:1:1:1]$, $[1:-1:-1:1]$, $[-1:1:-1:1]$, $[-1:-1:1:1]$의 네 개이고, $\t=1$로 두었을 때 이들에서 $\det M$의 Hessian의 행렬식은 모두 $32$이므로 이들은 node이다. 따라서 $\delta_X=12-2\cdot4=4$이고 $X^\vee$는 quartic surface이다. 

위의 미분에 대한 식에 의하여 $X^\vee$는 다음의 morphism 

$$\mathbb{P}^2\rightarrow\mathbb{P}^{3\vee};\qquad[p:q:r]\mapsto[2qr:2pr:2pq:p^2+q^2+r^2]$$

의 image에 포함되고, 두 variety는 모두 $2$차원이므로 서로 같다. 즉 이 $4$개의 node를 갖는 cubic surface의 dual은 [§Degeneracy locus, ⁋예시 12](/ko/math/intersection_theory/degeneracy_loci#ex12){: data-lid="b0a69" }의 Steiner surface를 coordinate의 상수배로 옮긴 것이다. 거꾸로 Steiner surface의 dual은 [정리 2](#thm2){: data-lid="p26uh" }에 의하여 이 cubic surface이다. 따라서 Steiner surface $S$에 대하여 $\delta_S=3$이지만, $S$는 세 직선을 따라 singular이므로 이 값은 [정리 9](#thm9){: data-lid="53dl9" }로 계산되지 않는다. 

같은 식을 $10$개의 node를 갖는 일반적인 quartic symmetroid에 적용하면 ([§Degeneracy locus, ⁋예시 14](/ko/math/intersection_theory/degeneracy_loci#ex14){: data-lid="iacv8" }) 그 dual의 degree는 $36-20=16$이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
**[Lau]** G. Laumon, *Degré de la variété duale d'une hypersurface à singularités isolées*, Bull. Soc. Math. France 104 (1976), 51–63.  
