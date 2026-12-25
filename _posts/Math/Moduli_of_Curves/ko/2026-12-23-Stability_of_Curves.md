---
title: "곡선의 Hilbert stability"
description: "Projective space 안의 곡선의 Hilbert point에 대한 stability를 monomial basis의 weight로 옮기고, complete linear system으로 embed된 smooth curve가 Hilbert stable임을 임의의 표수에서 증명한다. Pluricanonical stable curve의 stability로부터 stable curve의 moduli space가 projective임을 얻는다."
excerpt: "Hilbert point의 weight, smooth curve의 stability, potential stability와 moduli space의 projectivity"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/stability_of_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 14

published: false
---

Genus $g\geq 2$인 곡선은 canonical bundle의 거듭제곱으로 projective space에 embed되고, 그 embedding은 좌표의 선택을 무시하면 유일하다. 따라서 곡선의 moduli space는 Hilbert scheme의 부분공간을 $\SL(N+1;\mathbb{K})$로 나눈 것이고, 여기에 [§Geometric invariant theory, ⁋정리 13](/ko/math/moduli_of_curves/geometric_invariant_theory#thm13){: data-lid="78hxq" }을 적용하면 quotient를 projective scheme으로 얻을 수 있다. 이를 위해서는 곡선을 나타내는 점이 stable인지 알아야 한다. 이번 글에서는 smooth curve에 대하여 이를 증명하고, stable curve에 대한 Gieseker와 Mumford의 결과로부터 $\overline{M}_g$가 projective임을 이끌어낸다. 

$\mathbb{K}$는 임의의 표수의 algebraically closed field이다. 

## Hilbert point와 weight

$N+1$차원 벡터공간 $V$에 대하여 $\mathbb{P}^N=\mathbb{P}(V)$라 하고 $W=V^\vee=H^0(\mathbb{P}^N,\mathcal{O}(1))$이라 하자. $\mathbb{P}^N$에 놓인 degree $d$, arithmetic genus $g$의 곡선 $C$의 Hilbert polynomial은 $P(m)=dm+1-g$이다. 이 Hilbert polynomial을 갖는 $\mathbb{P}^N$의 closed subscheme들의 Hilbert scheme을 $H$라 하자. 충분히 큰 $m$을 택하면 이러한 모든 $C$에 대하여 동시에 $\Sym^mW\rightarrow H^0(C,\mathcal{O}_C(m))$이 전사이고 $h^0(C,\mathcal{O}_C(m))=P(m)$이며, 이 전사로 $C$가 결정된다. ([§Hilbert scheme, ⁋따름정리 4](/ko/math/moduli_of_curves/hilbert_schemes#cor4){: data-lid="bio2i" }) 따라서 

$$\bigwedge\nolimits^{P(m)}\Sym^mW\rightarrow\bigwedge\nolimits^{P(m)}H^0(C,\mathcal{O}_C(m))\cong\mathbb{K}$$

은 $\mathbb{P}(U_m)$의 점 $[C]_m$을 정의하고, 여기서 $U_m=(\bigwedge^{P(m)}\Sym^mW)^\vee$이다. 이를 $C$의 *$m$th Hilbert point*라 부른다. [§Hilbert scheme, ⁋명제 12](/ko/math/moduli_of_curves/hilbert_schemes#prop12){: data-lid="vztwn" }에 의하여 $C\mapsto[C]_m$은 $H$에서 $\mathbb{P}(U_m)$으로의 closed embedding이고 $\SL(V)$-equivariant이다. 

$W$의 basis $x_0,\ldots,x_N$과 각각의 $x_i$에 주어진 실수 $\rho_i$에 대하여, monomial $x_0^{i_0}\cdots x_N^{i_N}$의 weight를 $\sum_ji_j\rho_j$라 하자. $m$차 monomial들 가운데 $C$로의 제한이 $H^0(C,\mathcal{O}_C(m))$의 basis가 되는 것들을 고를 때, 그 weight의 합의 최솟값을 $w_\rho(m)$으로 적는다. 

::: 명제 1
$[C]_m$이 $\SL(V)$에 대하여 stable인 것은, $W$의 모든 basis와 모두 같지는 않은 임의의 정수들 $\rho_0,\ldots,\rho_N$에 대하여

$$w_\rho(m)<\frac{mP(m)}{N+1}\sum_{i=0}^N\rho_i\tag{1}$$

인 것과 동치이다. Semistable인 것은 같은 식에서 $<$를 $\leq$로 바꾼 것과 동치이다. 
:::
::: 증명
$\SL(V)$의 one-parameter subgroup $\lambda$는 적당한 basis에 대하여 $\lambda(t)x_i=t^{a_i}x_i$, $\sum a_i=0$으로 주어진다. $U_m$의 좌표는 $P(m)$개의 $m$차 monomial의 wedge이고, 이 좌표가 $[C]_m$에서 $0$이 아닌 것은 이 monomial들이 $H^0(C,\mathcal{O}_C(m))$의 basis로 제한되는 것과 동치이다. $U_m$은 dual이므로 이 좌표의 방향의 weight는 monomial들의 $a$에 대한 weight의 합에 $-1$을 곱한 것이다. 따라서 $\mu([C]_m,\lambda)$는 monomial basis의 $a$에 대한 weight의 합의 최댓값이고, $\mu([C]_m,\lambda^{-1})=-w_a(m)$이다. [§Geometric invariant theory, ⁋정리 13](/ko/math/moduli_of_curves/geometric_invariant_theory#thm13){: data-lid="w501l" }에 의하여 $[C]_m$이 stable인 것은 $0$이 아닌 모든 $a$에 대하여 $w_a(m)<0$인 것과 동치이다. $\rho$에 상수 $c$를 더하면 식 (1)의 양변이 $cmP(m)$씩 커지고 $\rho$에 양의 정수를 곱하면 양변에 같은 수가 곱해지므로, 이는 식 (1)과 동치이다. Semistable의 경우도 같다. 
:::

따라서 $\rho_0\geq\rho_1\geq\cdots\geq\rho_N=0$인 경우만 확인하면 된다. $F_{\leq u}\subseteq H^0(C,\mathcal{O}_C(m))$을 weight가 $u$ 이하인 monomial들이 생성하는 부분공간이라 하자. Weight가 작은 monomial부터 차례로 골라 basis를 만들면 $w_\rho(m)$이 얻어지므로, $\rho_i$가 정수일 때

$$w_\rho(m)=\sum_{u\geq 0}\codim F_{\leq u}\tag{2}$$

이다. Stable임을 보이려면 각 $F_{\leq u}$가 충분히 크다는 것을, stable이 아님을 보이려면 하나의 $\rho$에 대하여 이들이 작다는 것을 보이면 된다. 

## Linear subsystem의 degree

이제 $C$를 genus $g\geq 1$인 smooth connected projective curve, $L$을 degree $d\geq 2g+1$인 line bundle이라 하고, $C$가 complete linear system $\lvert L\rvert$으로 $\mathbb{P}^N$에 embed되어 있다 하자. 그럼 $W=H^0(C,L)$이고 $N=d-g\geq g+1\geq 2$이다. $W$의 basis $x_0,\ldots,x_N$에 대하여

$$W_j=\langle x_j,x_{j+1},\ldots,x_N\rangle$$

이라 하고, $W_j$의 base locus가 정의하는 effective divisor를 $D_j$, 그 degree를 $e_j$라 하자. $L$은 base point를 갖지 않으므로 $e_0=0$이고, $W_N$은 하나의 section이 생성하므로 $e_N=d$이며, $e_0\leq e_1\leq\cdots\leq e_N$이다. 

::: 명제 2
$0<j<N$이면 $e_j<jd/N$이다. 
:::
::: 증명
$M=L(-D_j)$라 하면 $W_j\subseteq H^0(C,M)$이므로 $h^0(M)\geq N+1-j$이다. $d'=\deg M=d-e_j$, $r'=N-j$라 하면 $0<r'<N$이고, 보일 것은 $d'/r'>d/N$이다. $H^1(C,M)=0$이면 리만-로흐 정리에 의하여 $d'+1-g\geq r'+1$이므로 ([\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋명제 3](/ko/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="kpxmp" })

$$\frac{d'}{r'}\geq 1+\frac{g}{r'}>1+\frac{g}{N}=\frac{d}{N}$$

이다. 

$H^1(C,M)\neq 0$이라 하자. $M=\mathcal{O}_C(D)$라 하고 canonical divisor $K_C$에 대하여 $r(D)=h^0(D)-1$, $r(K_C-D)=h^0(K_C-D)-1$이라 하면 둘 다 $0$ 이상이다. Divisor들의 합은 morphism

$$\lvert D\rvert\times\lvert K_C-D\rvert\rightarrow\lvert K_C\rvert$$

을 정의하고, 하나의 effective divisor를 두 effective divisor의 합으로 쓰는 방법은 유한하므로 그 fiber는 유한하다. 따라서 $r(D)+r(K_C-D)\leq g-1$이다. 이를 리만-로흐 정리 $r(D)-r(K_C-D)=d'+1-g$와 더하면 $2r(D)\leq d'$이다. $r'\leq r(D)$이므로 $d'/r'\geq 2$이고, $d>2g$는 $2(d-g)>d$, 즉 $2>d/N$과 동치이다. 
:::

둘째 경우의 부등식 $2r(D)\leq\deg D$는 $\mathbb{C}$ 위에서 [\[리만 곡면\] §Canonical map, ⁋정리 6](/ko/math/riemann_surfaces/canonical_maps#thm6){: data-lid="br4xd" }으로 다루었고, 위의 논증은 표수와 무관하다. 명제의 $e_j<jd/N$은 $W$에서 $j$차원을 덜어 낼 때 잃는 degree가 $d$의 $j/N$배보다 작다는 뜻이다. 이로부터 [명제 1](#prop1){: data-lid="3347o" }에 필요한 부등식을 얻는 것은 다음의 조합론적인 계산이다. 

::: 보조정리 3
$N\geq 2$라 하고, 정수들 $0=e_0\leq e_1\leq\cdots\leq e_N=d$가 $0<j<N$에서 $e_j<jd/N$을 만족한다 하자. 실수들 $\rho_0\geq\cdots\geq\rho_N=0$에 대하여

$$E(\rho)=\min_{0=s_0<s_1<\cdots<s_l=N}\sum_{k=0}^{l-1}(\rho_{s_k}-\rho_{s_{k+1}})(e_{s_k}+e_{s_{k+1}})$$

이라 하자. 그럼 $N$과 $d$에만 의존하는 $\delta>0$이 존재하여 다음이 성립한다. 

$$E(\rho)\leq\frac{2d}{N+1}\sum_{i=0}^N\rho_i-\delta\rho_0$$

:::
::: 증명
$\rho_0>0$일 때 $E(\rho)<(2d/(N+1))\sum\rho_i$임을 보이면 충분하다. 조건을 만족하는 $(e_j)$는 유한 개이고, 각각에 대하여 $\rho_0=1$인 $\rho$들의 집합은 compact이며 $E$는 연속이므로, 양변의 차이의 최솟값을 $\delta$로 잡고 homogeneity를 쓰면 된다. 

$\widehat{\rho}:[0,N]\rightarrow\mathbb{R}$을 모든 $j$에 대하여 $\widehat{\rho}(j)\leq\rho_j$인 convex function 가운데 가장 큰 것이라 하자. 이는 piecewise linear이고, 꺾이는 점들과 양 끝점을 $0=s_0<\cdots<s_l=N$이라 하면 $s_k$는 정수이고 $\widehat{\rho}(s_k)=\rho_{s_k}$이다. 

{% diagram Math/Moduli_of_Curves/Stability_of_Curves-1.svg width="26.17em" alt="점 (j,ρ_j)들과 그 lower convex envelope" %}

이 $s_k$들에 대하여 $e_{s_k}\leq s_kd/N$을 대입하면

$$E(\rho)\leq\frac{d}{N}\sum_{k=0}^{l-1}(\rho_{s_k}-\rho_{s_{k+1}})(s_k+s_{k+1})=\frac{d}{N}\sum_{k=0}^{l-1}(s_{k+1}-s_k)(\rho_{s_k}+\rho_{s_{k+1}})=\frac{2d}{N}\int_0^N\widehat{\rho}(u)\dd{u}$$

이다. 가운데 등식은 양변의 차이가 $\sum_k2(s_{k+1}\rho_{s_{k+1}}-s_k\rho_{s_k})=2N\rho_N=0$이기 때문이다. $\widehat{\rho}$는 정수들 사이에서 linear이고 $\widehat{\rho}(N)=0$이므로

$$\int_0^N\widehat{\rho}(u)\dd{u}=\sum_{j=0}^N\widehat{\rho}(j)-\frac{\widehat{\rho}(0)}{2}$$

이고, convexity에 의하여 $\widehat{\rho}(j)\leq(1-j/N)\widehat{\rho}(0)$, 따라서 $\sum_j\widehat{\rho}(j)\leq(N+1)\widehat{\rho}(0)/2$이다. 그러므로

$$E(\rho)\leq\frac{2d}{N}\Bigl(1-\frac{1}{N+1}\Bigr)\sum_{j=0}^N\widehat{\rho}(j)=\frac{2d}{N+1}\sum_{j=0}^N\widehat{\rho}(j)\leq\frac{2d}{N+1}\sum_{j=0}^N\rho_j$$

이다. 

이제 등호가 성립할 수 없음을 보인다. $l\geq 2$이면 $0<k<l$인 $k$가 있다. 첫째 부등식에서 $e_{s_k}$의 계수는 $\rho_{s_{k-1}}-\rho_{s_{k+1}}$이고, $\widehat{\rho}$가 $s_k$에서 꺾이므로 이는 양수이다. $e_{s_k}<s_kd/N$이므로 첫째 부등식은 strict이다. $l=1$이면 $\widehat{\rho}(j)=(1-j/N)\rho_0$이다. 어떤 $j$에 대하여 $\rho_j>\widehat{\rho}(j)$이면 마지막 부등식이 strict이다. 모든 $j$에 대하여 $\rho_j=(1-j/N)\rho_0$이면 수열 $0<1<\cdots<N$을 사용하여

$$E(\rho)\leq\frac{\rho_0}{N}\sum_{j=0}^{N-1}(e_j+e_{j+1})=\frac{\rho_0}{N}\Bigl(d+2\sum_{0<j<N}e_j\Bigr)<\frac{\rho_0}{N}\bigl(d+(N-1)d\bigr)=\rho_0d$$

를 얻고, 여기서 $N\geq 2$를 사용하였다. 우변은 $(2d/(N+1))\sum\rho_j$이다. 
:::

## Smooth curve의 stability

$W_j$의 section들은 $D_j$에서 소멸하므로, 이들을 많이 곱한 monomial은 $D_j$의 큰 배수에서 소멸하는 section만을 준다. 다음 정리의 증명의 요점은 역으로 이러한 section이 거의 모두 그 monomial들에서 나온다는 것이다. 

::: 정리 4
$g\geq 1$과 $d\geq 2g+1$에 대하여 다음을 만족하는 $m_0$이 존재한다. Genus $g$의 임의의 smooth connected projective curve $C$가 degree $d$인 line bundle의 complete linear system으로 $\mathbb{P}^{d-g}$에 embed되어 있으면, 모든 $m\geq m_0$에 대하여 $[C]_m$은 $\SL(d-g+1;\mathbb{K})$에 대하여 stable이다. 
:::
::: 증명
위의 표기를 사용하고, $W$의 basis와 정수들 $\rho_0\geq\cdots\geq\rho_N=0$, $\rho_0>0$을 고정하자. $C$에 의존하지 않는 정수 $c\geq 2$를 $\Sym^cW\rightarrow H^0(C,L^c)$이 언제나 전사이도록 택하고, $m>c$에 대하여 $n=m-c$라 하자. 

첫 단계로 $s<s'$과 $0\leq i\leq n$에 대하여 곱셈

$$\Sym^{n-i}W_s\otimes\Sym^iW_{s'}\otimes\Sym^cW\rightarrow H^0\bigl(C,L^m(-(n-i)D_s-iD_{s'})\bigr)\tag{3}$$

이 전사임을 보인다. $M_s=L(-D_s)$라 하면 $W_s\subseteq H^0(C,M_s)$는 base point를 갖지 않는다. 우변의 line bundle은 $L^c\otimes M_s^{n-i}\otimes M_{s'}^i$이고 $\Sym^cW\rightarrow H^0(C,L^c)$은 전사이므로, $A$가 $L^c$에 $M_s$와 $M_{s'}$을 몇 번 곱한 것이고 $M$이 $M_s$ 또는 $M_{s'}$, $U$가 그에 대응하는 $W_s$ 또는 $W_{s'}$일 때 $U\otimes H^0(C,A)\rightarrow H^0(C,A\otimes M)$이 전사이면 된다. $\dim U=1$이면 $M\cong\mathcal{O}_C$이고 $U$는 상수들이므로 자명하다. $\dim U\geq 2$이면 $\mathbb{K}$가 무한하고 $C$가 곡선이므로 base point를 갖지 않는 $2$차원 부분공간 $U'\subseteq U$가 있다. Exact sequence

$$0\rightarrow M^{-1}\rightarrow U'\otimes\mathcal{O}_C\rightarrow M\rightarrow 0$$

에 $A$를 곱하면 $H^1(C,A\otimes M^{-1})=0$이면 충분하다. $\deg M\leq d$이고 $\deg A\geq cd$이므로 $\deg(A\otimes M^{-1})\geq(c-1)d\geq d>2g-2$이고, 따라서 이 cohomology는 $0$이다. 

식 (3)의 우변을 $H_{s,s',i}\subseteq H^0(C,L^m)$이라 하자. 좌변은 weight가 $(n-i)\rho_s+i\rho_{s'}+c\rho_0$ 이하인 monomial들로 생성되므로, $u$가 이 값 이상이면 $H_{s,s',i}\subseteq F_{\leq u}$이다. 또 $L^m(-(n-i)D_s-iD_{s'})$의 degree는 $md-nd=cd>2g-2$ 이상이므로 $H_{s,s',i}$의 codimension은 정확히 $(n-i)e_s+ie_{s'}$이다. 

둘째 단계로 $0=s_0<\cdots<s_l=N$을 [보조정리 3](#lem3){: data-lid="ygza5" }의 최솟값을 주는 수열이라 하자. $H_{s_k,s_{k+1},i}$들은 $(k,i)$가 사전식 순서로 커짐에 따라 $H^0(C,L^m)$에서 시작하는 감소하는 filtration을 이루고, $H_{s_k,s_{k+1},n}=H_{s_{k+1},s_{k+2},0}$이며, 마지막 부분공간의 codimension은 $nd$이다. 이 filtration에 맞는 $H^0(C,L^m)$의 basis를 잡고 식 (2)를 사용하면 $w_\rho(m)$은 각 단계의 차원의 차이에 그 단계의 weight의 상한을 곱해 더한 것 이하이다. $k$번째 구간에서 차원의 차이는 $\Delta_k=e_{s_{k+1}}-e_{s_k}$이므로

$$\begin{aligned}
w_\rho(m)&\leq cP(m)\rho_0+\sum_{k=0}^{l-1}\Delta_k\sum_{i=0}^{n-1}\bigl((n-i)\rho_{s_k}+i\rho_{s_{k+1}}\bigr)\\
&=cP(m)\rho_0+\frac{n^2}{2}\sum_{k=0}^{l-1}\Delta_k(\rho_{s_k}+\rho_{s_{k+1}})+\frac{n}{2}\sum_{k=0}^{l-1}\Delta_k(\rho_{s_k}-\rho_{s_{k+1}})\\
&\leq cP(m)\rho_0+\frac{n^2}{2}E(\rho)+\frac{nd}{2}\rho_0
\end{aligned}$$

이다. 마지막 줄에서는 $\sum_k\Delta_k(\rho_{s_k}+\rho_{s_{k+1}})$과 $\sum_k(\rho_{s_k}-\rho_{s_{k+1}})(e_{s_k}+e_{s_{k+1}})$의 차이가 $2(e_N\rho_N-e_0\rho_0)=0$이라는 것을 사용하였다. 

$n\leq m$이고 $P(m)\leq dm$이며, $\sum\rho_i\leq(N+1)\rho_0$이므로

$$\frac{mP(m)}{N+1}\sum\rho_i\geq\frac{dm^2}{N+1}\sum\rho_i-(g-1)m\rho_0$$

이다. 이들과 [보조정리 3](#lem3){: data-lid="tvdwa" }을 합하면

$$w_\rho(m)-\frac{mP(m)}{N+1}\sum\rho_i\leq\Bigl(-\frac{\delta}{2}m^2+\bigl(cd+\frac{d}{2}+g-1\bigr)m\Bigr)\rho_0$$

이고, 우변은 $g$와 $d$에만 의존하는 어떤 $m_0$ 이상의 모든 $m$에 대하여 음수이다. [명제 1](#prop1){: data-lid="pb9mq" }에 의하여 $[C]_m$은 stable이다. 
:::

증명에서 $c$가 $C$에 의존하지 않게 잡히는 것은 [§Hilbert scheme, ⁋따름정리 4](/ko/math/moduli_of_curves/hilbert_schemes#cor4){: data-lid="0pdsj" }에 의하여 $m$을 균일하게 잡을 수 있기 때문이다. $w_\rho(m)$의 $m^2$의 계수에 대한 부등식

$$\lim_{m\rightarrow\infty}\frac{2w_\rho(m)}{m^2}<\frac{2d}{N+1}\sum_{i=0}^N\rho_i$$

은 Mumford가 $C$의 Chow point의 stability와 동치임을 보인 것이고, 위의 증명은 이 부등식도 함께 보인다. Hilbert point의 stability에서는 여기에 더하여 $m_0$이 $\rho$에 의존하지 않아야 하며, 보조정리의 $\delta$가 이를 보장한다. 

$g\geq 1$이라는 가정은 [명제 2](#prop2){: data-lid="g35q6" }의 strict inequality에 쓰였고, 실제로 필요하다. 

::: 예시 5
$C\subseteq\mathbb{P}^N$을 rational normal curve라 하자. 즉 $g=0$, $d=N$이고 $\mathbb{P}^1$의 좌표 $s,t$에 대하여 $x_j=s^{N-j}t^j$이다. $W_j$의 base locus는 $t=0$의 $j$배이므로 $e_j=j=jd/N$이고, [명제 2](#prop2){: data-lid="3vmfn" }의 부등식은 등식이 된다. $\rho_j=N-j$라 하면 $m$차 monomial의 $C$로의 제한 $s^{mN-a}t^a$는 weight가 언제나 $mN-a$이다. 따라서

$$w_\rho(m)=\sum_{a=0}^{mN}(mN-a)=\frac{mN(mN+1)}{2}=\frac{m(mN+1)}{N+1}\cdot\frac{N(N+1)}{2}=\frac{mP(m)}{N+1}\sum_{j=0}^N\rho_j$$

이고, $C$의 어떤 Hilbert point도 stable이 아니다. 이는 $C$의 stabilizer가 $\SL(2;\mathbb{K})$의 image를 포함하여 유한하지 않다는 것과 일치한다. 
:::

$g=1$, $d=3$이면 정리는 smooth plane cubic에 대한 것이고, 이는 [§Geometric invariant theory, ⁋정리 18](/ko/math/moduli_of_curves/geometric_invariant_theory#thm18){: data-lid="eheah" }에서 직접 확인한 것과 일치한다. 

## 특이점과 degree의 조건

$M_g$를 compactify하려면 어떤 singular curve가 semistable인지 알아야 한다. 식 (2)에서 하나의 $\rho$로 $F_{\leq u}$들을 위에서 누르면 unstable인 곡선을 찾을 수 있고, 이 때 degree $d$와 genus $g$의 비가 중요해진다. 

::: 명제 6
$C\subseteq\mathbb{P}^{d-g}$를 degree $d$, arithmetic genus $g\geq 2$의 integral curve로서 어떤 hyperplane에도 포함되지 않는 것이라 하고 $p\in C$라 하자. 

1. $p$의 중복도 $\mu$가 $\mu(d-g+1)>2d$를 만족하면 충분히 큰 $m$에 대하여 $[C]_m$은 unstable이다. 특히 $d>3(g-1)$이면 중복도가 $3$ 이상인 점을 갖는 $C$가 그러하다. 
2. $p$가 ordinary cusp, 즉 $\widehat{\mathcal{O}}_{C,p}\cong\mathbb{K}[[s^2,s^3]]$이고 $d>8(g-1)$이면 충분히 큰 $m$에 대하여 $[C]_m$은 unstable이다. 
:::
::: 증명
$N=d-g$이고, $m$은 충분히 커서 $h^0(C,\mathcal{O}_C(m))=P(m)$이라 하자. 

1. $x_0(p)\neq 0$이고 $i>0$이면 $x_i(p)=0$인 basis를 잡고 $\rho=(1,0,\ldots,0)$이라 하자. Weight가 $m-j$ 이하인 $m$차 monomial은 $x_1,\ldots,x_N$을 $j$개 이상 포함하므로 $F_{\leq m-j}$는 $\mathfrak{m}_p^j$에 속하는 section들로 이루어진다. $1\leq j\leq m$일 때 $x_0^{m-a}$에 $x_1,\ldots,x_N$의 $a$차 monomial을 곱한 것들은 $0\leq a<j$에서 $\mathcal{O}_{C,p}/\mathfrak{m}_p^j$를 생성하므로, 식 (2)에 의하여
   
   $$w_\rho(m)=\sum_{j=1}^m\codim F_{\leq m-j}\geq\sum_{j=1}^m\length(\mathcal{O}_{C,p}/\mathfrak{m}_p^j)=\frac{\mu}{2}m^2+O(m)$$
   
   이다. 식 (1)의 우변은 $(d/(N+1))m^2+O(m)$이므로 $\mu/2>d/(N+1)$이면 충분히 큰 $m$에서 semistable의 조건이 깨진다. $\mu\geq 3$이면 $3(d-g+1)>2d$, 즉 $d>3(g-1)$이면 된다. 
2. $\widetilde{C}\rightarrow C$를 normalization, $\widetilde{p}$를 $p$의 preimage라 하자. $x_i$의 $\widetilde{p}$에서의 order를 $\ord(x_i)$라 적는다. $C$가 $\mathbb{P}^N$에 embed되어 있으므로 $p$에서 소멸하는 linear form들은 $\mathfrak{m}_p/\mathfrak{m}_p^2$을 생성하고, 이 공간은 $s^2,s^3$의 class로 생성되며 $\mathfrak{m}_p^2$의 원소의 order는 $4$ 이상이다. 따라서 
   
   $$\ord(x_0)=0,\qquad\ord(x_1)=2,\qquad\ord(x_2)=3,\qquad\ord(x_i)\geq 4\quad(i\geq 3)$$
   
   인 $W$의 basis가 존재한다. $\rho=(4,2,1,0,\ldots,0)$이라 하면 $\ord(x_i)\geq 4-\rho_i$이므로 weight가 $4m-j$ 이하인 $m$차 monomial의 order는 $j$ 이상이다. $\widetilde{C}$ 위에서 degree가 $dm-j\geq 0$인 line bundle의 global section의 차원은 $dm-j+1$ 이하이고, $d>8(g-1)\geq 8$이므로 $j\leq 4m$이면 이 degree는 양수이다. 따라서 $\codim F_{\leq 4m-j}\geq P(m)-(dm-j+1)=j-g$이고
   
   $$w_\rho(m)=\sum_{j=1}^{4m}\codim F_{\leq 4m-j}\geq\sum_{j=1}^{4m}(j-g)=8m^2+O(m)$$
   
   이다. $\sum\rho_i=7$이므로 식 (1)의 우변은 $(7d/(d-g+1))m^2+O(m)$이고, $8>7d/(d-g+1)$은 $d>8(g-1)$과 동치이다. 
:::

Embedding에 $\omega_C^r$을 사용하면 $d=2r(g-1)$이므로, 둘째 조건 $d>8(g-1)$은 $r\geq 5$라는 조건이다. 실제로 $r=3$이나 $r=4$를 쓰면 cusp를 갖는 곡선도 semistable이 될 수 있고, $g\geq 3$일 때 얻는 quotient는 cusp를 허용하는 대신 나머지와 한 점에서 만나는 arithmetic genus $1$의 subcurve를 허용하지 않는 pseudostable curve들의 moduli space이다. (Schubert, Hyeon–Morrison) 

## Stable curve의 moduli space

$g\geq 2$라 하자. Connected projective curve $C$의 singular point가 모두 node이고 dualizing sheaf $\omega_C$가 ample이면 $C$를 genus $g=h^1(C,\mathcal{O}_C)$의 *stable curve*라 부른다. ([§Stable curve, ⁋정의 1](/ko/math/moduli_of_curves/stable_curves#def1){: data-lid="jvsh9" }) [§Stable curve, ⁋정리 8](/ko/math/moduli_of_curves/stable_curves#thm8){: data-lid="rzsch" }에 의하여 이는 $C$의 automorphism group이 유한한 것과 동치이고, smooth curve에 대해서는 이것이 [§곡선의 family, ⁋정리 4](/ko/math/moduli_of_curves/families_of_curves#thm4){: data-lid="ztltc" }이다. Stable curve에 대하여 다음 네 가지를 사용한다. 이들은 모두 GIT와 무관하게 증명되는 사실이다. 

1. $r\geq 3$이면 $\omega_C^r$은 very ample이고 $H^1(C,\omega_C^r)=0$이며 $h^0(C,\omega_C^r)=(2r-1)(g-1)$이다. 
2. Pointed smooth curve $(B,0)$에 대하여 $B\setminus\{0\}$ 위에서 isomorphic한 stable curve의 두 family는 $0$ 위의 fiber도 isomorphic하다. 
3. $r\geq 3$을 고정하고 $N+1=(2r-1)(g-1)$, $d=2r(g-1)$이라 하자. $\mathbb{P}^N$에 $\omega_C^r$의 complete linear system으로 embed된 stable curve들은 Hilbert scheme $H$의 smooth locally closed subscheme $\mathcal{K}$를 이루고, 그 안에서 smooth curve들이 이루는 open subset $\mathcal{K}^\circ$는 조밀하다. 
4. Stable curve의 moduli stack은 $\overline{\mathcal{M}}_g\cong[\mathcal{K}/\PGL(N+1;\mathbb{K})]$이다. 

첫째는 [§Stable curve, ⁋정리 4](/ko/math/moduli_of_curves/stable_curves#thm4){: data-lid="q3f4c" }이고, 둘째는 [§Stable reduction 정리, ⁋정리 8](/ko/math/moduli_of_curves/stable_reduction#thm8){: data-lid="0kim5" }에서 나오며 $\overline{\mathcal{M}}_g$가 분리되어 있다는 뜻이다. 셋째는 [§Stable curve의 stack, ⁋정리 5](/ko/math/moduli_of_curves/stack_of_stable_curves#thm5){: data-lid="0fbxs" }이고 넷째는 [§Stable curve의 stack, ⁋정리 6](/ko/math/moduli_of_curves/stack_of_stable_curves#thm6){: data-lid="pbge8" }이다. 셋째에서 smooth curve가 조밀하다는 것은 모든 node가 smooth하게 변형된다는 것에서 온다. ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="mrmy8" }) 

이제 $m$th Hilbert point를 통해 $H\subseteq\mathbb{P}(U_m)$으로 보고, $X$를 $\mathcal{K}$의 $H$에서의 closure라 하자. $X$는 $\SL(N+1;\mathbb{K})$가 작용하는 projective scheme이고 $\mathcal{O}_X(1)$은 linearize되어 있다. $X$의 semistable point를 찾으려면 곡선의 모든 degeneration을 다루어야 할 것처럼 보이지만, 다음 정리는 $d$가 충분히 크면 semistable인 곡선이 강한 제한을 받음을 말해 준다. 그 증명은 앞 section과 같은 방식으로 나쁜 곡선마다 $\rho$를 찾는 긴 논증이므로 여기서는 진술만 한다. $C$의 subcurve $Y$에 대하여 $k_Y$를 $Y$와 $\overline{C\setminus Y}$가 만나는 점의 개수라 하자. 

::: 정리 7 (Gieseker, Mumford)
$g\geq 2$, $d>9(g-1)$이고 $N=d-g$라 하자. 그럼 $g$와 $d$에만 의존하는 $M$이 존재하여, $m\geq M$이고 Hilbert polynomial이 $P(m)=dm+1-g$인 connected closed subscheme $C\subseteq\mathbb{P}^N$의 $[C]_m$이 semistable이면 다음이 성립한다. 

1. $C$는 reduced이고 singular point는 모두 node이다. 
2. $W\rightarrow H^0(C,\mathcal{O}_C(1))$은 isomorphism이고 $H^1(C,\mathcal{O}_C(1))=0$이다. 
3. $C$의 임의의 subcurve $Y$에 대하여 다음이 성립한다. 
   
   $$\Bigl\lvert\deg\mathcal{O}_C(1)\vert_Y-\frac{d}{2g-2}\deg\omega_C\vert_Y\Bigr\rvert\leq\frac{k_Y}{2}$$

:::

이 정리는 semistable이기 위한 필요조건만을 주고, 어떤 singular curve가 실제로 semistable인지는 말하지 않는다. 그럼에도 quotient가 projective라는 사실을 함께 사용하면 $X$의 semistable point를 모두 알 수 있다. 

::: 정리 8
$g\geq 2$, $r\geq 5$이고 $m$이 충분히 크면 $X^\mathrm{ss}=X^\mathrm{s}=\mathcal{K}$이다. 
:::
::: 증명
$d=2r(g-1)\geq 10(g-1)$이므로 [정리 7](#thm7){: data-lid="o2918" }을 적용할 수 있다. $m$을 [정리 4](#thm4){: data-lid="tfvyy" }의 $m_0$과 [정리 7](#thm7){: data-lid="4kt8i" }의 $M$ 이상으로 잡자. $d\geq 2g+1$이므로 [정리 4](#thm4){: data-lid="b8g9s" }에 의하여 $\mathcal{K}^\circ\subseteq X^\mathrm{s}$이다. $G=\SL(N+1;\mathbb{K})$라 하자. 

첫째로 $X^\mathrm{ss}\subseteq\mathcal{K}$임을 보인다. $[C]\in X^\mathrm{ss}$라 하자. $\mathcal{K}^\circ$는 $X$에서 조밀하므로 pointed smooth curve $(B,0)$과 morphism $B\rightarrow X$로서 $0$을 $[C]$로, $B\setminus\{0\}$을 $\mathcal{K}^\circ$로 보내는 것이 존재한다. 이에 대응하는 flat family를 $\pi:\mathcal{C}\rightarrow B$라 하자. $\pi$가 flat이고 $0$이 아닌 점 위의 fiber가 smooth connected curve이므로 $\pi_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_B$이고, 따라서 $C=\mathcal{C}_0$은 connected이다. 그럼 [정리 7](#thm7){: data-lid="x633m" }에 의하여 $C$는 nodal curve이다. $\mathcal{C}$는 generic fiber가 smooth이고 special fiber가 reduced이므로 normal surface이며, [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="10uih" }에 의하여 relative dualizing sheaf $\omega_\pi$는 line bundle이다. 

$\mathcal{L}=\mathcal{O}_\mathcal{C}(1)\otimes\omega_\pi^{-r}$은 $0$이 아닌 점 위의 fiber에서 trivial이므로, $B$를 줄이면 $\mathcal{C}\setminus C$ 위에서 trivial이다. 이를 trivialize하는 section을 $\mathcal{L}$의 rational section $\sigma$로 보면 그 divisor는 $C$의 irreducible component $C_i$들의 정수 계수 일차결합 $\sum a_iC_i$이다. $\sigma$에 $0\in B$의 uniformizer의 거듭제곱을 곱하여 $\min a_i=0$이라 하자. 그럼 $\sigma$는 $\mathcal{L}$의 regular section이다. $Y$를 $a_i=0$인 $C_i$들의 합집합이라 하고 $Y\neq C$라 가정하자. $\sigma\vert_Y$는 $Y$의 어느 component에서도 항등적으로 $0$이 아니고, $Y$와 $\overline{C\setminus Y}$가 만나는 $k_Y$개의 점에서 $0$이다. 이 점들은 $C$의 node이므로 $Y$의 smooth point이고, 따라서 

$$k_Y\leq\deg\mathcal{L}\vert_Y=\deg\mathcal{O}_C(1)\vert_Y-r\deg\omega_C\vert_Y\leq\frac{k_Y}{2}$$

이다. 둘째 부등식은 $d/(2g-2)=r$과 [정리 7](#thm7){: data-lid="x0ah5" }의 셋째 결과이다. 그럼 $k_Y=0$이 되어 $C$가 connected라는 것에 모순이다. 따라서 $Y=C$이고 $\sigma$는 어디에서도 $0$이 아니므로 $\mathcal{O}_C(1)\cong\omega_C^r$이다. 특히 $\omega_C$는 ample이고 $C$는 stable curve이며, [정리 7](#thm7){: data-lid="lry17" }의 둘째 결과에 의하여 complete linear system으로 embed되어 있으므로 $[C]\in\mathcal{K}$이다. 

둘째로 $\mathcal{K}\subseteq X^\mathrm{ss}$임을 보인다. $[C]\in\mathcal{K}$에 대하여 $0$을 $[C]$로, $B\setminus\{0\}$을 $\mathcal{K}^\circ$로 보내는 $x:B\rightarrow\mathcal{K}$를 택하자. $\mathcal{O}_X(1)$에 대한 GIT quotient를 $\varphi:X^\mathrm{ss}\rightarrow X/\mkern-6mu/G$로 적으면 이는 projective scheme이므로 $\varphi\circ x\vert_{B\setminus\{0\}}$은 $y:B\rightarrow X/\mkern-6mu/G$로 연장된다. $S=\{(gx(b),b)\mid g\in G,b\neq 0\}\subseteq X^\mathrm{ss}\times B$라 하고 $Z$를 그 closure라 하자. $b\neq 0$이면 $x(b)$는 stable이므로 $S$는 $X^\mathrm{ss}\times(B\setminus\{0\})$에서 $\varphi(x')=y(b)$를 만족하는 $(x',b)$들의 닫힌집합이고, 따라서 $Z$의 열린집합이다. $B$에 trivial하게 작용하는 $G$에 대하여 $\varphi\times\id_B$도 국소적으로 affine quotient이므로, [§Geometric invariant theory, ⁋정리 4](/ko/math/moduli_of_curves/geometric_invariant_theory#thm4){: data-lid="dd74d" }에 의하여 $Z$의 image는 닫혀 있다. 이 image는 $b\neq 0$일 때 $(y(b),b)$를 포함하므로 $(y(0),0)$도 포함하고, 따라서 $(z,0)\in Z$인 $z\in X^\mathrm{ss}$가 존재한다. 

[§Geometric invariant theory, ⁋보조정리 11](/ko/math/moduli_of_curves/geometric_invariant_theory#lem11){: data-lid="cvihb" }의 증명에서와 같이 $(z,0)$을 지나고 $S$와 만나는 $Z$ 안의 곡선을 택하여 $G\times(B\setminus\{0\})$으로 들어올리면, pointed smooth curve $(B',0')$과 $0'$을 $0$으로 보내는 nonconstant morphism $u:B'\rightarrow B$, 그리고 $h:B'\setminus\{0'\}\rightarrow G$가 존재하여 $b'\mapsto h(b')x(u(b'))$은 $0'$을 $z$로 보내는 $B'\rightarrow X^\mathrm{ss}$로 연장된다. 첫째 단계에 의하여 $z$는 stable curve $C'$에 대응하는 $\mathcal{K}$의 점이다. $B'$ 위의 두 stable curve의 family $x\circ u$와 $h\cdot(x\circ u)$는 $0'$ 밖에서 isomorphic하고 $0'$ 위의 fiber는 각각 $C$와 $C'$이므로, [§Stable reduction 정리, ⁋정리 8](/ko/math/moduli_of_curves/stable_reduction#thm8){: data-lid="uzxub" }에 의하여 $C\cong C'$이다. $C$와 $C'$은 모두 $\omega^r$의 complete linear system으로 embed되어 있으므로 $[C]$와 $z$는 같은 $G$-orbit에 속하고, $[C]\in X^\mathrm{ss}$이다. 

마지막으로 $[C]\in\mathcal{K}$의 $\PGL(N+1;\mathbb{K})$에서의 stabilizer는 $\Aut(C)$이고 이는 유한하다. 따라서 $X^\mathrm{ss}=\mathcal{K}$의 모든 orbit은 차원이 $\dim G$이다. $X^\mathrm{ss}$에서 닫혀 있지 않은 orbit의 closure는 차원이 더 작은 orbit을 포함하므로, 모든 orbit은 닫혀 있고 $X^\mathrm{ss}=X^\mathrm{s}$이다. 
:::

둘째 단계에서 stable curve의 성질 가운데 사용한 것은 극한의 유일성뿐이고 존재성은 쓰지 않았다. 오히려 이 논증은 smooth curve의 family가 base change 후에 stable한 극한을 갖는다는 것을 다시 증명한다. $y(0)$ 위의 점 $z$가 그 극한이다. 

::: 따름정리 9
$g\geq 2$라 하자. Stable curve의 moduli stack $\overline{\mathcal{M}}_g$의 coarse moduli space $\overline{M}_g$는 projective scheme이고, $M_g$는 그 open subscheme이다. 
:::
::: 증명
$r=5$로 두고 $G=\SL(N+1;\mathbb{K})$라 하자. [정리 8](#thm8){: data-lid="768su" }과 [§Geometric invariant theory, ⁋명제 15](/ko/math/moduli_of_curves/geometric_invariant_theory#prop15){: data-lid="66h2x" }에 의하여 $[\mathcal{K}/G]$의 coarse moduli space는 projective scheme $X/\mkern-6mu/G$이다. $G\rightarrow\PGL(N+1;\mathbb{K})$의 kernel $\mu_{N+1}$은 $\mathcal{K}$에 trivial하게 작용하므로 $[\mathcal{K}/G]\rightarrow[\mathcal{K}/\PGL(N+1;\mathbb{K})]=\overline{\mathcal{M}}_g$는 $\mu_{N+1}$-gerbe이다. 이는 점들의 isomorphism class의 전단사를 유도하고, $[\mathcal{K}/G]$에서 algebraic space로 가는 morphism은 모두 유일하게 $\overline{\mathcal{M}}_g$를 거치므로 두 stack의 coarse moduli space는 같다. $\mathcal{K}^\circ$는 $\mathcal{K}$의 $G$-invariant open subset이고 $\mathcal{K}\rightarrow X/\mkern-6mu/G$는 geometric quotient이므로 그 image $M_g$는 열려 있다. 
:::

$M_g$만을 생각한다면 [정리 7](#thm7){: data-lid="7cypj" }은 필요하지 않다. $r\geq 3$이면 $2r(g-1)\geq 2g+1$이므로 [정리 4](#thm4){: data-lid="5z2ah" }에 의하여 $\mathcal{K}^\circ\subseteq X^\mathrm{s}$이고, $M_g$는 projective scheme $X/\mkern-6mu/G$의 open subset $X^\mathrm{s}/G$의 open subscheme이다. 즉 [정리 4](#thm4){: data-lid="njbq8" }만으로 $M_g$는 임의의 표수에서 quasi-projective이다. 한편 [정리 8](#thm8){: data-lid="06u8d" }의 quotient는 $m$에 의존하는 ample line bundle을 $\overline{M}_g$ 위에 준다. 이 line bundle을 $\overline{\mathcal{M}}_g$ 위의 class들로 적으면 $\overline{M}_g$의 어떤 divisor가 ample인지에 대한 정보를 얻게 된다. 

---

**참고문헌**

**[Mum]** D. Mumford, *Stability of projective varieties*, L'Enseignement Mathématique 23 (1977), 39–110.

**[Gie]** D. Gieseker, *Lectures on moduli of curves*, Tata Institute of Fundamental Research, 1982.

**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Graduate Texts in Mathematics 187, Springer, 1998.

**[MFK]** D. Mumford, J. Fogarty, F. Kirwan, *Geometric invariant theory*, 3rd ed., Springer, 1994.
