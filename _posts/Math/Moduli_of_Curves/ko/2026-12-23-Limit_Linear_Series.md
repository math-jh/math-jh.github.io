---
title: "Limit linear series"
description: "Linear series의 vanishing sequence와 ramification을 정의하고 표수 0의 Plücker 공식을 증명한다. Smooth curve의 family가 compact type curve로 퇴화할 때 linear series의 극한이 limit linear series를 이룬다는 것을 보이고, 이로부터 일반적인 곡선에 대한 Brill–Noether 정리를 증명한다."
excerpt: "Compact type curve 위의 limit linear series와 Brill–Noether 정리의 증명"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/limit_linear_series
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 31

published: false
---

[§Brill–Noether 이론, ⁋정리 20](/ko/math/moduli_of_curves/brill_noether_theory#thm20){: data-lid="v5s41" }은 일반적인 곡선 $C$에 대하여 $W^r_d(C)$의 차원이 정확히 $\rho$라는 것이다. 이를 위해 곡선 하나를 직접 고르는 것은 어렵지만, smooth curve를 여러 component를 갖는 곡선으로 퇴화시키면 문제는 genus가 작은 component들 위의 linear series에 대한 문제로 나누어진다. 이번 글에서는 이 과정에서 smooth curve의 linear series가 남기는 자료를 limit linear series로 정의하고, 이를 이용하여 위의 정리를 증명한다. 

$\mathbb{K}$는 algebraically closed field이고, 표수에 대한 가정은 필요할 때 적는다. 앞선 글과 같이 $s=g-d+r$, $\rho(g,r,d)=g-(r+1)(g-d+r)$이고, 곡선 위의 $g^r_d$는 degree $d$ line bundle $\mathcal{L}$과 $(r+1)$차원 부분공간 $V\subseteq H^0(C,\mathcal{L})$의 쌍이다. $\mathcal{L}$이 분명하면 이를 $V$로만 적는다. 다음의 식

$$\rho(g,r,d)=(r+1)(d-r)-rg\tag{1}$$

을 자주 사용한다. 

## Vanishing sequence와 ramification

$C$를 field $k$ 위의 smooth connected projective curve, $p$를 $C$의 $k$-rational point라 하고 $V$를 $C$ 위의 $g^r_d$라 하자. $V$의 원소 가운데 $p$에서의 order가 $b$ 이상인 것들의 부분공간을 $V(-bp)=V\cap H^0(C,\mathcal{L}(-bp))$로 적으면, $V(-bp)/V(-(b+1)p)$는 $\mathcal{L}(-bp)$의 $p$에서의 fiber에 포함되므로 $1$차원 이하이다. 따라서 $0$이 아닌 $V$의 원소들이 $p$에서 갖는 order는 정확히 $r+1$가지이다. 

::: 정의 1
위의 상황에서 $0$이 아닌 $V$의 원소들의 $p$에서의 order를 $a_0(V,p)<a_1(V,p)<\cdots<a_r(V,p)$로 적고 이를 $V$의 $p$에서의 *vanishing sequence*라 부른다. 또 $\alpha_i(V,p)=a_i(V,p)-i$로 정의되는 $0\leq\alpha_0(V,p)\leq\cdots\leq\alpha_r(V,p)\leq d-r$을 *ramification sequence*, 

$$w(V,p)=\sum_{i=0}^r\alpha_i(V,p)$$

를 $p$의 *weight*라 부른다. $w(V,p)>0$이면 $p$를 $V$의 *ramification point*라 한다. 
:::

정의에 의하여 $\dim V(-bp)$는 $a_i(V,p)\geq b$인 $i$의 개수이고, 따라서

$$a_i(V,p)\geq b\iff\dim V(-bp)\geq r+1-i\tag{2}$$

이다. $w(V,p)>0$인 것은 $\alpha_r(V,p)>0$인 것, 즉 $V(-(r+1)p)\neq0$인 것과 같다. $\alpha_0(V,p)>0$이면 $p$는 $V$의 base point이다. $r\geq1$이고 $p$가 $V$의 base point가 아니며 $V$가 정의하는 $C\rightarrow\mathbb{P}^r$이 $p$의 근방에서 embedding이면 $\alpha_0(V,p)=\alpha_1(V,p)=0$이다. $k=\mathbb{C}$이고 $V=H^0(C,\omega_C)$이면 $a_i(V,p)+1$들이 $p$의 gap이고 ([\[리만 곡면\] §Canonical map, ⁋명제 7](/ko/math/riemann_surfaces/canonical_maps#prop7){: data-lid="fn54r" }), $g\geq2$일 때 ramification point는 Weierstrass point이다. 

::: 명제 2 (Plücker)
$k$의 표수가 $0$이라 하고, $C$가 genus $g$의 smooth projective geometrically connected curve이며, $V$를 $C_{\bar{k}}$로 옮긴 것의 모든 ramification point가 $k$-rational이라 하자. 그럼

$$\sum_{p\in C}w(V,p)=(r+1)d+r(r+1)(g-1)$$

이다. 특히 $C=\mathbb{P}^1$이면 이 합은 $(r+1)(d-r)=\rho(0,r,d)$이다. 
:::
::: 증명
$V$의 basis $f_0,\ldots,f_r$을 고정하고, $C$의 open subset에서 $\dd{z}$가 $\Omega_C$를 생성하는 함수 $z$와 $\mathcal{L}$의 trivialization을 택하여 $f_i$를 함수로 보자. $\partial_z$를 $\dd{z}$의 dual인 derivation이라 하고 

$$W=\det\bigl(\partial_z^jf_i\bigr)_{0\leq i,j\leq r}$$

라 하자. Trivialization을 바꾸어 모든 $f_i$에 unit $h$를 곱하면, $\partial_z^j(hf_i)$는 $h\partial_z^jf_i$에 $i$에 의존하지 않는 계수를 갖는 $f_i,\ldots,\partial_z^{j-1}f_i$의 일차결합을 더한 것이므로 $W$에는 $h^{r+1}$이 곱해진다. $z$를 $z'$으로 바꾸면 같은 이유로 $W$에는 $(\partial_{z'}z)^{0+1+\cdots+r}$이 곱해진다. 따라서 $W$들은 line bundle $\mathcal{L}^{\otimes(r+1)}\otimes\omega_C^{\otimes r(r+1)/2}$의 section을 정의한다. ([\[리만 곡면\] §Canonical map, ⁋정리 9](/ko/math/riemann_surfaces/canonical_maps#thm9){: data-lid="23bev" }의 증명은 $\mathcal{L}=\omega_C$인 경우이다.)

점 $p$에서 $z(p)=0$이라 하고, basis를 바꾸어 $f_i$의 order가 $a_i=a_i(V,p)$이고 $f_i=z^{a_i}+\cdots$라 하자. $W$에서 $z$에 대한 order가 가장 낮은 항은

$$\det\bigl(a_i(a_i-1)\cdots(a_i-j+1)\bigr)_{0\leq i,j\leq r}z^{\sum_i(a_i-i)}=\prod_{i<j}(a_j-a_i)\cdot z^{w(V,p)}$$

이고, 표수가 $0$이므로 이 계수는 $0$이 아니다. 따라서 $W$는 $0$이 아닌 section이고 $p$에서의 order는 $w(V,p)$이다. 이는 $k$를 $\bar{k}$로 바꾸어도 성립하므로 $W$의 zero는 모두 $k$-rational이고, 그 order의 합은 line bundle의 degree $(r+1)d+\frac{r(r+1)}{2}(2g-2)$이다. 
:::

이 증명에서 표수가 $0$이라는 가정은 $a_j-a_i$들이 $k$에서 $0$이 아니라는 것에 쓰였다. 따라서 이 공식은 $d$보다 큰 표수에서도 성립하지만, 표수가 작으면 성립하지 않는다. 

::: 예시 3
$\mathbb{K}$의 표수가 $p>0$이고 $V\subseteq H^0(\mathbb{P}^1,\mathcal{O}(p))$가 affine coordinate $\x$에 대하여 $1$과 $\x^p$로 생성되는 $g^1_p$라 하자. 임의의 $c\in\mathbb{K}$에 대하여 $\x^p-c^p=(\x-c)^p$이므로 $\mathbb{P}^1$의 모든 점에서 vanishing sequence는 $(0,p)$이고 weight는 $p-1$이다. 위의 $W$는 $\partial_\x\x^p=0$이므로 항등적으로 $0$이다. 서로 다른 세 점에서의 weight의 합은 $3(p-1)$이고, 이는 [명제 2](#prop2){: data-lid="wq5k0" }의 $(r+1)(d-r)=2(p-1)$보다 크다. 
:::

이제 곡선 $C$ 위의 서로 다른 점 $q_1,\ldots,q_m$과 $g^r_d$ $V$에 대하여 

$$\rho(V;q_1,\ldots,q_m)=\rho(g,r,d)-\sum_{j=1}^mw(V,q_j)$$

라 하자. [명제 2](#prop2){: data-lid="itcpw" }는 표수 $0$에서 $C=\mathbb{P}^1$이면 이 값이 점들의 선택에 관계없이 $0$ 이상이라는 것을 뜻한다. Genus가 $1$이면 점의 개수와 위치가 영향을 준다. 

::: 보조정리 4
$E$를 $\mathbb{K}$ 위의 genus $1$의 smooth projective curve라 하고 $V$를 $E$ 위의 $g^r_d$라 하자. 

1. 임의의 $q\in E$에 대하여 $\rho(V;q)\geq0$이다. 
2. 서로 다른 $p,q\in E$에 대하여 $a_i(V,p)+a_{r-i}(V,q)\leq d$이고, 등호가 성립하는 $0\leq i\leq r$의 개수를 $e$라 하면 $\rho(V;p,q)\geq1-e$이다. 
3. $p,q\in E$이고 $J(E)$에서 $\mathcal{O}_E(p-q)$의 order가 유한하지 않으면 $\rho(V;p,q)\geq0$이다. 
:::
::: 증명
식 (1)에 의하여 $\rho(1,r,d)=(r+1)(d-r)-r$이다. 

1. $a_i=a_i(V,q)$라 하자. $a_r\leq d-1$이면 모든 $i$에 대하여 $\alpha_i\leq\alpha_r\leq d-1-r$이므로 $w(V,q)\leq(r+1)(d-r)-(r+1)$이다. $a_r=d$이면 $\mathcal{L}\cong\mathcal{O}_E(dq)$이다. 이 때 $r\geq1$이면 $a_{r-1}\neq d-1$이다. 만일 $a_{r-1}=d-1$이면 divisor가 $(d-1)q+x$, $x\neq q$인 $\mathcal{L}$의 section이 존재하여 $\mathcal{O}_E(x)\cong\mathcal{O}_E(q)$인데, $h^0(\mathcal{O}_E(q))=1$이므로 $x=q$가 되어 모순이기 때문이다. 따라서 $i\leq r-1$이면 $\alpha_i\leq\alpha_{r-1}\leq d-2-(r-1)$이고, 

    $$w(V,q)\leq(d-r)+r(d-r-1)=(r+1)(d-r)-r$$

    이다. $r=0$일 때에도 이 부등식은 성립한다. 

2. 식 (2)에 의하여 $V(-a_i(V,p)p)$와 $V(-a_{r-i}(V,q)q)$의 차원은 각각 $r+1-i$와 $i+1$이다. 이들의 합은 $r+2$이므로 두 부분공간은 $0$이 아닌 원소를 공유하고, 그 divisor는 $a_i(V,p)p+a_{r-i}(V,q)q$ 이상이다. 따라서 부등식이 성립하고

    $$w(V,p)+w(V,q)=\sum_{i=0}^r\bigl(a_i(V,p)+a_{r-i}(V,q)\bigr)-r(r+1)\leq(r+1)(d-1)+e-r(r+1)$$

    이다. 우변은 $(r+1)(d-r)-(r+1)+e$이다. 

3. 등호가 성립하는 $i$에 대하여 $\mathcal{L}\cong\mathcal{O}_E(a_i(V,p)p+a_{r-i}(V,q)q)$이다. 서로 다른 $i$와 $j$에서 등호가 성립하면 $a=a_i(V,p)-a_j(V,p)\neq0$에 대하여 $\mathcal{O}_E(a(p-q))\cong\mathcal{O}_E$이므로 가정에 모순이다. 따라서 $e\leq1$이다. 
:::

## Compact type curve 위의 limit linear series

Connected projective nodal curve 가운데 dual graph가 tree인 것을 *compact type*이라 한다. ([§Stable curve, ⁋정의 10](/ko/math/moduli_of_curves/stable_curves#def10){: data-lid="e6klw" }) 이 때 모든 component는 smooth이고, 서로 다른 두 component는 많아야 한 점에서 만나며, genus는 component들의 genus의 합이다. ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 2](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop2){: data-lid="s2gv2" }) 이러한 곡선 위의 line bundle은 각 component로의 restriction으로 결정되지만, smooth curve의 line bundle의 극한은 각 component에서의 degree를 어떻게 나누느냐에 따라 여러 개가 있다. 다음 정의는 component마다 그 component에 모든 degree가 놓이는 극한을 택하여 함께 기록하는 것이다. 

::: 정의 5
$X$를 compact type curve라 하자. $X$ 위의 *limit $g^r_d$*는 $X$의 각 component $Y$마다 $Y$ 위의 $g^r_d$ $(\mathcal{L}_Y,V_Y)$를 하나씩 정한 것으로서, 임의의 node $p\in Y\cap Z$와 $0\leq i\leq r$에 대하여 

$$a_i(V_Y,p)+a_{r-i}(V_Z,p)\geq d\tag{3}$$

를 만족하는 것이다. $V_Y$를 이 limit $g^r_d$의 *$Y$-aspect*라 부른다. 모든 $p$와 $i$에 대하여 등호가 성립하면 이를 *refined*라 한다. 
:::

::: 명제 6
$\{V_Y\}$가 genus $g$의 compact type curve $X$ 위의 limit $g^r_d$이고 $q_1,\ldots,q_n$이 $X$의 서로 다른 smooth point라 하자. $Y$에 놓인 $X$의 node들과 $q_j$들을 $Y$의 special point라 하고, 이들 전체에 대한 $\rho(V_Y;\ldots)$의 값을 $\rho_Y$라 하자. 그럼

$$\sum_Y\rho_Y\leq\rho(g,r,d)-\sum_{j=1}^nw(V_{Y_j},q_j)$$

이다. 여기에서 $Y_j$는 $q_j$를 포함하는 component이다. 등호는 $\{V_Y\}$가 refined일 때, 그리고 그 때에만 성립한다. 
:::
::: 증명
$X$의 component가 $N$개이면 node는 $N-1$개이다. 각 node $p\in Y\cap Z$에서 식 (3)을 $i$에 대하여 더하면 

$$w(V_Y,p)+w(V_Z,p)\geq(r+1)d-r(r+1)=(r+1)(d-r)\tag{4}$$

이고, 등호는 $p$에서의 모든 부등식이 등호인 것과 같다. 식 (1)과 $\sum_Yg_Y=g$에서 $\sum_Y\rho(g_Y,r,d)=N(r+1)(d-r)-rg$이므로, 여기에서 모든 node에 대한 식 (4)의 좌변을 빼면 $N(r+1)(d-r)-rg-(N-1)(r+1)(d-r)=\rho(g,r,d)$ 이하이고, 등호는 모든 node에서 식 (4)가 등식인 것과 같다. $\sum_Y\rho_Y$는 여기에서 다시 $\sum_jw(V_{Y_j},q_j)$를 뺀 것이다. 
:::

이제 smooth curve의 $g^r_d$의 극한이 limit $g^r_d$를 준다는 것을 보이자. $R$은 [§Stable reduction 정리](/ko/math/moduli_of_curves/stable_reduction){: data-lid="egr8o" }에서와 같이 $\mathbb{K}$를 포함하고 residue field가 $\mathbb{K}$인 discrete valuation ring이고, $t$는 uniformizer, $K$는 fraction field이다. $\pi:\mathcal{C}\rightarrow\Spec R$가 generic fiber $\mathcal{C}_K$가 smooth인 prestable curve이고 special fiber $\mathcal{C}_0$이 compact type이며, $\mathcal{C}$가 regular라 하자. 마지막 가정에 의하여 $\mathcal{C}_0$의 component들은 Cartier divisor이고, 이들의 intersection number를 이용할 수 있다. Node $p\in Y\cap Z$에 대하여 $\mathcal{C}_0$에서 $p$를 떼어 얻는 두 connected subcurve 가운데 $Y$를 포함하는 것을 $Y_p$, $Z$를 포함하는 것을 $Z_p$라 하자. $\mathcal{C}_0=Y_p+Z_p$이고 두 subcurve는 $p$에서만 만난다. 따라서 $\mathcal{O}_\mathcal{C}(Z_p)$의 degree는 $Y$에서 $1$, $Z$에서 $-Y_p\cdot Z=-1$이고 나머지 component에서 $0$이다. 

::: 정리 7
위의 상황에서 $(\mathcal{L}_K,V_K)$가 $\mathcal{C}_K$ 위의 $g^r_d$라 하자. 

1. $\mathcal{C}_0$의 각 component $Y$에 대하여, $\mathcal{L}_K$의 확장인 $\mathcal{C}$ 위의 line bundle $\mathcal{L}_Y$로서 그 degree가 $Y$에서 $d$이고 다른 모든 component에서 $0$인 것이 isomorphism을 제외하고 유일하게 존재한다. 
2. $M_Y=V_K\cap H^0(\mathcal{C},\mathcal{L}_Y)$는 rank $r+1$의 free $R$-module이고, $Y$로의 restriction은 단사 $M_Y/tM_Y\rightarrow H^0(Y,\mathcal{L}_Y\vert_Y)$를 유도한다. 그 image를 $V_Y$라 하면 $(\mathcal{L}_Y\vert_Y,V_Y)$는 $Y$ 위의 $g^r_d$이다. 
3. $\{V_Y\}$는 $\mathcal{C}_0$ 위의 limit $g^r_d$이다. 
4. $\sigma$가 $\pi$의 smooth locus에 놓이는 section이고 $\sigma(0)\in Y$이면, 모든 $i$에 대하여 $a_i(V_Y,\sigma(0))\geq a_i(V_K,\sigma_K)$이다. 특히 $w(V_Y,\sigma(0))\geq w(V_K,\sigma_K)$이다. 
:::
::: 증명
1. $\mathcal{L}_K$를 정의하는 divisor의 $\mathcal{C}$에서의 closure는 $\mathcal{C}$가 regular이므로 Cartier divisor이고, 따라서 $\mathcal{L}_K$는 $\mathcal{C}$ 위의 line bundle $\mathcal{L}$로 확장된다. $\mathcal{L}$의 component들에서의 degree의 합은 $d$이다. $\mathcal{L}$에 $\mathcal{O}_\mathcal{C}(Z_p)$를 tensor하면 $Z$에서의 degree가 $1$ 줄고 이웃한 component $Y$에서의 degree가 $1$ 늘어난다. Dual graph가 connected이므로 이를 반복하여 원하는 $\mathcal{L}_Y$를 얻는다. $\mathcal{L}_Y'$이 또 다른 확장이면 $\mathcal{L}_Y'\cong\mathcal{L}_Y(D)$인, $\mathcal{C}_0$의 component들의 일차결합 $D$가 존재하고 $D\cdot D=0$이다. [§Stable reduction 정리, ⁋명제 2](/ko/math/moduli_of_curves/stable_reduction#prop2){: data-lid="897mh" }에 의하여 $D$는 $\mathcal{C}_0$의 배수이므로 $\mathcal{O}_\mathcal{C}(D)\cong\mathcal{O}_\mathcal{C}$이다. 

2. $H^0(\mathcal{C},\mathcal{L}_Y)$는 $H^0(\mathcal{C}_K,\mathcal{L}_K)$를 생성하는 finitely generated torsion-free $R$-module이므로 $M_Y$는 rank $r+1$의 free module이다. $e\in M_Y$가 $\mathcal{C}_0$에서 $0$이면 $e=te'$인 $e'\in H^0(\mathcal{C},\mathcal{L}_Y)$가 존재하고 $e'\in V_K$이므로 $e\in tM_Y$이다. 따라서 $M_Y/tM_Y$는 $H^0(\mathcal{C}_0,\mathcal{L}_Y\vert_{\mathcal{C}_0})$에 포함된다. 이제 $\mathcal{L}_Y\vert_{\mathcal{C}_0}$의 section이 $Y$에서 $0$이라 하자. $Y$와 이웃한 component에서 이는 degree $0$ line bundle의 section으로서 한 점에서 $0$이므로 항등적으로 $0$이고, 이를 반복하면 $\mathcal{C}_0$ 전체에서 $0$이다. 

3. Node $p\in Y\cap Z$를 고정하자. $\mathcal{L}_Y(-dZ_p)$의 degree는 $Y$에서 $0$, $Z$에서 $d$이고 다른 component에서 $0$이므로 첫째 결과에 의하여 $\mathcal{L}_Z=\mathcal{L}_Y(-dZ_p)$로 둘 수 있다. $t^d\mathcal{L}_Y=\mathcal{L}_Y(-dY_p-dZ_p)$이므로 

    $$t^dM_Y\subseteq M_Z\subseteq M_Y$$

    이고, 따라서 $M_Y$의 basis $e_0,\ldots,e_r$과 정수 $0\leq c_0\leq\cdots\leq c_r\leq d$로서 $t^{c_0}e_0,\ldots,t^{c_r}e_r$이 $M_Z$의 basis인 것이 존재한다. $e_i$를 $\mathcal{L}_Y$의 section으로 본 divisor를 $\operatorname{div}(e_i)$라 하자. $t^{c_i}e_i$는 $\mathcal{L}_Y(-dZ_p)$의 section이므로 $\operatorname{div}(e_i)+c_i(Y_p+Z_p)\geq dZ_p$이고 

    $$\operatorname{div}(e_i)\geq(d-c_i)Z_p$$

    이다. $\mathcal{C}$가 regular이므로 $p$에서 $Y$와 $Z_p$는 transversal하게 만나고 $\mathcal{O}_\mathcal{C}(-Z_p)\vert_Y\cong\mathcal{O}_Y(-p)$이다. 따라서 $e_i\vert_Y$의 $p$에서의 order는 $d-c_i$ 이상이다. 한편 $t^{c_i}e_i$를 $\mathcal{L}_Z=\mathcal{L}_Y(-dZ_p)$의 section으로 본 divisor는

    $$\operatorname{div}(e_i)+c_i(Y_p+Z_p)-dZ_p\geq c_iY_p$$

    이므로, 같은 이유로 $(t^{c_i}e_i)\vert_Z$의 $p$에서의 order는 $c_i$ 이상이다. $e_0\vert_Y,\ldots,e_i\vert_Y$가 생성하는 $V_Y$의 $(i+1)$차원 부분공간의 원소들은 $p$에서의 order가 $d-c_i$ 이상이므로 식 (2)에 의하여 $a_{r-i}(V_Y,p)\geq d-c_i$이고, $(t^{c_i}e_i)\vert_Z,\ldots,(t^{c_r}e_r)\vert_Z$가 생성하는 $V_Z$의 $(r+1-i)$차원 부분공간에서 $a_i(V_Z,p)\geq c_i$를 얻는다. 두 부등식을 더하면 식 (3)이다. 

4. $b=a_i(V_K,\sigma_K)$라 하고 $\sigma$의 image를 다시 $\sigma$로 적자. $N=M_Y\cap H^0(\mathcal{C},\mathcal{L}_Y(-b\sigma))$는 rank $r+1-i$이다. $te\in N$이면 $\operatorname{div}(e)+\mathcal{C}_0\geq b\sigma$이고 $\sigma$는 $\mathcal{C}_0$의 component가 아니므로 $e\in N$이다. 즉 $M_Y/N$은 torsion-free이고, $N/tN\rightarrow M_Y/tM_Y$는 단사이다. $\sigma$는 $Y$와 $\sigma(0)$에서 transversal하게 만나므로 $N$의 원소를 $Y$로 제한한 것의 $\sigma(0)$에서의 order는 $b$ 이상이다. 따라서 $\dim V_Y(-b\sigma(0))\geq r+1-i$이고, 식 (2)에서 주장을 얻는다. 
:::

증명에서는 $\mathcal{C}$가 regular라는 것을 두 번 사용하였다. 하나는 $\mathcal{L}_K$를 정의하는 divisor의 closure가 Cartier divisor라는 것이고, 다른 하나는 $Z_p$가 Cartier divisor이고 $Y$와 $p$에서 transversal하게 만난다는 것이다. Thickness가 $k\geq2$인 node, 즉 $\mathcal{C}$가 étale-local하게 $xy=t^k$인 node에서는 두 가지가 모두 성립하지 않는다. 이 점에서 $x=t=0$이 정의하는 component는 Cartier divisor가 아니고 그 $k$배가 $x$의 divisor이며, node를 지나는 section의 image도 Cartier divisor가 아니다. 처음에 $\mathcal{C}$가 regular이더라도 이러한 node는 나타난다. Geometric generic fiber의 $g^r_d$는 $K$의 finite extension $K'$ 위에서 정의될 뿐이고, $R$을 $K'$에서의 integral closure의 localization $R'$으로 바꾸면 node의 thickness는 ramification index만큼 곱해지기 때문이다. 이 때에는 node들을 blowup하여 다시 regular인 family를 얻는다. [§Stable reduction 정리, ⁋명제 5](/ko/math/moduli_of_curves/stable_reduction#prop5){: data-lid="moo6f" }의 증명에 의하면 thickness가 $k$인 node는 $k-1$개의 $\mathbb{P}^1$로 이루어진 chain으로 바뀌고, 나머지는 바뀌지 않는다. Dual graph의 edge가 path로 바뀌므로 special fiber는 여전히 compact type이다. 즉 [정리 7](#thm7){: data-lid="n3kdo" }은 원래의 special fiber에 $\mathbb{P}^1$들의 chain을 끼워 넣은 곡선에 적용된다. 

$V_K$의 ramification point 가운데 일부는 $\mathcal{C}_0$의 smooth point가 아니라 node로 갈 수 있다. 표수가 $0$이면 식 (3)이 등식이 아닌 것은 정확히 이 때문이고, 이 역시 base change와 blowup으로 없앨 수 있다. 

::: 명제 8
[정리 7](#thm7){: data-lid="a0irh" }의 상황에서 $\mathbb{K}$의 표수가 $0$이고 $\mathcal{C}_{\bar{K}}$에서 본 $V_K$의 모든 ramification point가 $K$-rational이면 $\{V_Y\}$는 refined이다. 따라서 표수 $0$에서, $\Spec R$ 위의 compact type special fiber를 갖는 family의 geometric generic fiber 위에 $g^r_d$가 주어지면, finite base change와 node들에서의 blowup 뒤에 그 limit은 refined limit $g^r_d$가 된다. 
:::
::: 증명
$V_K$의 ramification point를 $x_1,\ldots,x_m\in\mathcal{C}_K(K)$라 하자. $\pi$가 proper이므로 이들은 section $\tau_1,\ldots,\tau_m$으로 연장된다. $\mathcal{C}$가 regular이므로 이들은 $\pi$의 smooth locus에 놓인다. 실제로 $\tau_j(0)$이 node이면 이 점에서 $t$는 maximal ideal의 제곱에 속하고, $\tau_j^\ast t=t$가 $R$의 maximal ideal의 제곱에 속하게 되어 모순이다. 

$Y^\circ$를 $Y$에서 $\mathcal{C}_0$의 node들을 뺀 것이라 하자. $M_Y$의 basis에 대하여 [명제 2](#prop2){: data-lid="jwyd3" }의 $W$를 $\pi$의 relative coordinate $z$로 계산하면, $\pi$의 smooth locus에서 $\mathcal{L}_Y^{\otimes(r+1)}\otimes\omega_\pi^{\otimes r(r+1)/2}$의 section을 얻는다. 그 $\mathcal{C}_K$로의 restriction은 $V_K$의 것이고, $Y^\circ$로의 restriction은 $V_Y$의 것이므로 [명제 2](#prop2){: data-lid="qdfg3" }의 증명에 의하여 $0$이 아니다. 따라서 $Y^\circ$의 근방에서 이 section의 divisor는 $\mathcal{C}_0$의 component를 포함하지 않고, $\sum_jw(V_K,x_j)\tau_j$와 같다. 이를 $Y^\circ$로 제한하면 $q\in Y^\circ$에 대하여 

$$w(V_Y,q)=\sum_{\tau_j(0)=q}w(V_K,x_j)$$

이다. $\mathcal{C}_0$의 component가 $N$개라 하고, 모든 $Y$와 $q$에 대하여 위의 식을 더한 뒤 [명제 2](#prop2){: data-lid="m38n7" }를 $\mathcal{C}_K$와 각각의 $Y$에 적용하면

$$\sum_{p\in Y\cap Z}\bigl(w(V_Y,p)+w(V_Z,p)\bigr)=\sum_Y\bigl((r+1)d+r(r+1)(g_Y-1)\bigr)-(r+1)d-r(r+1)(g-1)$$

이다. 좌변은 모든 node에 대한 합이다. $\sum_Yg_Y=g$이므로 우변은 $(N-1)(r+1)(d-r)$이고, node는 $N-1$개이므로 모든 node에서 식 (4)는 등식이다. 

둘째 주장을 위하여 $K$를 finite extension으로 바꾸어 주어진 $g^r_d$와 그 ramification point들이 모두 $K$ 위에서 정의된다 하자. 이어서 위에서 설명한 것과 같이 node들을 blowup하면 total space가 regular이고 special fiber가 compact type인 family를 얻고, 여기에 첫째 주장을 적용하면 된다. 
:::

아래의 증명에는 refined limit이 필요하지 않다. Node로 가는 ramification은 식 (4)의 좌변을 크게 할 뿐이고, 이는 [명제 6](#prop6){: data-lid="zez8t" }의 부등식과 같은 방향이기 때문이다. 

::: 명제 9
$\mathbb{K}$의 표수가 $0$이고 $(\pi:\mathcal{C}\rightarrow\Spec R,\sigma_1,\ldots,\sigma_n)$이 $n$개의 marked point를 갖는 genus $g$의 prestable curve이며, $\mathcal{C}_K$가 smooth이고 $\mathcal{C}_0$이 compact type이라 하자. $\mathcal{C}_0$의 모든 component $Y$에 대하여, $Y$에 놓인 $\mathcal{C}_0$의 node와 marked point들을 $y_1,\ldots,y_m$이라 할 때 $Y$ 위의 모든 $g^r_d$ $V$가 $\rho(V;y_1,\ldots,y_m)\geq0$을 만족한다 하자. 그럼 geometric generic fiber $\mathcal{C}_{\bar{K}}$ 위의 모든 $g^r_d$ $V$에 대하여

$$\sum_{j=1}^nw(V,\sigma_j)\leq\rho(g,r,d)$$

이다. 특히 $\rho(g,r,d)<0$이면 $\mathcal{C}_{\bar{K}}$ 위에는 $g^r_d$가 존재하지 않는다. 
:::
::: 증명
$\mathcal{C}_{\bar{K}}$ 위의 $g^r_d$는 $K$의 어떤 finite extension $K'$ 위에서 정의된다. $R$을 $K'$에서의 integral closure를 maximal ideal에서 localize한 것 $R'$으로 바꾼 뒤, 위에서 설명한 것과 같이 node들을 blowup하여 얻은 regular prestable curve를 $\widetilde{\mathcal{C}}\rightarrow\Spec R'$이라 하자. $\sigma_j$들은 smooth locus에 놓이므로 blowup의 영향을 받지 않는다. $\widetilde{\mathcal{C}}_0$은 $\mathcal{C}_0$의 node들에 $\mathbb{P}^1$들의 chain을 끼워 넣은 곡선이다. $\mathcal{C}_0$에서 온 component는 $\widetilde{\mathcal{C}}_0$에서도 같은 점들을 special point로 가지고, 새로 생긴 component는 $\mathbb{P}^1$이므로, 가정과 [명제 2](#prop2){: data-lid="9khyx" }에 의하여 $\widetilde{\mathcal{C}}_0$의 모든 component $Y$에서 [명제 6](#prop6){: data-lid="8t97l" }의 $\rho_Y$는 $0$ 이상이다. 따라서 [정리 7](#thm7){: data-lid="gh0mj" }이 주는 limit $g^r_d$에 [명제 6](#prop6){: data-lid="jddia" }을 적용하면 

$$0\leq\rho(g,r,d)-\sum_{j=1}^nw(V_{Y_j},\sigma_j(0))\leq\rho(g,r,d)-\sum_{j=1}^nw(V,\sigma_j)$$

이다. 
:::

## 점을 찍은 일반적인 곡선

[명제 9](#prop9){: data-lid="vljta" }에서 $n=0$인 경우는 $\rho<0$일 때 어떤 smooth curve 위에 $g^r_d$가 존재하지 않는다는 것을 준다. 그러나 $\rho\geq0$일 때 $\dim W^r_d(C)\leq\rho$라는 것은 이것만으로 얻을 수 없다. $\mathcal{C}_0$ 위의 limit $g^r_d$들의 공간의 차원을 계산하더라도, 이를 generic fiber의 $G^r_d$의 차원과 비교하려면 $\mathcal{C}_0$까지 포함하는 family 전체에서 proper인 $G^r_d$를 구성하여야 하는데, [정리 7](#thm7){: data-lid="yla3e" }의 극한은 base change와 blowup에 의존하기 때문이다. 우리는 대신 차원에 대한 문제를 존재에 대한 문제로 바꾼다. 곡선에 점을 찍고 그 점들에서 ramification을 갖는다는 조건을 더하면 $\rho$가 $1$씩 줄어드므로, $\rho+1$개의 점에서 ramification을 갖는 $g^r_d$가 존재하지 않는다는 것을 보이면 된다. 이러한 비존재는 한 곡선에서만 확인하면 된다. 

::: 보조정리 10
$T$가 $\mathbb{K}$ 위에서 finite type인 scheme이고 $(\pi:\mathcal{C}\rightarrow T,\sigma_1,\ldots,\sigma_n)$이 $n$개의 marked point를 갖는 genus $g\geq1$의 smooth curve의 family라 하자. 정수 $r,d\geq0$과 $k$에 대하여, geometric fiber $\mathcal{C}_{\bar{t}}$ 위에 $\sum_jw(V,\sigma_j(\bar{t}))\geq k$인 $g^r_d$ $V$가 존재하는 $t\in T$들은 $T$의 closed subset을 이룬다. 
:::
::: 증명
Étale morphism은 open map이므로 $T$의 subset이 closed인지는 étale cover 위에서 확인할 수 있다. 따라서 $T$를 étale cover로 바꾸어 $\pi$가 section $\sigma_0$을 갖는다 하자. 그럼 $\Pic^d(\mathcal{C}/T)$는 $T$ 위에서 proper이고 $\mathcal{C}\times_T\Pic^d(\mathcal{C}/T)$ 위에 Poincaré line bundle $\mathcal{P}$가 있다. ([§Picard scheme과 Jacobian의 family, ⁋정리 6](/ko/math/moduli_of_curves/picard_schemes#thm6){: data-lid="qlw9e" }, [§Picard scheme과 Jacobian의 family, ⁋명제 2](/ko/math/moduli_of_curves/picard_schemes#prop2){: data-lid="mdnbq" }) $d+m\geq2g-1$이고 $d+m+1-g\geq r+1$인 $m\geq0$을 택하여 $E=m\sigma_0(T)$라 하고, [§Brill–Noether 이론, ⁋정의 5](/ko/math/moduli_of_curves/brill_noether_theory#def5){: data-lid="yb0h4" }의 구성을 $T$ 위에서 그대로 적용하자. 즉 $\pr_2:\mathcal{C}\times_T\Pic^d(\mathcal{C}/T)\rightarrow\Pic^d(\mathcal{C}/T)$에 대하여 $\mathcal{E}=\pr_{2\ast}\mathcal{P}(E)$는 vector bundle이고, universal subbundle $\mathcal{S}$에서 $\pr_{2\ast}(\mathcal{P}(E)\vert_E)$의 pullback으로의 morphism이 $0$이 되는 $\Gr(r+1,\mathcal{E})$의 closed subscheme을 $G$라 하자. $G$는 $T$ 위에서 proper이고, 그 geometric fiber의 점들은 $\mathcal{C}_{\bar{t}}$ 위의 $g^r_d$들이다. 

$p=\sigma_j(\bar{t})$라 하자. $\dim V(-bp)$는 $a_i(V,p)\geq b$인 $i$의 개수이므로 

$$w(V,p)=\sum_{b=1}^d\dim V(-bp)-\frac{r(r+1)}{2}$$

이다. $G$ 위에서 $V(-bp)$는 rank $b$ vector bundle로의 morphism $\mathcal{S}\rightarrow\pr_{2\ast}(\mathcal{P}\vert_{b\sigma_j})$의 fiber의 kernel이므로 그 차원은 upper semicontinuous이다. 따라서 $\sum_jw(V,\sigma_j)\geq k$인 $V$들은 $G$의 closed subset을 이루고, $G\rightarrow T$가 proper이므로 그 image도 closed이다. $G$의 closed subset의 $t$ 위의 fiber가 공집합이 아닌 것은 그 geometric fiber가 공집합이 아닌 것과 같으므로, 이 image가 주어진 subset이다. 
:::

이제 $\mathbb{K}=\mathbb{C}$라 하자. $2g-2+n>0$일 때 *일반적인* $n$-pointed genus $g$ curve에 대하여 어떤 성질이 성립한다는 것은 coarse moduli space $M_{g,n}$의 dense open subset에 속하는 모든 곡선에 대하여 성립한다는 뜻이다. ([§Stable curve의 stack, ⁋따름정리 9](/ko/math/moduli_of_curves/stack_of_stable_curves#cor9){: data-lid="hxix8" }) 

::: 정리 11 (Eisenbud–Harris)
$\mathbb{K}=\mathbb{C}$이고 $g\geq1$, $2g-2+n>0$이라 하자. $r\geq0$과 $d$를 고정하면, 일반적인 $n$-pointed genus $g$ curve $(C,p_1,\ldots,p_n)$에 대하여 $C$ 위의 모든 $g^r_d$ $V$는

$$\sum_{j=1}^nw(V,p_j)\leq\rho(g,r,d)$$

를 만족한다. 특히 $\rho(g,r,d)<0$이면 $C$ 위에는 $g^r_d$가 존재하지 않는다. 
:::
::: 증명
결론을 만족하지 않는 곡선들의 집합을 $N\subseteq M_{g,n}$이라 하자. [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="5u6ib" }에 의하여 smooth scheme으로부터의 étale cover $U\rightarrow\mathcal{M}_{g,n}$이 존재한다. 그럼 $U\rightarrow M_{g,n}$은 전사인 open map이고, $N$의 $U$에서의 preimage는 [보조정리 10](#lem10){: data-lid="qazok" }에 의하여 closed이다. 따라서 $N$은 closed이다. 한편 [§Mapping class group, ⁋정리 12](/ko/math/moduli_of_curves/mapping_class_groups#thm12){: data-lid="ktvjg" } 뒤에서 본 것과 같이 $M_{g,n}$은 $\operatorname{Teich}_{g,n}$을 $\operatorname{Mod}_{g,n}$으로 나눈 것이고 normal이다. $\operatorname{Teich}_{g,n}$은 $\mathbb{R}^{6g-6+2n}$과 homeomorphic하므로 ([§Teichmüller 공간, ⁋정리 13](/ko/math/moduli_of_curves/teichmuller_spaces#thm13){: data-lid="wmhwn" }) $M_{g,n}$은 connected이고, connected normal space이므로 irreducible이다. 그러므로 $N\neq M_{g,n}$임을 보이면, 즉 결론을 만족하는 smooth pointed curve를 하나 찾으면 충분하다. 

$Q\cong\mathbb{P}^1$ 위에 서로 다른 점 $y_1,\ldots,y_g,q_1,\ldots,q_n$을 택하고, 타원곡선 $E_1,\ldots,E_g$의 한 점을 각각 $y_1,\ldots,y_g$에 붙여 얻는 genus $g$의 compact type curve를 $X$라 하자. $X$ 위의 ample line bundle의 큰 거듭제곱을 이용하면 $H^1(X,\mathcal{O}_X(1))=0$인 embedding $X\subseteq\mathbb{P}^m$을 얻는다. [§Hilbert scheme의 국소적 성질, ⁋따름정리 8](/ko/math/moduli_of_curves/tangent_spaces_of_hilbert_schemes#cor8){: data-lid="1mbtk" }에 의하여 $[X]$는 Hilbert scheme에서 connected smooth curve들을 나타내는 점들의 closure에 속한다. $[X]$를 지나고 generic point가 이러한 점인 irreducible curve를 Hilbert scheme에서 택하고 그 normalization을 줄이면, smooth connected curve $B$와 점 $b\in B$, 그리고 $b$ 위의 fiber가 $X$이고 다른 fiber는 모두 genus $g$의 smooth curve인 family $\mathcal{C}\rightarrow B$를 얻는다. 이 family는 $q_j$들에서 smooth이므로, $B$를 $b$의 étale neighborhood로 바꾸고 줄이면 $q_1,\ldots,q_n$을 지나고 smooth locus에 놓이는 서로 만나지 않는 section $\sigma_1,\ldots,\sigma_n$을 얻는다. 

$R=\mathcal{O}_{B,b}$ 위의 family에 [명제 9](#prop9){: data-lid="hog7u" }를 적용하자. $X$의 component $Q$의 special point는 $y_i$들과 $q_j$들이고 [명제 2](#prop2){: data-lid="d7v13" }에 의하여 $\rho(V;y_1,\ldots,y_g,q_1,\ldots,q_n)\geq0$이다. $E_i$의 special point는 하나이므로 [보조정리 4](#lem4){: data-lid="nv75y" }의 첫째 결과를 적용한다. 따라서 $B$의 generic point 위의 geometric fiber는 결론을 만족한다. [보조정리 10](#lem10){: data-lid="u7d4l" }에 의하여 결론을 만족하지 않는 점들은 $B\setminus\{b\}$의 closed subset을 이루고, 이는 generic point를 포함하지 않으므로 유한집합이다. 나머지 closed point 위의 fiber가 원하는 곡선이다. 
:::

{% diagram Math/Moduli_of_Curves/Limit_Linear_Series-1.svg width="39.78em" alt="P^1에 타원곡선 E_1,…,E_g를 붙인 special fiber와, base change와 blowup 뒤에 node마다 P^1들의 chain이 끼어든 special fiber" %}

위의 그림은 증명에 쓰인 $\mathcal{C}_0=X$와, base change와 blowup 뒤의 special fiber $\widetilde{\mathcal{C}}_0$이다. $E_i$들이 $\mathcal{C}_0$의 나머지와 한 점에서만 만나므로 새로운 chain이 생긴 뒤에도 $E_i$의 special point는 하나이고, $E_i$에 대한 다른 조건은 필요하지 않다. $\rho(V;p,q)$가 음수일 수 있는 것은 [보조정리 4](#lem4){: data-lid="k0lxh" }와 같이 타원곡선이 두 점에서 나머지와 만날 때이다. 

## Brill–Noether 정리의 증명

이제 양의 차원의 $g^r_d$들의 family가 있으면 그 안에서 주어진 점에서의 ramification을 강제할 수 있음을 보이자. 이는 임의의 smooth curve에 대하여 성립하고 표수와도 관계없다. 

::: 보조정리 12
$C$가 $\mathbb{K}$ 위의 genus $g\geq1$인 smooth projective curve이고 $X\subseteq G^r_d(C)$가 차원이 $k$ 이상인 irreducible closed subset이라 하자. 그럼 $C$의 임의의 서로 다른 점 $p_1,\ldots,p_k$에 대하여, 모든 $p_j$를 ramification point로 갖는 $V\in X$가 존재한다. 
:::
::: 증명
$p\in C$라 하고, $V$가 $p$에서 ramified인 $(\mathcal{L},V)\in X$들의 집합을 $X_p$라 하자. $X$ 위의 universal subbundle $\mathcal{S}$에서 rank $r+1$ vector bundle $\pr_{2\ast}(\mathcal{P}\vert_{(r+1)p})$로의 morphism의 fiber는 $V\rightarrow H^0(\mathcal{L}\vert_{(r+1)p})$이고 그 kernel은 $V(-(r+1)p)$이다. 따라서 $X_p$는 이 morphism의 determinant의 zero locus이고, 공집합이 아니면 그 모든 component의 차원은 $\dim X-1$ 이상이다. 그러므로 $\dim X\geq1$이면 $X_p\neq\emptyset$임을 보이면 된다. 이를 보이면 $k\geq1$일 때 $X_{p_1}$의 component를 택하고, 그 차원은 $k-1$ 이상이므로 여기에 같은 논증을 $p_2,\ldots,p_k$에 대하여 차례로 적용할 수 있다. 

$\Gamma$를 $X$에 포함되는 irreducible projective curve의 normalization이라 하고, 모든 $x\in\Gamma$에 대하여 해당하는 $(\mathcal{L}_x,V_x)$가 $p$에서 unramified라 가정하자. 

우선 $\mathcal{L}_x$가 $x$에 따라 변하는 경우를 보자. 가정에 의하여 $\mathcal{S}\rightarrow\pr_{2\ast}(\mathcal{P}\vert_{(r+1)p})$는 $\Gamma$ 위에서 isomorphism이므로, $\mathcal{S}\rightarrow\pr_{2\ast}(\mathcal{P}\vert_{rp})$는 전사이고 그 kernel $\mathcal{N}$은 $x$에서의 fiber가 $V_x(-rp)$인 line bundle이다. $\mathcal{N}\rightarrow\pr_{2\ast}\mathcal{P}$는 $C\times\Gamma$ 위의 line bundle $\mathcal{P}\otimes\pr_2^\ast\mathcal{N}^\vee$의 section을 주고, 이는 각각의 fiber $C\times x$에서 $0$이 아니며 $rp$에서 $0$이다. 따라서 그 zero locus는 $r(p\times\Gamma)+D'$ 꼴의 relative effective divisor이다. $x\in\Gamma$ 위에서 $\mathcal{L}_x\cong\mathcal{O}_C(rp+D'_x)$이고, $V_x(-(r+1)p)=0$이므로 $p\notin D'_x$이다. $D'$은 proper이므로 $C$로의 projection의 image는 closed이고, $p$를 포함하지 않으므로 유한집합이다. 즉 $D'$의 support는 유한 개의 $c\times\Gamma$들의 합집합에 포함되고, $D'$은 이들의 일차결합이다. 그럼 $D'_x$는 $x$에 의존하지 않고, $\mathcal{L}_x$도 그러하므로 모순이다. 

$\mathcal{L}_x$가 일정한 $\mathcal{L}$이면 $\Gamma$의 image는 $\Gr(r+1,H^0(C,\mathcal{L}))$ 안의 projective curve이다. $W=H^0(C,\mathcal{L}(-(r+1)p))$의 $H^0(C,\mathcal{L})$에서의 codimension은 $r+1$ 이하이고, 이것이 $r+1$보다 작으면 모든 $V$가 $W$와 $0$이 아닌 원소를 공유한다. Codimension이 $r+1$이면 $V\cap W\neq0$이라는 조건은 $\det(V\rightarrow H^0(C,\mathcal{L})/W)=0$이고, 이는 $V$의 Plücker coordinate들에 대한 일차식이다. ([\[대수다양체\] §그라스만 다양체, ⁋명제 7](/ko/math/algebraic_varieties/grassmannians#prop7){: data-lid="2tald" }) Projective space 안의 curve는 모든 hyperplane과 만나므로 어떤 $x$에서 $V_x\cap W\neq0$이고, 역시 모순이다. 
:::

::: 정리 13 (Eisenbud–Harris)
$\mathbb{K}=\mathbb{C}$이고 $g\geq1$, $2g-2+n>0$이라 하자. $r\geq0$, $d$와 정수열 $0\leq\alpha^j_0\leq\cdots\leq\alpha^j_r\leq d-r$ ($1\leq j\leq n$)을 고정하고

$$\rho=\rho(g,r,d)-\sum_{j=1}^n\sum_{i=0}^r\alpha^j_i$$

라 하자. 일반적인 $n$-pointed genus $g$ curve $(C,p_1,\ldots,p_n)$에 대하여, 모든 $i,j$에 대하여 $\alpha_i(V,p_j)\geq\alpha^j_i$인 $V$들이 이루는 closed subset $G\subseteq G^r_d(C)$는 $\rho<0$이면 공집합이고, $\rho\geq0$이면 공집합이거나 모든 component의 차원이 $\rho$이다. 
:::
::: 증명
$\rho<0$이면 [정리 11](#thm11){: data-lid="vlynu" }에 의하여 $G=\emptyset$이므로 $\rho\geq0$이라 하고 $k=\rho+1$이라 하자. $M_{g,n+k}$에서 [정리 11](#thm11){: data-lid="d1al2" }의 결론을 만족하는 dense open subset의, 마지막 $k$개의 점을 잊는 전사 morphism $M_{g,n+k}\rightarrow M_{g,n}$에 의한 image는 dense constructible subset이므로 $M_{g,n}$의 dense open subset을 포함한다. $(C,p_1,\ldots,p_n)$을 그 원소라 하고, $(C,p_1,\ldots,p_{n+k})$가 [정리 11](#thm11){: data-lid="cd2r1" }의 결론을 만족하도록 $p_{n+1},\ldots,p_{n+k}$를 택하자. $G$의 component의 차원이 $k$ 이상이면 [보조정리 12](#lem12){: data-lid="u0plq" }에 의하여 $p_{n+1},\ldots,p_{n+k}$에서 모두 ramified인 $V\in G$가 존재하고

$$\sum_{j=1}^{n+k}w(V,p_j)\geq\sum_{i,j}\alpha^j_i+k=\rho(g,r,d)+1$$

이므로 모순이다. 따라서 $G$의 모든 component의 차원은 $\rho$ 이하이다. 

반대방향의 부등식은 모든 $C$에 대하여 성립한다. $C$ 위에서 $p_j$들을 포함하지 않는 degree $m\geq2g+r$의 effective divisor $E$를 택하여 [§Brill–Noether 이론, ⁋정의 5](/ko/math/moduli_of_curves/brill_noether_theory#def5){: data-lid="1fbs0" }의 $\mathcal{E}=\pr_{2\ast}\mathcal{P}(E)$와 $\Gr(r+1,\mathcal{E})$를 만들자. $b\leq d+1$이면 $\deg\mathcal{L}(E-bp_j)\geq2g-1$이므로 $\pr_{2\ast}\mathcal{P}(E-bp_j)$는 $\mathcal{E}$의 corank $b$인 subbundle이다. 이들에 대한 $\dim V\cap H^0(\mathcal{L}(E-(i+\alpha^j_i)p_j))\geq r+1-i$ ($0\leq i\leq r$)라는 조건은 각 fiber의 Grassmannian에서 codimension $\sum_i\alpha^j_i$의 Schubert variety를 정의하므로 ([\[대수다양체\] §그라스만 다양체, ⁋명제 14](/ko/math/algebraic_varieties/grassmannians#prop14){: data-lid="p9gpe" }), $\Gr(r+1,\mathcal{E})$에서도 같은 codimension의 closed subset을 정의한다. $G$는 이들 $n$개와 $G^r_d(C)$의 교집합이고, $G^r_d(C)$는 [§Brill–Noether 이론, ⁋명제 6](/ko/math/moduli_of_curves/brill_noether_theory#prop6){: data-lid="wpz7o" }의 증명과 같이 local하게 $(r+1)m$개의 식으로 정의된다. $\Gr(r+1,\mathcal{E})$는 smooth이므로 교집합의 component의 codimension은 각각의 codimension의 합 이하이고, 따라서 $G$의 모든 component의 차원은 $\rho(g,r,d)-\sum_{i,j}\alpha^j_i=\rho$ 이상이다. 
:::

$n\geq1$이면 $\rho\geq0$이어도 $G$는 공집합일 수 있다. 가령 $g=1$, $n=1$, $r=2$, $d=4$이고 $\alpha^1=(0,2,2)$이면 $\rho=4-4=0$이다. 이 조건을 만족하는 $V$는 $a_1(V,p_1)=3$, $a_2(V,p_1)=4$를 만족하여야 하는데, 이는 [보조정리 4](#lem4){: data-lid="cjue0" }의 첫째 결과의 증명에서 본 것과 같이 불가능하다. 

이제 $n=0$인 경우에 존재 정리를 더하면 [§Brill–Noether 이론, ⁋정리 20](/ko/math/moduli_of_curves/brill_noether_theory#thm20){: data-lid="88bqv" }을 얻는다. 

::: 정리 14 (Griffiths–Harris)
$\mathbb{C}$ 위의 genus $g\geq2$인 일반적인 곡선 $C$에 대하여, 모든 $r\geq0$과 $d$에 대하여 다음이 동시에 성립한다. 

1. $\rho(g,r,d)<0$이면 $G^r_d(C)$와 $W^r_d(C)$는 공집합이다. 
2. $\rho(g,r,d)\geq0$이고 $g-d+r\geq0$이면 $G^r_d(C)$와 $W^r_d(C)$는 공집합이 아니고 pure dimension $\rho(g,r,d)$이다. 
:::
::: 증명
우선 $s=g-d+r\geq1$인 $(r,d)$를 고정하자. $\rho<0$이면 $s\geq1$이므로 이는 첫째 결과의 모든 경우를 포함한다. [정리 13](#thm13){: data-lid="pg5af" }을 $n=0$에 적용하면 일반적인 $C$에 대하여 $G^r_d(C)$는 $\rho<0$이면 공집합이고, $\rho\geq0$이면 공집합이거나 pure dimension $\rho$이다. $\psi:G^r_d(C)\rightarrow W^r_d(C)$는 전사이므로 $\rho<0$이면 $W^r_d(C)=\emptyset$이다. $\rho\geq0$이면 [§Brill–Noether 이론, ⁋정리 15](/ko/math/moduli_of_curves/brill_noether_theory#thm15){: data-lid="ln3z3" }에 의하여 두 공간은 공집합이 아니고, $\dim W^r_d(C)\leq\rho$이며, [§Brill–Noether 이론, ⁋정리 3](/ko/math/moduli_of_curves/brill_noether_theory#thm3){: data-lid="dxrvf" }에 의하여 $W^r_d(C)$의 모든 component의 차원은 $\rho$ 이상이다. 

$s\geq1$인 $(r,d)$ 가운데 어떤 $C$에서 $W^r_d(C)\neq\emptyset$인 것은 유한 개이다. 이러한 $\mathcal{L}$은 $h^0(\mathcal{L})\geq r+1$과 $h^1(\mathcal{L})\geq1$을 만족하므로 $0\leq d\leq2g-2$이고 $r\leq d$이기 때문이다. 나머지 $(r,d)$에서는 모든 $C$에 대하여 $W^r_d(C)=\emptyset$이고, 위의 존재 정리에 의하여 $\rho<0$이다. $M_g$는 irreducible이므로 유한 개의 dense open subset의 교집합은 dense open subset이고, 따라서 모든 $(r,d)$에 대하여 결론이 동시에 성립한다. 

마지막으로 $s=0$이면 $\rho=g$이고 $W^r_d(C)=\Pic^d(C)$는 $g$차원이다. 이 때 $d=g+r$이다. $h^0(\mathcal{L})=r+1+a$인 $\mathcal{L}$들은 $a\geq1$일 때 $W^{r+a}_d(C)$에 속하고 $g-d+r+a=a\geq1$이므로, 앞의 결과에 의하여 그 차원은 $g-(r+a+1)a$ 이하이다. 이 위의 $\psi$의 fiber의 차원은 $(r+1)a$이므로, $G^r_d(C)$에서 이들의 preimage의 차원은 $g-a^2$ 이하이다. [§Brill–Noether 이론, ⁋명제 6](/ko/math/moduli_of_curves/brill_noether_theory#prop6){: data-lid="wj06i" }에 의하여 $G^r_d(C)$의 모든 component의 차원은 $g$ 이상이고, 따라서 모두 $g$이다. 
:::

이 결과는 $W^r_d(C)$가 reduced인지에 대해서는 아무 것도 말해 주지 않는다. 이는 [§Brill–Noether 이론, ⁋정리 21](/ko/math/moduli_of_curves/brill_noether_theory#thm21){: data-lid="pjrz7" }과 같은 Petri map에 대한 정보를 필요로 한다. 

[명제 9](#prop9){: data-lid="ka79h" }와 [정리 11](#thm11){: data-lid="xw0ue" }을 함께 사용하면 어떤 compact type curve가 $g^r_d$를 갖는 smooth curve들의 극한이 될 수 없는지도 알 수 있다. 

::: 명제 15
$\mathbb{K}=\mathbb{C}$이고 $X$가 genus $g$의 compact type curve이며 $\rho(g,r,d)<0$이라 하자. $X$의 각 component $Y$에 대하여, $Y$에 놓인 node들을 $y_1,\ldots,y_m$이라 할 때 다음 중 하나가 성립한다 하자. 

1. $Y\cong\mathbb{P}^1$이다. 
2. $Y$의 genus가 $1$이고 $m=1$이거나, $m=2$이고 $\mathcal{O}_Y(y_1-y_2)$의 order가 유한하지 않다. 
3. $Y$의 genus가 $1$ 이상이고 $(Y,y_1,\ldots,y_m)$이 주어진 $r,d$에 대하여 [정리 11](#thm11){: data-lid="fqmwg" }의 결론을 만족한다. 

그럼 $X$를 special fiber로 갖고 $\mathcal{C}_K$가 smooth인 임의의 prestable curve $\mathcal{C}\rightarrow\Spec R$에 대하여, $\mathcal{C}_{\bar{K}}$ 위에는 $g^r_d$가 존재하지 않는다. 
:::
::: 증명
[명제 2](#prop2){: data-lid="496yg" }, [보조정리 4](#lem4){: data-lid="7sjfj" }, 그리고 셋째 조건에 의하여 각각의 $Y$ 위의 모든 $g^r_d$ $V$는 $\rho(V;y_1,\ldots,y_m)\geq0$을 만족한다. 따라서 [명제 9](#prop9){: data-lid="ezzdc" }를 $n=0$에 적용하면 된다. 
:::

$X$가 stable curve이면 이는 $\overline{\mathcal{M}}_g$에서 $g^r_d$를 갖는 smooth curve들의 locus의 closure가 $X$를 나타내는 점을 포함하지 않는다는 것이다. 만일 포함한다면 이 점을 지나고 generic point가 그 locus에 속하는 곡선을 택하여, $X$를 special fiber로 갖고 geometric generic fiber 위에 $g^r_d$가 존재하는 $\Spec R$ 위의 family를 얻기 때문이다. 특히 $1\leq i\leq g/2$에 대하여, 일반적인 $(Y,y)\in M_{i,1}$과 $(Z,z)\in M_{g-i,1}$을 $y$와 $z$에서 붙인 곡선은 이 closure에 속하지 않는다. 

## Limit linear series의 개수

$\rho=0$일 때에는 특정한 compact type curve 위의 limit $g^r_d$들을 모두 구할 수 있고, 이를 [§Brill–Noether 이론, ⁋정리 15](/ko/math/moduli_of_curves/brill_noether_theory#thm15){: data-lid="jvz90" }의 수와 비교할 수 있다. 

::: 예시 16
$g=4$, $r=1$, $d=3$이면 $\rho=0$이다. $\mathbb{K}=\mathbb{C}$이고 $X$를 [정리 11](#thm11){: data-lid="5yzwa" }의 증명에서와 같이 $Q=\mathbb{P}^1$의 네 점 $0,\infty,1,\lambda$에 타원곡선 $E_1,\ldots,E_4$를 붙인 곡선이라 하자. $X$ 위의 limit $g^1_3$에 대하여 [명제 6](#prop6){: data-lid="vo2l0" }의 $\rho_Y$는 모두 $0$ 이상이고 그 합은 $0$ 이하이므로, 모든 $\rho_Y$는 $0$이고 limit은 refined이다. 

$E_i$가 node $y_i$에서 만난다 하면 $\rho_{E_i}=0$은 $a_0+a_1-1=w(V_{E_i},y_i)=\rho(1,1,3)=3$이라는 것이다. $a_1\leq3$이므로 vanishing sequence는 $(1,3)$이고, 따라서 $\mathcal{L}_{E_i}\cong\mathcal{O}_{E_i}(3y_i)$이고 $V_{E_i}$는 $2$차원 공간 $H^0(E_i,\mathcal{O}_{E_i}(2y_i))$의 image이다. 즉 $E_i$-aspect는 유일하다. Refined이므로 $V_Q$의 네 점에서의 vanishing sequence는 모두 $(0,2)$이다. 거꾸로 이러한 $V_Q$는 위의 $V_{E_i}$들과 함께 limit $g^1_3$을 이루므로, 네 점에서 weight가 $1$인 $V_Q\subseteq H^0(\mathbb{P}^1,\mathcal{O}(3))$의 개수를 세면 된다. 

$\mathcal{O}(3)$의 section을 $\x$에 대한 degree $3$ 이하의 polynomial로 보자. $V_Q$는 $0$에서 order $2$인 원소와 $\infty$에서 order $2$인 원소, 즉 degree $1$인 원소를 포함하므로, 이들을 각각 $f$와 $h=\x-b$라 하자. $f$의 degree가 $2$이면 $V_Q$의 모든 원소가 $\infty$에서 $0$이 되므로 $f=\x^2(\x-a)$라 할 수 있다. 그럼

$$f'h-fh'=\x\bigl(2\x^2-(a+3b)\x+2ab\bigr)$$

이고, 이 polynomial의 $0$이 아닌 두 zero가 $1$과 $\lambda$여야 하므로 $a+3b=2(1+\lambda)$, $ab=\lambda$이다. $a$를 소거하면

$$3b^2-2(1+\lambda)b+\lambda=0$$

이고 그 discriminant는 $4(\lambda^2-\lambda+1)$이다. $\lambda\neq0$이므로 $b\neq0$이고, 거꾸로 이 식의 해는 각각 조건을 만족하는 $V_Q$를 하나씩 준다. 따라서 limit $g^1_3$은 $\lambda^2-\lambda+1\neq0$이면 두 개이고, $\lambda^2-\lambda+1=0$이면 하나이다. 이는 [§Brill–Noether 이론, ⁋예시 17](/ko/math/moduli_of_curves/brill_noether_theory#ex17){: data-lid="xediw" }에서 hyperelliptic이 아닌 genus $4$의 곡선이 $g^1_3$을 두 개 또는 한 개 가졌던 것과 같다. 
:::

위의 $X$에서는 ramification 조건이 모두 $Q$에 모이므로 일반적인 $r,d$에 대하여 개수를 세려면 $\mathbb{P}^1$ 위의 Schubert calculus가 필요하다. 타원곡선들을 일렬로 붙이면 같은 수를 조합론적으로 얻을 수 있다. 

::: 예시 17
$\mathbb{K}=\mathbb{C}$이고 $s\geq1$, $g=(r+1)s$, $d=g+r-s$라 하자. 그럼 $\rho(g,r,d)=0$이다. 타원곡선 $E_1,\ldots,E_g$를 차례로 붙여 $E_j\cap E_{j+1}=\{p_j\}$이고 다른 교점은 없는 compact type curve $X$를 만들고, $2\leq j\leq g-1$에 대하여 $\mathcal{O}_{E_j}(p_{j-1}-p_j)$의 order가 유한하지 않다고 하자. $E_1$과 $E_g$ 위에도 같은 조건을 만족하는 점 $p_0\in E_1$과 $p_g\in E_g$를 하나씩 택한다. 이 때 $X$ 위의 limit $g^r_d$들이 모양이 $(s^{r+1})$인 standard tableau들과 일대일로 대응함을 보이자. 

$\{V_j\}$를 limit $g^r_d$라 하고 $V_j$를 그 $E_j$-aspect라 하자. [보조정리 4](#lem4){: data-lid="vt7fg" }에 의하여 $\rho(V_j;p_{j-1},p_j)\geq0$이므로 $p_0$과 $p_g$를 marked point로 하여 [명제 6](#prop6){: data-lid="460g1" }을 적용하면 

$$0\leq\sum_{j=1}^g\rho(V_j;p_{j-1},p_j)\leq-w(V_1,p_0)-w(V_g,p_g)\leq0$$

이다. 따라서 limit은 refined이고 $p_0$과 $p_g$는 ramification point가 아니며, 각각의 $\rho(V_j;p_{j-1},p_j)$는 $0$이다. [보조정리 4](#lem4){: data-lid="hhjdo" }의 둘째 결과의 증명에 의하면 마지막 조건은 $a_i(V_j,p_{j-1})+a_{r-i}(V_j,p_j)$가 정확히 하나의 $i=i_j$에서 $d$이고 나머지에서 $d-1$이라는 것과 같다. 이제 $b^{(j)}_i=d-a_{r-i}(V_j,p_j)$라 하면 $j<g$일 때 이는 $a_i(V_{j+1},p_j)$와 같다. $b^{(0)}_i=a_i(V_1,p_0)=i$라 하면 위의 조건은 

$$b^{(j)}_i=\begin{cases}b^{(j-1)}_i&i=i_j\\b^{(j-1)}_i+1&i\neq i_j\end{cases}$$

라는 것이다. $i_1,\ldots,i_j$ 가운데 $i$의 개수를 $m^{(j)}_i$라 하면 $b^{(j)}_i=i+j-m^{(j)}_i$이고, 이것이 $i$에 대하여 순증가한다는 것은 $m^{(j)}_0\geq m^{(j)}_1\geq\cdots\geq m^{(j)}_r$이라는 것이다. $p_g$가 ramification point가 아니므로 $b^{(g)}_i=d-(r-i)$이고, 따라서 모든 $i$에 대하여 $m^{(g)}_i=g-d+r=s$이다. 즉 $j$를 $i_j+1$번째 행에 차례로 적어 나가면 모양이 $(s^{r+1})$인 standard tableau를 얻는다. 

거꾸로 standard tableau가 주어지면 $b^{(j)}_i$들이 정해진다. $E=E_j$, $p=p_{j-1}$, $q=p_j$라 하고 $a_i=b^{(j-1)}_i$, $c_i=d-b^{(j)}_i$라 하자. $b^{(j)}_i$는 $j$에 대하여 감소하지 않고 $b^{(g)}_r=d$이므로 $a_i,c_i\geq0$이다. $E$ 위의 $g^r_d$ $V$로서 $a_i(V,p)=a_i$이고 $a_{r-i}(V,q)=c_i$인 것이 유일하게 존재함을 보이자. $i=i_j$에서 $a_i+c_i=d$이므로 $\mathcal{L}\cong\mathcal{O}_E(a_{i_j}p+c_{i_j}q)$이다. 임의의 $i$에 대하여 $V(-a_ip)$와 $V(-c_iq)$는 $0$이 아닌 원소를 공유하고, $\mathcal{L}(-a_ip-c_iq)$는 trivial이거나 degree $1$이므로 $h^0(\mathcal{L}(-a_ip-c_iq))=1$이다. 따라서 $V$는 이들의 generator $\sigma_i$를 모두 포함한다. $\sigma_i$의 order가 $p$에서 정확히 $a_i$이고 $q$에서 정확히 $c_i$임을 보이면, $\sigma_0,\ldots,\sigma_r$은 $p$에서의 order가 서로 다르므로 일차독립이고 이들이 생성하는 공간이 유일한 $V$이다. $i=i_j$이면 이는 자명하다. $i\neq i_j$이고 $\sigma_i$의 $p$에서의 order가 $a_i+1$이면 $\mathcal{O}_E((a_i+1)p+c_iq)\cong\mathcal{O}_E(a_{i_j}p+c_{i_j}q)$이므로 $p,q$에 대한 가정에 의하여 $c_i=c_{i_j}$인데, $c_i$는 $i$에 대하여 순감소하므로 모순이다. $q$에서의 order가 $c_i+1$인 경우에도 $a_i=a_{i_j}$가 되어 모순이다. 

그러므로 $X$ 위의 limit $g^r_d$의 개수는 $f^{(s^{r+1})}$이고 ([\[대수적 조합론\] §대칭군의 표현, ⁋정리 16](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm16){: data-lid="3is1d" }), 이는 [§Brill–Noether 이론, ⁋정리 15](/ko/math/moduli_of_curves/brill_noether_theory#thm15){: data-lid="nzpj4" }에서 $W^r_d(C)$가 유한할 때의 length와 같다. $r=1$이면 $s=1,2,3,4$에서 $1,2,5,14$이고, $g=6$, $r=2$, $d=6$이면 $5$이다. 

$p_{j-1}-p_j$의 order에 대한 가정은 필요하다. $g\geq3$이고 $2\leq j\leq g-1$에 대하여 $\mathcal{O}_{E_j}(2p_{j-1})\cong\mathcal{O}_{E_j}(2p_j)$라 하자. $1\leq j\leq g-1$일 때 $V_j=H^0(E_j,\mathcal{O}_{E_j}(2p_j))$, $j=g$일 때 $V_g=H^0(E_g,\mathcal{O}_{E_g}(2p_{g-1}))$로 두면 모든 node에서 양쪽의 vanishing sequence가 $(0,2)$이므로 이들은 refined limit $g^1_2$이다. 그러나 $\rho(g,1,2)=2-g<0$이다. $\rho_{E_1}=\rho_{E_g}=0$이고 나머지 $g-2$개의 component에서 $\rho_{E_j}=-1$이므로, 음수인 $\rho$는 node 두 점의 차가 torsion인 component들에서 온다. 
:::

[예시 17](#ex17){: data-lid="qoudw" }의 개수가 smooth curve의 $W^r_d(C)$의 length와 같다는 것은 두 수를 따로 계산하여 얻은 것이다. [정리 7](#thm7){: data-lid="nki0s" }은 smooth curve의 $g^r_d$가 limit $g^r_d$를 준다는 것이고, 거꾸로 주어진 limit $g^r_d$가 smooth curve의 $g^r_d$의 극한인지는 다른 논증이 필요하다. 

---

**참고문헌**

**[EH1]** D. Eisenbud and J. Harris, *Limit linear series: basic theory*, Inventiones Mathematicae 85 (1986), 337–371.  
**[EH2]** D. Eisenbud and J. Harris, *Divisors on general curves and cuspidal rational curves*, Inventiones Mathematicae 74 (1983), 371–418.  
**[GH]** P. Griffiths and J. Harris, *On the variety of special linear systems on a general algebraic curve*, Duke Mathematical Journal 47 (1980), 233–272.  
**[HM]** J. Harris and I. Morrison, *Moduli of curves*, Graduate Texts in Mathematics 187, Springer, 1998.
