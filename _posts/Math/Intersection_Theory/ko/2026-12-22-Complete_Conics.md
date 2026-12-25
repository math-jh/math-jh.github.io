---
title: "Complete conic과 3264"
description: "평면의 conic들이 이루는 projective space를 double line들의 Veronese surface를 따라 blowup하여 complete conic들의 공간을 구성한다. 주어진 conic에 접하는 조건의 strict transform의 class를 계산하고 교차가 transversal함을 증명하여, characteristic이 2가 아닐 때 일반적인 다섯 conic에 모두 접하는 smooth conic이 3264개임을 보인다."
excerpt: "Veronese surface를 따른 blowup, 접하는 조건의 class, 일반적인 다섯 conic에 접하는 3264개의 conic"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/complete_conics
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 21

published: false
---

$\mathbb{P}^2$의 다섯 smooth conic이 주어졌을 때 이들 모두에 접하는 smooth conic의 수를 세자. Conic들은 $\mathbb{P}^5$를 이루고, 주어진 conic에 접하는 것들은 이 공간의 degree $6$ hypersurface를 이룬다. 1848년에 Steiner는 이로부터 답이 $6^5=7776$이라고 하였다. 그러나 이 hypersurface들은 모두 double line들로 이루어진 surface를 포함하므로 유한 개의 점에서 만나지 않고, $7776$에는 이 surface의 기여가 포함되어 있다. 올바른 답 $3264$는 1864년에 Chasles가 얻었다. 이번 글에서는 이 surface를 따라 $\mathbb{P}^5$를 blowup하여 답을 계산하고, 그 수가 실제로 서로 다른 smooth conic의 수라는 것까지 증명한다. 

별다른 언급이 없는 한 이 글에서는 $\operatorname{char}\mathbb{K}\neq2$라 가정한다. Characteristic이 $2$일 때 무엇이 달라지는지는 마지막에 살펴본다. 

## 접하는 조건

Characteristic이 $2$가 아니므로 세 변수의 quadratic form은 $3\times3$ symmetric matrix $A$에 의하여 $x^{\mathsf{T}}Ax$로 유일하게 나타내어진다. $\mathbb{P}^5$를 $0$이 아닌 symmetric matrix들의 projective space라 하고, $A$가 정의하는 conic을 $C_A$로 적자. $C_A$는 $\operatorname{rank}A=3$이면 smooth이고, $\operatorname{rank}A=2$이면 서로 다른 두 직선의 합집합이며, $\operatorname{rank}A=1$이면 double line이다. 이들 각각은 $\mathbb{P}^5$ 위의 $\PGL_3$-action의 orbit이다. Rank가 $1$인 matrix들의 집합을 $S$로 적는다. 

점 $p$를 지나는 conic들은 hyperplane $H_p=\{p^{\mathsf{T}}Ap=0\}$을 이룬다. 직선 $\ell$에 대하여, quadratic form을 $\ell\cong\mathbb{P}^1$로 제한하면 binary quadratic form을 얻고 그 discriminant는 $A$의 성분들에 대한 quadratic form이다. 이것이 정의하는 quadric을 $H_\ell$이라 하자. $H_\ell$은 $\ell$과 한 점에서만 만나거나 $\ell$을 포함하는 conic들로 이루어진다. 마지막으로 smooth conic $D$를 고정하고 isomorphism $\gamma:\mathbb{P}^1\rightarrow D$를 택하자. $\gamma$의 성분들은 degree $2$의 homogeneous polynomial이므로 $f_A=\gamma^{\mathsf{T}}A\gamma$는 binary quartic form이다. Binary quartic form의 discriminant는 그 계수들에 대한 degree $6$의 polynomial이므로 

$$H_D=\{A\mid\operatorname{disc}(f_A)=0\}$$

