---
title: "Bézout 정리의 정밀화"
description: "사영공간의 subvariety들의 교차를 이들의 join과 linear subspace의 교차로 바꾸고, distinguished variety의 기여의 degree를 cone의 closure의 degree로 계산한다. 이로부터 교집합의 irreducible component들의 degree의 합이 degree의 곱 이하라는 것과, 각 component의 기여에 대한 하한을 증명한다."
excerpt: "Join과 linear subspace의 교차, component들의 degree의 합의 상한, distinguished variety의 기여의 하한"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/refined_bezout_theorem
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 19

published: false
---

$\mathbb{P}^n$의 subvariety $V_1,\ldots,V_r$의 교차가 기대한 차원을 가지면, degree의 곱 $\prod_j\deg V_j$는 교집합의 component들의 degree를 중복도까지 고려하여 더한 것이다. 교차가 기대한 차원보다 커지면 intersection product는 distinguished variety들의 기여로 나누어지는데, 일반적인 ambient variety에서는 이 기여의 degree가 음수일 수도 있었다. 이번 글에서는 $\mathbb{P}^n$에서는 모든 기여의 degree가 양수이고, 나아가 distinguished variety의 degree보다 작지 않다는 것을 증명한다. 이를 위해 우리는 우선 $V_1,\ldots,V_r$의 교차를 더 큰 projective space 안의 한 variety와 linear subspace의 교차로 바꾼다. 

이 글에서 $\mathbb{P}^n$의 closed subscheme $X$ 위의 hyperplane class $c_1(\mathcal{O}(1)\vert_X)$를 $h$로 적고, $\alpha\in A_k(X)$에 대하여 

$$\deg\alpha=\deg(h^k\cap\alpha)\in\mathbb{Z}$$

