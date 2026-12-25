---
title: "Stable reduction의 계산"
description: "Cusp, tacnode, ordinary triple point를 갖는 곡선으로 degenerate하는 family의 stable limit을 계산한다. Multiplicity에 의한 base change의 계산과 weighted blowup에 의한 직접적인 구성을 비교하고, 필요한 base change의 degree와, 새로 생기는 genus 1의 tail이 family에 의존하는 방식을 결정한다."
excerpt: "Cusp, tacnode, triple point의 stable limit과 genus 1의 tail"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/computing_stable_reductions
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 9

published: false
---

[§Stable reduction 정리, ⁋정리 7](/ko/math/moduli_of_curves/stable_reduction#thm7){: data-lid="euj2q" }의 증명은 stable limit을 구하는 절차이기도 하다. 이번 글에서는 이를 special fiber가 cusp, tacnode, 또는 ordinary triple point를 갖는 family에 적용한다. 세 경우 모두 singular point는 genus $1$의 곡선으로 바뀐다. 우리는 이 곡선이 언제 special fiber만으로 정해지고 언제 family의 선택에 의존하는지, 그리고 얼마나 큰 base change가 필요한지를 구한다. 

[§Stable reduction 정리](/ko/math/moduli_of_curves/stable_reduction){: data-lid="9ai0p" }에서와 같이 $R$은 $\mathbb{K}$를 포함하고 residue field가 $\mathbb{K}$인 discrete valuation ring이고, $t$는 uniformizer, $K$는 fraction field, $v$는 $v(t)=1$인 valuation이다. $\widehat{R}$은 $R$의 completion이다. 이 글에서는 추가로 $R$이 complete이거나 $\mathbb{K}$ 위의 smooth curve의 closed point에서의 local ring이라 가정한다. $\mathcal{X}\rightarrow\Spec R$는 integral scheme에서 오는 flat projective morphism이고, $\mathcal{X}_K$는 genus $g$의 geometrically connected smooth curve이다. 

## Tail의 genus

$C=\mathcal{X}_0$이 reduced이고, $p\in C$를 제외한 $C$의 singular point는 모두 node라 하자. $C$의 $p$에서의 normalization을 $\widetilde{C}$, 그 위의 $p$의 preimage들을 $q_1,\ldots,q_r$이라 하고, $\delta=\dim_\mathbb{K}\mathcal{O}_{\widetilde{C},p}/\mathcal{O}_{C,p}$라 하자. 여기에서 $\mathcal{O}_{\widetilde{C},p}$는 $\widetilde{C}$의 $q_1,\ldots,q_r$에서의 semilocal ring이다. 

::: 명제 1
$R'$이 $K$의 finite extension $K'$ 안에서 $R$을 dominate하는 discrete valuation ring이고, $Z$가 generic fiber가 $\mathcal{X}_{K'}$인 $\Spec R'$ 위의 prestable curve라 하자. $Z_0$이 $\widetilde{C}$와 connected subcurve $E$의 합집합이고 둘이 정확히 $q_1,\ldots,q_r$에서만 만난다면, $E$의 genus는 $\delta-r+1$이다. 
:::
::: 증명
$C$와 $Z_0$은 flat family의 special fiber이고 generic fiber의 Euler characteristic이 같으므로 $\rchi(\mathcal{O}_C)=\rchi(\mathcal{O}_{Z_0})$이다. 그런데 $\rchi(\mathcal{O}_C)=\rchi(\mathcal{O}_{\widetilde{C}})-\delta$이고, $Z_0$은 $\widetilde{C}$와 $E$를 $r$개의 node에서 붙인 것이므로 $\rchi(\mathcal{O}_{Z_0})=\rchi(\mathcal{O}_{\widetilde{C}})+\rchi(\mathcal{O}_E)-r$이다. 따라서 $\rchi(\mathcal{O}_E)=r-\delta$이다. 
:::

아래에서 구성할 $Z$에서 $E$는 $\mathcal{X}\times_{\Spec R}\Spec R'$의 점 $p$ 위의 fiber이다. 이러한 $E$를 $p$의 *tail*이라 부르자. $k\geq1$에 대하여 $y^2=x^{2k+1}$은 $\delta=k$, $r=1$이므로 tail의 genus가 $k$이고, $y^2=x^{2k+2}$은 $\delta=k+1$, $r=2$이므로 tail의 genus가 다시 $k$이다. 평면곡선의 세 branch가 서로 다른 방향으로 만나는 점에서는 $\delta=3$, $r=3$이므로 tail의 genus가 $1$이다. 반면 $\mathbb{A}^3$의 세 좌표축의 합집합은 $\delta=2$이고 $r=3$이므로 tail의 genus는 $0$이다. Tail의 genus가 $1$인 경우를 계산하기 위해 다음 세 singularity를 생각한다. $C$의 점 $p$에서의 complete local ring이 $\mathbb{K}[[x,y]]/(f)$일 때, 

$$f=y^2-x^3,\qquad f=y^2-x^4,\qquad f=x^3+y^3\tag{1}$$

인 경우에 $p$를 각각 *cusp*, *tacnode*, *ordinary triple point*라 부른다. 이 때 $\mathbb{K}$의 표수는 각각 $2$와 $3$이 아니고, $2$가 아니고, $3$이 아니라고 가정한다. 

## Multiplicity에 의한 계산

$\mathcal{X}$가 $p$에서 regular이면 [§Stable reduction 정리, ⁋정리 4](/ko/math/moduli_of_curves/stable_reduction#thm4){: data-lid="0er65" }를 그대로 따라갈 수 있다. 이를 위해 normalization의 component들의 genus를 multiplicity로 나타내자. 

::: 명제 2
$\mathcal{X}$와 $m$이 [§Stable reduction 정리, ⁋정리 4](/ko/math/moduli_of_curves/stable_reduction#thm4){: data-lid="am9mm" }의 가정을 만족한다 하고, $\mathcal{X}_0=\sum_im_iC_i$라 하자. $C_i$의 genus를 $g_i$, $C_i$가 다른 component들과 만나는 점을 $z_1,\ldots,z_l$, $z_j$를 지나는 다른 component의 multiplicity를 $m_{(j)}$라 하고, $D_i\subseteq Y_0$를 $C_i$의 preimage라 하자. 

1. $D_i$는 smooth이고, $D_i\rightarrow C_i$는 $z_1,\ldots,z_l$ 밖에서 étale인 degree $m_i$의 morphism이며, $z_j$ 위의 점은 $\gcd(m_i,m_{(j)})$개이다. 따라서 $D_i$의 connected component들의 genus를 $h_1,\ldots,h_e$라 하면
    
    $$\sum_{a=1}^e(2-2h_a)=m_i(2-2g_i-l)+\sum_{j=1}^l\gcd(m_i,m_{(j)})$$
    
    이다. 
2. $C_i\cong\mathbb{P}^1$이고 $z$가 $z_j\neq\infty$인 좌표이면, $D_i$는 $w^{m_i}=\prod_j(z-z_j)^{m_{(j)}}$의 smooth projective model이다. 특히 $D_i$의 connected component의 개수는 $\gcd(m_i,m_{(1)},\ldots,m_{(l)})$이다. 
:::
::: 증명
[§Stable reduction 정리, ⁋정리 4](/ko/math/moduli_of_curves/stable_reduction#thm4){: data-lid="7mjgf" }에 의하여 $z_j$가 아닌 $C_i$의 점의 preimage는 $m_i$개의 smooth point이고, $z_j$의 preimage는 $\gcd(m_i,m_{(j)})$개의 node로서 각각에서 $D_i$는 두 branch 가운데 하나이다. 이로부터 첫째 결과의 앞부분을 얻고, $m_i$가 $\mathbb{K}$에서 가역이므로 등식은 Riemann–Hurwitz 공식이다. 

둘째 결과를 보이자. $C_i$의 generic point에서 $C_i$의 local equation인 $\mathcal{X}$ 위의 rational function $x$를 택하고 $u=t/x^{m_i}$라 하자. $w=s^{m/m_i}/x$는 $w^{m_i}=u$를 만족하고, [§Stable reduction 정리, ⁋정리 4](/ko/math/moduli_of_curves/stable_reduction#thm4){: data-lid="l67km" }의 증명에서 $C_i$의 generic point 위의 $m_i$개의 branch는 $w$의 값으로 구별된다. 따라서 $D_i$의 function field들의 곱은 $\mathbb{K}(z)[w]/(w^{m_i}-\overline{u})$이고, 여기에서 $\overline{u}$는 $u$의 $C_i$로의 restriction이다. $x$의 divisor를 $C_i+\sum_an_aG_a$라 하면 $u$의 divisor는 $\sum_{j\neq i}m_jC_j-m_i\sum_an_aG_a$이므로, $\overline{u}$의 $z_j$에서의 order는 $m_i$를 법으로 $m_{(j)}$와 합동이고 다른 점에서는 $m_i$의 배수이다. 즉 $\overline{u}$는 $\prod_j(z-z_j)^{m_{(j)}}$에 $m_i$제곱을 곱한 것이고, 이로부터 방정식을 얻는다. $\mathbb{K}(z)$ 위의 $w^{m_i}-\overline{u}$의 irreducible factor의 개수는 $\overline{u}$가 $e$제곱이 되는 $m_i$의 최대의 약수 $e$이다. 
:::

::: 예시 3
$\mathcal{X}$가 $p$에서 regular이고 $p$가 $C$의 cusp라 하자. $\mathcal{X}$의 $p$에서의 complete local ring은 $\mathbb{K}[[x,y]]$이고 $t$는 $y^2-x^3$에 unit을 곱한 것이다. $p$에서 blowup한 exceptional curve $E_1$의 multiplicity는 $C$의 $p$에서의 multiplicity $2$이고, $y=xy_1$로 두면 $C$의 proper transform $\widetilde{C}$는 $x=y_1^2$으로서 $E_1$과 접한다. 접점에서 blowup한 exceptional curve $E_2$의 multiplicity는 $2+1=3$이고, $\widetilde{C}$, $E_1$, $E_2$는 이제 한 점에서 서로 다른 방향으로 만난다. 이 점에서 blowup한 exceptional curve $E_3$의 multiplicity는 $1+2+3=6$이다. 세 번의 blowup으로 얻은 scheme을 다시 $\mathcal{X}$로 적으면 $\mathcal{X}_0$은 $p$의 preimage 근방에서 

$$\widetilde{C}+2E_1+3E_2+6E_3$$

이며 normal crossing이다. $E_3$만이 나머지 셋과 각각 한 점에서 만난다. 각 $E_i$와 special fiber의 intersection number가 $0$이라는 것으로부터 $E_1,E_2,E_3$의 self-intersection은 $-3,-2,-1$이다. 

$m=6$이라 하자. $E_i$의 preimage를 $D_i$라 하면 [명제 2](#prop2){: data-lid="28bxx" }로부터 $D_1$과 $D_2$는 각각 두 개와 세 개의 $\mathbb{P}^1$이고, $D_3$은 connected이며 $6(2-3)+1+2+3=0$이므로 genus가 $1$이다. $p$의 preimage에 놓인 node들의 thickness는 모두 $6\cdot2/12=6\cdot3/18=6\cdot1/6=1$이므로 $Y$는 $p$의 preimage 근방에서 regular이고, $D_1$과 $D_2$의 다섯 component는 $D_3$과 한 점에서만 만나는 self-intersection $-1$의 $\mathbb{P}^1$이다. 이들을 contract하면 $\widetilde{C}$와 $E=D_3$이 한 점에서 만나는 곡선을 얻는다. $D_3\rightarrow E_3$의 deck transformation $w\mapsto\zeta w$는 $\widetilde{C}$와의 교점을 고정하는 order $6$의 automorphism이므로, $E$는 $j=0$인 타원곡선이다. 

{% diagram Math/Moduli_of_Curves/Computing_Stable_Reductions-1.svg width="45.09em" alt="cusp y^2=x^3+t의 normal crossing model, base change의 normalization, stable model의 special fiber" %}

Tacnode에서는 두 번의 blowup으로 multiplicity가 $2$인 $E_1$과 $2+1+1=4$인 $E_2$를 얻고, $E_2$가 $E_1$과 $C$의 두 branch와 각각 한 점에서 만난다. $m=4$이면 $E_1$의 preimage는 두 개의 $\mathbb{P}^1$이고 $E_2$의 preimage는 $4(2-3)+2+1+1=0$이므로 genus $1$의 곡선이다. Ordinary triple point에서는 한 번의 blowup으로 multiplicity $3$인 $E_1$을 얻고, $m=3$일 때 그 preimage는 $3(2-3)+1+1+1=0$이므로 genus $1$의 곡선이다. 두 곡선은 $C$의 branch들과의 교점을 고정하는 order $4$와 $3$의 automorphism을 가지므로, $j$-invariant는 각각 $1728$과 $0$이다. 
:::

이 계산은 $\mathcal{X}$가 $p$에서 regular라는 가정에 의존한다. $\mathcal{X}$가 regular가 아니면 resolution은 family마다 다르고, tail도 달라진다. 가령 $\mathcal{X}$가 $p$에서 $y^2=x^3+a_4x+a_6$, $a_4,a_6\in tR$로 주어지는 경우 tail은 $a_4$와 $a_6$에 의존하며, 이를 구하려면 두 계수의 valuation을 비교해야 한다. 다음 절에서는 resolution을 거치지 않고 tail을 직접 구성한다. 

## Weighted blowup

먼저 $\mathcal{X}$의 $p$에서의 방정식을 표준적인 꼴로 바꾼다. 계수의 첨자는 이후에 사용할 weight를 나타낸다. 

::: 보조정리 4
$p$가 $C$의 cusp, tacnode, 또는 ordinary triple point이면, $\mathcal{O}_{\mathcal{X},p}$의 completion은 $\widehat{R}[[x,y]]/(F)$와 isomorphic하고, $F$는 각각 다음의 꼴이다. 

$$\begin{aligned}
F&=y^2-(x^3+a_4x+a_6),\\
F&=y^2-(x^4+a_2x^2+a_3x+a_4),\\
F&=x^3+y^3+a_1xy+a_2x+a_2'y+a_3
\end{aligned}$$

여기에서 모든 계수는 $t\widehat{R}$에 속하고, 그 가운데 적어도 하나는 $0$이 아니다. 
:::
::: 증명
$f$를 식 (1)의 해당하는 polynomial이라 하자. $x,y$를 $\widehat{\mathcal{O}}_{\mathcal{X},p}$로 lift하여 얻는 $\widehat{R}[[x,y]]\rightarrow\widehat{\mathcal{O}}_{\mathcal{X},p}$는 전사이고, $\widehat{\mathcal{O}}_{\mathcal{X},p}$가 $\widehat{R}$ 위에서 flat이므로 그 kernel을 $t$로 나눈 나머지는 $(f)$이다. Nakayama 보조정리에 의하여 kernel은 $F_1\equiv f\pmod t$인 원소 하나로 생성된다. 

$\mathbb{K}[[x,y]]/(f,\partial f/\partial x,\partial f/\partial y)$의 basis는 표수에 대한 가정에 의하여 각각 $\{1,x\}$, $\{1,x,x^2\}$, $\{1,x,y,xy\}$이다. 이를 $\{\mu_i\}$로 적자. 어떤 $n\geq1$에 대하여 $c_i\in t\widehat{R}$이 존재하여 $F_n=f+\sum_ic_i\mu_i+t^nh$라 하면, 

$$h\equiv\sum_i\lambda_i\mu_i+\alpha f+\beta\frac{\partial f}{\partial x}+\gamma\frac{\partial f}{\partial y}\pmod t$$

인 $\lambda_i\in\mathbb{K}$와 $\alpha,\beta,\gamma\in\mathbb{K}[[x,y]]$가 존재한다. $F_n\equiv f\pmod t$이므로, $x\mapsto x-t^n\beta$, $y\mapsto y-t^n\gamma$를 대입하고 $1-t^n\alpha$를 곱하면 $F_n$은 $t^{n+1}$을 법으로 $f+\sum_i(c_i+t^n\lambda_i)\mu_i$로 바뀐다. 이를 반복하여 얻는 좌표변환과 unit의 무한곱은 $t$-adic하게 수렴하므로 원하는 꼴을 얻는다. 계수가 모두 $0$이면 $F=f$이고 $\widehat{\mathcal{O}}_{\mathcal{X},p}[t^{-1}]$이 regular가 아니므로 $\mathcal{X}_K$가 smooth라는 것에 모순이다. 
:::

세 경우에 $x,y$의 weight를 각각 $(2,3)$, $(1,2)$, $(1,1)$이라 하고 $a_i$의 weight를 $i$라 하면 $F$는 각각 weight $D=6,4,3$의 weighted homogeneous polynomial이다. $x$와 $y$의 weight를 $w_1,w_2$로 적고 

$$\mu=\min_i\frac{v(a_i)}{i}\in\mathbb{Q}_{>0}$$

이라 하자. 여기에서 최솟값은 $F$에 나타나는 모든 계수에 대한 것이고, ordinary triple point에서는 $v(a_2')/2$도 포함한다. $m\geq1$이 $e=m\mu\in\mathbb{Z}$를 만족하면, $s=t^{1/m}$에 대하여 $a_i=s^{ie}\overline{a}_i$인 $\overline{a}_i\in\widehat{R}[s]$가 존재하고, $\mu$의 정의에 의하여 $\overline{a}_i(0)$ 가운데 적어도 하나는 $0$이 아니다. $F$의 $a_i$를 $\overline{a}_i(0)\in\mathbb{K}$로 바꾸어 얻는 affine curve를 $E^\circ$라 하자. 즉 $E^\circ$는 각각 

$$\begin{aligned}
Y^2&=X^3+\overline{a}_4(0)X+\overline{a}_6(0),\\
Y^2&=X^4+\overline{a}_2(0)X^2+\overline{a}_3(0)X+\overline{a}_4(0),\\
0&=X^3+Y^3+\overline{a}_1(0)XY+\overline{a}_2(0)X+\overline{a}_2'(0)Y+\overline{a}_3(0)
\end{aligned}\tag{2}$$

이다. $E^\circ$에 무한대의 smooth point들을 더한 projective curve를 $E$라 하자. 이 점들은 각각 하나, $Y/X^2=\pm1$에 해당하는 둘, $(Y/X)^3=-1$에 해당하는 셋이고, 그 개수는 $r$과 같다. 

::: 정리 5
$p$가 $C$의 cusp, tacnode, 또는 ordinary triple point이고 $C$의 다른 singular point는 모두 node라 하자. $e=m\mu\in\mathbb{Z}$이고 $R'=R[t^{1/m}]$이라 하면 다음이 성립한다. 

1. $\Spec R'$ 위의 normal인 flat projective scheme $Z$와, $p$ 밖에서 isomorphism인 projective morphism $Z\rightarrow \mathcal{X}\times_{\Spec R}\Spec R'$이 존재하여 $Z_0=\widetilde{C}\cup E$이다. $\widetilde{C}$와 $E$는 $q_1,\ldots,q_r$과 $E$의 무한대의 $r$개의 점에서만 만나고, 이 점들은 $Z_0$의 node로서 thickness가 $e$이다. $E$는 connected이고 reduced이며 arithmetic genus가 $1$이다. 
2. $E$가 nodal curve이고 $(\widetilde{C},q_1,\ldots,q_r)$의 모든 connected component가 stable이면, $Z$는 $\mathcal{X}_{K'}$의 stable model이다. 
3. 2의 상황에서 $m'\geq1$에 대하여 $\Spec R[t^{1/m'}]$ 위에서 $\mathcal{X}_K$의 base change의 stable model이 존재하는 것은 $m'\mu\in\mathbb{Z}$인 것과 동치이다. 
:::
::: 증명
$S=\Spec\widehat{R}'[x,y]/(F)$라 하자. $\widehat{R}'=\widehat{R}[s]$이다. $S$의 원점 $0$에서의 completion은 $\mathcal{X}\times_{\Spec R}\Spec R'$의 $p$에서의 completion과 isomorphic하다. 후자는 special fiber가 reduced이고 generic fiber가 smooth이므로 normal이고, $s$를 invert하면 regular이다. 따라서 $S$를 $0$의 neighborhood로 줄이면 $S$는 normal이고 $S[s^{-1}]$은 regular이다. $J=(x^{D/w_1},y^{D/w_2},s^{De})$라 하고 $N\rightarrow S$를 $J$에서의 blowup의 normalization이라 하자. $J$는 $0$에서만 support를 가지므로 $\mathcal{X}\times_{\Spec R}\Spec R'$의 $p$에 support를 갖는 ideal도 정의하고, $Z$를 후자에서의 blowup의 normalization으로 정의한다. Blowup은 flat base change와 교환되고, 이 글의 가정 아래에서 모든 scheme이 excellent이므로 normalization은 completion과 교환된다. 따라서 $Z$의 $p$ 근방의 구조는 $N$의 $0$ 근방의 구조와 같다. 

$J\mathcal{O}_N$은 invertible이다. $z\in N$을 $0$ 위의 점, $g$를 $z$에서의 $J\mathcal{O}_N$의 generator라 하자. $F$의 항 가운데 계수 $a_i$를 갖는 것은 $w_1k+w_2l=D-i$인 $k,l$에 대하여 $M=s^{ie}x^ky^l$의 $\overline{a}_i$배이고, 

$$M^D=(s^{De})^i(x^{D/w_1})^{w_1k}(y^{D/w_2})^{w_2l}$$

이다. 우변은 $J$의 generator $D$개의 곱이므로 $(M/g)^D$은 $z$에서 regular이고, $N$이 normal이므로 $M/g$도 $z$에서 regular이다. 

$s^{De}/g$가 $z$에서 unit인 경우, $X=x/s^{w_1e}$와 $Y=y/s^{w_2e}$는 $X^{D/w_1}$과 $Y^{D/w_2}$이 regular이므로 $z$에서 regular이다. 따라서 이러한 점들이 이루는 $N$의 open subset $N_1$은, $S$에 $X$와 $Y$를 더한 $\mathcal{O}_S[X,Y]$의 normalization의 spectrum이다. $S$를 $0$의 neighborhood로 줄이기 전의 ring $\widehat{R}'[x,y]/(F)$에 $X,Y$를 더하면 

$$\widehat{R}'[X,Y]/(\overline{F})$$

을 얻는다. 여기에서 $\overline{F}$는 $F$의 $x,y,a_i$를 $X,Y,\overline{a}_i$로 바꾼 것이다. 실제로 $F=s^{De}\overline{F}$이고 이 ring은 $s$-torsion-free이다. 그 special fiber는 $E^\circ$이다. $E^\circ$는 reduced이다. Cusp의 경우 식 (2)의 polynomial은 irreducible이고, tacnode의 경우 우변의 quartic polynomial이 $0$이 아니며, ordinary triple point의 경우 최고차항 $X^3+Y^3$이 서로 다른 세 factor를 갖기 때문이다. $E^\circ$가 reduced이고 $S[s^{-1}]$이 regular이므로 위의 ring은 $S$ 위에서 normal이고, $N_1$과 같다. 

$s^{De}/g$가 $z$에서 $0$인 경우, 위의 식에서 $i>0$이므로 모든 $M/g$는 $z$에서 $0$이다. 따라서 $F=0$으로부터 $f(x,y)/g$도 $z$에서 $0$이다. $x^{D/w_1}/g$와 $y^{D/w_2}/g$ 가운데 적어도 하나는 $z$에서 unit이고, $f$는 이 둘에 $\pm1$을 곱하여 더한 것이므로 둘 모두 unit이다. Cusp의 경우 $\tau=y/x$, 나머지 경우 $\tau=x$라 하면 $\tau^D/g$는 $z$에서 unit이다. Cusp에서는 $\tau^6=(y^2)^3/(x^3)^2$이고 나머지 경우에는 $\tau^D=x^D$이기 때문이다. 따라서 $x'=x/\tau^{w_1}$과 $y'=y/\tau^{w_2}$, 그리고 $\xi=s^e/\tau$는 적당한 거듭제곱이 regular이므로 $z$에서 regular이다. $\xi(z)=0$이고 $\tau(z)=0$이다. Cusp의 경우 $x'=x^3/y^2=y'$이고 나머지 경우 $x'=1$이므로, $\eta$를 각각 $x'$, $y'$, $y'$이라 하고 $F$를 $\tau^D$으로 나누면 다음의 식

$$\begin{aligned}
\eta^2&=\eta^3+\overline{a}_4\xi^4\eta+\overline{a}_6\xi^6,\\
\eta^2&=1+\overline{a}_2\xi^2+\overline{a}_3\xi^3+\overline{a}_4\xi^4,\\
0&=1+\eta^3+\overline{a}_1\xi\eta+\overline{a}_2\xi^2+\overline{a}_2'\xi^2\eta+\overline{a}_3\xi^3
\end{aligned}$$

과 $\tau\xi=s^e$를 얻는다. $\xi=0$이고 $\eta\neq0$일 때 이들은 각각 $\eta=1$, $\eta=\pm1$, $\eta^3=-1$을 주고, 표수에 대한 가정에 의하여 그 점들에서 $\eta$에 대한 partial derivative는 $0$이 아니다. 따라서 이 방정식들이 정의하는 scheme $N_2$는 $\tau=\xi=0$인 $r$개의 점의 neighborhood에서 $\Spec\widehat{R}'[\tau,\xi]/(\tau\xi-s^e)$ 위에서 étale이고, normal이다. $N_2$ 위에서 $J$는 $\tau^D$으로 생성되므로 $N_2$에서 $N$으로 가는 morphism이 있고, 이는 $z$의 neighborhood에서 $N_2$로 가는 위의 morphism의 역이다. 따라서 $N$은 $0$ 위의 점 가운데 $N_1$에 속하지 않는 점을 정확히 $r$개 갖고, 이들은 thickness가 $e$인 node이다. $\tau=0$은 $\xi=s^e/\tau$를 좌표로 갖는 $E$의 무한대에서의 branch이고, $\xi=0$은 $\tau$를 좌표로 갖는 $C$의 normalization의 branch이다. 

이로써 $Z_0=\widetilde{C}\cup E$이고 $Z_0$은 reduced이다. $Z$는 integral이므로 $\Spec R'$ 위에서 flat이다. Cusp의 경우 $E$는 irreducible이다. Tacnode의 경우 식 (2)의 quartic polynomial이 제곱이 아니면 $E$는 irreducible이고, 제곱이면 $X^3$항이 없으므로 $c\neq0$에 대한 $(X^2-c)^2$이며 $E$는 $X^2=c$인 두 점에서 만나는 두 $\mathbb{P}^1$의 합집합이다. Ordinary triple point의 경우 $E$는 plane cubic이다. 따라서 $E$는 항상 connected이고, 그 arithmetic genus는 [명제 1](#prop1){: data-lid="aqu4a" }의 증명과 같은 계산에 의하여 $\delta-r+1=1$이다. 

$E$가 nodal curve라 하자. 그럼 $Z$는 prestable curve이다. 둘째 결과를 보이기 위해서는 $E$의 각 component가 special point를 충분히 갖는지 확인하면 된다. $E$가 irreducible이면 $(g_v,n_v)$는 $E$가 smooth일 때 $(1,r)$, node를 하나 가질 때 $(0,r+2)$이므로 어느 경우에나 $\ell_v=2g_v-2+n_v=r>0$이다. $E$가 두 $\mathbb{P}^1$의 합집합인 tacnode의 경우 각각은 special point를 셋 갖는다. $E$가 직선과 smooth conic의 합집합이면 special point는 각각 $1+2$개와 $2+2$개이고, 세 직선의 합집합이면 각각 $1+2$개이다. 따라서 [§Stable curve, ⁋따름정리 5](/ko/math/moduli_of_curves/stable_curves#cor5){: data-lid="ertnz" }에 의하여 $Z_0$은 stable이다. 

셋째 결과에서 $m'\mu\in\mathbb{Z}$이면 앞의 결과를 적용하면 된다. 거꾸로 $\Spec R[t^{1/m'}]$ 위의 stable model $\mathcal{C}$가 존재한다 하고, $q_1$에 해당하는 $\mathcal{C}_0$의 node의 thickness를 $k$라 하자. 이 대응은 $\mathcal{C}$와 $Z$를 $R[t^{1/mm'}]$으로 당긴 뒤 [§Stable reduction 정리, ⁋정리 8](/ko/math/moduli_of_curves/stable_reduction#thm8){: data-lid="wi772" }의 유일한 isomorphism을 이용하여 얻는다. 이 ring 위에서 node의 thickness는 한편으로 $mk$이고 다른 한편으로 $m'e=mm'\mu$이므로 $m'\mu=k\in\mathbb{Z}$이다. 
:::

$\mathcal{X}$가 regular인 경우는 [예시 3](#ex3){: data-lid="djpip" }과 일치한다. 

::: 따름정리 6
[정리 5](#thm5){: data-lid="vmebi" }의 상황에서 $\mathcal{X}$가 $p$에서 regular라 하자. 그럼 $\mu=1/D$이고, $E$는 cusp, tacnode, ordinary triple point의 경우 각각 다음 곡선의 smooth projective model이다. 

$$Y^2=X^3+1,\qquad Y^2=X^4+1,\qquad X^3+Y^3+1=0$$

이들의 $j$-invariant는 각각 $0$, $1728$, $0$이다. 따라서 $(\widetilde{C},q_1,\ldots,q_r)$의 모든 connected component가 stable이면 stable limit $\widetilde{C}\cup E$는 $C$만으로 결정되고, $\Spec R[t^{1/m}]$ 위에 stable model이 존재하는 것은 $m$이 각각 $6$, $4$, $3$의 배수인 것과 동치이다. 
:::
::: 증명
$F$에서 상수항을 제외한 항들은 모두 $\widehat{R}[[x,y]]$의 maximal ideal의 제곱에 속하므로, $\mathcal{X}$가 $p$에서 regular인 것은 상수항의 계수 $a_D$에 대하여 $v(a_D)=1$인 것과 동치이다. $i<D$이면 $v(a_i)/i\geq1/i>1/D$이므로 $\mu=1/D$이고, $i<D$에 대하여 $\overline{a}_i(0)=0$, $\overline{a}_D(0)\neq0$이다. $X$와 $Y$에 상수를 곱하면 $\overline{a}_D(0)$을 $\pm1$ 가운데 원하는 것으로 바꿀 수 있다. 이 곡선들은 smooth이고, 각각 $(X,Y)\mapsto(\zeta_3X,-Y)$, $(X,Y)\mapsto(\zeta_4X,-Y)$, $(X,Y)\mapsto(\zeta_3X,\zeta_3Y)$로 주어지는 order $6,4,3$의 automorphism을 갖는다. 여기에서 $\zeta_k$는 primitive $k$th root of unity이다. 이들은 무한대의 점들을 고정하므로 $E$의 $j$-invariant는 각각 $0,1728,0$이다. 

무한대의 점이 둘 이상인 경우, 점들의 임의의 permutation은 $E$의 automorphism으로 실현된다. Tacnode에서는 $Y\mapsto-Y$가 두 점을 바꾼다. Ordinary triple point에서는 $X$와 $Y$의 교환과 $X\mapsto\zeta_3X$가 $(Y/X)^3=-1$의 세 근의 permutation을 모두 생성한다. 따라서 $E$를 $q_1,\ldots,q_r$에 붙이는 방식에 관계없이 같은 곡선을 얻는다. 
:::

## Tail과 family의 관계

$\mathcal{X}$가 regular가 아닌 경우에는 $E$가 식 (2)의 계수들의 비에 의존한다. 우선 cusp의 경우를 보자. 

::: 명제 7
$p$가 $C$의 cusp이고 $F=y^2-(x^3+a_4x+a_6)$이라 하자. 그럼 $E$는 항상 smooth이거나 node를 하나 갖는 rational curve이고, 그 $j$-invariant는 

$$j(E)=\lim_{t\rightarrow0}1728\cdot\frac{4a_4^3}{4a_4^3+27a_6^2}\in\mathbb{K}\cup\{\infty\}$$

이다. 여기에서 $j(E)=\infty$는 $E$가 node를 갖는 경우이다. 특히 다음이 성립한다. 

1. $j(E)=0$인 것은 $3v(a_4)>2v(a_6)$인 것과 동치이다. 이 때 $\mu=v(a_6)/6$이다. 
2. $j(E)=1728$인 것은 $3v(a_4)<2v(a_6)$인 것과 동치이다. 이 때 $\mu=v(a_4)/4$이다. 
3. $3v(a_4)=2v(a_6)$이면 $j(E)$는 $a_4^3/a_6^2$의 $t=0$에서의 값에 의존하고, $0$과 $1728$을 제외한 $\mathbb{K}\cup\{\infty\}$의 모든 값이 나타난다. 
:::
::: 증명
$\overline{a}_4(0)$과 $\overline{a}_6(0)$이 모두 $0$이지는 않으므로 식 (2)의 cubic polynomial은 triple root를 갖지 않고, 따라서 $E$는 smooth이거나 node를 하나 갖는다. $a_4^3$과 $a_6^2$은 모두 weight가 $12$이므로 식의 우변은 $a_i$를 $\overline{a}_i$로 바꾸어도 같고, $\overline{a}_4(0)^3$과 $\overline{a}_6(0)^2$이 동시에 $0$이 되지 않으므로 그 $t=0$에서의 값은 $E$의 $j$-invariant이다. $\overline{a}_4(0)=0$은 $v(a_4)/4>\mu$와 동치이고 $\overline{a}_6(0)=0$은 $v(a_6)/6>\mu$와 동치이므로 나머지 주장을 얻는다. 셋째의 경우 $A,B\in\mathbb{K}^\times$에 대하여 $a_4\equiv At^2\pmod{t^3}$, $a_6\equiv Bt^3\pmod{t^4}$이면 $\mu=1/2$이고 $E$는 $Y^2=X^3+AX+B$이다. $4A^3+27B^2=0$이면 $a_4=At^2$, $a_6=Bt^3+t^4$으로 택하여 $4a_4^3+27a_6^2\neq0$이 되게 한다. 이러한 $a_4,a_6\in R$에 대하여 방정식 $\y^2\z=\x^3+a_4\x\z^2+a_6\z^3$이 정의하는 $\mathbb{P}^2_R$의 subscheme은 generic fiber가 smooth이고 special fiber가 cusp를 갖는 $\mathcal{X}$의 예이다. 
:::

즉 cusp에서 stable limit은 $\widetilde{C}$에 임의의 $j$-invariant를 갖는 tail이 붙은 곡선이 될 수 있고, 어떤 tail이 나타나는지는 family가 $C$로 접근하는 방식에 달려 있다. $\mathcal{X}$가 $p$에서 regular인 것은 $v(a_6)=1$인 것이므로 첫째 경우에 속한다. $j(E)=0$이라는 결론은 $\mathcal{X}$가 regular라는 조건이나 적어도 $3v(a_4)>2v(a_6)$이라는 조건을 필요로 하며, $C$가 cusp를 갖는다는 것만으로는 얻어지지 않는다. 

::: 명제 8
$p$가 $C$의 tacnode이고 $F=y^2-(x^4+a_2x^2+a_3x+a_4)$라 하자. $E$의 무한대의 두 점을 $\infty_+,\infty_-$라 하고, 식 (2)의 quartic polynomial을 $Q(X)$라 하자. 

1. $Q$가 triple root를 갖지 않으면 $E$는 nodal curve이다. $E$는 $Q$가 double root를 갖지 않으면 smooth이고, 하나를 가지면 node가 하나인 irreducible curve이며, 둘을 가지면 $\infty_+$와 $\infty_-$를 하나씩 포함하는 두 $\mathbb{P}^1$이 두 점에서 만나는 곡선이다. 
2. Genus $1$의 임의의 smooth curve와 그 위의 서로 다른 두 점의 순서쌍은, 식 (2)의 계수를 적당히 택하면 $(E,\infty_+,\infty_-)$와 isomorphic하다. 
3. $E$가 smooth일 때 $2\infty_+\sim2\infty_-$인 것은 $\overline{a}_3(0)=0$인 것과 동치이다. 
4. $Q$가 triple root를 가지면 $E$는 cusp를 하나 갖는 rational curve이다. 표수가 $3$이 아니면 [정리 5](#thm5){: data-lid="vaueq" }를 $Z$의 이 cusp에 다시 적용할 수 있고, $(\widetilde{C},q_1,q_2)$의 모든 connected component가 stable이면 stable limit은 $\widetilde{C}$의 $q_1,q_2$에 $\mathbb{P}^1$이 붙고 이 $\mathbb{P}^1$의 셋째 점에 cusp의 tail이 붙은 곡선이다. 
:::
::: 증명
첫째 결과는 $Y^2=Q(X)$의 singularity가 $Q$의 multiple root에만 놓이고, double root에서는 node, triple root에서는 cusp라는 것과 [정리 5](#thm5){: data-lid="u1cgw" }의 증명에서 얻는다. $\overline{a}_i(0)$이 모두 $0$이지는 않으므로 $Q$는 quadruple root를 갖지 않는다. 

둘째 결과를 보이자. $q_1\neq q_2$를 $E$의 두 점이라 하면 $\mathcal{L}=\mathcal{O}_E(q_1+q_2)$에 대하여 $h^0(\mathcal{L})=2$, $h^0(\mathcal{L}^{\otimes2})=4$이다. $1,X$를 $H^0(\mathcal{L})$의 basis라 하고 $1,X,X^2$과 독립인 $Y\in H^0(\mathcal{L}^{\otimes2})$을 택하자. $X$의 polynomial 가운데 $H^0(\mathcal{L}^{\otimes2})$에 속하는 것은 degree가 $2$ 이하인 것뿐이므로 $Y\not\in\mathbb{K}(X)$이다. $h^0(\mathcal{L}^{\otimes4})=8$이고 $1,X,\ldots,X^4,Y,XY,X^2Y,Y^2$은 아홉 개이므로 이들 사이에 관계가 있고, $Y\not\in\mathbb{K}(X)$이므로 이 관계에서 $Y^2$의 계수는 $0$이 아니다. 표수가 $2$가 아니므로 제곱을 완성하여 $Y^2=Q(X)$, $\deg Q\leq4$로 쓸 수 있다. $E$의 genus가 $1$이고 $X=\infty$ 위의 점이 둘이므로 $\deg Q=4$이다. $X$의 translation으로 $X^3$항을 없애고 $Y$에 상수를 곱하면 $Q$는 식 (2)의 꼴이 되고, 필요하면 $Y\mapsto-Y$에 의하여 $q_1=\infty_+$로 할 수 있다. 

셋째 결과를 보이자. $\infty_-$에서 $Y=-X^2\sqrt{Q/X^4}$을 전개하면 

$$Y+X^2+\frac{\overline{a}_2(0)}{2}=-\frac{\overline{a}_3(0)}{2}X^{-1}+\left(\frac{\overline{a}_2(0)^2}{8}-\frac{\overline{a}_4(0)}{2}\right)X^{-2}+\cdots$$

이다. 좌변은 $2\infty_+$에만 pole을 갖는다. $\overline{a}_3(0)=0$이면 이 함수의 divisor는 $2\infty_--2\infty_+$이다. 거꾸로 divisor가 $2\infty_--2\infty_+$인 함수가 존재하면 이는 $H^0(\mathcal{O}_E(2\infty_+))$에 속한다. 이 공간의 차원은 $2$이고 $1$과 위의 함수가 basis이므로, $\infty_-$에서 $0$이 되는 원소는 위의 함수의 상수배이고 $\overline{a}_3(0)=0$이다. 

넷째 결과를 보이자. $\alpha\neq\beta$에 대하여 $Q=(X-\alpha)^3(X-\beta)$이면 $E$의 normalization은 $\mathbb{P}^1$이고 $E$는 $X=\alpha$에서 cusp를 갖는다. $Z$는 [정리 5](#thm5){: data-lid="gzt5h" }의 가정을 만족하는 scheme이므로 이 cusp에 정리를 다시 적용할 수 있고, [명제 7](#prop7){: data-lid="ll25g" }에 의하여 새로운 tail은 항상 nodal curve이다. $E$의 normalization은 $\infty_+,\infty_-$와 cusp의 preimage를 special point로 가지므로 결과는 stable이다. 
:::

셋째 결과에 의하여 $a_3=0$인 family, 가령 $y^2$이 $x^2$의 polynomial로 주어지는 family의 tail은 특별한 위치의 두 점을 갖는다. 일반적인 tacnode의 tail은 이 조건을 만족하지 않으며, [따름정리 6](#cor6){: data-lid="iflmu" }의 $Y^2=X^4+1$은 이를 만족한다. 

::: 명제 9
$p$가 $C$의 ordinary triple point라 하자. $E$는 plane cubic으로서 line at infinity와 서로 다른 세 점에서 만난다. Genus $1$의 임의의 smooth curve와 그 위의 서로 다른 세 점은, 식 (2)의 계수를 적당히 택하면 $E$와 그 무한대의 점들로 주어진다. $E$가 nodal curve가 아니면 $E$는 cuspidal cubic이거나 smooth conic과 그 tangent line의 합집합이고, 표수가 $2$가 아니면 후자의 singular point는 tacnode이다. 
:::
::: 증명
$q_1,q_2,q_3$이 $E$의 서로 다른 세 점이면 $\mathcal{O}_E(q_1+q_2+q_3)$은 $E$를 plane cubic으로 embed하고, 세 점은 한 직선과의 교점이다. 이 직선을 line at infinity로 택하고 세 점이 $(Y/X)^3=-1$에 놓이도록 좌표를 정하면 cubic의 최고차항은 상수배를 제외하고 $X^3+Y^3$이다. 표수가 $3$이 아니므로 $X$와 $Y$의 translation으로 $X^2$항과 $Y^2$항을 없앨 수 있고, 그 결과는 식 (2)의 꼴이다. $S_3$에 속하는 순서의 변화도 $X$와 $Y$의 교환과 $X\mapsto\zeta_3X$로 얻어진다. 

$E$는 line at infinity와 서로 다른 세 점에서 만나므로 reduced이다. Reduced plane cubic 가운데 nodal curve가 아닌 것은 cuspidal cubic, smooth conic과 그 tangent line의 합집합, 그리고 한 점을 지나는 세 직선의 합집합이다. 마지막 경우 그 점을 $(\alpha,\beta)$라 하면 방정식은 $(X-\alpha)^3+(Y-\beta)^3=0$이고, 식 (2)에는 $X^2$항과 $Y^2$항이 없으므로 $\alpha=\beta=0$이다. 그럼 모든 $\overline{a}_i(0)$이 $0$이 되어 모순이다. 
:::

$E$가 nodal curve가 아닌 경우에는 표수가 $2$와 $3$이 아니라는 가정 아래에서 $Z$에 [정리 5](#thm5){: data-lid="6tbp5" }를 다시 적용한다. 새로운 singular point는 cusp이거나 tacnode이고, tacnode에 적용한 결과로 다시 생길 수 있는 것은 cusp뿐이며, cusp에서는 [명제 7](#prop7){: data-lid="aa326" }에 의하여 과정이 끝난다. 따라서 이 과정은 많아야 세 번의 적용으로 끝난다. $E$가 smooth conic과 그 tangent line의 합집합이면 이 과정 뒤에 tangent line은 special point를 둘만 가지므로, stable model을 얻으려면 이를 contract해야 한다. 

마찬가지로 $(\widetilde{C},q_1,\ldots,q_r)$의 component들이 stable이라는 가정이 성립하지 않으면, [§Stable reduction 정리, ⁋정리 6](/ko/math/moduli_of_curves/stable_reduction#thm6){: data-lid="2dx2m" }에 의하여 $Z$의 resolution에서 불안정한 component를 contract해야 한다. 가령 $C$가 tacnode 하나만을 singular point로 갖는 genus $2$의 irreducible curve이면 $\widetilde{C}$는 $q_1,q_2$를 포함하는 $\mathbb{P}^1$이고, stable limit은 $\widetilde{C}$를 contract하여 $E$의 $\infty_+$와 $\infty_-$를 붙인 곡선이다. 

다음 그림은 세 singularity와 $E$가 nodal curve인 경우의 stable limit을 나타낸다. 

{% diagram Math/Moduli_of_Curves/Computing_Stable_Reductions-2.svg width="36.20em" alt="cusp, tacnode, ordinary triple point를 갖는 곡선 C와, C의 normalization에 genus 1의 tail E가 붙은 stable limit" %}

::: 예시 10
$\mathbb{K}$의 표수가 $0$이라 하고, 

$$F=\x^3\z-\y^2\z^2+\x^4+\y^4$$

로 정의되는 plane quartic $C$를 생각하자. $C$의 singular point는 $p=[0:0:1]$ 하나이고, $\z=1$일 때 $\x^3(1+\x)=\y^2(1-\y^2)$이므로 $p$는 cusp이다. $C$의 arithmetic genus는 $3$이므로 $\widetilde{C}$는 genus $2$의 smooth curve이다. Quartic $G$에 대하여 $R=\mathbb{K}[t]_{(t)}$ 위의 pencil $F+tG=0$을 생각하고 generic fiber가 smooth라 하자. 

$G(p)\neq0$이면 total space는 $p$에서 regular이다. 따라서 [따름정리 6](#cor6){: data-lid="ao9g0" }에 의하여 stable limit은 $\widetilde{C}$에 $j=0$인 tail이 붙은 곡선이고, 필요한 base change의 degree는 $6$이다. $G=\z^4$은 generic fiber가 smooth인 예이다. 

$G=\x\z^3$이면 generic fiber는 smooth이지만 $p$는 pencil의 base point이다. $x=\x(1+\x)^{1/3}$, $y=\y(1-\y^2)^{1/2}$이라 하면 $\z=1$에서 방정식은 $y^2-x^3=t\x$이고, $\x$는 $\mathbb{K}[[x,y]]/(y,x^2)$에서 $x$와 같으므로 [보조정리 4](#lem4){: data-lid="f3jt3" }의 증명에서 $n=1$인 단계로부터 

$$a_4\equiv t,\qquad a_6\equiv0\pmod{t^2}$$

을 얻는다. $v(a_4)/4=1/4<1/3\leq v(a_6)/6$이므로 [명제 7](#prop7){: data-lid="i8yvo" }에 의하여 $\mu=1/4$이고 $j(E)=1728$이며, 필요한 base change의 degree는 $4$이다. 같은 곡선 $C$를 special fiber로 갖는 두 pencil의 stable limit이 서로 다른 것이다. 둘째 pencil의 조건은 $G(p)=0$이고 $p$에서 cusp의 tangent line 방향으로의 $G$의 derivative가 $0$이 아니라는 것이며, 이를 만족하는 모든 $G$에 대하여 같은 계산이 성립한다. 

$A,B\in\mathbb{K}$가 $4A^3+27B^2\neq0$을 만족할 때, 같은 $C$를 special fiber로 갖는 family 

$$F+At^2\x\z^3+Bt^3\z^4=0$$

을 생각하자. 위와 같은 좌표에서 이는 $y^2=x^3+At^2\x+Bt^3$이고 $a_4\equiv At^2\pmod{t^3}$, $a_6\equiv Bt^3\pmod{t^4}$이다. $a_4$와 $a_6$이 정의하는 discriminant $4a_4^3+27a_6^2$은 $0$이 아니고 $C$는 $p$ 밖에서 smooth이므로 generic fiber는 smooth이다. 따라서 $\mu=1/2$이고, $t=s^2$ 위에서 stable limit은 $\widetilde{C}$에 타원곡선 $Y^2=X^3+AX+B$가 무한대의 점에서 붙은 곡선이다. 즉 $C$를 special fiber로 갖는 family의 stable limit에는 모든 타원곡선이 tail로 나타난다. 
:::

Special fiber가 reduced가 아닌 경우에는 stable limit이 special fiber의 normalization과 직접 관계되지 않을 수도 있다. 

::: 예시 11
$\mathbb{K}$의 표수가 $0$이라 하고, $q$를 smooth plane conic $B$를 정의하는 quadratic form, $F_4$를 $B$와 서로 다른 여덟 점에서 만나는 plane quartic의 방정식이라 하자. $R=\mathbb{K}[t]_{(t)}$ 위의 family 

$$q^2+tF_4=0$$

의 special fiber는 multiplicity가 $2$인 $B$이다. $s=t^{1/2}$이라 하고, weight가 $(1,1,1,2)$인 weighted projective space에서 $\x,\y,\z$와 weight $2$의 좌표 $w$에 대하여 

$$q=sw,\qquad w^2+F_4=0$$

으로 정의되는 $R'=R[s]$ 위의 scheme을 $\mathcal{C}$라 하자. $s\neq0$이면 $w=q/s$를 소거하여 $q^2+tF_4=0$을 얻으므로 이는 원래의 family이다. $s=0$이면 $\mathcal{C}_0$은 $B$ 위에서 $w^2=-F_4$로 주어지고, 이는 $B\cong\mathbb{P}^1$의 여덟 점 $B\cap\{F_4=0\}$에서 branch하는 double cover이므로 genus $3$의 smooth hyperelliptic curve이다. $\mathcal{C}$는 weighted projective space의 singular point $[0:0:0:1]$을 지나지 않고 special fiber가 $1$차원의 smooth complete intersection이므로, $\Spec R'$ 위에서 smooth하다. 따라서 $\mathcal{C}$가 stable model이다. 

$\mathcal{C}_0$은 $B$와 $F_4\vert_B$만으로 결정된다. Plane quartic들의 $B$로의 restriction은 $H^0(\mathbb{P}^1,\mathcal{O}(8))$로 전사이므로, genus $3$의 모든 smooth hyperelliptic curve가 이러한 family의 stable limit으로 나타난다. 
:::

---

**참고문헌**

**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[Has]** B. Hassett, *Local stable reduction of plane curve singularities*, Journal für die reine und angewandte Mathematik, 2000.  
**[Liu]** Q. Liu, *Algebraic geometry and arithmetic curves*, Oxford University Press, 2002.
