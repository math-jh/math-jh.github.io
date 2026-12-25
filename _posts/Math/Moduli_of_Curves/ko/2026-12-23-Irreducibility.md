---
title: "모듈라이 공간의 기약성"
description: "Simple branched cover의 monodromy tuple이 braid group의 action에서 하나의 orbit을 이룬다는 Clebsch의 정리를 증명하고, 이로부터 genus g인 곡선의 moduli stack이 표수 0에서 irreducible임을 얻는다. 이어서 stable curve의 moduli stack이 mixed characteristic에서도 proper이고 smooth라는 사실로 이 결과를 임의의 표수로 옮긴다."
excerpt: "Hurwitz space와 Clebsch의 정리, 임의의 표수에서 moduli stack의 irreducibility"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/irreducibility
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 15

published: false
---

[§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="nr1ri" }에 의하여 $\mathcal{M}_g$는 차원 $3g-3$의 smooth stack이지만, 이 결과는 $\mathcal{M}_g$가 connected인지를 말해 주지 않는다. 이번 글에서는 $g\geq2$일 때 $\mathcal{M}_g$가 임의의 표수에서 irreducible임을 보인다. $\mathbb{C}$ 위에서는 모든 곡선을 $\mathbb{P}^1$의 branched cover로 나타낸 뒤 branch point들을 움직여 한 cover에서 다른 cover로 갈 수 있음을 보이고, 이 과정을 조합적인 문제로 바꾼다. 양의 표수에서는 $\overline{\mathcal{M}}_g$가 proper라는 사실을 이용하여 표수 $0$의 결과를 옮긴다. 

## Simple branched cover와 Hurwitz space