은 $\mathbb{P}^5$의 degree $6$ hypersurface이고, $D$와의 intersection multiplicity가 $2$ 이상인 점을 갖는 conic들과 $D$ 자신으로 이루어진다. 이 조건을 만족하는 smooth conic $C\neq D$가 $D$에 *접한다*고 한다. $S$에 속하는 double line은 일차식 $l$의 제곱으로 정의되므로 $f_A=(l\circ\gamma)^2$이고 그 discriminant는 $0$이다. 따라서 $S\subseteq H_D$이고, 마찬가지로 $S\subseteq H_\ell$이다. 

::: 보조정리 1
Smooth conic $C$가 다음 가운데 하나를 만족한다 하자. 

1. $C$가 점 $p$에서 직선 $\ell$에 접한다. 
2. $C\neq D$이고, $C$와 $D$의 교점 가운데 $p$에서의 intersection multiplicity가 $2$이며 나머지 두 교점에서는 $1$이다. 

그럼 첫째 경우 $H_\ell$, 둘째 경우 $H_D$는 $C$에서 smooth이고 그 tangent hyperplane은 $H_p$이다. 
:::
::: 증명
$C=C_A$라 하고 symmetric matrix $B$를 택하여 $A+\varepsilon B$ 방향의 미분을 계산하자. 첫째 경우, $\ell$의 coordinate $s$를 $p$가 $s=0$이 되도록 택하면 $A$의 $\ell$로의 restriction은 $as^2$, $a\neq0$이다. $B$의 restriction을 $g_0+g_1s+g_2s^2$이라 하면 $as^2+\varepsilon(g_0+g_1s+g_2s^2)$의 discriminant의 $\varepsilon$의 계수는 $-4ag_0$이다. 둘째 경우, $D\cong\mathbb{P}^1$의 coordinate $s$를 $p$가 $s=0$이 되도록 택하면 $f_A=s^2(a+bs+cs^2)$이고 가정에 의하여 $a\neq0$, $b^2-4ac\neq0$이다. $f_B=\sum_ig_is^i$라 하면 직접 전개하여 

$$\operatorname{disc}(f_A+\varepsilon f_B)=4a^3(4ac-b^2)g_0\cdot\varepsilon+O(\varepsilon^2)$$

을 얻는다. Characteristic이 $2$가 아니므로 두 경우 모두 미분은 $B\mapsto g_0$에 $0$이 아닌 상수를 곱한 것이다. $g_0=0$은 $B$가 정의하는 quadratic form이 $p$에서 $0$이라는 것, 즉 $B\in H_p$라는 것이다. 
:::

## Complete conic의 공간

$S$의 원소는 직선의 식 $\xi\cdot x$에 대하여 $(\xi\cdot x)^2$의 꼴이므로, $S$는 dual projective plane $\mathbb{P}^{2\vee}$의 embedding $\xi\mapsto\xi\xi^{\mathsf{T}}$의 image이다. 이 embedding을 정의하는 식의 degree가 $2$이므로 $\mathbb{P}^{2\vee}$의 hyperplane class를 $a$라 하면 $h\vert_S=2a$이다. $S$를 *Veronese surface*라 부른다. 

::: 보조정리 2
$S$는 $\mathbb{P}^5$의 smooth surface이고, 그 ideal sheaf는 $A$의 $2\times2$ minor들로 생성된다. 
:::
::: 증명
Rank가 $1$인 symmetric matrix의 대각성분 가운데 적어도 하나는 $0$이 아니므로, 대칭성에 의하여 $a_{00}=1$인 open subset에서 보이면 충분하다. 여기서 $u=(a_{01},a_{02})$라 하고 $b_{ij}=a_{ij}-a_{0i}a_{0j}$, $i,j\in\{1,2\}$라 하면 $u$와 $b_{11},b_{12},b_{22}$는 이 open subset $\cong\mathbb{A}^5$의 coordinate이고, $B=(b_{ij})$에 대하여 

$$x^{\mathsf{T}}Ax=(x_0+u_1x_1+u_2x_2)^2+B(x_1,x_2),\qquad A=P^{\mathsf{T}}\begin{pmatrix}1&0\\0&B\end{pmatrix}P$$