로 적는다. $\alpha=[X]$이고 $X$가 variety이면 이는 $X$의 degree이다. ([§Divisor와의 교차, ⁋명제 10](/ko/math/intersection_theory/intersecting_with_divisors#prop10){: data-lid="c0nuf" }) $k\geq1$차원 subvariety $V$를 포함하지 않는 hyperplane $H$를 택하면 $V\cap H$는 공집합이 아닌 effective Cartier divisor이고 $h\cap[V]$는 그 fundamental cycle로 나타내어진다. 따라서 $k$에 대한 귀납법에 의하여 임의의 subvariety의 degree는 양수이고, effective cycle이 정의하는 class의 degree는 음수가 아니다. 

## Linear subspace와의 교차

한 variety를 hyperplane으로 자르는 경우에는 degree를 직접 따라갈 수 있다. 

::: 보조정리 1
$X\subseteq\mathbb{P}^M$이 subvariety이고 $L\subseteq\mathbb{P}^M$이 linear subspace라 하자. $X\cap L$의 irreducible component들을 $Z_1,\ldots,Z_s$라 하면 $\sum_{i=1}^s\deg Z_i\leq\deg X$이다. 
:::
::: 증명
$L=H_1\cap\cdots\cap H_d$를 만족하는 hyperplane $H_1,\ldots,H_d$를 택하고, $X_l=X\cap H_1\cap\cdots\cap H_l$의 irreducible component들의 degree의 합을 $\delta_l$이라 하자. $\delta_0=\deg X$이므로 $\delta_{l+1}\leq\delta_l$을 보이면 된다. $X_l$의 irreducible component를 $Y_1,\ldots,Y_m$이라 하면 $X_{l+1}$은 $Y_i\cap H_{l+1}$들의 합집합이므로, $X_{l+1}$의 irreducible component는 모두 어떤 $Y_i\cap H_{l+1}$의 irreducible component이다. 따라서 각각의 $i$에 대하여 $Y_i\cap H_{l+1}$의 irreducible component들의 degree의 합이 $\deg Y_i$ 이하임을 보이면 충분하다. $Y_i\subseteq H_{l+1}$이면 이 합은 $\deg Y_i$이고, $Y_i$가 $H_{l+1}$에 속하지 않는 한 점이면 이 합은 $0$이다. $\dim Y_i\geq1$이고 $Y_i\not\subseteq H_{l+1}$이면 $h\cap[Y_i]$는 effective Cartier divisor $Y_i\cap H_{l+1}$의 fundamental cycle $\sum_jn_j[T_j]$, $n_j\geq1$로 나타내어지므로 $\sum_j\deg T_j\leq\sum_jn_j\deg T_j=\deg Y_i$이다. 
:::

이 보조정리에서는 $L$의 codimension이 $X$의 차원보다 커도 된다. 

## Join

이제 subvariety $V_1,\ldots,V_r\subseteq\mathbb{P}^n$이 주어졌다 하고 $M=r(n+1)-1$이라 하자. $\mathbb{P}^M$의 homogeneous coordinate을 $n+1$개씩 묶어 $[\x^{(1)}:\cdots:\x^{(r)}]$, $\x^{(j)}=(\x^{(j)}_0,\ldots,\x^{(j)}_n)$으로 적자. 각각의 $j$에 대하여 $V_j$의 homogeneous ideal의 원소를 변수 $\x^{(j)}$에 대한 식으로 쓴 것들이 모두 모여 정의하는 $\mathbb{P}^M$의 closed subscheme을 $V_1,\ldots,V_r$의 *join*이라 부르고 $J=J(V_1,\ldots,V_r)$로 적는다. $r=2$이면, $\mathbb{P}^{2n+1}$의 서로 만나지 않는 두 linear subspace $\{\x^{(2)}=0\}$과 $\{\x^{(1)}=0\}$에 $V_1$과 $V_2$를 각각 넣었을 때 $J$는 $V_1$의 점과 $V_2$의 점을 잇는 직선들의 합집합이다. 

::: 명제 2
$J=J(V_1,\ldots,V_r)$에 대하여 다음이 성립한다. 

1. $J$는 $\sum_j\dim V_j+r-1$차원 variety이고 $\deg J=\prod_j\deg V_j$이다. 
2. $L=\{\x^{(1)}=\cdots=\x^{(r)}\}\subseteq\mathbb{P}^M$은 codimension $(r-1)(n+1)$의 linear subspace이고, isomorphism $\mathbb{P}^n\cong L$, $[x]\mapsto[x:\cdots:x]$에 의하여 $\mathbb{P}^n$의 closed subscheme으로서 $L\cap J=V_1\cap\cdots\cap V_r$이다. 
:::
::: 증명
1. $V_j$의 homogeneous coordinate ring을 $S_j$, $k_j=\dim V_j$라 하면 $J$의 homogeneous coordinate ring은 $S=S_1\otimes_\mathbb{K}\cdots\otimes_\mathbb{K}S_r$이다. 각각의 $S_j$는 finitely generated integral domain이므로 $S$ 또한 integral domain이고 ([§Flat pullback과 localization, §§Exterior product](/ko/math/intersection_theory/flat_pullback#exterior-product){: data-lid="1j96l" }) 따라서 $J$는 variety이다. $S$의 차원은 $\sum_j(k_j+1)$이므로 $\dim J=\sum_jk_j+r-1$이다. 

    한편 [§Cone과 Segre class, ⁋보조정리 12](/ko/math/intersection_theory/cones_and_segre_classes#lem12){: data-lid="eig0f" }를 $Z$가 한 점인 경우에 적용하면, 충분히 큰 $t$에 대하여 $\dim_\mathbb{K}(S_j)_t$는 leading coefficient가 $\deg V_j/k_j!$인 degree $k_j$의 polynomial이다. 이러한 polynomial은 $\binom{t+l}{l}$, $0\leq l\leq k_j$의 일차결합으로 쓰이고 이 때 $\binom{t+k_j}{k_j}$의 계수는 $\deg V_j$이다. $\sum_{t\geq0}\binom{t+l}{l}q^t=(1-q)^{-l-1}$이므로 

    $$\sum_{t\geq0}\dim_\mathbb{K}(S_j)_tq^t=\frac{Q_j(q)}{(1-q)^{k_j+1}},\qquad Q_j\in\mathbb{Q}[q],\quad Q_j(1)=\deg V_j$$

    이다. $S$에 대한 같은 급수는 이들의 곱이고 $\dim J+1=\sum_j(k_j+1)$이므로, 위의 논의를 거꾸로 적용하면 $\deg J=\prod_jQ_j(1)=\prod_j\deg V_j$이다. 
2. $L$은 $(r-1)(n+1)$개의 일차독립인 일차식 $\x^{(j)}_i-\x^{(1)}_i$, $2\leq j\leq r$로 정의된다. $J$의 식에 $\x^{(1)}=\cdots=\x^{(r)}=\x$를 대입하면 $V_1,\ldots,V_r$의 homogeneous ideal의 합을 얻고, 이는 $V_1\cap\cdots\cap V_r$을 정의한다. 
:::

[보조정리 1](#lem1){: data-lid="2pz8b" }을 $J$와 $L$에 적용하면 다음을 얻는다. 

::: 따름정리 3
Subvariety $V_1,\ldots,V_r\subseteq\mathbb{P}^n$에 대하여 $V_1\cap\cdots\cap V_r$의 irreducible component들을 $Z_1,\ldots,Z_s$라 하면 $\sum_{i=1}^s\deg Z_i\leq\prod_{j=1}^r\deg V_j$이다. 
:::

$r=2$인 경우의 부등식이 [\[대수다양체\] §베주 정리, ⁋명제 6](/ko/math/algebraic_varieties/bezout_theorem#prop6){: data-lid="yowpp" }에서 증명 없이 진술한 것이다. 이 결과는 component들의 차원에 대해 아무것도 가정하지 않으며, 특히 $\sum_j\codim V_j>n$이어도 성립한다. 

## Diagonal과 join

[따름정리 3](#cor3){: data-lid="5mr1f" }은 교집합의 component만을 센다. Distinguished variety와 그 기여까지 비교하려면 $L$과 $J$의 교차가 $V_1,\ldots,V_r$의 교차와 같은 class를 준다는 것을 확인해야 한다. $W=V_1\cap\cdots\cap V_r$이라 하고 

$$m=\sum_{j=1}^r\dim V_j-(r-1)n$$

이라 하자. Diagonal $\Delta:\mathbb{P}^n\rightarrow(\mathbb{P}^n)^r$은 codimension $(r-1)n$의 regular embedding이므로, $V_1\times\cdots\times V_r$과의 intersection product 

$$V_1\cdot\ldots\cdot V_r=\Delta^![V_1\times\cdots\times V_r]\in A_m(W)$$

와 그 canonical decomposition이 정의된다. ([§Regular embedding의 intersection product, ⁋정의 4](/ko/math/intersection_theory/intersection_products#def4){: data-lid="0n86i" }) 이하에서 $V_1,\ldots,V_r$의 교차의 distinguished variety와 그 기여는 모두 이 canonical decomposition에 대한 것이다. $\dim J-(r-1)(n+1)=m$이므로 $L\cdot J$ 또한 $A_m(W)$의 원소이다. 

::: 명제 4
$A_m(W)$에서 $V_1\cdot\ldots\cdot V_r=L\cdot J$이고, 양변의 canonical decomposition은 같은 distinguished variety $Z_i$와 같은 중복도 $m_i$, 같은 class $\alpha_i\in A_m(Z_i)$를 갖는다. 또 $m\geq0$이면 $\deg(V_1\cdot\ldots\cdot V_r)=\prod_j\deg V_j$이다. 
:::
::: 증명
$\mathbb{P}^M$에서 모든 $\x^{(j)}$가 $0$이 아닌 open subset을 $U$라 하고 

$$p:U\rightarrow(\mathbb{P}^n)^r,\qquad[x^{(1)}:\cdots:x^{(r)}]\mapsto([x^{(1)}],\ldots,[x^{(r)}])$$

을 생각하자. $L\subseteq U$이고 $p\vert_L=\Delta$이며 $p^{-1}(V_1\times\cdots\times V_r)=J\cap U$이다. 즉 다음 diagram의 오른쪽 사각형은 cartesian이고, [명제 2](#prop2){: data-lid="pq2bh" }에 의하여 왼쪽 사각형도 cartesian이다. 

{% diagram Math/Intersection_Theory/Refined_Bezout_Theorem-1.svg width="20.03em" alt="diagonal과의 교차와 L과의 교차를 비교하는 diagram" %}

$P_i\subseteq(\mathbb{P}^n)^r$을 모든 성분의 $i$번째 homogeneous coordinate이 $0$이 아닌 affine open subset이라 하자. $p$와 $x^{(j)}_i/x^{(1)}_i$, $2\leq j\leq r$은 isomorphism $p^{-1}(P_i)\cong P_i\times(\mathbb{A}^1\setminus0)^{r-1}$을 정의하고, 이에 의하여 $L$은 $\Delta$의 image의 $(1,\ldots,1)$에서의 복사본에 대응된다. 이제 $(V_1\times\cdots\times V_r)\cap P_i=\Spec A$라 하고 $W$에 대응되는 ideal을 $I\subseteq A$라 하면, $J\cap p^{-1}(P_i)$에서의 $W$의 ideal은 $(1,\ldots,1)$에서 $0$이 되는 coordinate $u_2,\ldots,u_r$에 대하여 $(I,u_2,\ldots,u_r)$이다. $u_j$들은 $A$ 위의 변수이므로 이 ideal이 정의하는 graded ring은 $\bigl(\bigoplus_lI^l/I^{l+1}\bigr)[u_2,\ldots,u_r]$이고, 따라서 

$$C_{W/J}\cong C_{W/V_1\times\cdots\times V_r}\times\mathbb{A}^{r-1}$$

이 $P_i$ 위에서 성립한다. $V_j=\mathbb{P}^n$인 경우를 생각하면 $N_{L/\mathbb{P}^M}$과 $N_\Delta$도 같은 관계를 갖고, 이 isomorphism들은 서로 호환된다. 즉 $p$가 유도하는 vector bundle의 morphism $q:N_{L/\mathbb{P}^M}\rightarrow N_\Delta$는 전사이고 $C_{W/J}=q^{-1}(C_{W/V_1\times\cdots\times V_r})$이다. 

$q$는 rank $r-1$ vector bundle의 total space와 국소적으로 같으므로, $C_{W/V_1\times\cdots\times V_r}$의 irreducible component $C_i$들과 그 중복도 $m_i$는 $C_{W/J}$의 irreducible component $q^{-1}(C_i)$들과 그 중복도에 대응된다. $C_i$와 $q^{-1}(C_i)$의 image는 같은 $Z_i$이다. $N_\Delta\vert_{Z_i}$와 $N_{L/\mathbb{P}^M}\vert_{Z_i}$의 projection을 각각 $\pi_\Delta$, $\pi_L$이라 하면 $\pi_L=\pi_\Delta\circ q$이고, $\alpha_i=0^![C_i]$는 $\pi_\Delta^\ast\alpha_i=[C_i]$로 정해지는 class이다. 양변에 $q^\ast$를 취하면 $\pi_L^\ast\alpha_i=[q^{-1}(C_i)]$이므로 $q^{-1}(C_i)$에 대응되는 class도 $\alpha_i$이다. 이로부터 첫째 주장을 얻는다. 

$d=(r-1)(n+1)$이라 하고 linear subspace들의 열 $L=L_d\subseteq L_{d-1}\subseteq\cdots\subseteq L_0=\mathbb{P}^M$, $\codim L_l=l$을 택하자. 각각의 $L_{l+1}\rightarrow L_l$은 $\mathcal{O}(1)$의 section으로 정의되는 effective Cartier divisor이므로, [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="0aocl" }의 셋째 결과에 의하여 그 Gysin map은 $L_l\cap J$로의 pushforward와 합성하면 $h\cap-$가 된다. [§Refined Gysin homomorphism의 성질, ⁋정리 5](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm5){: data-lid="kn4oq" }에 의하여 $L\cdot J$는 이들을 차례로 $[J]$에 적용한 것이다. 따라서 $m\geq0$이면 

$$\deg(h^m\cap(L\cdot J))=\deg(h^{m+d}\cap[J])=\deg J$$

이고, 우변은 [명제 2](#prop2){: data-lid="yli25" }에 의하여 $\prod_j\deg V_j$이다. 
:::

$V_1\cdot\ldots\cdot V_r$의 normal bundle은 $T_{\mathbb{P}^n}^{\oplus(r-1)}$이지만 $L\cdot J$의 normal bundle은 line bundle들의 합 $\mathcal{O}(1)^{\oplus d}$이다. 둘의 차이는 Euler sequence에서 나타나는 trivial bundle뿐이고, [명제 4](#prop4){: data-lid="5m7rn" }는 이 차이가 canonical decomposition에 영향을 주지 않는다는 것이다. 

## Cone의 closure

$\mathcal{O}(1)^{\oplus d}$ 안의 cone은 projective space 안에서 직접 그릴 수 있다. $\mathbb{P}^{M+d}$의 homogeneous coordinate을 $[\x:\y]=[\x_0:\cdots:\x_M:\y_1:\cdots:\y_d]$로 적고, $\mathbb{P}^M=\{\y=0\}$과 $\Lambda=\{\x=0\}\cong\mathbb{P}^{d-1}$을 생각하자. 점 $w\in\mathbb{P}^M$이 나타내는 직선을 $\ell_w\subseteq\mathbb{K}^{M+1}$이라 하면 $\mathcal{O}(1)^{\oplus d}$의 $w$에서의 fiber는 $\Hom(\ell_w,\mathbb{K}^d)$이고, $\varphi\in\Hom(\ell_w,\mathbb{K}^d)$를 $0$이 아닌 $x\in\ell_w$에 대한 $[x:\varphi(x)]$로 옮기면 $\mathcal{O}(1)^{\oplus d}$의 total space와 $\mathbb{P}^{M+d}\setminus\Lambda$ 사이의 isomorphism을 얻는다. 이에 의하여 zero section은 $\mathbb{P}^M$에 대응되고, subvariety $Z\subseteq\mathbb{P}^M$ 위의 $N=\mathcal{O}(1)^{\oplus d}\vert_Z$의 total space는 $Z$ 위의 cone에서 꼭짓점들의 집합 $\Lambda$를 뺀 것이다. 

::: 명제 5
$b$차원 subvariety $Z\subseteq\mathbb{P}^M$ 위의 vector bundle $N=\mathcal{O}(1)^{\oplus d}\vert_Z$와, $Z$ 위의 $k$차원 cone인 closed subvariety $C\subseteq N$이 주어졌다 하고 $k\geq d$라 하자. $C$의 $\mathbb{P}^{M+d}$에서의 closure를 $\overline{C}$라 하고, $s(C)$의 $b$차원 성분을 $e_C[Z]$라 하자. 그럼 $e_C$는 양의 정수이고 다음이 성립한다. 

$$\deg0_N^![C]=\deg\overline{C}\geq e_C\deg Z$$
:::
::: 증명
$i:\mathbb{P}^M\rightarrow\mathbb{P}^{M+d}\setminus\Lambda$를 embedding이라 하자. $N\subseteq\mathbb{P}^{M+d}\setminus\Lambda$ 위에서 $i$의 base change는 zero section $0_N:Z\rightarrow N$이고, 둘은 모두 codimension $d$의 regular embedding이다. 따라서 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="c5rtm" }의 첫째 결과에 의하여 $0_N^![C]=i^![C]$이다. $\mathbb{P}^M\cap\Lambda=\emptyset$이므로 이는 $\mathbb{P}^{M+d}$에서의 $\mathbb{P}^M\cdot\overline{C}$와 같다. $k\geq d$이므로 [명제 4](#prop4){: data-lid="yfonq" }의 증명의 마지막 문단과 같이 그 degree는 $\deg\overline{C}$이다. 

이제 $q:\mathbb{P}(N\oplus1)\rightarrow Z$ 위에서 $\zeta=c_1(\mathcal{O}(1))$이라 하고, $h$의 $\mathbb{P}(N\oplus1)$로의 pullback도 $h$로 적자. $w\in Z$에서 $N\oplus1$의 fiber는 $\Hom(\ell_w,\mathbb{K}^d)\oplus\Hom(\ell_w,\ell_w)$이므로 $\Hom(\ell_w,\mathbb{K}^{M+1}\oplus\mathbb{K}^d)$의 부분공간이다. 그 안의 직선에 $\ell_w$를 tensor하면 $\mathbb{K}^{M+1}\oplus\mathbb{K}^d$의 직선을 얻고, 이는 morphism 

$$f:\mathbb{P}(N\oplus1)\rightarrow\mathbb{P}^{M+d},\qquad f^\ast\mathcal{O}(-1)=\mathcal{O}(-1)\otimes q^\ast\mathcal{O}_Z(-1)$$

을 정의한다. $f$의 $N$으로의 restriction은 위의 embedding $N\rightarrow\mathbb{P}^{M+d}\setminus\Lambda$이다. 따라서 $f_\ast[\mathbb{P}(C\oplus1)]=[\overline{C}]$이고, $\zeta'=f^\ast h$라 하면 $\zeta'=\zeta+h$이다. 

[§Cone과 Segre class, ⁋명제 2](/ko/math/intersection_theory/cones_and_segre_classes#prop2){: data-lid="3ba1f" }에 의하여 $\zeta\cap[\mathbb{P}(C\oplus1)]=[\mathbb{P}(C)]$이므로 

$$\begin{aligned}\deg\overline{C}-\deg\bigl(\zeta'^{k-b}h^b\cap[\mathbb{P}(C\oplus1)]\bigr)&=\deg\bigl(\zeta'^{k-b}(\zeta'^b-h^b)\cap[\mathbb{P}(C\oplus1)]\bigr)\\&=\sum_{l=0}^{b-1}\deg\bigl(\zeta'^{k-1-l}h^l\cap[\mathbb{P}(C)]\bigr)\end{aligned}$$

이다. $\zeta'$과 $h$는 모두 projective space로의 morphism을 따른 $c_1(\mathcal{O}(1))$의 pullback이다. 이러한 class를 variety에 적용하면, 그 image를 포함하지 않는 hyperplane의 pullback인 effective Cartier divisor의 cycle을 얻는다. 이를 반복하면 effective cycle $[\mathbb{P}(C)]$에 대하여 우변의 모든 항은 음수가 아니다. 

한편 $h$는 $Z$로부터 온 class이므로 $i>b$이면 $h^i=0$이다. 따라서 $\zeta'^{k-b}h^b=(\zeta+h)^{k-b}h^b=\zeta^{k-b}h^b$이고, projection formula에 의하여 

$$\deg\bigl(\zeta'^{k-b}h^b\cap[\mathbb{P}(C\oplus1)]\bigr)=\deg\bigl(h^b\cap q_\ast(\zeta^{k-b}\cap[\mathbb{P}(C\oplus1)])\bigr)=e_C\deg Z$$

이다. 마지막으로 $\mathbb{P}(C\oplus1)\rightarrow Z$는 전사이므로 [§Cone과 Segre class, ⁋보조정리 12](/ko/math/intersection_theory/cones_and_segre_classes#lem12){: data-lid="a3gym" }를 $Z$의 open subset 위에서 적용하면 $e_C>0$이다. 
:::

$e_C$는 $C$의 generic fiber를 affine space 안의 cone으로 본 것의 degree이다. 위의 부등식은 $\overline{C}$를 $\Lambda$를 포함하는 일반적인 linear subspace로 잘라 $Z$의 $\deg Z$개의 점 위의 fiber들만 남기는 것에 대응되고, $\Lambda$ 안에 생기는 교차 때문에 등호가 성립하지 않을 수 있다. 

## 기여의 하한

::: 정리 6 (Refined Bézout theorem)
Subvariety $V_1,\ldots,V_r\subseteq\mathbb{P}^n$에 대하여 $W=\bigcap_jV_j$, $V=V_1\times\cdots\times V_r$이라 하고 $m=\sum_j\dim V_j-(r-1)n\geq0$이라 하자. $V_1\cdot\ldots\cdot V_r=\sum_im_i\alpha_i$를 canonical decomposition, $Z_i$를 $\alpha_i$에 대응되는 distinguished variety라 하면 다음이 성립한다. 

1. 모든 $i$에 대하여 $\deg\alpha_i\geq\deg Z_i>0$이다. 
2. $\prod_{j=1}^r\deg V_j=\sum_im_i\deg\alpha_i\geq\sum_im_i\deg Z_i$이다. 
3. $W$의 irreducible component $Z$의 기여의 degree는 $(e_WV)_Z\deg Z$ 이상이다. 
:::
::: 증명
[명제 4](#prop4){: data-lid="q4gwo" }에 의하여 $\alpha_i$는 $L\cdot J$의 canonical decomposition에서 $C_{W/J}$의 irreducible component $C_i'$에 대응되는 class이다. $N_{L/\mathbb{P}^M}=\mathcal{O}(1)^{\oplus d}$, $d=(r-1)(n+1)$이고 $C_i'\subseteq N_{L/\mathbb{P}^M}\vert_{Z_i}$의 차원은 $\dim J=m+d\geq d$이므로, [명제 5](#prop5){: data-lid="ein7f" }에 의하여 $\deg\alpha_i\geq e_{C_i'}\deg Z_i$이다. $e_{C_i'}\geq1$이므로 첫째 결과를 얻고, 이를 [명제 4](#prop4){: data-lid="mqisk" }의 마지막 주장에 대입하면 둘째 결과를 얻는다. 

셋째 결과를 보이자. $C_{W/V}$의 irreducible component $C_i$에 대하여 $C_i'$은 $Z_i$의 open subset 위에서 $C_i\times\mathbb{A}^{r-1}$이므로 [§Cone과 Segre class, ⁋명제 4](/ko/math/intersection_theory/cones_and_segre_classes#prop4){: data-lid="4c0sj" }의 셋째 결과에 의하여 $s(C_i)$에서의 $[Z_i]$의 계수도 $e_{C_i'}$이다. 같은 명제의 첫째 결과에 의하여 $s(W,V)=\sum_im_is(C_i)$이고, $Z$는 $W$의 irreducible component이므로 $Z_i\neq Z$이면 $Z\not\subseteq Z_i$이다. 따라서 $(e_WV)_Z=\sum_{Z_i=Z}m_ie_{C_i'}$이고, $Z$의 기여의 degree는 $\sum_{Z_i=Z}m_i\deg\alpha_i\geq\sum_{Z_i=Z}m_ie_{C_i'}\deg Z$이다. 
:::

특히 $m\geq0$이면 우변의 합이 비어 있을 수 없으므로 $W\neq\emptyset$이다. 또, 몇 개의 distinguished variety의 기여를 더하여 $\prod_j\deg V_j$를 얻었다면 그 밖의 distinguished variety는 없다. 모든 기여의 degree가 양수이기 때문이다. $W$의 모든 irreducible component는 distinguished이므로 이 경우 $W$ 자체도 이들의 합집합으로 정해진다. 

$V_j$가 pure dimensional closed subscheme인 경우에도 $V=V_1\times\cdots\times V_r$에 대하여 같은 결과가 성립한다. $V_j$의 irreducible component와 그 중복도를 각각 $V_{jl}$, $n_{jl}$이라 하면 $[V]$는 $V_{1l_1}\times\cdots\times V_{rl_r}$들에 $n_{1l_1}\cdots n_{rl_r}$을 곱하여 더한 것이고, $C_{W/V}$의 fundamental cycle도 그에 따라 나누어지기 때문이다. ([§Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="7n49i" }) 

::: 예시 7
$\mathbb{P}^3$의 twisted cubic $T$를 생각하자. $T$의 homogeneous ideal은 세 quadratic form 

$$q_1=\x_0\x_2-\x_1^2,\qquad q_2=\x_0\x_3-\x_1\x_2,\qquad q_3=\x_1\x_3-\x_2^2$$

으로 생성된다. $q_2$는 smooth quadric을 정의하므로 유한 개를 제외한 $a\in\mathbb{K}$에 대하여 $q_2+aq_1$과 $q_2+aq_3$도 그러하다. $a\neq0$을 이와 같이 고르고 $q_2,q_2+aq_1,q_2+aq_3$이 정의하는 quadric을 $Q_1,Q_2,Q_3$이라 하면, 이들은 $(q_1,q_2,q_3)$을 생성하므로 scheme으로서 $Q_1\cap Q_2\cap Q_3=T$이다. 

$m=6-6=0$이고 degree의 곱은 $8$이지만 교집합은 degree $3$의 곡선 $T$뿐이다. $T\hookrightarrow Q_1\times Q_2\times Q_3$은 smooth variety 사이의 closed embedding이므로 codimension $5$의 regular embedding이고, distinguished variety는 $T$ 하나이다. [§Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="xvakc" }에 의하여 $T$의 기여는 $T_{\mathbb{P}^3}\vert_T^{\oplus2}$를 이 embedding의 normal bundle로 나눈 line bundle의 $c_1$이다. $\deg T_{\mathbb{P}^3}\vert_T=12$이고 $c_1(T_{Q_j})=2h$이므로 $\deg T_{Q_j}\vert_T=6$이며 $\deg T_T=2$이다. 따라서 기여의 degree는 

$$2\cdot12-(3\cdot6-2)=8$$

이다. $(e_WV)_T=1$이므로 [정리 6](#thm6){: data-lid="gqyyn" }의 셋째 결과가 주는 하한은 $3$이고, 실제 기여는 이보다 크다. 
:::

$W$의 component가 아닌 distinguished variety도 둘째 결과의 합에 들어간다. 따라서 $W$의 component들의 중복도와 degree만으로는 $\prod_j\deg V_j$를 설명하지 못할 수 있다. 

::: 예시 8
$\mathbb{P}^3$의 세 quadric 

$$D_1=\{\x_2\x_3=0\},\qquad D_2=\{\x_1\x_3=0\},\qquad D_3=\{\x_1\x_2=0\}$$

을 생각하자. $W=D_1\cap D_2\cap D_3$은 점 $P=[1:0:0:0]$을 지나는 세 직선 $\ell_i=\{\x_j=0\mid j\neq0,i\}$의 합집합이다. 평면 $\{\x_i=0\}$을 $H_i$라 하면 $D_1\times D_2\times D_3$은 $D_1$, $D_2$, $D_3$의 component를 하나씩 고른 여덟 개의 곱을 component로 갖고, 그 중복도는 모두 $1$이다. 이들의 교집합은 다음과 같다. 

1. $(H_2,H_1,H_1)$과 $(H_2,H_1,H_2)$의 교집합은 $\ell_3$이다. 마찬가지로 $(H_2,H_3,H_2)$와 $(H_3,H_3,H_2)$의 교집합은 $\ell_1$이고, $(H_3,H_1,H_1)$과 $(H_3,H_3,H_1)$의 교집합은 $\ell_2$이다. 
2. $(H_2,H_3,H_1)$과 $(H_3,H_1,H_2)$의 교집합은 $P$이다. 

세 평면의 교집합 $W'$은 linear subspace이므로 이들의 곱에 regular하게 embed되고, 따라서 $W'$이 유일한 distinguished variety이다. 그 기여의 degree는 $1$이다. 이들을 더하면 $D_1\cdot D_2\cdot D_3$의 distinguished variety는 $\ell_1,\ell_2,\ell_3$과 $P$이고, 각각의 기여의 degree는 $2$이다. 이들의 합은 $8$이다. 

세 직선의 기여의 합은 $6$이고 나머지 $2$는 $W$의 component가 아닌 점 $P$에서 온다. 각각의 직선에서 $(e_WV)_{\ell_i}=2$이므로 직선들의 기여는 [정리 6](#thm6){: data-lid="vuxba" }의 셋째 결과가 허용하는 가장 작은 값이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Vog]** W. Vogel, *Lectures on Results on Bezout's Theorem*, Tata Institute of Fundamental Research, 1984.
