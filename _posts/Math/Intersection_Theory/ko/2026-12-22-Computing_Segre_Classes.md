---
title: "Segre class의 계산"
description: "Linear system의 base scheme의 Segre class가 base locus 밖에서의 intersection number를 결정함을 보이고, divisor와 residual scheme으로 나누어지는 closed subscheme의 Segre class를 계산하는 공식을 증명한다. Embedded component를 갖는 예들의 Segre class를 끝까지 계산하고, Segre class가 ideal의 reduction에 의해 변하지 않음을 보인다."
excerpt: "Base scheme의 Segre class, residual scheme, embedded component가 있는 예의 계산"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/computing_segre_classes
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 8

published: false
---

앞선 글에서 우리는 variety $X$의 closed subscheme $W$의 Segre class가 $W$를 따른 blowup의 exceptional divisor의 self-intersection들로 주어진다는 것을 보였다. ([§Cone과 Segre class, ⁋따름정리 10](/ko/math/intersection_theory/cones_and_segre_classes#cor10){: data-lid="sw7kq" }) 이번 글에서는 이를 이용하여 Segre class를 실제로 계산한다. 우선 Segre class가 어떠한 수를 기록하는지를 linear system의 경우에 살펴보고, 그 다음으로 $W$를 divisor와 나머지 부분으로 나누어 계산하는 공식을 증명한다. 

## Linear system의 base scheme

$n$차원 variety $X$ 위의 line bundle $\mathcal{L}$과 $0$이 아닌 유한차원 부분공간 $V\subseteq\Gamma(X,\mathcal{L})$을 생각하고, $V$의 basis를 $s_0,\ldots,s_r$이라 하자. Evaluation map $V\otimes\mathcal{L}^\vee\rightarrow\mathcal{O}_X$의 image는 ideal sheaf $\mathcal{I}$이고, 이는 $\mathcal{L}$의 local trivialization에서 $s_0,\ldots,s_r$이 나타내는 함수들로 생성된다. $\mathcal{I}$가 정의하는 closed subscheme $B$를 $V$의 *base scheme*이라 부르자. $B$의 support는 $V$가 정의하는 linear system의 base locus이다. ([\[대수다양체\] §선형계, ⁋정의 4](/ko/math/algebraic_varieties/linear_systems#def4){: data-lid="97n0m" }) 

$X\setminus B$ 위에서 $s_0,\ldots,s_r$은 $\mathcal{L}$을 globally generate하므로 morphism $X\setminus B\rightarrow\mathbb{P}^r$을 정의한다. ([\[스킴\] §인자와 선형계, §§Ample invertible sheaf](/ko/math/scheme_theory/divisors_and_linear_systems#ample-invertible-sheaf){: data-lid="qed8c" }) $B$를 따른 blowup $\pi:\widetilde{X}=\Bl_BX\rightarrow X$와 그 exceptional divisor $E$를 생각하면 이 morphism은 $\widetilde{X}$ 전체로 확장된다. 실제로 $\mathcal{I}\cdot\mathcal{O}_{\widetilde{X}}=\mathcal{O}_{\widetilde{X}}(-E)$는 $\pi^\ast s_0,\ldots,\pi^\ast s_r$로 생성되므로, 이들은 line bundle $\pi^\ast\mathcal{L}\otimes\mathcal{O}_{\widetilde{X}}(-E)$를 globally generate하는 section들이고 다음의 morphism 

$$\varphi:\widetilde{X}\rightarrow\mathbb{P}^r,\qquad\varphi^\ast\mathcal{O}(1)=\pi^\ast\mathcal{L}\otimes\mathcal{O}_{\widetilde{X}}(-E)$$

을 정의한다. 

$X$가 proper라 하고 $V$의 일반적인 원소 $n$개를 택하자. 이들에 대응되는 $\mathbb{P}^r$의 hyperplane을 $H_1,\ldots,H_n$이라 하면, $\dim\varphi(E)\leq n-1$이므로 $H_1\cap\cdots\cap H_n$은 $\varphi(E)$와 만나지 않고 $\varphi(\widetilde{X})$와는 유한히 많은 점에서만 만난다. $\varphi(\widetilde{X})$가 $n$차원이면 이 점들 위의 fiber 또한 유한하고, 그보다 작은 차원을 가지면 교집합은 공집합이다. 따라서 이 $n$개의 section의 공통된 zero 가운데 $B$ 밖에 있는 것은 유한히 많고, 이들을 중복도까지 고려하여 센 수는 $\deg(c_1(\varphi^\ast\mathcal{O}(1))^n\cap[\widetilde{X}])$이다. 한편 $B$를 고려하지 않고 $\mathcal{L}$로만 계산한 intersection number는 $\deg(c_1(\mathcal{L})^n\cap[X])$이다. 다음 명제는 두 수의 차이가 $B$의 Segre class로 주어진다는 것이다. 

::: 명제 1
위의 상황에서 $X$가 proper라 하면 다음의 식 

$$\deg\bigl(c_1(\mathcal{O}(1))^n\cap\varphi_\ast[\widetilde{X}]\bigr)=\deg\bigl(c_1(\mathcal{L})^n\cap[X]\bigr)-\deg\bigl(c(\mathcal{L}\vert_B)^n\cap s(B,X)\bigr)$$

이 성립한다. 여기서 $c(\mathcal{L}\vert_B)^n=(1+c_1(\mathcal{L}\vert_B))^n$이고, 우변의 마지막 항은 $A_0(B)$ 성분의 degree를 뜻한다. 
:::
::: 증명
$\widetilde{X}$ 위에서 $\ell=c_1(\pi^\ast\mathcal{L})$, $\varepsilon=c_1(\mathcal{O}_{\widetilde{X}}(E))$라 하면 projection formula에 의하여 좌변은 $\deg((\ell-\varepsilon)^n\cap[\widetilde{X}])$이다. 또 $\pi_\ast[\widetilde{X}]=[X]$이므로 $\deg(\ell^n\cap[\widetilde{X}])=\deg(c_1(\mathcal{L})^n\cap[X])$이고, 따라서 

$$\deg\bigl(c_1(\mathcal{L})^n\cap[X]\bigr)-\deg\bigl(c_1(\mathcal{O}(1))^n\cap\varphi_\ast[\widetilde{X}]\bigr)=\sum_{k=1}^n(-1)^{k-1}\binom{n}{k}\deg(\ell^{n-k}\varepsilon^k\cap[\widetilde{X}])$$

이다. $\pi$의 restriction을 $g:E\rightarrow B$라 하면 $\varepsilon^k\cap[\widetilde{X}]$는 $E^k\in A_{n-k}(E)$의 pushforward이므로 $\deg(\ell^{n-k}\varepsilon^k\cap[\widetilde{X}])=\deg(c_1(\mathcal{L}\vert_B)^{n-k}\cap g_\ast(E^k))$이다. [§Cone과 Segre class, ⁋따름정리 10](/ko/math/intersection_theory/cones_and_segre_classes#cor10){: data-lid="n4xg6" }에 의하여 $(-1)^{k-1}g_\ast(E^k)$는 $s(B,X)$의 $n-k$차원 성분이고, $\binom{n}{k}c_1(\mathcal{L}\vert_B)^{n-k}$은 $c(\mathcal{L}\vert_B)^n$의 degree $n-k$ 성분이다. 따라서 위의 합은 $\deg(c(\mathcal{L}\vert_B)^n\cap s(B,X))$이다. 
:::

좌변은 $\varphi$가 image 위로 generically finite이면 $[K(\widetilde{X}):K(\varphi(\widetilde{X}))]\cdot\deg\varphi(\widetilde{X})$이고, 그렇지 않으면 $0$이다. 특히 $\dim B=0$이면 $s(B,X)$는 $0$차원 성분만 가지므로, $c_1(\mathcal{L})^n\cap[X]$의 degree에서 각각의 점 $P\in B$의 중복도 $(e_BX)_P$를 뺀 것이다. ([§Cone과 Segre class, ⁋정리 13](/ko/math/intersection_theory/cones_and_segre_classes#thm13){: data-lid="1hwid" }) 앞으로 $\mathbb{P}^n$ 위의 $\mathcal{O}(1)$의 first Chern class를 $h$로 적는다. 

::: 예시 2
$\mathbb{P}^2$의 homogeneous coordinate을 $\x,\y,\z$라 하고 conic들의 linear system을 생각하자. 이 때 $\deg(c_1(\mathcal{O}(2))^2\cap[\mathbb{P}^2])=4$이다. 

1. $\x\y,\y\z,\z\x$로 생성되는 linear system의 base scheme은 세 coordinate point이고 각각 reduced이다. 따라서 중복도의 합은 $3$이고 좌변은 $4-3=1$이다. 즉 $[x:y:z]\mapsto[xy:yz:zx]$는 $\mathbb{P}^2$에서 $\mathbb{P}^2$로의 birational map이다. 
2. $\x^2,\x\y,\y\z$로 생성되는 linear system의 base scheme은 두 점 $[0:0:1]$과 $[0:1:0]$에서 support된다. $\z\neq0$에서 이 ideal은 $(\x^2,\y)$이고, 이는 regular sequence로 생성되므로 중복도는 length $2$와 같다. ([§Cone과 Segre class, ⁋보조정리 6](/ko/math/intersection_theory/cones_and_segre_classes#lem6){: data-lid="bihl1" }) $\y\neq0$에서는 $(\x,\z)$이므로 중복도는 $1$이다. 따라서 이 경우에도 좌변은 $4-3=1$이고 birational map을 얻는다. 
3. $\x^2,\x\y,\y^2$으로 생성되는 linear system의 base scheme은 $P=[0:0:1]$의 ideal의 제곱으로 정의된다. 그 length는 $3$이지만 중복도는 $4$이므로 ([§Cone과 Segre class, ⁋예시 14](/ko/math/intersection_theory/cones_and_segre_classes#ex14){: data-lid="ctrxe" }) 좌변은 $4-4=0$이다. 실제로 $\varphi$의 image는 conic이다. 
:::

$\dim B>0$이면 $s(B,X)$의 여러 차원의 성분들이 $\mathcal{L}$의 Chern class와 함께 나타난다. $B$가 smooth variety이고 $X$도 smooth이면 $s(B,X)=c(N_{B/X})^{-1}\cap[B]$이므로 이를 계산할 수 있다. 

::: 예시 3
$C\subseteq\mathbb{P}^3$를 twisted cubic, 즉 $[x:y]\mapsto[x^3:x^2y:xy^2:y^3]$의 image라 하자. $C$의 ideal은 세 quadric $\x_0\x_2-\x_1^2$, $\x_0\x_3-\x_1\x_2$, $\x_1\x_3-\x_2^2$으로 생성된다. Exact sequence $0\rightarrow T_C\rightarrow T_{\mathbb{P}^3}\vert_C\rightarrow N_{C/\mathbb{P}^3}\rightarrow0$과 $c_1(T_{\mathbb{P}^3})=4h$로부터 ([§Segre class와 Chern class, ⁋예시 12](/ko/math/intersection_theory/chern_classes#ex12){: data-lid="382o0" }) $\deg(c_1(N_{C/\mathbb{P}^3})\cap[C])=4\cdot3-2=10$이고, 따라서 $s(C,\mathbb{P}^3)=[C]-10[P]$이다. 여기서 $P$는 $C\cong\mathbb{P}^1$의 한 점이다. 그럼 $C$를 포함하는 degree $a$ surface들의 linear system에 대하여 

$$\deg\bigl(c(\mathcal{O}(a)\vert_C)^3\cap s(C,\mathbb{P}^3)\bigr)=3a\cdot3-10=9a-10$$

이다. $a=2$이면 [명제 1](#prop1){: data-lid="cn02j" }의 좌변은 $8-8=0$이다. 이 경우 linear system은 세 quadric으로 생성되고, $C$를 포함하는 일차독립인 세 quadric이 $C$ 밖에서 만나지 않는다는 것은 $\varphi:\Bl_C\mathbb{P}^3\rightarrow\mathbb{P}^2$의 image가 $2$차원이라는 것에 대응된다. $a=3$이면 좌변은 $27-17=10$이다. 즉 $C$를 포함하는 일반적인 세 cubic surface는 $C$ 밖에서 중복도까지 고려하여 $10$개의 점에서 만난다. 
:::

## Divisor와 residual scheme

$\mathbb{P}^2$에서 하나의 직선 $L$을 공통으로 포함하는 conic들과 같이, base scheme이 codimension $1$ 성분을 갖는 경우를 생각하자. 이 때에는 공통인 divisor를 먼저 분리하고 나머지를 계산할 수 있다. 

Variety $X$의 effective Cartier divisor $D$와, $D$를 포함하는 closed subscheme $W\neq X$를 생각하자. $W$와 $D$의 ideal sheaf를 $\mathcal{I}_W\subseteq\mathcal{I}_D$라 하면 $\mathcal{I}_D$는 invertible이므로 $\mathcal{I}_W=\mathcal{I}_D\cdot\mathcal{I}_R$인 ideal sheaf $\mathcal{I}_R$이 유일하게 존재한다. $\mathcal{I}_R$이 정의하는 closed subscheme $R\subseteq W$를 $D$에 대한 $W$의 *residual scheme*이라 부른다. Local equation으로 적으면, $D$가 $a$로 정의될 때 $W$의 ideal은 $aI_R$이다. 

::: 명제 4
위의 상황에서 $\dim X=n$이라 하자. 그럼 임의의 $m<n$에 대하여 $A_m(W)$에서 다음의 식 

$$\{s(W,X)\}_m=\{s(D,X)\}_m+\sum_{j=0}^{n-m-1}\binom{n-m}{j}c_1(\mathcal{O}_X(-D))^j\cap\{s(R,X)\}_{m+j}$$

이 성립한다. 여기서 $\{-\}_m$은 $m$차원 성분을 뜻한다. 
:::
::: 증명
$\pi:\widetilde{X}=\Bl_RX\rightarrow X$의 exceptional divisor를 $E$라 하자. ($R=\emptyset$이면 $\widetilde{X}=X$이고 $E=0$이다.) $\mathcal{I}_W\cdot\mathcal{O}_{\widetilde{X}}=\mathcal{O}_{\widetilde{X}}(-\pi^\ast D-E)$이므로 $\pi^{-1}(W)$는 effective Cartier divisor $\pi^\ast D+E$이다. $\pi$의 restriction을 $g:\pi^{-1}(W)\rightarrow W$라 하면 [§Cone과 Segre class, ⁋정리 9](/ko/math/intersection_theory/cones_and_segre_classes#thm9){: data-lid="ijl11" }에 의하여 $s(W,X)=g_\ast s(\pi^\ast D+E,\widetilde{X})$이고, $k=n-m$이라 하면 이로부터 

$$\{s(W,X)\}_m=(-1)^{k-1}g_\ast\bigl((\pi^\ast D+E)^k\cdot[\widetilde{X}]\bigr)$$

을 얻는다. Divisor와의 교차는 divisor에 대하여 additive이고 서로 교환하므로 ([§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="qalyt" }, [§Divisor와의 교차, ⁋따름정리 6](/ko/math/intersection_theory/intersecting_with_divisors#cor6){: data-lid="ip0um" }) $A_m(\pi^{-1}(W))$에서 

$$(-1)^{k-1}(\pi^\ast D+E)^k\cdot[\widetilde{X}]=(-1)^{k-1}(\pi^\ast D)^k\cdot[\widetilde{X}]+\sum_{l=1}^k\binom{k}{l}(-\pi^\ast D)^{k-l}\cdot\bigl((-1)^{l-1}E^l\cdot[\widetilde{X}]\bigr)$$

이다. Projection formula에 의하여 첫째 항의 pushforward는 $(-1)^{k-1}D^k\cdot[X]=\{s(D,X)\}_m$이고, 합의 $l$번째 항의 pushforward는 [§Cone과 Segre class, ⁋따름정리 10](/ko/math/intersection_theory/cones_and_segre_classes#cor10){: data-lid="lpocd" }에 의하여 $\binom{k}{l}c_1(\mathcal{O}_X(-D))^{k-l}\cap\{s(R,X)\}_{n-l}$이다. $j=k-l$로 두면 $n-l=m+j$이므로 원하는 식을 얻는다. 
:::

$\dim R=\rho$라 하면 $m>\rho$인 성분에서 $s(W,X)$는 $s(D,X)$와 같다. $R$이 $0$차원이면 $s(W,X)=s(D,X)+s(R,X)$이다. 일반적으로는 $D$와 $R$의 상호작용이 $c_1(\mathcal{O}_X(-D))$의 거듭제곱으로 나타난다. 

## Embedded component의 기여

$R$이 $D$에 포함되면 $W$의 support는 $D$와 같다. 이 때 $R$의 모든 irreducible component의 codimension이 $2$ 이상이면 $R$은 $W$의 embedded component로 나타나고, fundamental cycle은 $[W]=[D]$가 되어 $R$에 의존하지 않지만 Segre class의 낮은 차원 성분은 $R$에 의존한다. 

::: 예시 5
$\mathbb{P}^2$의 직선 $L=\{\x=0\}$과 그 위의 점 $P=[0:0:1]$을 생각하고, 다음의 ideal 

$$(\x^2,\x\y)=(\x)\cdot(\x,\y)=(\x)\cap(\x^2,\y)$$

이 정의하는 closed subscheme을 $W$라 하자. $W$는 $L$에 embedded point $P$를 더한 것이고 $[W]=[L]$이다. $D=L$에 대한 residual scheme은 $P$이므로 [명제 4](#prop4){: data-lid="hpvwq" }에 의하여 

$$s(W,\mathbb{P}^2)=s(L,\mathbb{P}^2)+s(P,\mathbb{P}^2)=\bigl([L]-h\cap[L]\bigr)+[P]=[L]$$

이다. 즉 $0$차원 성분의 degree는 $-1+1=0$이고, 이는 $s(L,\mathbb{P}^2)$의 $0$차원 성분의 degree $-1$과 다르다. 

이를 $W$를 포함하는 degree $a$ curve들로 확인하자. $a\geq2$이면 이들은 $W$를 base scheme으로 가지므로 [명제 1](#prop1){: data-lid="zhpey" }의 좌변은 

$$a^2-\deg\bigl((1+ah)^2\cap s(W,\mathbb{P}^2)\bigr)=a^2-2a$$

이다. 한편 $W$를 포함하는 degree $a$ curve는 $L$과, $P$를 지나는 degree $a-1$ curve의 합이다. $L$ 밖에서의 교차는 $P$를 지나는 일반적인 두 degree $a-1$ curve의 $P$ 밖에서의 교차이므로 그 수는 $(a-1)^2-1=a^2-2a$이고, 위의 값과 같다. $P$에 대한 조건이 없는 경우, 즉 base scheme이 $L$인 경우에는 $a^2-(2a-1)=(a-1)^2$이다. 

Normal cone을 직접 계산하여도 같은 결과를 얻는다. $W$를 따른 blowup은 $P$를 따른 blowup $\pi:\widetilde{X}\rightarrow\mathbb{P}^2$와 같고, $P$ 위의 exceptional divisor를 $E$, $L\setminus P$의 preimage의 closure를 $\widetilde{L}$이라 하면 $\pi^\ast L=\widetilde{L}+E$이므로 $\mathbb{P}(C_{W/\mathbb{P}^2})$는 divisor $F=\pi^\ast L+E=\widetilde{L}+2E$이다. 즉 $C_{W/\mathbb{P}^2}$는 $L$ 위로 dominant인 중복도 $1$의 component와, embedded point $P$ 위에 놓인 중복도 $2$의 component를 갖는다. $\deg(E\cdot[E])=-1$, $\deg(\pi^\ast L\cdot[E])=0$, $\deg(\pi^\ast L\cdot[\widetilde{L}])=1$로부터 $\deg(E\cdot[\widetilde{L}])=1$이고 $\deg(\widetilde{L}\cdot[\widetilde{L}])=0$이므로 

$$-\deg(F\cdot[\widetilde{L}])=-(0+2)=-2,\qquad-2\deg(F\cdot[E])=-2(1-2)=2$$

이다. 앞의 수는 첫째 component의, 뒤의 수는 둘째 component의 $0$차원 성분에 대한 기여이고 그 합은 $0$이다. 
:::

즉 $s(W,\mathbb{P}^2)$의 $0$차원 성분이 $0$인 것은 normal cone의 서로 다른 두 component의 기여가 상쇄된 결과이다. $\dim R>0$이면 [명제 4](#prop4){: data-lid="23su3" }의 $j>0$인 항이 나타난다. 

::: 예시 6
$\mathbb{P}^3$의 homogeneous coordinate을 $\x,\y,\z,\w$라 하고, 평면 $H=\{\x=0\}$에 직선 $\ell=\{\x=\y=0\}$을 embedded component로 더한 closed subscheme $W$를 생각하자. 즉 $W$의 ideal은 $(\x^2,\x\y)$이고 $D=H$, $R=\ell$이다. $n=3$이고 $N_{\ell/\mathbb{P}^3}=\mathcal{O}(1)\oplus\mathcal{O}(1)$이므로 

$$s(H,\mathbb{P}^3)=[H]-h\cap[H]+h^2\cap[H],\qquad s(\ell,\mathbb{P}^3)=[\ell]-2h\cap[\ell]$$

이다. [명제 4](#prop4){: data-lid="7fjl7" }를 $m=2,1,0$에 대하여 적으면 다음을 얻는다. 

$$\begin{aligned}\{s(W,\mathbb{P}^3)\}_2&=[H],\\\{s(W,\mathbb{P}^3)\}_1&=-h\cap[H]+[\ell],\\\{s(W,\mathbb{P}^3)\}_0&=h^2\cap[H]-2h\cap[\ell]-3h\cap[\ell]\end{aligned}$$

마지막 식의 $-3h\cap[\ell]$은 $j=1$인 항 $\binom{3}{1}c_1(\mathcal{O}(-1))\cap\{s(\ell,\mathbb{P}^3)\}_1$이다. $A_1(H)$에서 $h\cap[H]=[\ell]$이므로 $1$차원 성분은 $0$이고, $0$차원 성분의 degree는 $1-2-3=-4$이다. 즉 

$$s(W,\mathbb{P}^3)=[H]-4[P]$$

이다. 여기서 $P$는 $H$의 한 점이다. 

$W$를 포함하는 degree $a$ surface들에 대하여 [명제 1](#prop1){: data-lid="r5oz4" }의 좌변은 $a^3-(3a^2-4)$이다. $a=2$이면 이는 $0$이고, $\x^2,\x\y$로 생성되는 linear system의 image가 $\mathbb{P}^1$인 것과 맞는다. $a=3$이면 이는 $27-23=4$이다. $W$를 포함하는 cubic surface는 $H$와, $\ell$을 포함하는 quadric의 합이므로 이 수는 $\ell$을 포함하는 일반적인 세 quadric의 $\ell$ 밖에서의 intersection number이다. 이를 $\ell$에 대하여 직접 계산하면 

$$8-\deg\bigl((1+2h)^3\cap s(\ell,\mathbb{P}^3)\bigr)=8-(6-2)=4$$

이고 두 값은 같다. 
:::

[명제 4](#prop4){: data-lid="qzz0g" }는 $R$이 $D$에 포함되는지에 의존하지 않는다. 가령 $(\x\y,\x\z)$는 평면 $\x=0$과 이에 포함되지 않는 직선 $\y=\z=0$의 합집합을 정의하고, 이 경우 $W$는 embedded component를 갖지 않지만 $s(W,\mathbb{P}^3)$의 각 성분의 $\mathbb{P}^3$에서의 degree는 [예시 6](#ex6){: data-lid="ll1qw" }의 것과 같다. 

## Ideal의 reduction

[예시 2](#ex2){: data-lid="o0i7j" }의 셋째 경우의 base scheme은 $\x^2,\x\y,\y^2$으로 정의되지만, 이 가운데 $\x^2,\y^2$만을 사용하여도 중복도는 변하지 않는다. ([§Cone과 Segre class, ⁋예시 14](/ko/math/intersection_theory/cones_and_segre_classes#ex14){: data-lid="2oo46" }) 다음은 이 현상을 일반적으로 설명한다. 

::: 명제 7
Variety $X$의 $0$이 아닌 coherent ideal sheaf $\mathcal{I}\subseteq\mathcal{I}'$이 어떤 $m\geq0$에 대하여 $\mathcal{I}'^{m+1}=\mathcal{I}\cdot\mathcal{I}'^m$을 만족한다 하고, 이들이 정의하는 closed subscheme을 각각 $W,W'$이라 하자. 그럼 $W$와 $W'$의 support는 같고, 이를 $Y$라 하면 $A_\ast(Y)$에서 $s(W,X)=s(W',X)$이다. 
:::
::: 증명
$\mathcal{I}'^{m+1}\subseteq\mathcal{I}\subseteq\mathcal{I}'$이므로 $W$와 $W'$의 support는 같다. $\pi:\Bl_{W'}X\rightarrow X$의 exceptional divisor를 $E'$이라 하고 그 ideal sheaf를 $\mathcal{J}'=\mathcal{I}'\cdot\mathcal{O}_{\Bl_{W'}X}$이라 하자. 가정에 의하여 $\mathcal{J}'^{m+1}=(\mathcal{I}\cdot\mathcal{O}_{\Bl_{W'}X})\cdot\mathcal{J}'^m$이고 $\mathcal{J}'$은 invertible이므로 $\mathcal{I}\cdot\mathcal{O}_{\Bl_{W'}X}=\mathcal{J}'$이다. 즉 $\pi^{-1}(W)=\pi^{-1}(W')=E'$이다. $\pi$는 birational proper morphism이므로 [§Cone과 Segre class, ⁋정리 9](/ko/math/intersection_theory/cones_and_segre_classes#thm9){: data-lid="l7iv0" }에 의하여 $s(W,X)$와 $s(W',X)$는 모두 $s(E',\Bl_{W'}X)$의 pushforward이다. 
:::

$\mathcal{I}$가 위의 조건을 만족할 때 $\mathcal{I}$를 $\mathcal{I}'$의 *reduction*이라 부른다. 가령 $(\x,\y)^2\cdot(\x,\y)^2=(\x^2,\y^2)\cdot(\x,\y)^2$이므로 $(\x^2,\y^2)$은 $(\x,\y)^2$의 reduction이다. 두 ideal이 정의하는 scheme의 length는 $4$와 $3$으로 다르지만 Segre class는 같고, 따라서 [명제 1](#prop1){: data-lid="c9oq0" }에 나타나는 intersection number도 같다. 반면 [예시 5](#ex5){: data-lid="w5k26" }의 $(\x^2,\x\y)$는 $(\x)$의 reduction이 아니다. $P$에서 $\x^{m+1}\in(\x^2,\x\y)\cdot(\x^m)$이라면 $\x^{m+1}$이 $\x^{m+1}(\x,\y)$에 속해야 하기 때문이다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