이다. 여기서 $P$는 $u$로 주어지는 unipotent matrix이다. $A$의 $2\times2$ minor들은 $\bigwedge^2A$의 성분이고 $\bigwedge^2P$는 invertible이므로, 이들이 생성하는 ideal은 $\operatorname{diag}(1,B)$의 $2\times2$ minor들이 생성하는 ideal $(b_{11},b_{12},b_{22},\det B)=(b_{11},b_{12},b_{22})$이다. 이는 $u$를 coordinate으로 갖는 $\mathbb{A}^2$를 정의하고, 그 점들은 $\operatorname{rank}A=1$인 점들이다. 
:::

이제 다음을 정의한다. 

::: 정의 3
$X=\Bl_S\mathbb{P}^5$의 점을 *complete conic*이라 부른다. $\pi:X\rightarrow\mathbb{P}^5$를 blowup map, $E$를 exceptional divisor라 하고 

$$\epsilon=[E],\qquad\mu=\pi^!h,\qquad\nu=2\mu-\epsilon\qquad\in A^1(X)$$

로 적는다. 
:::

$X$와 $E$는 smooth variety이다. ([§Blowup의 Chow ring, ⁋보조정리 3](/ko/math/intersection_theory/chow_rings_of_blowups#lem3){: data-lid="imoy9" }) $A$의 $2\times2$ minor들은 부호를 무시하면 adjugate matrix $\operatorname{adj}A$의 성분들이므로, [보조정리 2](#lem2){: data-lid="3krw4" }에 의하여 $A\mapsto\operatorname{adj}A$는 $X$에서 dual conic들의 projective space로의 morphism으로 확장되고 이를 따른 hyperplane class의 pullback은 $\nu$이다. ([§Segre class의 계산, §§Linear system의 base scheme](/ko/math/intersection_theory/computing_segre_classes#linear-system의-base-scheme){: data-lid="blybx" }) 즉 $\mu$와 $\nu$는 conic과 그 dual conic에 대응되는 class이다. 

$S$의 점 $l^2$에서의 tangent space는 $(l+\varepsilon l')^2=l^2+2\varepsilon ll'+\cdots$에 의하여 $l$의 배수인 quadratic form들에 대응된다. 따라서 $l^2$에서의 normal space는 quadratic form들의 공간을 $l$의 배수들로 나눈 것이고, 이는 직선 $\ell'=\{l=0\}$ 위의 binary quadratic form들의 공간이다. 즉 $l^2$ 위의 $\pi$의 fiber는 $\ell'$ 위의 $0$이 아닌 binary quadratic form들의 projective space이고, 각각의 form을 그 두 zero로 나타내면 다음과 같이 적을 수 있다. 

$$E=\{(\ell',\{p',q'\})\mid\ell'\in\mathbb{P}^{2\vee},p',q'\in\ell'\}$$

$p'=q'$인 경우도 허용한다. [보조정리 2](#lem2){: data-lid="nva2n" }의 증명의 coordinate에서 이 form은 $B(x_1,x_2)$에 비례한다. 

$\mathbb{P}^5$ 위의 $\PGL_3$-action은 $S$를 보존하므로 $X$ 위의 $\PGL_3$-action을 정의하고, 이는 $E$의 점을 직선과 두 점의 쌍 $(\ell',\{p',q'\})$으로서 옮긴다. 임의의 직선 $\ell'$과 그 위의 서로 다른 두 점은 다른 이러한 쌍으로 옮길 수 있으므로 $X$는 다음 네 개의 orbit으로 나누어진다. 

1. Smooth conic들의 orbit $U$. 
2. 서로 다른 두 직선의 합집합들의 orbit $O_2$. 
3. $p'\neq q'$인 $(\ell',\{p',q'\})$들의 orbit $O_3$. 
4. $p'=q'$인 $(\ell',\{p',q'\})$들의 orbit $O_4$. 

이들의 차원은 각각 $5,4,4,3$이다. 

{% diagram Math/Intersection_Theory/Complete_Conics-1.svg width="39.02em" alt="complete conic의 네 종류" %}

## 접하는 조건의 strict transform

::: 명제 4
점 $p$와 직선 $\ell$, smooth conic $D$에 대하여 $X$의 effective Cartier divisor의 등식 

$$\pi^\ast H_p=Z_p,\qquad\pi^\ast H_\ell=Z_\ell+E,\qquad\pi^\ast H_D=Z_D+2E$$

를 만족하는 $Z_p,Z_\ell,Z_D$가 존재하고 $[Z_p]=\mu$, $[Z_\ell]=\nu$, $[Z_D]=2\mu+2\nu$이다. 또 $E$의 점 $(\ell',\{p',q'\})$에 대하여 다음이 성립한다. 

1. 이 점이 $Z_p$에 속하는 것은 $p\in\ell'$인 것과 동치이다. 
2. 이 점이 $Z_\ell$에 속하는 것은 $\ell$이 $p'$ 또는 $q'$을 지나는 것과 동치이다. 
3. 이 점이 $Z_D$에 속하는 것은 $\ell'$이 $D$에 접하거나, $p'$ 또는 $q'$이 $D$에 속하는 것과 동치이다. 
:::
::: 증명
$Z_p=\pi^\ast H_p$에 대한 주장은 자명하다. 나머지는 [보조정리 2](#lem2){: data-lid="nvmeq" }의 증명의 coordinate에서 계산한다. $S$의 ideal은 $(b_{11},b_{12},b_{22})$이므로, $E$의 점의 근방에서는 $E$의 local equation $\tau$에 의하여 $B=\tau B_0$으로 쓰이고 $B_0$은 $E$ 위에서 $0$이 되지 않는 binary quadratic form이다. $l=x_0+u_1x_1+u_2x_2$라 하면 quadratic form은 $l^2+\tau B_0$이고, $E$의 이 점은 $\ell'=\{l=0\}$과 $B_0\vert_{\ell'}$의 두 zero $p',q'$에 대응된다. 

$\ell$로 제한하여 $l$이 binary linear form $\lambda=\alpha s+\beta t$를, $B_0$이 $g$를 준다 하자. 그럼 

$$\operatorname{disc}(\lambda^2+\tau g)=-4\tau g(\beta,-\alpha)+\tau^2\operatorname{disc}(g)$$

이다. $\ell\neq\ell'$이면 $\lambda\neq0$이고 $g(\beta,-\alpha)$는 $B_0$을 $\ell\cap\ell'$에서 계산한 값이다. $\ell=\ell'$이면 이 값은 $0$이고 $\ell$은 $p'$을 지난다. 따라서 $\pi^\ast H_\ell$의 식은 $\tau$으로 나누어지고, 나눈 것의 $E$에서의 zero는 둘째 결과의 조건으로 주어진다. 

$D$의 경우에는 $\lambda=l\circ\gamma$가 $0$이 아닌 binary quadratic form이고 $g=B_0\circ\gamma$는 binary quartic form이다. 직접 전개하면 두 form의 resultant $\operatorname{Res}(\lambda,g)$에 대하여 

$$\operatorname{disc}(\lambda^2+\tau g)=16\tau^2\operatorname{disc}(\lambda)^2\operatorname{Res}(\lambda,g)+O(\tau^3)$$

이다. 따라서 $\pi^\ast H_D$의 식은 $\tau^2$으로 나누어지고, 나눈 것의 $E$로의 restriction은 $\operatorname{disc}(\lambda)=0$ 또는 $\operatorname{Res}(\lambda,g)=0$인 점에서 $0$이다. 첫째 조건은 $\ell'$이 $D$에 접하는 것이고, 둘째 조건은 $B_0$이 $\ell'\cap D$의 어떤 점에서 $0$이라는 것이다. 이것이 셋째 결과의 조건이다. 

$H_p,H_\ell,H_D$의 degree는 $1,2,6$이므로 class는 각각 $\mu$, $2\mu-\epsilon=\nu$, $6\mu-2\epsilon=2\mu+2\nu$이다. 
:::

$Z_D$는 $E$를 포함하지 않으므로 $H_D$의 strict transform이다. 이제 $\pi^\ast H_D$들이 공유하던 $E$가 제거되었고, 남은 $Z_D$들은 적당히 움직이면 $E$ 위에서 만나지 않게 할 수 있다. 

## Intersection number의 계산

::: 명제 5
$\deg:A^5(X)\rightarrow\mathbb{Z}$에 대하여 다음이 성립한다. 

1. $\deg\mu^5=1$, $\deg\mu^4\epsilon=\deg\mu^3\epsilon^2=0$, $\deg\mu^2\epsilon^3=4$, $\deg\mu\epsilon^4=18$, $\deg\epsilon^5=51$이다. 
2. $k=0,1,\ldots,5$에 대하여 $\deg\mu^{5-k}\nu^k$는 차례로 $1,2,4,4,2,1$이다. 
:::
::: 증명
$N=N_{S/\mathbb{P}^5}$이라 하자. $h\vert_S=2a$이므로 exact sequence $0\rightarrow T_S\rightarrow T_{\mathbb{P}^5}\vert_S\rightarrow N\rightarrow0$과 [§Segre class와 Chern class, ⁋예시 12](/ko/math/intersection_theory/chern_classes#ex12){: data-lid="f5p8l" }에 의하여 

$$c(N)=\frac{(1+2a)^6}{(1+a)^3}=1+9a+30a^2,\qquad s(N)=c(N)^{-1}=1-9a+51a^2$$

이다. $g:E=\mathbb{P}(N)\rightarrow S$를 projection, $j:E\rightarrow X$를 embedding이라 하고 $\zeta=c_1(\mathcal{O}_{\mathbb{P}(N)}(1))$이라 하자. [§Blowup의 Chow ring, §§Blowup의 곱](/ko/math/intersection_theory/chow_rings_of_blowups#blowup의-곱){: data-lid="mzcma" }의 식 (1)에 의하여 $l\geq1$에 대하여 $\epsilon^l=(-1)^{l-1}j_\ast(\zeta^{l-1})$이고, $N$의 rank가 $3$이므로 $g_\ast\zeta^{l-1}=s_{l-3}(N)$이다. 따라서 projection formula에 의하여 

$$\deg\mu^{5-l}\epsilon^l=(-1)^{l-1}\deg\bigl((2a)^{5-l}s_{l-3}(N)\bigr)$$

이다. $l=1,2$이면 이는 $0$이고, $l=3,4,5$이면 차례로 $4$, $-2\cdot(-9)=18$, $51$이다. $\deg\mu^5=1$은 $\pi$가 birational이라는 것으로부터 얻어진다. 

둘째 결과는 $\nu=2\mu-\epsilon$을 대입하여 얻는다. 가령 

$$\deg\nu^5=32-40\cdot4+10\cdot18-51=1$$

이고, 나머지도 마찬가지이다. 
:::

$\pi^\ast H_D$들의 곱의 degree $6^5$에서 double line들의 기여가 $4512$이고 $Z_D$들의 곱에서는 이것이 제거된다는 것을 다음과 같이 확인할 수 있다. 

$$\deg(2\mu+2\nu)^5=2^5(1+5\cdot2+10\cdot4+10\cdot4+5\cdot2+1)=32\cdot102=3264=6^5-4512$$

그러나 이 수가 원하는 conic의 수라고 말하려면 두 가지를 더 확인해야 한다. 하나는 $Z_{D_1},\ldots,Z_{D_5}$가 smooth conic이 아닌 점에서 만나지 않는다는 것이고, 다른 하나는 smooth conic에서의 교차가 transversal이라는 것이다. 

## 다섯 conic에 접하는 conic

::: 정리 6
$\operatorname{char}\mathbb{K}\neq2$라 하자. 일반적인 다섯 smooth conic $D_1,\ldots,D_5\subseteq\mathbb{P}^2$에 대하여, 이들 모두에 접하는 smooth conic은 정확히 $3264$개이다. 즉 이러한 $(D_1,\ldots,D_5)$들은 $U^5$의 공집합이 아닌 open subset을 포함한다. 
:::
::: 증명
$X$의 점 $y$에 대하여 $T_y=\{D\in U\mid y\in Z_D\}$라 하자. $g\in\PGL_3$에 대하여 $Z_{gD}=gZ_D$이고, $U$는 하나의 orbit이므로 smooth conic $D_0$을 고정하면 $T_y$는 closed subset $\{g\in\PGL_3\mid g^{-1}y\in Z_{D_0}\}$의 $g\mapsto gD_0$에 의한 image이다. 이 closed subset은 $D_0$의 stabilizer의 right translation에 의하여 보존되고 $U$는 stabilizer에 의한 quotient이므로, $T_y$는 $U$의 closed subset이다. 

우선 $Z_{D_1},\ldots,Z_{D_5}$가 $X\setminus U$에서 만나지 않음을 보이자. $y\in X\setminus U$이면 $T_y\neq U$이다. $y\in O_2$가 두 직선의 합집합이면, 두 직선에 접하지 않고 이들의 교점을 지나지 않는 $D$는 $T_y$에 속하지 않는다. $y=(\ell',\{p',q'\})\in E$이면, $\ell'$에 접하지 않고 $p',q'$을 지나지 않는 $D$가 [명제 4](#prop4){: data-lid="md3bt" }의 셋째 결과에 의하여 $T_y$에 속하지 않는다. $U$는 $5$차원 variety이므로 $\dim T_y\leq4$이다. 이제 

$$\{(y,D_1,\ldots,D_5)\in(X\setminus U)\times U^5\mid y\in Z_{D_1}\cap\cdots\cap Z_{D_5}\}$$

를 생각하자. $y$ 위의 fiber는 $T_y^5$이므로 그 차원은 $20$ 이하이고, $\dim(X\setminus U)=4$이므로 전체의 차원은 $24$ 이하이다. $\dim U^5=25$이므로 이 집합의 $U^5$로의 projection은 조밀하지 않고, 따라서 일반적인 $(D_1,\ldots,D_5)$에 대하여 $Z_{D_1}\cap\cdots\cap Z_{D_5}\subseteq U$이다. 

다음으로 $U$에서의 교차를 살펴보자. $C\in U$를 고정하고, $D\in T_C$ 가운데 [보조정리 1](#lem1){: data-lid="1y4jo" }의 둘째 가정을 만족하지 않는 것들의 집합을 $T_C'$이라 하자. $C\cong\mathbb{P}^1$로의 restriction은 conic $D\neq C$를 binary quartic form으로 옮기고, 이는 $\mathbb{P}^5$의 점 $C$로부터의 projection $\mathbb{P}^5\setminus\{C\}\rightarrow\mathbb{P}^4$이므로 그 fiber는 모두 $1$차원이다. $T_C$에 속하는 $D\neq C$는 double root를 갖는 quartic form에 대응되고, 이러한 form들은 $\mathbb{P}^4$의 $3$차원 closed subset을 이루므로 $\dim T_C\leq4$이다. $T_C'$에 속하는 $D\neq C$는 triple root를 갖거나 두 개의 double root를 갖는 quartic form에 대응되고, 이러한 form들은 $\mathbb{P}^4$의 $2$차원 closed subset을 이룬다. 따라서 $\dim T_C'\leq3$이다. 한편 점 $p\in C$를 고정하면 $p$에서 double root를 갖는 quartic form들은 $2$차원이므로, $C$와 $p$에서 접하는 $D$들은 $3$차원이다. 따라서 $C$와 같은 점에서 접하는 쌍 $(D,D')$들의 집합은 $1+3+3=7$차원 이하이다. 

이제 $C\in U$와 $D_1,\ldots,D_5\in T_C$로 이루어진 $(C,D_1,\ldots,D_5)$들 가운데 어떤 $D_i$가 $T_C'$에 속하는 것들의 차원은 $5+4\cdot4+3=24$ 이하이고, 서로 다른 $D_i$, $D_j$가 $C$와 같은 점에서 접하는 것들의 차원은 $5+3\cdot4+7=24$ 이하이다. 따라서 일반적인 $(D_1,\ldots,D_5)$에 대하여 이러한 $C$는 존재하지 않는다. 즉 $C\in Z_{D_1}\cap\cdots\cap Z_{D_5}$이면 $C\in U$이고, $C$는 각각의 $D_i$와 하나의 점 $p_i$에서만 중복도 $2$로 접하며 $p_1,\ldots,p_5$는 서로 다르다. 

$\pi$는 $U$ 위에서 isomorphism이므로 $Z_{D_i}$는 $C$의 근방에서 $H_{D_i}$와 같고, [보조정리 1](#lem1){: data-lid="yqg8v" }에 의하여 이는 $C$에서 smooth이며 tangent hyperplane은 $H_{p_i}$이다. $H_{p_1}\cap\cdots\cap H_{p_5}$의 원소는 $C$의 서로 다른 다섯 점을 지나는 conic이고, $C$는 irreducible이므로 이러한 conic은 [\[대수다양체\] §베주 정리, ⁋명제 5](/ko/math/algebraic_varieties/bezout_theorem#prop5){: data-lid="seb33" }에 의하여 $C$뿐이다. 즉 $\mathbb{P}^5$의 다섯 hyperplane $H_{p_i}$가 한 점에서 만나므로 이들의 식은 일차독립이고, $Z_{D_1},\ldots,Z_{D_5}$의 local equation들은 $\mathcal{O}_{X,C}$의 maximal ideal을 생성한다. 

따라서 $Z_{D_1}\cap\cdots\cap Z_{D_5}$는 reduced이고 $0$차원이며, 각각의 점의 intersection multiplicity는 $1$이다. ([§Intersection multiplicity, ⁋명제 2](/ko/math/intersection_theory/intersection_multiplicities#prop2){: data-lid="ty63z" }) 그 점의 수는 $\deg[Z_{D_1}]\cdots[Z_{D_5}]=\deg(2\mu+2\nu)^5=3264$이고, 이들이 $D_1,\ldots,D_5$에 모두 접하는 smooth conic들이다. 
:::

$X$에는 $\PGL_3$이 네 개의 orbit을 가지고 작용하므로, $\mathbb{K}=\mathbb{C}$이면 각각의 orbit에 [\[대수적 조합론\] §Schubert calculus, ⁋정리 4](/ko/math/algebraic_combinatorics/schubert_calculus#thm4){: data-lid="d5nfx" }를 적용하는 방법도 있다. 첫째 결과에 의하여 $X\setminus U$에서는 교차가 없고, 둘째 결과에 의하여 $U$에서의 교차는 transversal하다. 이 가운데 transversality에 대한 결과는 characteristic $p$에서 일반적으로 성립하지 않지만, 위의 증명은 tangent space를 직접 계산하므로 $2$가 아닌 모든 characteristic에서 유효하다. 

같은 논증은 점을 지나는 조건과 직선에 접하는 조건에도 적용된다. 

::: 따름정리 7
$\operatorname{char}\mathbb{K}\neq2$이고 $0\leq k\leq5$라 하자. 일반적인 $5-k$개의 점을 지나고 일반적인 $k$개의 직선에 접하는 smooth conic의 수는 $k=0,1,\ldots,5$에 대하여 차례로 $1,2,4,4,2,1$이다. 
:::
::: 증명
$y\in X\setminus U$에 대하여 $y\in Z_p$인 점 $p$들과 $y\in Z_\ell$인 직선 $\ell$들은 각각 $\mathbb{P}^2$와 $\mathbb{P}^{2\vee}$의 $1$차원 이하의 closed subset을 이룬다. $y\in O_2$이면 앞의 것은 두 직선의 합집합이고 뒤의 것은 두 직선의 교점을 지나는 직선들이며, $y\in E$이면 [명제 4](#prop4){: data-lid="up8v8" }에 의하여 그러하다. 따라서 $y$와 다섯 개의 조건으로 이루어진 집합의 차원은 $4+5=9$ 이하이고, 조건들의 공간은 $10$차원이므로 일반적인 조건들에 대하여 교차는 $U$에 포함된다. 

$C\in U$이면 $C\in Z_p$인 $p$들은 $C$를, $C\in Z_\ell$인 $\ell$들은 $C$의 접선들을 이루고 이들은 모두 $1$차원이다. $C$와 조건들로 이루어진 집합은 $5+5=10$차원이고, 다섯 개의 점, 즉 주어진 점 $p_i$들과 접점 $q_j$들 가운데 둘이 같은 경우는 $9$차원 이하이므로 일반적인 조건들에 대하여 일어나지 않는다. [보조정리 1](#lem1){: data-lid="r66n2" }에 의하여 $Z_{p_i}$와 $Z_{\ell_j}$의 $C$에서의 tangent hyperplane은 $H_{p_i}$와 $H_{q_j}$이므로 [정리 6](#thm6){: data-lid="w0kz1" }의 증명과 같이 교차는 transversal하고, 구하는 수는 $\deg\mu^{5-k}\nu^k$이다. 이는 [명제 5](#prop5){: data-lid="9fma3" }에서 계산하였다. 
:::

$k$와 $5-k$에 대한 수가 같은 것은 conic을 dual conic으로 옮기는 대응이 점을 지나는 조건과 직선에 접하는 조건을 서로 바꾸기 때문이다. 

## 표수가 2인 경우

Characteristic $2$에서는 이 대칭성이 사라진다. 이 때 conic은 symmetric matrix가 아니라 quadratic form $F=\sum_{i\leq j}a_{ij}\x_i\x_j$의 계수로 나타내어야 하고, $F$의 직선 $\ell$로의 restriction $as^2+bst+ct^2$의 discriminant는 $b^2-4ac=b^2$이다. 즉 직선에 접하는 조건은 quadric이 아니라 두 번 센 hyperplane이다. 또 $F$가 정의하는 smooth conic의 점 $p$에서의 접선은 alternating bilinear form $F(x+x')-F(x)-F(x')$에 $p$를 대입하여 얻어지는데, 이 form의 rank는 $2$이므로 모든 접선이 한 점 $[a_{12}:a_{02}:a_{01}]$을 지난다. 따라서 접선들은 dual plane의 직선을 이룰 뿐 conic을 이루지 않는다. Double line들의 집합도 Veronese surface가 아니라 $a_{01}=a_{02}=a_{12}=0$으로 정의되는 평면이다. 

[보조정리 1](#lem1){: data-lid="tv67s" }과 [명제 4](#prop4){: data-lid="83ji7" }의 증명에 나타나는 계수 $4$와 $16$은 이 경우 모두 $0$이므로 앞의 논증은 적용되지 않는다. $\mathbb{P}^5$를 이 평면을 따라 blowup하고 $\mu=\pi^!h$, $\nu=\mu-\epsilon$이라 하면, $\nu$는 평면으로부터의 projection이 정의하는 morphism $X\rightarrow\mathbb{P}^2$를 따른 hyperplane class의 pullback이므로 $\nu^3=0$이고 $\deg\mu^5=\deg\mu^4\nu=\deg\mu^3\nu^2=1$이다. Characteristic $2$에서 smooth conic $D$에 접하는 conic들의 closure의 strict transform은 $\mu+2\nu$를 class로 갖는 것이 알려져 있고, 일반적인 다섯 conic에 접하는 smooth conic의 수는 

$$\deg(\mu+2\nu)^5=1+5\cdot2+10\cdot4=51$$

이다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
**[Vai]** I. Vainsencher, *Conics in characteristic 2*, Compositio Mathematica 36 (1978), 101–112.