$d\geq2$라 하자. Compact Riemann surface $X$에서 $\mathbb{P}^1$로의 degree $d$의 holomorphic map $F:X\rightarrow\mathbb{P}^1$이 *simple*이라는 것은 $\mathbb{P}^1$의 모든 점의 preimage가 $d-1$개 이상의 점으로 이루어진 것이다. 즉 $F$의 각 branch point 위에는 중복도가 $2$인 점이 하나 있고 나머지 점의 중복도는 $1$이다. 이 때 branch point의 개수를 $k$, $X$의 genus를 $g$라 하면 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋따름정리 8](/ko/math/riemann_surfaces/monodromy#cor8){: data-lid="5h592" }의 공식에 의하여 

$$k=2g-2+2d\tag{1}$$

이다. 좌표를 바꾸면 $\infty$가 branch point가 아니도록 할 수 있으므로, 앞으로 branch point들은 모두 $\mathbb{C}$에 놓인다고 가정한다. 

$\mathbb{C}$의 서로 다른 $k$개의 점으로 이루어진 집합 $B$들의 공간을 $\operatorname{Conf}_k(\mathbb{C})$로 적자. $B$에 monic polynomial $\prod_{b\in B}(\x-b)$를 대응시키면 이는 $\mathbb{C}^k$에서 discriminant가 $0$인 hypersurface를 제외한 open subset이고, 특히 connected인 complex manifold이다. 

::: 정의 1
$\mathbb{P}^1$로의 degree $d$의 simple holomorphic map $F:X\rightarrow\mathbb{P}^1$ 가운데 branch point들의 집합이 $\operatorname{Conf}_k(\mathbb{C})$에 속하는 것들의 isomorphism class $[F]$의 집합을 $\operatorname{Hur}_{d,k}$로 적고 이를 *Hurwitz space*라 부른다. 여기서 $X$는 connected이고, $F$와 $F'$ 사이의 isomorphism은 $F'\circ\Phi=F$를 만족하는 biholomorphism $\Phi$이다. $F$의 branch point들의 집합을 대응시키는 함수를 $\operatorname{br}:\operatorname{Hur}_{d,k}\rightarrow\operatorname{Conf}_k(\mathbb{C})$로 적는다. 
:::

$\operatorname{Hur}_{d,k}$에 위상을 주자. $B=\{b_1,\ldots,b_k\}\in\operatorname{Conf}_k(\mathbb{C})$에 대하여 $b_i$를 중심으로 하는 closed disk $D_i\subseteq\mathbb{C}$들을 서로 만나지 않도록 택하고 $Y_D=\mathbb{P}^1\setminus\bigcup_i\operatorname{int}D_i$라 하자. 각 $D_i$의 내부에서 점을 하나씩 갖는 $B'$들의 집합 $U_D$는 $B$의 open neighborhood이고, $B'\in U_D$이면 embedding $Y_D\rightarrow\mathbb{P}^1\setminus B'$은 homotopy equivalence이다. 따라서 [\[대수적 위상수학\] §피복공간, ⁋정리 11](/ko/math/algebraic_topology/covering_spaces#thm11){: data-lid="1gwcy" }에 의하여 $\mathbb{P}^1\setminus B'$의 covering space는 $Y_D$로의 restriction으로 결정되고, [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋정리 5](/ko/math/riemann_surfaces/monodromy#thm5){: data-lid="szivk" }와 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋명제 6](/ko/math/riemann_surfaces/monodromy#prop6){: data-lid="s10zf" }에 의하여 $\operatorname{br}^{-1}(B')$은 $Y_D$의 connected covering space 가운데 degree가 $d$이고 각 $\partial D_i$를 도는 loop의 monodromy가 transposition인 것들의 isomorphism class의 집합 $S_D$와 일대일로 대응한다. 이로부터 얻는 전단사 

$$\operatorname{br}^{-1}(U_D)\cong U_D\times S_D\tag{2}$$

가 homeomorphism이도록 위상을 준다. $S_D$는 유한집합이고, 더 작은 disk들을 택하면 restriction이 $S_D$들 사이의 전단사를 주므로 이 위상은 $D$의 선택과 무관하다. 즉 $\operatorname{br}$은 finite covering map이다. 

$\operatorname{Conf}_k(\mathbb{C})$가 connected이므로 $\operatorname{Hur}_{d,k}$가 connected인지는 $\operatorname{br}$의 monodromy로 판정된다. $B_0=\{-1,-2,\ldots,-k\}$를 base point로 택하고 $b_j=-j$라 하면, $b_j$들은 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋명제 7](/ko/math/riemann_surfaces/monodromy#prop7){: data-lid="0klib" }과 같이 실수부가 감소하는 순서로 놓여 있다. 충분히 큰 $M$에 대하여 $q_0=-M\sqrt{-1}$이라 하고, $\gamma_j$를 $q_0$에서 출발하여 $b_j$의 아래쪽에서 $b_j$로 다가가 $b_j$를 반시계방향으로 한 바퀴 도는 같은 명제의 loop라 하자. $\tau_j=\rho_F([\gamma_j])$로 두면 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋따름정리 8](/ko/math/riemann_surfaces/monodromy#cor8){: data-lid="thanb" }에 의하여 $\operatorname{br}^{-1}(B_0)$은 다음 집합 

$$\mathcal{T}_{d,k}=\left\{(\tau_1,\ldots,\tau_k)\mid\text{$\tau_j\in S_d$ are transpositions, $\tau_1\cdots\tau_k=e$, $\langle\tau_1,\ldots,\tau_k\rangle$ is transitive}\right\}$$

을 $S_d$에 의한 simultaneous conjugation으로 나눈 것과 같다. 실제로 $\infty\not\in B_0$이므로 같은 명제를 $B_0\cup\{\infty\}$에 적용하고 $\infty$를 도는 loop의 image가 $e$라는 조건을 더한 것이다. 

## Braid group의 action

$\operatorname{Conf}_k(\mathbb{C})$의 fundamental group $\pi_1(\operatorname{Conf}_k(\mathbb{C}),B_0)$을 $k$개의 strand를 갖는 *braid group*이라 부른다. $\operatorname{br}$의 transport map은 이 group의 $\operatorname{br}^{-1}(B_0)$ 위의 action을 정의한다. 이 가운데 이웃한 두 점을 바꾸는 원소들의 action을 계산하자. 

$1\leq i\leq k-1$이라 하고 $m=-(i+1/2)$을 $b_i$와 $b_{i+1}$의 중점이라 하자. $m$을 중심으로 하는 반지름 $3/4$인 disk는 $B_0$의 다른 점과 $q_0$을 포함하지 않는다. $\lambda:[0,\infty)\rightarrow[0,1]$를 $r\leq5/8$에서 $1$이고 $r\geq3/4$에서 $0$인 연속함수라 하고, $\mathbb{P}^1$의 homeomorphism 

$$\varphi_t(m+re^{\sqrt{-1}\theta})=m+re^{\sqrt{-1}(\theta+\pi t\lambda(r))}\qquad(0\leq t\leq1)$$

을 생각하자. 즉 $\varphi_t$는 $b_i$와 $b_{i+1}$을 $m$의 둘레로 반시계방향으로 $\pi t$만큼 돌린다. $\varphi=\varphi_1$은 두 점을 서로 바꾸므로 $t\mapsto\varphi_t(B_0)$은 $\operatorname{Conf}_k(\mathbb{C})$의 loop이고, 이를 $h_i$로 적는다. 

::: 명제 2
$[F]\in\operatorname{br}^{-1}(B_0)$에 대응하는 tuple이 $(\tau_1,\ldots,\tau_k)$이면, $h_i$를 따른 transport map에 의한 $[F]$의 image에 대응하는 tuple은 

$$(\tau_1,\ldots,\tau_{i-1},\tau_{i+1},\tau_{i+1}^{-1}\tau_i\tau_{i+1},\tau_{i+2},\ldots,\tau_k)\tag{3}$$

이다. 
:::
::: 증명
$F$가 정의하는 covering space $p:E\rightarrow\mathbb{P}^1\setminus B_0$에 대하여 $\varphi_t\circ p$는 $\mathbb{P}^1\setminus\varphi_t(B_0)$의 covering space이고, 이것이 정의하는 $\operatorname{Hur}_{d,k}$의 점을 $x_t$라 하자. $t\mapsto x_t$가 연속임을 보이자. $t_0$을 고정하고 $\varphi_{t_0}(B_0)$의 점들을 중심으로 하는 disk $D_i$들을 택하면, $t_0$에 가까운 $t$에 대하여 $\varphi_t(B_0)\in U_D$이다. 이러한 $t$에 대하여 $\varphi_t\circ p$의 $Y_D$로의 restriction은 $p$를 $\varphi_t^{-1}\vert_{Y_D}:Y_D\rightarrow\mathbb{P}^1\setminus B_0$을 따라 당긴 것이고, $t$와 $t_0$ 사이의 모든 $s$에서 $\varphi_s(B_0)\cap Y_D=\emptyset$이므로 $\varphi_t^{-1}\vert_{Y_D}$와 $\varphi_{t_0}^{-1}\vert_{Y_D}$는 homotopic하다. 따라서 두 restriction은 isomorphic하고, 식 (2)에서 $x_t$의 $S_D$ 성분은 $t_0$의 근방에서 일정하다. 즉 $t\mapsto x_t$는 $h_i$의 lifting이고, $h_i$를 따른 $[F]=x_0$의 image는 $x_1$이다. 

$\varphi$는 $q_0$을 고정하므로 $\varphi\circ p$의 $q_0$ 위의 fiber는 $p$의 것과 같고, $\gamma$의 $\varphi\circ p$를 따른 lifting은 $\varphi^{-1}\circ\gamma$의 $p$를 따른 lifting이다. 따라서 $x_1$에 대응하는 tuple은 $\bigl(\rho_F(\varphi_\ast^{-1}[\gamma_j])\bigr)_j$이다. $j\neq i,i+1$이면 $\varphi$는 $\gamma_j$를 고정한다. $\gamma_{i+1}$은 $b_{i+1}$의 바로 아래에서 disk로 들어와 $r$을 줄이며 $b_{i+1}$로 다가가고, 그 동안 $\theta$는 $-\pi/2$보다 작은 값에서 $-\pi$로 감소한다. $\varphi$를 적용하면 $\theta$에 $\pi\lambda(r)$이 더해지므로, $\varphi\circ\gamma_{i+1}$은 disk 안에서 $r\geq1/2$이고 $-\pi<\theta<\pi$인 부분을 지나 $\theta=0$인 점 $b_i$로 다가간다. $b_i$의 아래에서 $b_i$로 다가가는 $\gamma_i$도 같은 부분에 놓인다. Disk 바깥에서는 두 path가 모두 $m$의 아래쪽을 지나므로, 이들은 $b_i$와 $b_{i+1}$을 피하면서 서로 homotopic하다. $\varphi$는 $b_{i+1}$의 근방에서 rotation이므로 작은 원의 방향을 보존하고, 따라서 $\varphi_\ast[\gamma_{i+1}]=[\gamma_i]$이다. 한편 $[\gamma_i][\gamma_{i+1}]$은 두 점을 모두 포함하는 disk의 boundary를 도는 loop로 나타나고 $\varphi$는 이를 고정하므로 $\varphi_\ast[\gamma_i]\varphi_\ast[\gamma_{i+1}]=[\gamma_i][\gamma_{i+1}]$이다. 그러므로 

$$\varphi_\ast[\gamma_i]=[\gamma_i][\gamma_{i+1}][\gamma_i]^{-1},\qquad\varphi_\ast[\gamma_{i+1}]=[\gamma_i]$$

이고, 이로부터 $\varphi_\ast^{-1}[\gamma_i]=[\gamma_{i+1}]$과 $\varphi_\ast^{-1}[\gamma_{i+1}]=[\gamma_{i+1}]^{-1}[\gamma_i][\gamma_{i+1}]$을 얻는다. 
:::

{% diagram Math/Moduli_of_Curves/Irreducibility-1.svg width="33.81em" alt="b_i와 b_{i+1}을 반시계방향으로 반 바퀴 돌리는 homeomorphism과, 두 점을 도는 loop들의 image" %}

식 (3)은 $\mathcal{T}_{d,k}$ 자신 위의 전단사로 볼 수 있고, 이를 다시 $h_i$로 적자. Transposition $s,t$에 대하여 이웃한 두 성분은 

$$h_i:(s,t)\mapsto(t,tst),\qquad h_i^{-1}:(s,t)\mapsto(sts,s)\tag{4}$$

로 바뀌고 나머지 성분은 바뀌지 않는다. 두 식의 양변에서 성분들의 곱과 성분들이 생성하는 subgroup은 같다. 우리는 $h_i$와 $h_i^{-1}$을 유한 번 적용하여 한 tuple을 다른 tuple로 옮길 수 있을 때 두 tuple이 *braid equivalent*하다고 하자. $h_i$들이 braid group을 생성한다는 사실은 증명 없이 받아들이고 [예시 7](#ex7){: data-lid="s2ncc" }에서만 사용한다. 

## Clebsch의 정리

$x$와 $y$를 바꾸는 transposition을 $(x,y)$로 적고, 숫자일 때에는 $(12)$와 같이 쉼표를 생략한다. 우선 같은 transposition이 이웃하여 두 번 나타나는 경우를 살펴보자. 

::: 보조정리 3
Transposition들의 tuple에서 이웃한 두 성분이 $(s,s)$라 하자. 

1. 나머지 성분들의 순서와 값을 바꾸지 않고 $(s,s)$를 임의의 위치로 옮긴 tuple은 원래의 tuple과 braid equivalent하다. 
2. $w$가 나머지 성분들이 생성하는 subgroup의 원소이면, 나머지 성분들을 그대로 두고 $(s,s)$를 $(wsw^{-1},wsw^{-1})$로 바꾼 tuple은 원래의 tuple과 braid equivalent하다. 
:::
::: 증명
식 (4)의 $h_i^{-1}$을 두 번 적용하면 

$$(s,s,t)\mapsto(s,sts,s)\mapsto(t,s,s)$$

이다. 실제로 둘째 단계에서 $s(sts)s=t$이다. 이를 거꾸로 적용할 수도 있으므로 첫째 결과를 얻는다. 또 $h_i^{-1}$을 다르게 적용하면 

$$(t,s,s)\mapsto(tst,t,s)\mapsto(tst,tst,t)$$

이다. 따라서 나머지 성분 가운데 하나인 $u$의 바로 오른쪽으로 $(s,s)$를 옮기고 이 식을 적용한 뒤 $(usu,usu)$를 원래의 위치로 옮기면, 나머지 성분들은 그대로이고 $(s,s)$는 $(usu^{-1},usu^{-1})$로 바뀐다. $w$는 나머지 성분들의 곱이므로 이를 반복하면 둘째 결과를 얻는다. 
:::

::: 정리 4 (Clebsch)
$d\geq2$이고 $(\tau_1,\ldots,\tau_k)\in\mathcal{T}_{d,k}$라 하자. 그럼 $k$는 짝수이고 $k\geq2d-2$이며, $(\tau_1,\ldots,\tau_k)$는 다음 tuple 

$$\bigl(\underbrace{(12),\ldots,(12)}_{k-2d+4},(23),(23),(34),(34),\ldots,(d-1,d),(d-1,d)\bigr)$$

과 braid equivalent하다. 
:::
::: 증명
$d$에 대한 귀납법을 사용한다. $d=2$이면 모든 $\tau_j$가 $(12)$이고, 곱이 $e$이므로 $k$는 짝수이며 transitive라는 조건에서 $k\geq2$이다. 

$d\geq3$이라 하자. Tuple의 성분 가운데 $d$를 움직이는 것의 개수를 생각하고, 주어진 tuple과 braid equivalent한 것들 가운데 이 개수가 가장 작은 것을 택하여 그 개수를 $m$이라 하자. Transitive라는 조건에서 $m\geq1$이다. $s$가 $d$를 고정하고 $t$가 $d$를 움직이면 $sts$도 $d$를 움직이므로, $h_i^{-1}:(s,t)\mapsto(sts,s)$는 $m$을 바꾸지 않으면서 $d$를 움직이는 성분을 왼쪽으로 옮긴다. 따라서 $\tau_1,\ldots,\tau_m$이 $d$를 움직이고 나머지는 $d$를 고정한다고 해도 된다. 

$\tau_j=(d,a_j)$, $1\leq j\leq m$이라 하자. 만일 어떤 $j<m$에 대하여 $a_j\neq a_{j+1}$이면 

$$h_j:\bigl((d,a_j),(d,a_{j+1})\bigr)\mapsto\bigl((d,a_{j+1}),(a_j,a_{j+1})\bigr)$$

이므로 $d$를 움직이는 성분의 개수가 $m-1$이 되어 $m$의 최소성에 어긋난다. 따라서 $\tau_1=\cdots=\tau_m=(d,a)$이다. $(d,a)^m\tau_{m+1}\cdots\tau_k=e$이고 $\tau_{m+1}\cdots\tau_k$는 $d$를 고정하므로 $m$은 짝수이고, $\tau_{m+1}\cdots\tau_k=e$이다. 

$\{1,\ldots,d\}$를 vertex의 집합으로 갖고 각 $\tau_j=(x,y)$마다 $x$와 $y$를 잇는 edge를 갖는 graph를 생각하면, $\tau_j$들이 생성하는 subgroup이 transitive인 것은 이 graph가 connected인 것과 동치이다. Vertex $d$는 $a$와만 이어져 있으므로 이를 제거한 graph도 connected이고, 따라서 $\tau_{m+1},\ldots,\tau_k$가 생성하는 group $G'$은 $\{1,\ldots,d-1\}$에 transitive하게 act한다. 즉 $(\tau_{m+1},\ldots,\tau_k)\in\mathcal{T}_{d-1,k-m}$이다. 

$m\geq4$라 가정하고 $c\in\{1,\ldots,d-1\}$을 $a$와 다르게 택하자. $w(a)=c$인 $w\in G'$이 존재하고 $w(d)=d$이므로, [보조정리 3](#lem3){: data-lid="012h4" }에 의하여 $(\tau_1,\tau_2)$를 $\bigl((d,c),(d,c)\bigr)$로 바꾼 tuple은 원래의 것과 braid equivalent하다. 이 tuple에서 $d$를 움직이는 성분은 여전히 $m$개이고, 둘째와 셋째 성분은 $(d,c)$와 $(d,a)$이므로 앞의 논증에 의하여 $m$의 최소성에 어긋난다. 따라서 $m=2$이다. 

이제 $w(a)=d-1$인 $w\in G'$을 택하고 [보조정리 3](#lem3){: data-lid="g51cb" }을 적용하면 주어진 tuple은 

$$\bigl(\tau_3,\ldots,\tau_k,(d-1,d),(d-1,d)\bigr)$$

과 braid equivalent하다. $(\tau_3,\ldots,\tau_k)\in\mathcal{T}_{d-1,k-2}$에 귀납적 가정을 적용하면 원하는 결과를 얻는다. 
:::

[정리 4](#thm4){: data-lid="ym3dj" }는 $S_d$에 의한 conjugation을 사용하지 않으므로 $\mathcal{T}_{d,k}$ 전체가 하나의 orbit이라는 더 강한 결과이다. $k=2g-2+2d$로 두면 $(12)$는 $2g+2$번 나타난다. $\operatorname{Conf}_k(\mathbb{C})$가 path-connected이므로 다음을 얻는다. 

::: 따름정리 5
$d\geq2$, $g\geq0$이고 $k=2g-2+2d$이면 $\operatorname{Hur}_{d,k}$는 비어 있지 않고 connected이다. 
:::

::: 예시 6
$d=3$, $k=4$라 하자. [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋예시 9](/ko/math/riemann_surfaces/monodromy#ex9){: data-lid="6zee6" }에서 본 것과 같이 $\mathcal{T}_{3,4}$는 $24$개의 원소를 갖고 $\operatorname{br}:\operatorname{Hur}_{3,4}\rightarrow\operatorname{Conf}_4(\mathbb{C})$의 degree는 $24/6=4$이다. $a=(12)$, $b=(23)$, $c=(13)$이라 하면 네 점을 나타내는 tuple은 

$$P_1=(a,a,b,b),\quad P_2=(a,b,a,c),\quad P_3=(a,b,b,a),\quad P_4=(a,b,c,b)$$

이다. $S_3$에서 $aba=bab=c$이고 $a,b,c$를 바꾸어도 마찬가지이므로, 식 (4)를 적용한 뒤 conjugation으로 첫 성분을 $a$로, 처음으로 $a$와 다른 성분을 $b$로 바꾸면 $h_1$은 $P_1$을 고정하고 

$$P_2\mapsto P_4\mapsto P_3\mapsto P_2$$

이다. 가령 $h_1(P_2)=(b,c,a,c)$이고 이는 $(a,b,c,b)$와 conjugate이다. 같은 계산에 의하여 $h_3$은 $h_1$과 같은 permutation을 주고, $h_2$는 $P_3$을 고정하며 $P_1\mapsto P_4\mapsto P_2\mapsto P_1$이다. 따라서 네 점은 하나의 orbit을 이룬다. $h_1,h_2,h_3$이 생성하는 permutation group은 transitive이고 $3$-cycle들로 생성되므로 $A_4$이다. 

$(d,k)=(3,6),(3,8),(4,6),(4,8)$일 때 $\mathcal{T}_{d,k}$의 원소의 개수는 각각 $240$, $2184$, $2880$, $131040$이고, [정리 4](#thm4){: data-lid="a2uti" }에 의하여 각각은 하나의 orbit이다. 
:::

[정리 4](#thm4){: data-lid="vrqpu" }에서 모든 $\tau_j$가 transposition이라는 가정은 생략할 수 없다. 다음 예시에서와 같이, monodromy group과 각 branch point의 중복도가 같더라도 branched cover들의 공간은 disconnected일 수 있다. 

::: 예시 7
$S_4$의 $3$-cycle들의 tuple $(\sigma_1,\sigma_2,\sigma_3,\sigma_4)$ 가운데 $\sigma_1\sigma_2\sigma_3\sigma_4=e$이고 transitive subgroup을 생성하는 것들을 생각하자. 이들은 네 점 위에서 중복도가 $3,1$인 degree $4$의 map에 대응하고, 그 정의역의 genus는 $2g-2=-8+4\cdot2$에서 $g=1$이다. Transitive이고 $3$-cycle들로 생성되는 $S_4$의 subgroup은 $A_4$뿐이다. 

$\SL_2(\mathbb{F}_3)$은 $\mathbb{P}^1(\mathbb{F}_3)$의 네 점에 act하고 이로부터 isomorphism $\SL_2(\mathbb{F}_3)/\{\pm I\}\cong A_4$를 얻는다. $3$-cycle $\sigma$의 두 lift는 $\widetilde{\sigma}$와 $-\widetilde{\sigma}$의 꼴이고 order가 하나는 $3$, 하나는 $6$이므로, order가 $3$인 lift $\widetilde{\sigma}$가 유일하게 존재한다. $\sigma_1\sigma_2\sigma_3\sigma_4=e$이므로 

$$\widetilde{\sigma}_1\widetilde{\sigma}_2\widetilde{\sigma}_3\widetilde{\sigma}_4=\pm I$$

이다. $\sigma_{i+1}^{-1}\sigma_i\sigma_{i+1}$의 order가 $3$인 lift는 $\widetilde{\sigma}_{i+1}^{-1}\widetilde{\sigma}_i\widetilde{\sigma}_{i+1}$이므로 이 부호는 식 (3)의 변환에서 바뀌지 않는다. 또 $S_4\cong\PGL_2(\mathbb{F}_3)$의 원소에 의한 conjugation은 $\SL_2(\mathbb{F}_3)$의 automorphism으로 올라가고 이는 $\pm I$를 고정하므로 부호는 simultaneous conjugation에서도 바뀌지 않는다. 그런데 

$$\bigl((123),(132),(124),(142)\bigr),\qquad\bigl((123),(123),(234),(143)\bigr)$$

에서 이 부호는 각각 $+$와 $-$이다. 앞의 것은 $\sigma^{-1}$의 order가 $3$인 lift가 $\widetilde{\sigma}^{-1}$이라는 것에서 나온다. 뒤의 것에 대하여, $\mathbb{P}^1(\mathbb{F}_3)$의 점 $\infty,0,1,-1$을 차례로 $1,2,3,4$로 번호 붙이면 네 성분의 order가 $3$인 lift들의 곱은 

$$\begin{pmatrix}0&-1\\1&-1\end{pmatrix}^2\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&0\\-1&1\end{pmatrix}=-I$$

이다. $h_i$들이 braid group을 생성하므로 부호는 이 cover들의 공간의 각 connected component에서 일정하고, 따라서 이 공간은 connected가 아니다. 모두 세어 보면 이러한 tuple은 $360$개이고, 부호가 $+$인 $216$개와 $-$인 $144$개가 각각 하나의 orbit을 이룬다. 
:::

## 표수 0에서의 기약성

이제 $\operatorname{Hur}_{d,k}$가 connected라는 것을 $\mathcal{M}_g$에 대한 결과로 옮기자. $\operatorname{Hur}_{d,k}$는 topological한 방법으로 정의하였으므로, 이를 곡선의 algebraic family와 비교하여야 한다. 

$g\geq2$라 하고, $\mathbb{C}$ 위의 stack $\mathcal{M}_g$의 étale atlas $V\rightarrow\mathcal{M}_g$를 택하자. $\mathcal{M}_g$는 finite type이므로 $V$는 유한 개의 affine scheme의 disjoint union이고, 그 위의 family $\pi:\mathcal{C}_V\rightarrow V$에 대하여 $\pi_\ast\omega_\pi^{\otimes3}$이 trivial이라 가정할 수 있다. 그럼 $\mathcal{C}_V$는 어떤 $\mathbb{P}^N_V$의 closed subscheme이므로, [§Hilbert scheme, ⁋정리 16](/ko/math/moduli_of_curves/hilbert_schemes#thm16){: data-lid="j30m3" }에 의하여 $V$-morphism $\mathcal{C}_V\rightarrow\mathbb{P}^1_V$들의 scheme이 존재한다. Fiber마다 degree가 $d$라는 조건은 graph의 Hilbert polynomial을 고정하므로, 이러한 morphism들을 나타내는 부분 $Q'$은 $V$ 위에서 quasi-projective이다. $Q'$ 위의 universal한 morphism을 $f:\mathcal{C}_{Q'}\rightarrow\mathbb{P}^1_{Q'}$이라 하자. 

$f$의 미분은 line bundle $\omega_\pi\otimes f^\ast\mathcal{T}_{\mathbb{P}^1}$의 section $\dd{f}$를 정의한다. 표수가 $0$이고 $f$는 각 fiber에서 상수가 아니므로 $\dd{f}$는 어떤 fiber에서도 항등적으로 $0$이 아니고, 따라서 그 zero scheme $\mathcal{R}\subseteq\mathcal{C}_{Q'}$은 $Q'$ 위에서 finite이고 flat이며 degree가 $2g-2+2d=k$이다. $\mathcal{R}$이 $f^{-1}(\infty)$와 만나지 않는다는 것은 $Q'$의 open condition이고, 이 위에서 $f\vert_\mathcal{R}$은 rank $k$의 locally free sheaf $\pi_\ast\mathcal{O}_\mathcal{R}$의 원소이다. $f\vert_\mathcal{R}$을 곱하는 endomorphism의 characteristic polynomial을 $\rchi_f(\x)$라 하고, $\rchi_f$의 discriminant가 $0$이 아닌 open subscheme을 $Q$라 하자. $\operatorname{Conf}_k$를 discriminant가 $0$이 아닌 monic polynomial들의 scheme으로 보면 morphism 

$$\operatorname{br}_Q:Q\rightarrow\operatorname{Conf}_k;\qquad f\mapsto\rchi_f$$

을 얻는다. $Q$의 closed point는 $v\in V$와 morphism $f:\mathcal{C}_v\rightarrow\mathbb{P}^1$의 짝으로서, $\mathcal{R}$의 fiber가 서로 다른 $k$개의 점이고 이 점들의 image도 $\mathbb{C}$의 서로 다른 $k$개의 점인 것이다. 이는 $f$가 simple이고 $\infty$가 branch point가 아니라는 것과 같으며, $\operatorname{br}_Q$는 branch point들의 집합을 대응시킨다. 

::: 보조정리 8
$\operatorname{br}_Q:Q\rightarrow\operatorname{Conf}_k$는 étale이다. 
:::
::: 증명
$q\in Q$를 closed point라 하고 $C=\mathcal{C}_v$, $f:C\rightarrow\mathbb{P}^1$을 이에 대응하는 morphism, $p_1,\ldots,p_k\in C$를 $f$가 ramify하는 점들이라 하자. $Q$와 $\operatorname{Conf}_k$는 $\mathbb{C}$ 위에서 finite type이므로, $q$에서의 complete local ring 사이의 homomorphism이 isomorphism임을 보이면 된다. 즉 residue field가 $\mathbb{C}$인 Artin local $\mathbb{C}$-algebra의 small extension $0\rightarrow J\rightarrow A'\rightarrow A\rightarrow0$, $q$를 확장하는 $Q$의 $A$-point, 그리고 그 image를 확장하는 $\operatorname{Conf}_k$의 $A'$-point $\rchi'$이 주어졌을 때, $\rchi'$ 위에 놓이고 주어진 $A$-point를 확장하는 $Q$의 $A'$-point가 유일하게 존재함을 보이자. 

주어진 $A$-point를 $f_A:C_A\rightarrow\mathbb{P}^1_A$라 하자. $q$에서 $\mathcal{R}$의 fiber가 reduced이므로 $f_A$가 정의하는 zero scheme $\mathcal{R}_A$는 $\Spec A$ 위에서 étale이고, $p_i$를 지나는 section $s_i:\Spec A\rightarrow C_A$들의 disjoint union이다. $\beta_i=f_A\circ s_i\in A$라 하면 $\rchi_{f_A}=\prod_i(\x-\beta_i)$이다. $\rchi'$은 $A'$에서 $\prod_i(\x-\beta'_i)$로 유일하게 인수분해되고 $\beta'_i$는 $\beta_i$의 lift이다. [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="n6tk0" } 다음에서 본 것과 같이 $C_A$의 $A'$으로의 deformation, 즉 $A'$ 위의 곡선 $C'$과 isomorphism $C'\vert_A\cong C_A$의 짝은 주어진 $A$-point를 확장하는 $V$의 유일한 $A'$-point에서 얻어진다. 따라서 $f_A$를 확장하는 $f':C'\rightarrow\mathbb{P}^1_{A'}$ 가운데 ramify하는 점에서의 값이 $\beta'_i$인 것이, $C_A$에서 identity인 유일한 isomorphism을 제외하고 유일하게 존재함을 보이면 된다. 

이를 우선 local하게 보이자. $U\subseteq C$를 affine open subset이라 하고 $U_A\subseteq C_A$를 그 위의 open subscheme이라 하자. $U$는 smooth이고 affine이므로 [\[스킴\] §변형이론과 여접 복합체, ⁋명제 10](/ko/math/scheme_theory/deformation_theory#prop10){: data-lid="o7d42" }에 의하여 $U_A$의 $A'$으로의 deformation $U'$은 isomorphism을 제외하고 유일하고, $\mathbb{P}^1$이 smooth이므로 [\[스킴\] §매끄러운 사상과 에탈 사상, ⁋정리 15](/ko/math/scheme_theory/smooth_and_etale_morphisms#thm15){: data-lid="uhxms" }에 의하여 $f_A\vert_{U_A}$는 $f':U'\rightarrow\mathbb{P}^1_{A'}$으로 확장된다. 다른 확장은 $\delta\in\Gamma(U,f^\ast\mathcal{T}_{\mathbb{P}^1})\otimes J$에 대하여 $f'+\delta$로 적힌다. $p_i\in U$일 때 $\dd{f'}$의 zero를 지나는 section을 $s'_i$라 하면, $\dd{(f'+\delta)}$의 zero를 지나는 section은 어떤 $\eta\in T_{p_i}C\otimes J$만큼 $s'_i$와 다르고 $p_i$에서 $\dd{f}=0$이므로 

$$(f'+\delta)\circ(s'_i+\eta)=f'\circ s'_i+\dd{f}_{p_i}(\eta)+\delta(p_i)=f'\circ s'_i+\delta(p_i)\tag{5}$$

이다. $U$가 affine이므로 $\delta(p_i)$들은 임의로 택할 수 있고, 따라서 $p_i\in U$에서의 값이 $\beta'_i$인 확장이 존재한다. 

$U_A$ 위에서 이러한 두 확장이 주어졌다 하자. $U'$이 유일하므로 둘을 $f'$과 $f'+\delta$로 적을 수 있고, 식 (5)에 의하여 모든 $p_i\in U$에서 $\delta(p_i)=0$이다. $U_A$에서 identity인 $U'$의 automorphism은 $\theta\in\Gamma(U,\mathcal{T}_C)\otimes J$에 대응하고, 이를 합성하면 $f'$은 $f'+\dd{f}(\theta)$로 바뀐다. $\mathcal{R}$의 fiber가 reduced이므로 $\dd{f}:\mathcal{T}_C\rightarrow f^\ast\mathcal{T}_{\mathbb{P}^1}$은 $p_1,\ldots,p_k$에서 $0$인 section들의 subsheaf로의 isomorphism이고, 따라서 $\dd{f}(\theta)=\delta$인 $\theta$가 유일하게 존재한다. 즉 두 확장 사이에는 유일한 isomorphism이 있다. 유일성에 의하여 $C$의 affine open cover 위의 확장들은 overlap에서 cocycle 조건을 만족하는 isomorphism으로 붙으므로, $C$ 전체에서 원하는 확장이 유일한 isomorphism을 제외하고 유일하게 존재한다. 
:::

$Q$와 $\operatorname{Conf}_k$에 대응하는 complex manifold 사이에서 $\operatorname{br}_Q$는 local biholomorphism이다. 이제 $Q$의 점 $q$에 대응하는 morphism을 $f_q$로 적자. 

::: 보조정리 9
$q\in Q$에 $[f_q]$를 대응시키는 함수 $Q\rightarrow\operatorname{Hur}_{d,k}$는 analytic topology에서 전사인 local homeomorphism이다. 
:::
::: 증명
$X$가 compact Riemann surface이고 $F:X\rightarrow\mathbb{P}^1$이 holomorphic이면 [\[리만 곡면\] §Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="d44zy" }, [\[리만 곡면\] §Algebraic curve와 Laurent tail, ⁋정리 2](/ko/math/riemann_surfaces/algebraic_curves#thm2){: data-lid="p2r3o" }와 [\[복소기하학\] §Kodaira 매장정리, ⁋정리 12](/ko/math/complex_geometry/kodaira_embedding_theorem#thm12){: data-lid="blmab" }에 의하여 $X$는 smooth projective curve이고, $F$의 graph에 같은 정리를 적용하면 $F$는 morphism이다. $V\rightarrow\mathcal{M}_g$는 전사이므로 모든 $[F]$는 어떤 $[f_q]$와 같다. 

$q_0\in Q$라 하자. $\operatorname{br}_Q(q_0)$의 점들을 중심으로 하는 disk $D_i$들을 충분히 작게 택하면, $U_D$는 polydisk이므로 contractible이고 $q_0$의 어떤 open neighborhood $U$는 $\operatorname{br}_Q$에 의하여 $U_D$와 homeomorphic하다. $U\times\mathbb{P}^1$에서 $f$의 branch point들의 집합 $\mathcal{B}=\{(q,b)\mid b\in\operatorname{br}_Q(q)\}$를 생각하면, $f:\mathcal{C}_U\rightarrow U\times\mathbb{P}^1$은 proper이고 $\mathcal{B}$의 바깥에서 fiber가 $d$개의 점으로 이루어진 local homeomorphism이므로 covering map이다. $q\in U$이면 $\operatorname{br}_Q(q)\cap Y_D=\emptyset$이므로 이는 $U\times Y_D$의 covering space로 restrict된다. $U$가 contractible이므로 모든 $q\in U$에서 $\{q\}\times Y_D$로의 restriction은 서로 isomorphic하고, 이는 $f_q$의 $Y_D$로의 restriction이다. 즉 식 (2)에서 $[f_q]$의 $S_D$ 성분은 $U$에서 일정하고, $U\rightarrow\operatorname{Hur}_{d,k}$는 $U_D\times\{\ast\}$로의 homeomorphism이다. 
:::

::: 정리 10
$g\geq2$, $d\geq2$라 하자. $\mathbb{C}$ 위의 genus $g$의 smooth curve 가운데 $\mathbb{P}^1$로의 degree $d$의 simple branched cover를 갖는 것들의 locus의 $\mathcal{M}_g$에서의 closure는 irreducible이다. 
:::
::: 증명
Simple branched cover에 $\mathbb{P}^1$의 automorphism을 합성하면 $\infty$가 branch point가 아니도록 할 수 있고 정의역은 바뀌지 않으므로, 주어진 locus는 $Q$의 $\mathcal{M}_g$에서의 image이다. $Q$는 [보조정리 8](#lem8){: data-lid="kcjcq" }에 의하여 smooth이므로 그 connected component $Q_1,\ldots,Q_l$은 irreducible이다. $Q_j$의 $\mathcal{M}_g$에서의 image의 closure를 $Y_j$라 하면 이는 $\mathcal{M}_g$의 irreducible closed substack이고, 주어진 locus의 closure는 $Y_1\cup\cdots\cup Y_l$이다. 

$q\in Q_i$와 $q'\in Q_j$가 $[f_q]=[f_{q'}]$를 만족한다고 하자. [보조정리 9](#lem9){: data-lid="99i71" }에 의하여 $q$와 $q'$의 analytic open neighborhood $U\subseteq Q_i$, $U'\subseteq Q_j$로서 $\operatorname{Hur}_{d,k}$에서 같은 image를 갖는 것이 존재한다. $[f_u]=[f_{u'}]$이면 $f_u$와 $f_{u'}$의 정의역은 서로 isomorphic하므로 $U$와 $U'$의 $\mathcal{M}_g$에서의 image는 같다. $U$는 irreducible variety $Q_i$의 비어 있지 않은 analytic open subset이므로 Zariski dense이고, 따라서 $U$의 image의 closure는 $Y_i$이다. 마찬가지로 $U'$의 image의 closure는 $Y_j$이므로 $Y_i=Y_j$이다. 

그러므로 $q\in Q_j$일 때 $[f_q]$에 $Y_j$를 대응시키는 함수는 $\operatorname{Hur}_{d,k}$ 위에서 잘 정의되고, [보조정리 9](#lem9){: data-lid="8ced4" }에 의하여 locally constant이다. [따름정리 5](#cor5){: data-lid="qo0ed" }에 의하여 $\operatorname{Hur}_{d,k}$는 connected이므로 $Y_1=\cdots=Y_l$이다. 
:::

$\mathcal{M}_g$ 전체에 대한 결과를 얻으려면 모든 곡선이 고정된 degree의 simple branched cover를 갖는다는 것을 보이면 된다. 

::: 명제 11
$C$가 algebraically closed field $\mathbb{K}$ 위의 genus $g$의 smooth curve이고 $\mathcal{L}$이 degree $d\geq2g+3$의 line bundle이라 하자. 그럼 일반적인 $2$차원 부분공간 $W\subseteq H^0(C,\mathcal{L})$은 공통된 zero를 갖지 않고, $0$이 아닌 모든 $s\in W$의 zero divisor는 reduced이거나, 서로 다른 점 $x,x_1,\ldots,x_{d-2}$에 대하여 $2x+x_1+\cdots+x_{d-2}$의 꼴이다. 특히 $\mathbb{K}=\mathbb{C}$이면 $C$는 degree $d$의 simple branched cover $C\rightarrow\mathbb{P}^1$을 갖는다. 
:::
::: 증명
$N=d-g$라 하면 [§곡선의 family, ⁋보조정리 3](/ko/math/moduli_of_curves/families_of_curves#lem3){: data-lid="3azty" }에 의하여 $h^0(C,\mathcal{L})=N+1$이고, degree가 $m\leq4$인 effective divisor $D$에 대하여 $\deg\mathcal{L}(-D)\geq2g-1$이므로 $h^0(C,\mathcal{L}(-D))=N+1-m$이다. $0$이 아닌 section을 scalar를 제외하고 생각한 $\mathbb{P}^N$에서, zero divisor가 $3x$ 이상인 것들의 locus는 $C$ 위에서 fiber가 $\mathbb{P}^{N-3}$인 projective bundle의 image이고, $2x+2y$ 이상인 것들의 locus는 $C\times C$ 위에서 fiber가 $\mathbb{P}^{N-4}$인 projective bundle의 image이다. 따라서 둘은 모두 차원이 $N-2$ 이하인 closed subset이고, $\mathbb{P}^N$의 일반적인 line은 이들과 만나지 않는다. 이는 $W$의 원소들의 zero divisor에 대한 주장이다. 

한편 $W$가 $x\in C$에서 공통된 zero를 갖는다는 것은 $W\subseteq H^0(C,\mathcal{L}(-x))$라는 것이다. 이러한 line들은 각 $x$마다 $\mathbb{P}^{N-1}$의 line이므로 $2(N-2)$차원을 이루고, $x$를 움직이면 많아야 $2N-3$차원을 이룬다. $\mathbb{P}^N$의 line들은 $2(N-1)$차원을 이루므로 일반적인 $W$는 공통된 zero를 갖지 않는다. $W$의 basis가 정의하는 morphism $C\rightarrow\mathbb{P}^1$의 fiber들은 $W$의 원소들의 zero divisor이므로 마지막 주장을 얻는다. 
:::

::: 정리 12
$\mathbb{K}$의 표수가 $0$이고 $g\geq2$이면 $\mathcal{M}_g$와 $\overline{\mathcal{M}}_g$는 irreducible이다. 
:::
::: 증명
[§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="bw1cs" }에 의하여 $\mathcal{M}_g$는 $\overline{\mathcal{M}}_g$의 open dense substack이므로 $\mathcal{M}_g$에 대하여 보이면 충분하다. $\mathbb{K}=\mathbb{C}$이면 $d=2g+3$에 대하여 [정리 10](#thm10){: data-lid="fc9mv" }과 [명제 11](#prop11){: data-lid="cx2oy" }을 적용하면 된다. 

일반적인 $\mathbb{K}$에 대하여, [§Stable curve의 stack, ⁋정리 6](/ko/math/moduli_of_curves/stack_of_stable_curves#thm6){: data-lid="aqo7v" }에 의하여 $\mathcal{M}_g\cong[\mathcal{K}^\circ/\PGL_{N+1}]$이다. $\mathcal{K}^\circ\rightarrow\mathcal{M}_g$는 fiber가 irreducible인 전사 open morphism이므로 $\mathcal{M}_g$가 irreducible인 것은 $\mathcal{K}^\circ$이 irreducible인 것과 동치이다. $\mathcal{K}^\circ$은 이것이 represent하는 functor로 정해지므로, algebraically closed field의 extension $\mathbb{K}\subseteq\mathbb{L}$에 대하여 $\mathbb{L}$ 위의 $\mathcal{K}^\circ$은 $\mathbb{K}$ 위의 것의 base change이다. Algebraically closed field 위의 scheme이 irreducible인 것은 이러한 base change로 바뀌지 않으므로, $\mathcal{M}_g$가 irreducible인지는 $\mathbb{K}$와 $\mathbb{L}$에서 같다. 이를 $\overline{\mathbb{Q}}\subseteq\mathbb{C}$와 $\overline{\mathbb{Q}}\subseteq\mathbb{K}$에 적용하면 된다. 
:::

## 임의의 표수로의 확장

$\mathbb{K}$의 표수 $p$가 양수이면 [정리 12](#thm12){: data-lid="mfe89" }의 증명을 그대로 따라갈 수 없다. $\pi_1$의 permutation representation으로 branched cover를 만드는 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋정리 5](/ko/math/riemann_surfaces/monodromy#thm5){: data-lid="as80j" }가 성립하지 않고, degree가 $p$ 이상인 cover에서는 wild ramification이 나타날 수 있기 때문이다. Deligne와 Mumford는 표수 $0$의 곡선을 표수 $p$로 specialize하여 [정리 12](#thm12){: data-lid="mdovi" }로부터 표수 $p$의 결과를 얻는다. 

$R$을 residue field가 $\mathbb{K}$이고 fraction field $K$의 표수가 $0$인 complete discrete valuation ring이라 하고 $\varpi$를 그 uniformizer라 하자. Witt vector의 ring $W(\mathbb{K})$가 이러한 ring이다. Stable curve의 family는 geometric fiber에 대한 조건으로 정의되었으므로 $R$ 위의 scheme $T$에 대하여도 의미가 있고, $T$ 위의 genus $g$의 stable curve의 family들이 이루는 stack을 $\overline{\mathcal{M}}_{g,R}$로 적자. 정의에 의하여 $R\rightarrow\mathbb{K}$를 따른 base change는 $\mathbb{K}$ 위의 $\overline{\mathcal{M}}_g$이고, $K$의 algebraic closure $\overline{K}$로의 base change는 $\overline{K}$ 위의 $\overline{\mathcal{M}}_g$이다. 

::: 정리 13 (Deligne–Mumford)
$g\geq2$이면 $\overline{\mathcal{M}}_{g,R}$은 $R$ 위에서 smooth이고 proper인 Deligne–Mumford stack이다. 
:::

$R$을 $\mathbb{K}$로 바꾼 진술은 [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="2dfks" }과 [§Stable curve의 stack, ⁋정리 8](/ko/math/moduli_of_curves/stack_of_stable_curves#thm8){: data-lid="me4wm" }이다. 그러나 stable curve를 다룬 앞선 글들의 base는 모두 $\mathbb{K}$ 위의 scheme이었으므로 [정리 13](#thm13){: data-lid="p8xtk" }은 이로부터 나오지 않는다. Quotient stack으로의 기술과 stable limit의 유일성을 $R$ 위에서 다시 확인하는 것 외에 두 가지가 더 필요하다. 하나는 residue field가 $\mathbb{K}$인 Artin local $R$-algebra 위에서도 stable curve의 deformation에 obstruction이 없다는 것이고, 다른 하나는 fraction field의 표수가 $0$이고 residue field의 표수가 $p$인 discrete valuation ring에 대한 stable reduction이다. 특히 [§Stable reduction 정리, ⁋정리 11](/ko/math/moduli_of_curves/stable_reduction#thm11){: data-lid="ofj4x" }은 $\mathbb{K}$를 포함하는 discrete valuation ring에 대한 진술이므로 둘째 것을 포함하지 않는다. 우리는 [정리 13](#thm13){: data-lid="lijdj" }을 증명 없이 받아들인다. 또 $R$ 위에서 proper인 Deligne–Mumford stack $\mathcal{X}$에 대하여 projective $R$-scheme $Z$와 전사 proper morphism $Z\rightarrow\mathcal{X}$가 존재한다는 Chow의 보조정리도 증명 없이 받아들인다. 아래의 논증 가운데 이 둘에 의존하는 것은 표수가 양수인 경우뿐이다. 

Special fiber와 generic fiber는 다음 보조정리로 비교한다. 

::: 보조정리 14
$Z$가 integral scheme이고 $Z\rightarrow\Spec R$이 proper이며 dominant이면, special fiber $Z_0=Z\times_R\mathbb{K}$는 connected이다. 
:::
::: 증명
$Z\rightarrow\Spec R$은 proper이고 dominant이므로 전사이고, $Z_0$은 비어 있지 않다. $Z_0$이 비어 있지 않은 두 open subset의 disjoint union $U\sqcup U'$이라 가정하자. $n\geq0$에 대하여 $Z_n=Z\times_RR/(\varpi^{n+1})$은 $Z_0$과 같은 underlying space를 가지므로, $U$에서 $1$이고 $U'$에서 $0$인 $e_n\in H^0(Z_n,\mathcal{O}_{Z_n})$이 있고 이들은 restriction에 대하여 compatible하다. $Z$는 integral이고 $\Spec R$을 dominate하므로 $\varpi$는 $\mathcal{O}_Z$의 non-zerodivisor이다. 따라서 exact sequence $0\rightarrow\mathcal{O}_Z\rightarrow\mathcal{O}_Z\rightarrow\mathcal{O}_{Z_n}\rightarrow0$에서 다음의 exact sequence 

$$0\rightarrow H^0(Z,\mathcal{O}_Z)/(\varpi^{n+1})\rightarrow H^0(Z_n,\mathcal{O}_{Z_n})\overset{\partial_n}{\rightarrow}\{x\in H^1(Z,\mathcal{O}_Z)\mid\varpi^{n+1}x=0\}\rightarrow0$$

을 얻는다. $Z_{n-1}\rightarrow Z_n$에 대하여 이들을 비교하면 오른쪽 항 사이의 map은 $\varpi$를 곱하는 것이고, 따라서 임의의 $c\geq0$에 대하여 $\partial_n(e_n)=\varpi^c\partial_{n+c}(e_{n+c})$이다. [§Cohomology와 base change, ⁋정리 1](/ko/math/moduli_of_curves/cohomology_and_base_change#thm1){: data-lid="39drr" }에 의하여 $H^1(Z,\mathcal{O}_Z)$는 finitely generated $R$-module이므로 어떤 $c$에 대하여 $\varpi^c$은 그 torsion을 모두 $0$으로 보내고, 모든 $n$에 대하여 $\partial_n(e_n)=0$이다. 

그러므로 $e_n$은 $H^0(Z,\mathcal{O}_Z)/(\varpi^{n+1})$의 원소들의 compatible system이다. $H^0(Z,\mathcal{O}_Z)$는 complete ring $R$ 위의 finitely generated module이므로 이는 하나의 $e\in H^0(Z,\mathcal{O}_Z)$에서 오고, $e_n^2=e_n$이므로 $e^2=e$이다. $Z$가 integral이므로 $e$는 $0$이거나 $1$이고, 이는 $e_0$이 $U$에서 $1$, $U'$에서 $0$이라는 것에 모순이다. 
:::

::: 정리 15 (Deligne–Mumford)
$g\geq2$이면 임의의 표수의 algebraically closed field $\mathbb{K}$ 위에서 $\mathcal{M}_g$와 $\overline{\mathcal{M}}_g$는 irreducible이다. 따라서 이들의 coarse moduli space $M_g$와 $\overline{M}_g$도 irreducible이다. 
:::
::: 증명
표수가 $0$이면 [정리 12](#thm12){: data-lid="650fz" }이므로 $\mathbb{K}$의 표수가 양수라 하고 $R$, $K$를 위와 같이 택하자. [정리 12](#thm12){: data-lid="f8j18" }에 의하여 $\overline{K}$ 위의 $\overline{\mathcal{M}}_g$는 irreducible이므로 그 image인 $\overline{\mathcal{M}}_{g,R}$의 generic fiber도 irreducible이다. $\overline{\mathcal{M}}_{g,R}\rightarrow\Spec R$은 smooth이므로 open이고, 따라서 $\overline{\mathcal{M}}_{g,R}$의 비어 있지 않은 모든 open substack은 generic fiber와 만난다. 즉 generic fiber는 $\overline{\mathcal{M}}_{g,R}$에서 dense이고, $\overline{\mathcal{M}}_{g,R}$은 irreducible이다. 

$\overline{\mathcal{M}}_{g,R}$은 $R$ 위에서 proper이므로 Chow의 보조정리에 의하여 projective $R$-scheme $Z$와 전사 proper morphism $Z\rightarrow\overline{\mathcal{M}}_{g,R}$이 존재한다. $Z$의 유한 개의 irreducible component의 image는 closed이고 이들의 합집합은 $\overline{\mathcal{M}}_{g,R}$ 전체이므로, 어떤 component $Z_1$은 $\overline{\mathcal{M}}_{g,R}$ 위로 전사이다. $Z_1$에 reduced structure를 주면 이는 integral이고 $\Spec R$을 dominate하므로 [보조정리 14](#lem14){: data-lid="o1eol" }에 의하여 그 special fiber는 connected이다. 이는 $\overline{\mathcal{M}}_{g,R}$의 special fiber, 곧 $\mathbb{K}$ 위의 $\overline{\mathcal{M}}_g$ 위로 전사이므로 $\overline{\mathcal{M}}_g$는 connected이다. 

[§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="kszd0" }에 의하여 $\overline{\mathcal{M}}_g$는 smooth이므로 서로 다른 irreducible component들은 만나지 않는다. 따라서 $\overline{\mathcal{M}}_g$는 irreducible이고, 그 open dense substack인 $\mathcal{M}_g$도 irreducible이다. Coarse moduli space는 이들의 image이다. 
:::

이 논증은 $\mathcal{M}_g$에 직접 적용할 수 없다. $\mathcal{M}_g$는 proper가 아니므로 [보조정리 14](#lem14){: data-lid="pleq6" }를 사용할 수 없으며, 다음 예시와 같이 smooth라는 것만으로는 결론이 성립하지 않는다. Boundary를 더하여 proper인 $\overline{\mathcal{M}}_g$를 얻은 뒤에야 special fiber의 component들이 서로 이어진다. 

::: 예시 16
$R$과 $\varpi$가 위와 같다 하고 

$$S=\Spec R[\x,\y]/(\x(\x-1)-\varpi\y)$$

라 하자. $\x$에 대한 partial derivative $2\x-1$은 special fiber의 점들에서 $\x=0$ 또는 $\x=1$이므로 $\pm1$이고, generic fiber에서는 $\y$에 대한 partial derivative $-\varpi$가 가역이다. 따라서 $S$는 $R$ 위에서 smooth이다. Generic fiber는 $\y=\x(\x-1)/\varpi$이므로 $\mathbb{A}^1_K$와 isomorphic하고 irreducible이지만, special fiber는 $\x=0$과 $\x=1$이 정의하는 두 affine line의 disjoint union이다. 

$S$의 $\mathbb{P}^2_R$에서의 closure는 $\x(\x-\z)=\varpi\y\z$로 주어지고, 그 special fiber는 두 line $\x=0$과 $\x=\z$의 합집합이다. 이들은 $S$에 속하지 않는 점 $[0:1:0]$에서 만난다. 
:::

## Marked point와 boundary

[정리 15](#thm15){: data-lid="aj5vo" }로부터 marked point를 갖는 곡선의 moduli와 $\overline{\mathcal{M}}_{g,n}$의 strata에 대해서도 같은 결과를 얻는다. 

::: 따름정리 17
$\mathbb{K}$가 임의의 표수의 algebraically closed field이고 $2g-2+n>0$이라 하자. 

1. $\mathcal{M}_{g,n}$과 $\overline{\mathcal{M}}_{g,n}$은 irreducible이다. 
2. $n$개의 leg를 갖는 genus $g$의 stable graph $\Gamma$에 대하여 $\mathcal{M}_\Gamma$는 irreducible이다. 
3. $\overline{\mathcal{M}}_{g,n}\setminus\mathcal{M}_{g,n}$의 irreducible component들은 edge가 하나인 stable graph $\Gamma$에 대한 $\overline{\mathcal{M}_\Gamma}$들이고, 서로 다른 $\Gamma$는 서로 다른 component를 준다. 즉 이들은 $g\geq1$일 때의 $\Delta_0$과 $\Delta_{i,S}$들이다. 
:::
::: 증명
첫째 결과를 보이자. 전사 open map $\psi:X\rightarrow Y$의 fiber들과 $Y$가 irreducible이면 $X$도 irreducible이다. 실제로 $X$의 비어 있지 않은 두 open subset의 image는 $Y$에서 만나고, 그 공통된 점의 fiber가 irreducible이므로 두 open subset은 이 fiber에서 만난다. $\mathcal{M}_{g,n+1}\rightarrow\mathcal{M}_{g,n}$은 universal curve에서 $n$개의 section을 제외한 것이므로 smooth이고 전사이며, geometric fiber는 smooth curve에서 유한 개의 점을 제외한 것이므로 irreducible이다. 따라서 $\mathcal{M}_{g,n}$이 irreducible이면 $\mathcal{M}_{g,n+1}$도 그러하다. $g\geq2$이면 [정리 15](#thm15){: data-lid="1tvvy" }의 $\mathcal{M}_g$에서, $g=0$이면 한 점인 $\mathcal{M}_{0,3}$에서 시작한다. 

$g=1$이면 $\mathcal{M}_{1,1}$에서 시작한다. $(E,p)$가 genus $1$의 smooth pointed curve이면 $m\geq1$에 대하여 $h^0(E,\mathcal{O}(mp))=m$이므로 $p$에서 각각 order $2$와 $3$의 pole을 갖는 함수 $x$와 $y$가 존재하고, 일곱 개의 함수 $1,x,y,x^2,xy,x^3,y^2$은 $6$차원 공간 $H^0(E,\mathcal{O}(6p))$에서 linearly dependent하다. Pole의 order를 비교하면 $x^3$과 $y^2$의 계수는 모두 $0$이 아니므로, $x$와 $y$에 상수를 곱하여 

$$y^2+a_1xy+a_3y=x^3+a_2x^2+a_4x+a_6$$

을 얻는다. $\mathcal{O}(3p)$는 very ample이므로 이는 $(E,p)$를 plane cubic과 $[0:1:0]$으로 나타낸다. 따라서 $(a_1,a_2,a_3,a_4,a_6)$들의 공간 $\mathbb{A}^5$에서 smooth cubic을 정의하는 open subset은 $\mathcal{M}_{1,1}$ 위로 전사이고, $\mathcal{M}_{1,1}$은 irreducible이다. $\mathcal{M}_{g,n}$은 $\overline{\mathcal{M}}_{g,n}$에서 dense이므로 $\overline{\mathcal{M}}_{g,n}$에 대한 주장도 성립한다. 

둘째 결과를 보이자. [§Boundary의 stratification, ⁋정리 6](/ko/math/moduli_of_curves/boundary_strata#thm6){: data-lid="aq61i" }에 의하여 $\mathcal{M}_\Gamma$는 $\prod_v\mathcal{M}_{g_v,n_v}$의 image이다. 첫째 결과는 임의의 algebraically closed field에서 성립하므로 projection $\mathcal{M}_{g_v,n_v}\times\mathcal{Y}\rightarrow\mathcal{Y}$의 geometric fiber는 irreducible이고, 이 projection은 smooth이므로 open이다. 따라서 vertex의 개수에 대한 귀납법에 의하여 $\prod_v\mathcal{M}_{g_v,n_v}$는 irreducible이다. 

셋째 결과는 [§Boundary의 stratification, ⁋정리 4](/ko/math/moduli_of_curves/boundary_strata#thm4){: data-lid="jou54" }에서 나온다. 실제로 boundary는 edge가 하나인 $\Gamma$들에 대한 $\overline{\mathcal{M}_\Gamma}$들의 합집합이고, 둘째 결과에 의하여 이들은 모두 codimension이 $1$인 irreducible closed substack이다. $\mathcal{M}_\Gamma$는 $\overline{\mathcal{M}_\Gamma}$의 open dense substack이고 서로 다른 $\Gamma$에 대한 $\mathcal{M}_\Gamma$들은 서로 만나지 않으므로, 서로 다른 $\Gamma$는 서로 다른 component를 준다. $g\geq1$이면 genus $g-1$의 vertex에 loop가 붙은 graph가 stable이고 이는 $\Delta_0$을 준다. $(i,S)$와 $(g-i,S^c)$는 같은 $\Gamma$를 주므로 $\Delta_{i,S}=\Delta_{g-i,S^c}$는 한 번만 센다. 
:::

특히 $g\geq2$이고 $n=0$이면 $\overline{\mathcal{M}}_g$의 boundary는 $\lfloor g/2\rfloor+1$개의 irreducible component $\Delta_0,\Delta_1,\ldots,\Delta_{\lfloor g/2\rfloor}$를 갖는다. $i\geq1$일 때 genus $i$의 component를 node 하나를 갖는 irreducible curve로 바꾼 곡선은 $\Delta_0\cap\Delta_i$에 속하므로 이들의 합집합은 connected이다. 

$\Delta_i$는 genus가 $g$보다 작은 곡선들의 moduli stack의 image이므로, 이들이 irreducible이라는 것은 $g$보다 작은 genus에 대한 [따름정리 17](#cor17){: data-lid="qnw5t" }만을 사용한다. 따라서 $\overline{\mathcal{M}}_g$의 모든 connected component가 $\Delta$와 만난다는 것을 알면 $g$에 대한 귀납법으로도 $\overline{\mathcal{M}}_g$가 connected임을 얻는다. 거꾸로 [정리 15](#thm15){: data-lid="zchdg" }로부터 임의의 표수에서 $\mathcal{M}_g$는 proper인 connected component를 갖지 않음을 안다. 

---

**참고문헌**

**[Cle]** A. Clebsch, *Zur Theorie der Riemann'schen Fläche*, Mathematische Annalen, 1873.  
**[Hur]** A. Hurwitz, *Ueber Riemann'sche Flächen mit gegebenen Verzweigungspunkten*, Mathematische Annalen, 1891.  
**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.
