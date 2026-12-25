---
title: "Elliptic fibration의 singular fiber"
description: "Relatively minimal elliptic fibration의 singular fiber를 extended Dynkin diagram으로 분류하는 Kodaira의 정리를 증명한다. 각 type의 Euler number와 component group을 계산하고, Weierstrass model의 계수의 order로부터 type을 읽는 표와 monodromy의 표를 얻는다."
excerpt: "Kodaira의 분류와 Weierstrass model, monodromy"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/singular_fibers
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 18

published: false
---

Genus가 $1$인 fibration은 다른 genus의 fibration과 두 가지 점에서 다르다. Relatively minimal이면 canonical divisor와 fiber의 모든 component의 intersection number가 $0$이고, 따라서 reducible fiber의 component는 모두 $(-2)$-curve이다. 이로부터 나타날 수 있는 singular fiber를 모두 나열할 수 있으며, 그 결과가 Kodaira의 분류이다. 또 section이 있으면 $X$를 한 변수의 함수를 계수로 갖는 Weierstrass equation으로 적을 수 있다. 이 때 singular fiber의 type은 방정식을 풀거나 blowup을 하지 않고도 계수의 order만으로 결정된다. 

이 글에서 $\mathbb{K}$는 algebraically closed field이고, 표수에 대한 가정은 필요할 때마다 적는다. Surface는 $\mathbb{K}$ 위의 smooth projective connected surface이고, $B$는 smooth projective connected curve, $b=g(B)$이다. Fibration과 그 genus, multiplicity, relatively minimal이라는 조건은 [§곡선 위의 fibration](/ko/math/algebraic_surfaces/fibrations){: data-lid="bt0hs" }에서 정의한 것이다. General fiber가 smooth인 genus $1$의 fibration을 *elliptic fibration*이라 부른다. $\operatorname{char}\mathbb{K}=0$이면 general fiber는 언제나 smooth이다. ([§곡선 위의 fibration, ⁋명제 4](/ko/math/algebraic_surfaces/fibrations#prop4){: data-lid="u32qc" })

## Extended Dynkin diagram

Fiber의 component들의 intersection form은 negative semidefinite이고 그 null vector는 fiber의 배수뿐이다. ([§곡선 위의 fibration, ⁋정리 6](/ko/math/algebraic_surfaces/fibrations#thm6){: data-lid="36i7e" }) Component가 모두 $(-2)$-curve이면 이 form은 그래프 하나로 결정되므로, 먼저 이러한 그래프를 분류한다. 

$\Gamma$를 vertex $1,\ldots,r$을 갖는 유한한 connected 그래프라 하자. Vertex $i$와 $j$를 잇는 edge의 개수를 $m_{ij}$라 하고, 한 vertex를 자신과 잇는 edge는 없다고 하자. $\Gamma$의 Tits form은

$$q_\Gamma(d)=\sum_id_i^2-\sum_{i<j}m_{ij}d_id_j,\qquad d\in\mathbb{Z}^r$$

이다. 이것이 positive definite인 그래프가 정확히 type $A_n,D_n,E_6,E_7,E_8$의 Dynkin diagram이라는 것은 [\[표현론\] §Gabriel 정리, ⁋명제 2](/ko/math/representation_theory/gabriel_theorem#prop2){: data-lid="3vpx8" }이다. 그 증명에 나오는 extended Dynkin diagram $\widetilde{A}_n$ ($n\geq1$), $\widetilde{D}_n$ ($n\geq4$), $\widetilde{E}_6$, $\widetilde{E}_7$, $\widetilde{E}_8$은 $n+1$개의 vertex를 갖는다. $\widetilde{A}_n$은 길이 $n+1$인 cycle이고, 특히 $\widetilde{A}_1$은 두 vertex를 두 개의 edge로 이은 것이다. 나머지는 아래의 둘째 그림에 있는 tree이다. 그림의 수들을 좌표로 갖는 벡터를 $\delta$라 하면 모든 vertex $i$에서 $2\delta_i=\sum_jm_{ij}\delta_j$이고, 따라서 $q_\Gamma(\delta)=0$이다. $\widetilde{A}_n$에서는 $\delta=(1,\ldots,1)$이다. 어느 경우에나 $\delta$는 $1$인 좌표를 갖는다. 

::: 보조정리 1
$\Gamma$를 위와 같은 그래프라 하고, 모든 $d\in\mathbb{Z}^r$에 대하여 $q_\Gamma(d)\geq0$이라 하자. 또 $q_\Gamma(d)=0$인 $d$들의 집합이, 모든 좌표가 양수인 어떤 벡터 $\delta$에 대하여 $\mathbb{Z}\delta$라 하자. 그럼 $\Gamma$는 extended Dynkin diagram이고, $\delta$는 위에서 정의한 벡터이다. 
:::
::: 증명
$q_\Gamma$는 positive definite이 아니므로 $\Gamma$는 Dynkin diagram이 아니다. 먼저 $\Gamma$에서 몇 개의 vertex와 edge를 지워 extended Dynkin diagram $\Gamma'$을 얻을 수 있음을 보이자. 

$\Gamma$에 cycle이 있으면 $\Gamma'=\widetilde{A}_n$을 얻는다. 두 vertex를 잇는 edge가 둘 이상인 것도 cycle로 본다. 이제 $\Gamma$를 tree라 하자. Edge가 네 개 이상 모이는 vertex가 있으면 $\widetilde{D}_4$를, 세 개 이상 모이는 vertex가 둘 있으면 이들을 잇는 path와 양 끝의 이웃을 둘씩 택하여 $n\geq5$인 $\widetilde{D}_n$을 얻는다. 두 경우가 모두 아니면, $\Gamma$는 chain이 아니므로 vertex의 개수가 $2\leq p_1\leq p_2\leq p_3$인 세 chain이 한쪽 끝의 vertex를 공유하는 그래프이다. $(2,2,p_3)$, $(2,3,3)$, $(2,3,4)$, $(2,3,5)$는 각각 type $D$, $E_6$, $E_7$, $E_8$이므로 제외된다. 남은 것은 $p_1\geq3$이거나, $p_1=2$이고 $p_2\geq4$이거나, $(p_1,p_2)=(2,3)$이고 $p_3\geq6$인 경우이다. 이들은 각각 $(3,3,3)$, $(2,4,4)$, $(2,3,6)$인 그래프, 곧 $\widetilde{E}_6$, $\widetilde{E}_7$, $\widetilde{E}_8$을 포함한다. 

$\delta'$을 $\Gamma'$의 null vector라 하고, $\Gamma'$에 속하지 않는 vertex에서는 $0$으로 두어 $\mathbb{Z}^r$의 원소로 보자. $\Gamma$는 $\Gamma'$의 edge를 모두 포함하고 $\delta'$의 좌표는 음이 아니므로 $q_\Gamma(\delta')\leq q_{\Gamma'}(\delta')=0$이다. 따라서 $q_\Gamma(\delta')=0$이고 $\delta'$은 $\delta$의 양의 정수배이다. 그럼 $\delta'$의 좌표는 모두 양수이므로 $\Gamma'$은 모든 vertex를 포함한다. $\Gamma'$에 속하지 않는 edge가 하나라도 있으면 $q_\Gamma(\delta')<0$이므로 $\Gamma=\Gamma'$이다. $\delta'$은 $1$인 좌표를 가지므로 $\delta'=\delta$이다. 
:::

## Kodaira의 분류

이제 fiber를 분류할 수 있다. Reduced curve의 점 $x$에서 local ring의 completion이 $\mathbb{K}[[u,v]]/(uv)$와 isomorphic하면 $x$를 node, $\mathbb{K}[[u,v]]/(v^2-u^3)$과 isomorphic하면 $x$를 cusp이라 부른다. 

::: 정리 2 (Kodaira)
$\varphi:X\rightarrow B$를 genus $1$의 relatively minimal fibration이라 하고 $F_p=mD$를 multiplicity가 $m$인 fiber, $D=\sum_{i=1}^rn_iC_i$라 하자. $\mathbb{K}$의 표수는 임의이다. 그럼 $D$는 다음 중 하나이다. 

1. $r=1$이면 $D=C_1$은 reduced이고, 다음의 세 경우가 있다. 
    - $\mathrm{I}_0$: genus $1$인 smooth curve. 
    - $\mathrm{I}_1$: node 하나만을 singular point로 갖는 rational curve. 
    - $\mathrm{II}$: cusp 하나만을 singular point로 갖는 rational curve. 
2. $r\geq2$이면 모든 $C_i$는 $(-2)$-curve이고, $D$의 dual graph와 계수 $(n_i)$는 extended Dynkin diagram과 그 벡터 $\delta$이다. 
    - $\mathrm{I}_2$와 $\mathrm{III}$: $\widetilde{A}_1$이고 $D=C_1+C_2$이다. $\mathrm{I}_2$에서는 두 curve가 서로 다른 두 점에서 transversal하게 만나고, $\mathrm{III}$에서는 한 점에서 접하며 그 점에서의 intersection multiplicity가 $2$이다. 
    - $\mathrm{I}_3$과 $\mathrm{IV}$: $\widetilde{A}_2$이고 $D=C_1+C_2+C_3$이다. 두 curve씩 한 점에서 transversal하게 만나고, 이 세 점은 $\mathrm{I}_3$에서 서로 다르고 $\mathrm{IV}$에서 모두 같다. 
    - $\mathrm{I}_n$ ($n\geq4$): $\widetilde{A}_{n-1}$이고 $D$는 $n$개의 curve가 이루는 cycle이다. 
    - $\mathrm{I}_n^\ast$ ($n\geq0$), $\mathrm{IV}^\ast$, $\mathrm{III}^\ast$, $\mathrm{II}^\ast$: 각각 $\widetilde{D}_{n+4}$, $\widetilde{E}_6$, $\widetilde{E}_7$, $\widetilde{E}_8$이다. 

    $n\geq4$인 $\mathrm{I}_n$과 마지막 네 경우에, 만나는 두 curve는 한 점에서 transversal하게 만나고 세 curve가 한 점을 지나는 일은 없다. 
:::
::: 증명
[§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="fkn69" }에 의하여 모든 $i$에 대하여 $K_X\cdot C_i=0$이다. 

$r=1$이라 하자. $n_1$들의 최대공약수가 $1$이므로 $D=C_1$이다. 이를 $C$로 적으면 $C^2=K_X\cdot C=0$이므로 $p_a(C)=1$이다. [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="k7gvw" }에 의하여 $1=g(C^\nu)+\sum_x\delta_x$이다. $g(C^\nu)=1$이면 $C$는 smooth이다. $g(C^\nu)=0$이면 $C$는 유일한 singular point $x$를 갖고 $\delta_x=1$이다. $\mathcal{O}=\widehat{\mathcal{O}}_{C,x}$라 하고 $\widetilde{\mathcal{O}}$를 그 normalization이라 하면 $\dim_\mathbb{K}\widetilde{\mathcal{O}}/\mathcal{O}=1$이다. $x$ 위의 $C^\nu$의 점의 개수를 $r_x$라 하자. $\mathcal{O}$는 local ring이므로 그 원소는 이 $r_x$개의 점에서 같은 값을 갖고, 따라서 $r_x-1\leq1$이다. 

- $r_x=2$이면 $\mathcal{O}$는 $\{(f_1,f_2)\in\mathbb{K}[[s_1]]\times\mathbb{K}[[s_2]]\mid f_1(0)=f_2(0)\}$에 포함되고, 두 ring의 codimension은 모두 $1$이므로 서로 같다. 이는 $\mathbb{K}[[u,v]]/(uv)$이고 $x$는 node이다. 
- $r_x=1$이면 $\widetilde{\mathcal{O}}=\mathbb{K}[[s]]$이다. $\mathcal{O}$가 order $1$인 원소를 포함하면 $\mathcal{O}=\mathbb{K}[[s]]$이므로, $\mathcal{O}\subseteq\mathbb{K}+s^2\mathbb{K}[[s]]$이다. 우변의 codimension도 $1$이므로 둘은 같고, 이는 $u=s^2$, $v=s^3$으로 생성되는 $\mathbb{K}[[u,v]]/(v^2-u^3)$이다. 즉 $x$는 cusp이다. 

$r\geq2$라 하자. [§곡선 위의 fibration, ⁋따름정리 7](/ko/math/algebraic_surfaces/fibrations#cor7){: data-lid="gt9uz" }에 의하여 $C_i^2<0$이고 $2p_a(C_i)-2=C_i^2<0$이므로, $p_a(C_i)=0$이고 $C_i$는 $(-2)$-curve이다. 따라서 $i$와 $j$를 $C_i\cdot C_j$개의 edge로 이은 그래프를 $\Gamma$라 하면

$$-\frac{1}{2}\Bigl(\sum_id_iC_i\Bigr)^2=\sum_id_i^2-\sum_{i<j}(C_i\cdot C_j)d_id_j=q_\Gamma(d)$$

이다. $F_p$가 connected이므로 $\Gamma$도 connected이다. [§곡선 위의 fibration, ⁋정리 6](/ko/math/algebraic_surfaces/fibrations#thm6){: data-lid="xzp8x" }에 의하여 $q_\Gamma\geq0$이고, 등호는 $\sum_id_iC_i$가 $D$의 유리수배일 때 그리고 그 때만 성립한다. $n_i$들의 최대공약수가 $1$이므로 이러한 정수 벡터 $d$는 $(n_i)$의 정수배이다. 이제 [보조정리 1](#lem1){: data-lid="xjl0x" }에 의하여 $\Gamma$는 extended Dynkin diagram이고 $(n_i)=\delta$이다. 

남은 것은 curve들이 만나는 방식이다. $\Gamma=\widetilde{A}_1$이면 $C_1\cdot C_2=2$이므로 $C_1\cap C_2$는 두 점이거나 한 점이고, 이것이 $\mathrm{I}_2$와 $\mathrm{III}$이다. 그 밖의 $\Gamma$에서는 $C_i\cdot C_j\leq1$이므로 만나는 두 curve는 한 점에서 transversal하게 만난다. 세 curve가 한 점을 지나면 $\Gamma$는 길이가 $3$인 cycle을 포함하므로 $\Gamma=\widetilde{A}_2$이다. 이 때 $C_1\cap C_2$의 점이 $C_3$에 속하는지에 따라 $\mathrm{IV}$와 $\mathrm{I}_3$이 나누어진다. 
:::

$\mathrm{I}_n$에서 $n\geq1$은 component의 개수이고, $\mathrm{I}_n^\ast$은 $n+5$개의 component를 갖는다. Component가 셋 이하인 singular fiber는 다음과 같다. 

{% diagram Math/Algebraic_Surfaces/Singular_Fibers-1.svg width="24.44em" alt="Component가 셋 이하인 singular fiber" %}

다음 그림은 나머지 type의 dual graph이고, 각 vertex의 수는 $D$에서 그 component의 multiplicity이다. 

{% diagram Math/Algebraic_Surfaces/Singular_Fibers-2.svg width="40.66em" alt="Singular fiber의 dual graph와 component의 multiplicity" %}

$F_p=mD$이고 $D$가 type $T$이면 $F_p$를 ${}_mT$로 적는다. 분류에서 $m$에 대한 제약은 나오지 않았지만, $\mathbb{C}$ 위에서 $m\geq2$이면 $D$의 type이 제한된다. $\mathcal{O}_X(D)\vert_D$가 order $m$인 line bundle이어야 하는데, $\Pic(D)$에 torsion이 있으려면 $D$가 simply connected가 아니어야 하기 때문이다. 

::: 명제 3
$\mathbb{K}=\mathbb{C}$라 하고, $\varphi:X\rightarrow B$를 relatively minimal elliptic fibration, $F_p=mD$를 multiplicity가 $m\geq2$인 fiber라 하자. 그럼 $D$의 type은 어떤 $n\geq0$에 대한 $\mathrm{I}_n$이다. 
:::
::: 증명
$D$의 type이 $\mathrm{I}_n$이 아니라 하자. $D$의 underlying space는 cusp을 갖는 rational curve이거나, 한 점에서 만나는 둘 또는 세 개의 $\mathbb{P}^1$이거나, $\mathbb{P}^1$들을 tree를 따라 한 점씩 붙인 것이다. $\mathbb{P}^1$에서 cusp을 갖는 rational curve로의 normalization은 homeomorphism이므로 어느 경우에나 $H^1(D,\mathbb{Z})=0$이고, $H^2(D,\mathbb{Z})$는 component마다 하나씩의 $\mathbb{Z}$로 이루어진 free abelian group이다. Complex space $D$ 위의 exponential sequence $0\rightarrow\mathbb{Z}\rightarrow\mathcal{O}_D\rightarrow\mathcal{O}_D^\times\rightarrow1$로부터 exact sequence

$$0\rightarrow H^1(D,\mathcal{O}_D)\rightarrow\Pic(D)\rightarrow H^2(D,\mathbb{Z})$$

을 얻는다. $H^1(D,\mathcal{O}_D)$는 $\mathbb{C}$-벡터공간이고 $H^2(D,\mathbb{Z})$는 torsion-free이므로 $\Pic(D)$도 torsion-free이다. 그러나 [§곡선 위의 fibration, ⁋정리 11](/ko/math/algebraic_surfaces/fibrations#thm11){: data-lid="ppjd3" }에 의하여 $\mathcal{O}_X(D)\vert_D$는 order가 $m\geq2$인 원소이므로 모순이다. 
:::

## Euler number와 component group

각 type에서 $e(F_p)$는 바로 계산된다. $e(F_p)$는 underlying space의 Euler number이므로 $m$에 의존하지 않는다. Type $\mathrm{I}_n$ ($n\geq2$)은 $n$개의 $S^2$를 $n$개의 점에서 붙인 것이므로 $e=2n-n=n$이고, $\mathrm{I}_1$은 $S^2$의 두 점을 붙인 것이므로 $e=1$이다. $r$개의 component를 갖는 나머지 type은 $\mathrm{II}$, $\mathrm{III}$, $\mathrm{IV}$를 포함하여 $b_0=1$, $b_1=0$, $b_2=r$이므로 $e=r+1$이다. 즉 $r$개의 component를 갖는 fiber에 대하여

$$e(F_p)=\begin{cases}0&\mathrm{I}_0\\r&\mathrm{I}_n\quad(n\geq1)\\r+1&\text{그 밖의 type}\end{cases}\tag{1}$$

이다. $\mathbb{K}=\mathbb{C}$이면 [§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="xlfas" }와 [§곡선 위의 fibration, ⁋정리 15](/ko/math/algebraic_surfaces/fibrations#thm15){: data-lid="f0cg2" }, 그리고 [\[대수다양체\] §Noether Formula, ⁋따름정리 4](/ko/math/algebraic_varieties/noether_formula#cor4){: data-lid="w5wr3" }에 의하여

$$\sum_{p\in B}e(F_p)=e(X)=12\rchi(\mathcal{O}_X)\tag{2}$$

이므로, singular fiber들의 $e$의 합은 언제나 $12$의 배수이다. 

Intersection matrix에서 읽을 수 있는 또 하나의 불변량이 component group이다. $D=\sum_in_iC_i$에 대하여 $N=\bigoplus_i\mathbb{Z}C_i$, $N^\vee=\Hom(N,\mathbb{Z})$라 하고, $\varepsilon_i\in N^\vee$를 $\varepsilon_i(C_j)=\delta_{ij}$인 원소라 하자. $v\in N$에 intersection number $w\mapsto v\cdot w$를 대응시키는 map을 $\iota:N\rightarrow N^\vee$, $\lambda\mapsto\lambda(D)$를 $\deg:N^\vee\rightarrow\mathbb{Z}$라 하면, $\deg\varepsilon_i=n_i$이고 $v\cdot D=0$이므로 $\iota(N)\subseteq\ker\deg$이다. 

::: 정의 4
Finite group $\Phi_p=\ker(\deg)/\iota(N)$을 $F_p$의 *component group*이라 부른다. 
:::

$\Phi_p$가 finite인 것은 $\iota$의 kernel이 $\mathbb{Z}D$이고 $\iota(N)$과 $\ker(\deg)$의 rank가 모두 $r-1$이기 때문이다. 이 이름은 section들이 이루는 group과의 관계에서 온다. $\varphi$가 elliptic fibration이고 section $\sigma_0$을 가지면, $\sigma_0(B)\cdot F=1$이므로 모든 fiber의 multiplicity는 $1$이고, section은 $F_p$의 component들 가운데 $n_i=1$인 것 하나와만, 한 점에서 transversal하게 만난다. $X$의 generic fiber는 $\sigma_0$을 원점으로 하는 $\mathbb{K}(B)$ 위의 타원곡선이고 $\varphi$의 section은 그 $\mathbb{K}(B)$-rational point와 같으므로, section들의 집합은 abelian group이 된다. 

::: 명제 5
$D$를 [정리 2](#thm2){: data-lid="uce21" }의 curve라 하고, $n_{i_0}=1$인 $i_0$을 고정하자. $\mathbb{K}$의 표수는 임의이다. 

1. $i\mapsto\varepsilon_i-\varepsilon_{i_0}$은 $n_i=1$인 component들의 집합에서 $\Phi_p$로의 bijection이다. 
2. $\mathrm{I}_0,\mathrm{I}_1,\mathrm{II},\mathrm{II}^\ast$에서 $\Phi_p=0$이다. 나머지 type에서 $\Phi_p$는 다음과 같다. 

    $$\begin{aligned}
    \mathrm{I}_n\quad(n\geq2)&:\mathbb{Z}/n,&\mathrm{III},\mathrm{III}^\ast&:\mathbb{Z}/2,&\mathrm{IV},\mathrm{IV}^\ast&:\mathbb{Z}/3,\\
    \mathrm{I}_{2k}^\ast&:(\mathbb{Z}/2)^2,&\mathrm{I}_{2k+1}^\ast&:\mathbb{Z}/4
    \end{aligned}$$

3. $\varphi$가 section $\sigma_0$을 갖는 elliptic fibration이라 하고, $\sigma_0$이 $F_p$에서 만나는 component를 $C_{i_0}$이라 하자. Section $\sigma$에 $\sigma$가 만나는 component $C_i$의 $\varepsilon_i-\varepsilon_{i_0}$을 대응시키는 map은 section들의 group에서 $\Phi_p$로의 homomorphism이다. 
:::
::: 증명
1과 2를 함께 보이자. $A=N^\vee/\iota(N)$이라 하고 $\varepsilon_i$의 $A$에서의 class를 $x_i$로 적자. $r=1$이면 $\iota=0$이고 $\deg$는 isomorphism이므로 $\Phi_p=0$이다. $r\geq2$이면 $A$는 $x_i$들로 생성되고, 그 relation은 모든 $i$에 대하여

$$2x_i=\sum_{j\neq i}(C_i\cdot C_j)x_j\tag{3}$$

이다. 즉 한 vertex에서의 값의 두 배는 이웃들에서의 값의 합이다. $x=x_{i_0}$이라 하면 $\deg x=1$이므로 $A=\mathbb{Z}x\oplus\Phi_p$이다. 

**Cycle.** $n\geq2$개의 vertex를 $\mathbb{Z}/n$으로 매기고 $i_0=0$이라 하자. (3)은 $x_{i+1}-x_i$가 $i$에 의존하지 않는다는 것이므로, 이를 $u$라 하면 $x_i=x+iu$이고 남은 조건은 $nu=0$이다. 따라서 $\Phi_p=\mathbb{Z}/n$이고 $x_i-x=iu$는 그 모든 원소를 한 번씩 나타낸다. $\mathrm{III}$과 $\mathrm{IV}$는 $n=2,3$인 경우이다. 

**$\widetilde{D}_{n+4}$.** 가운데의 chain을 $c_0,\ldots,c_n$, $c_0$에 붙은 두 끝을 $x,y$, $c_n$에 붙은 두 끝을 $z,w$라 하자. $n=0$이면 네 끝이 모두 $c_0$에 붙어 있다. $u=y-x$라 하면 $c_0=2x=2y$이므로 $2u=0$이다. $c_0$에서의 relation은 $c_1=2c_0-x-y=2x+u$이고, 이어서 $c_k=2x+ku$이다. $v=z-x$라 하면 $c_n=2z$에서 $2v=nu$이고, $c_n$에서의 relation은 $z+w=2x+(n+1)u$, 곧 $w-x=(n+1)u-v$이다. 남은 relation $2w=c_n$은 이들로부터 나온다. 따라서

$$\Phi_p=\langle u,v\mid2u=0,2v=nu\rangle$$

이고, 이는 $n$이 짝수이면 $(\mathbb{Z}/2)^2$, 홀수이면 $v$가 생성하는 $\mathbb{Z}/4$이다. 네 끝에 해당하는 $0,u,v,(n+1)u-v$는 두 경우 모두 $\Phi_p$의 서로 다른 네 원소이다. 

**$\widetilde{E}_6,\widetilde{E}_7,\widetilde{E}_8$.** $p_1,p_2,p_3$개의 vertex를 갖는 세 chain의 바깥쪽 끝을 $x_1,x_2,x_3$이라 하자. (3)을 바깥쪽부터 적용하면 $j$번째 chain에서의 값은 차례로 $x_j,2x_j,\ldots,p_jx_j$이고, 가운데에서의 relation까지 합하면 $A$는

$$p_1x_1=p_2x_2=p_3x_3=x_1+x_2+x_3$$

을 relation으로 갖는 group이다. $(3,3,3)$이면 $u=x_2-x_1$에 대하여 $x_1+x_2+x_3=3x_1$에서 $x_3-x_1=-u$이고 $3u=0$이므로 $\Phi_p=\mathbb{Z}/3$이다. $n_i=1$인 세 끝에 해당하는 것은 $0,u,-u$이다. $(2,4,4)$이면 $x_1+x_2+x_3=2x_1$에서 $x_1=x_2+x_3$이고, $u=x_3-x_2$라 하면 $2x_1=4x_2$에서 $2u=0$이므로 $\Phi_p=\mathbb{Z}/2$이다. $n_i=1$인 두 끝 $x_2,x_3$에 해당하는 것은 $0,u$이다. $(2,3,6)$이면 $x_1=x_2+x_3$이고 $2x_1=3x_2$에서 $x_2=2x_3$, $x_1=3x_3$이므로 $A=\mathbb{Z}x_3$이고 $\Phi_p=0$이다. 

3을 보이자. Section의 group에서 $\sigma_1+\sigma_2=\sigma_3$이면 generic fiber 위에서 $\sigma_1+\sigma_2$와 $\sigma_3+\sigma_0$은 linearly equivalent한 divisor이다. 따라서 $f\in\mathbb{K}(X)$가 존재하여 $\sigma_1(B)+\sigma_2(B)-\sigma_3(B)-\sigma_0(B)-\operatorname{div}(f)$의 component는 모두 fiber에 포함된다. 이 divisor와 $C_j$의 intersection number를 정하는 것은 그 가운데 $F_p$에 놓인 부분 $v\in N$이다. $\sigma_k$가 만나는 component를 $C_{i_k}$라 하면 $\varepsilon_{i_1}+\varepsilon_{i_2}-\varepsilon_{i_3}-\varepsilon_{i_0}=\iota(v)$이고, 이것이 원하는 식이다. 
:::

## Weierstrass model

이 절에서는 $\operatorname{char}\mathbb{K}\neq2,3$이라 하고, section을 갖는 elliptic fibration을 방정식으로 나타낸다. $\mathcal{L}$을 $B$ 위의 line bundle, $a_4\in H^0(B,\mathcal{L}^{\otimes4})$, $a_6\in H^0(B,\mathcal{L}^{\otimes6})$이라 하고

$$\Delta=4a_4^3+27a_6^2\in H^0(B,\mathcal{L}^{\otimes12})$$

가 $0$이 아니라 하자. Projective bundle $\mathbb{P}=\mathbb{P}(\mathcal{L}^{\otimes2}\oplus\mathcal{L}^{\otimes3}\oplus\mathcal{O}_B)$의 점은 fiber의 직선이므로, $\mathcal{L}^{\otimes2}$, $\mathcal{L}^{\otimes3}$, $\mathcal{O}_B$의 원소로 이루어진 좌표 $[\x:\y:\z]$로 나타낼 수 있다. 이 때 방정식

$$\y^2\z=\x^3+a_4\x\z^2+a_6\z^3\tag{4}$$

의 양변은 $\mathcal{L}^{\otimes6}$의 원소이므로 이는 $\mathbb{P}$의 surface $W$를 정의한다. 이를 *Weierstrass model*이라 하고, $\varphi_W:W\rightarrow B$를 projection이라 하자. $\mathcal{L}$의 local generator $e$를 택하여 $\x=xe^2$, $\y=ye^3$, $a_4=ae^4$, $a_6=be^6$으로 적으면 $W$는 $\y^2=\x^3+a\x+b$로 주어진다. $[0:1:0]$은 section $\sigma:B\rightarrow W$를 정의한다. 

$W$는 smooth threefold $\mathbb{P}$ 안의 divisor이므로 line bundle $\omega_W=\omega_{\mathbb{P}}(W)\vert_W$를 정의할 수 있고, [\[대수다양체\] §표준선다발, ⁋명제 9](/ko/math/algebraic_varieties/canonical_bundle#prop9){: data-lid="p39wz" }에 의하여 $W$의 smooth locus에서 이는 canonical bundle이다. $\omega_{W/B}=\omega_W\otimes\varphi_W^\ast\omega_B^{-1}$이라 하자. 

::: 명제 6
$W$는 유한개의 singular point를 갖는 normal projective surface이고, $W$의 singular point는 그 점을 지나는 fiber의 singular point이다. $\varphi_W$의 모든 fiber는 integral이고 $(\varphi_W)_\ast\mathcal{O}_W=\mathcal{O}_B$이며, $\sigma(B)$는 $W$의 smooth locus에 포함된다. 또 $\omega_{W/B}\cong\varphi_W^\ast\mathcal{L}$이다. 
:::
::: 증명
$p\in B$ 위의 fiber $W_p$는 plane cubic $\y^2=\x^3+a(p)\x+b(p)$이다. $W_p$는 $\sigma(p)$에서 smooth이고, affine 부분에서는 $\y=0$이고 $\x$가 우변의 중근인 점에서만 singular하므로 많아야 하나의 singular point를 갖는다. Singular point가 존재하는 것은 $\Delta(p)=0$인 것과 같다. $\y^2-(\x^3+a(p)\x+b(p))$는 irreducible이므로 $W_p$는 integral이다. $W_p$는 $W$ 안에서 하나의 방정식으로 정의되므로, $W_p$가 $w$에서 smooth이면 $W$도 $w$에서 smooth이다. 따라서 $W$의 singular point는 유한개이고, $W$는 smooth threefold 안의 hypersurface이므로 normal이다. $h^0(\mathcal{O}_{W_p})=1$이므로 $(\varphi_W)_\ast\mathcal{O}_W=\mathcal{O}_B$이다. 

$t$를 $p$에서의 uniformizer라 하자. $W\setminus\sigma(B)$에서 $\omega_W$는 $\dd{t}\wedge\dd{\x}\wedge\dd{\y}/(\y^2-\x^3-a\x-b)$의 residue로 생성되므로, $\omega_{W/B}$는 $\theta_e=\dd{x}/2y$로 생성된다. $e'=ue$를 다른 generator라 하고 이에 대한 좌표를 $x',y'$이라 하면 $x=u^2x'$, $y=u^3y'$이므로 $\theta_e=u^{-1}\theta_{e'}$이다. 따라서 $\theta_e\otimes e^{-1}$은 $e$의 선택에 의존하지 않고, $W\setminus\sigma(B)$ 위에서 $\omega_{W/B}\otimes\varphi_W^\ast\mathcal{L}^{-1}$의 nowhere vanishing section을 준다. $\sigma(B)$는 irreducible이고 $W$의 smooth locus에 놓이므로 어떤 $k\in\mathbb{Z}$에 대하여 $\omega_{W/B}\cong\varphi_W^\ast\mathcal{L}\otimes\mathcal{O}_W(k\sigma(B))$이다. General fiber는 genus $1$인 smooth curve이고 $\omega_{W/B}$를 여기에 제한한 것은 그 canonical bundle이므로 degree가 $0$이다. $\varphi_W^\ast\mathcal{L}$의 degree도 $0$이므로 $k=0$이다. 
:::

$W$의 singular point는 blowup으로 해소할 수 있고, 필요한 계산은 두 개의 방정식으로 모인다. $V$를 smooth threefold $Y$ 안의 reduced hypersurface, $v\in V$를 multiplicity가 $2$인 점, $\pi:Y'\rightarrow Y$를 $v$에서의 blowup, $E$를 그 exceptional divisor라 하자. $V$의 $v$에서의 blowup은 proper transform $V'=\pi^\ast V-2E$이고 ([\[대수다양체\] §표준선다발, ⁋명제 12](/ko/math/algebraic_varieties/canonical_bundle#prop12){: data-lid="4201b" }) $K_{Y'}=\pi^\ast K_Y+2E$이므로

$$\omega_{V'}=\omega_{Y'}(V')\vert_{V'}=\pi^\ast\omega_Y(V)\vert_{V'}=(\pi\vert_{V'})^\ast\omega_V\tag{5}$$

이다. 즉 multiplicity가 $2$인 점의 blowup은 $\omega$를 바꾸지 않는다. 또 blowup은 flat base change와 교환되므로, $v$ 위의 blowup의 singular point와 exceptional curve는 $\widehat{\mathcal{O}}_{V,v}$만으로 계산할 수 있다. 

::: 보조정리 7
$\operatorname{char}\mathbb{K}\neq2$라 하고, $c\in\mathbb{K}[[s]]$가 unit이라 하자. Smooth threefold 안의 surface $V$의 점 $v$에서 $\widehat{\mathcal{O}}_{V,v}$가 다음의 방정식으로 주어진다고 하자. 그럼 $v$ 위에 놓이는 singular point들을 blowup하는 과정을 반복하면 유한 번 만에 $v$ 위에서 smooth인 surface를 얻고, blowup하는 점은 모두 multiplicity가 $2$이며, $v$ 위에 놓이는 irreducible curve의 개수는 다음과 같다. 

1. $y^2=x^2-cs^n$이고 $n\geq2$이면 $n-1$개. 
2. $y^2=s(x^2-cs^n)$이고 $n\geq1$이면 $n+2$개. 
:::
::: 증명
1. $(x-y)(x+y)=cs^n$이므로 좌표를 바꾸어 방정식을 $uv=s^n$으로 적자. Blowup은 $u=u_1s$, $v=v_1s$인 chart에서 $u_1v_1=s^{n-2}$이고, $v=v_1u$, $s=s_1u$인 chart에서 $v_1=s_1^nu^{n-2}$이며, 나머지 chart는 둘째 chart에서 $u$와 $v$를 바꾼 것이다. 둘째와 셋째 chart는 smooth이다. $n=2$이면 첫째 chart도 smooth이고 exceptional curve는 conic $uv=s^2$ 하나이다. $n\geq3$이면 exceptional curve는 두 직선이고, 첫째 chart는 $n=3$일 때 smooth이며 $n\geq4$일 때 원점에서만 singular하고 같은 꼴에서 $n$을 $n-2$로 바꾼 것이다. 따라서 curve의 개수는 $n=2,3$일 때 $1,2$이고, $n$이 $2$ 늘어날 때마다 $2$ 늘어난다. 

2. 세 chart는 다음과 같다. 
    - $x=x_1s$, $y=y_1s$인 chart의 방정식은 $n\geq2$일 때 $y_1^2=s(x_1^2-cs^{n-2})$, $n=1$일 때 $y_1^2=sx_1^2-c$이다. 
    - $y=y_1x$, $s=s_1x$인 chart의 방정식은 $y_1^2=s_1x-c(s_1x)s_1^{n+1}x^{n-1}$이다. 
    - $x=x_1y$, $s=s_1y$인 chart의 방정식은 $1=s_1x_1^2y-c(s_1y)s_1^{n+1}y^{n-1}$이다. $n\geq2$이면 $y=0$인 점이 없고, $n=1$이면 $y=0$인 점에서 $s_1\neq0$이므로 이 점들은 첫째 chart에 속한다. 

    $n=1$이라 하자. 첫째 chart에서 exceptional curve는 $s=0$, $y_1^2=-c(0)$인 두 직선이고 그 위의 점은 모두 smooth이다. 둘째 chart에서 첫째 chart에 속하지 않는 exceptional curve의 점은 원점뿐이다. 그 근방의 방정식 $y_1^2=s_1(x-c(s_1x)s_1)$에서 $s_1$과 $x-c(s_1x)s_1$은 좌표를 이루므로, 이는 $n=2$인 1의 방정식이다. 따라서 curve의 개수는 $2+1=3$이다. 

    $n\geq2$라 하자. Exceptional curve는 하나이고, 첫째 chart에서 $\{s=y_1=0\}$이다. 둘째 chart의 원점에서 방정식은 $y_1^2=s_1x(1-c(s_1x)s_1^nx^{n-2})$이고 괄호 안은 unit이므로, $y_1$을 그 제곱근으로 나누면 이는 다시 $n=2$인 1의 방정식이고 curve 하나를 준다. 첫째 chart에서 exceptional curve 위의 singular point는 $s=y_1=0$이고 $x_1^2-cs^{n-2}$도 $0$인 점이다. $n=2$이면 이는 $x_1^2=c(0)$인 두 점이고, 각 점에서 $s$와 $x_1^2-c$가 좌표를 이루므로 curve를 하나씩 더 준다. $n\geq3$이면 이는 원점뿐이고, 방정식은 같은 꼴에서 $n$을 $n-2$로 바꾼 것이다. 따라서 curve의 개수는 $n=2$일 때 $1+1+2=4$이고, $n\geq3$일 때 $n-2$인 경우보다 $2$만큼 크다. 
:::

두 방정식의 우변에 unit을 곱하여도 $y$를 그 제곱근으로 나누면 같은 꼴이 된다. 또 첫째 방정식에서는 $c$가 $x,y,s$의 멱급수인 unit이어도 결론이 같다. $(x-y)(x+y)=cs^n$에서 $x-y$를 $c$로 나눈 것을 새로운 좌표로 택하면 되기 때문이다. 

$\mathcal{L}$을 $\mathcal{L}(p)$로 바꾸고 $a_4,a_6$에 $\mathcal{O}_B(4p)$, $\mathcal{O}_B(6p)$의 canonical section을 곱하면 generic fiber가 같은 다른 Weierstrass model을 얻는다. 이러한 군더더기가 없다는 조건을 다음과 같이 적는다. 

::: 정의 8
Weierstrass model $W$에 대하여 $\ord_p(a_4)\geq4$이고 $\ord_p(a_6)\geq6$인 점 $p\in B$가 존재하지 않으면 $W$가 *minimal*이라 한다. 
:::

이 조건 아래에서 $W$의 모든 singular point는 [보조정리 7](#lem7){: data-lid="643mi" }로 해소되고, 그 결과가 relatively minimal elliptic fibration이다. 

::: 정리 9 (Tate)
$\operatorname{char}\mathbb{K}\neq2,3$이라 하고, $W$를 $(\mathcal{L},a_4,a_6)$이 정의하는 minimal Weierstrass model이라 하자. $W$의 singular point들을 blowup하는 과정을 반복하면 유한 번 만에 surface $X$를 얻는다. 이로부터 얻는 $\varphi:X\rightarrow B$는 section을 갖는 relatively minimal elliptic fibration이고 $\omega_{X/B}\cong\varphi^\ast\mathcal{L}$이다. $F_p$의 type은 $p$에서의 order에 의하여 다음과 같이 결정된다. 

| type | $\ord_p(a_4)$ | $\ord_p(a_6)$ | $\ord_p(\Delta)$ | $F_p$의 component의 개수 |
|:---:|:---:|:---:|:---:|:---:|
| $\mathrm{I}_0$ | $\geq0$ | $\geq0$ | $0$ | $1$ |
| $\mathrm{I}_n$ ($n\geq1$) | $0$ | $0$ | $n$ | $n$ |
| $\mathrm{II}$ | $\geq1$ | $1$ | $2$ | $1$ |
| $\mathrm{III}$ | $1$ | $\geq2$ | $3$ | $2$ |
| $\mathrm{IV}$ | $\geq2$ | $2$ | $4$ | $3$ |
| $\mathrm{I}_0^\ast$ | $\geq2$ | $\geq3$ | $6$ | $5$ |
| $\mathrm{I}_n^\ast$ ($n\geq1$) | $2$ | $3$ | $n+6$ | $n+5$ |
| $\mathrm{IV}^\ast$ | $\geq3$ | $4$ | $8$ | $7$ |
| $\mathrm{III}^\ast$ | $3$ | $\geq5$ | $9$ | $8$ |
| $\mathrm{II}^\ast$ | $\geq4$ | $5$ | $10$ | $9$ |
:::
::: 증명
$p\in B$에서의 uniformizer를 $t$라 하고, $\mathcal{L}$의 generator를 택하여 $W$를 $y^2=x^3+ax+b$로 적자. $\alpha=\ord_p(a)$, $\beta=\ord_p(b)$라 하자. $W$가 minimal이고 $\Delta\neq0$이므로 표의 행들은 서로 겹치지 않고 모든 경우를 포함한다. 실제로 $\Delta(p)=0$이면 $\alpha=\beta=0$이거나 $\alpha,\beta\geq1$이고, 뒤의 경우는 $\beta=1$, $\alpha=1$이고 $\beta\geq2$, $\beta=2$이고 $\alpha\geq2$, $\alpha\geq2$이고 $\beta\geq3$으로 나뉘며, 마지막 경우는 $x^3+(a/t^2)x+b/t^3$의 $t=0$에서의 근의 배치에 따라 다시 나뉜다. $\Delta$의 order는 각 행에서 바로 계산된다. 

**해소와 type의 판정.** 먼저 각 행에서 $W$의 $p$ 위의 singular point가 multiplicity $2$인 점들의 blowup으로 해소된다는 것을 안다고 하고, 이로부터 무엇이 나오는지 보자. 식 (5)와 [명제 6](#prop6){: data-lid="d467q" }에 의하여 $\omega_{X/B}\cong\varphi^\ast\mathcal{L}$이다. $X\rightarrow W$는 normal surface로의 birational morphism이므로 $\varphi_\ast\mathcal{O}_X=(\varphi_W)_\ast\mathcal{O}_W=\mathcal{O}_B$이고, $\varphi$는 fibration이다. General fiber는 genus $1$인 smooth curve이고, fiber에 포함되는 모든 curve $C$에 대하여 $K_X\cdot C=0$이므로 [§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="yrylr" }에 의하여 $\varphi$는 relatively minimal이다. $\sigma(B)$는 blowup의 center를 지나지 않으므로 $\varphi$의 section이고, 모든 fiber의 multiplicity는 $1$이다. 

따라서 $F_p$의 type은 [정리 2](#thm2){: data-lid="iqm5h" }의 것 가운데 하나이다. $\sigma$와 만나는 $F_p$의 component를 $\Theta_0$이라 하면 이는 $W_p$의 proper transform이고, 그 multiplicity는 $1$이다. 나머지 component들은 $W_p$의 singular point $w$ 위에 놓인다. $F_p$가 reducible이라 하자. 그럼 $w$는 $W$의 singular point이고, $\Theta_0\cong\mathbb{P}^1$은 $W_p$의 normalization이다. $w$ 위의 $\Theta_0$의 점들은 모두 다른 component와 만나고, 그 밖의 점들은 만나지 않는다. 한편 [정리 2](#thm2){: data-lid="upbp3" }의 reducible fiber에서 multiplicity가 $1$인 component는, type이 $\mathrm{I}_n$이면 다른 component들과 두 점에서, 그렇지 않으면 한 점에서 만난다. $\widetilde{D}_n$과 $\widetilde{E}_n$에서 multiplicity가 $1$인 vertex는 모두 끝 vertex이기 때문이다. 그러므로 $F_p$의 type이 $n\geq2$인 $\mathrm{I}_n$인 것은 $w$가 $W_p$의 node인 것과 동치이고, 이는 $\alpha=\beta=0$인 것과 같다. 

**$\alpha=\beta=0$.** $n=\ord_p(\Delta)\geq1$이라 하자. $x^3+a(p)x+b(p)$는 이중근 $r\neq0$과 multiplicity가 $1$인 근 $-2r$을 가지므로, Hensel의 보조정리에 의하여 $\mathbb{K}[[t]]$에서

$$x^3+ax+b=(x-r_1(t))\bigl((x-\gamma(t))^2-\epsilon(t)\bigr),\qquad r_1(0)=-2r,\quad\gamma(0)=r,\quad\epsilon(0)=0$$

으로 분해된다. 이 cubic의 discriminant는 $-\Delta$이고 $4\epsilon((r_1-\gamma)^2-\epsilon)^2$이므로 $\ord\epsilon=n$이다. $x-r_1(t)$는 $(x,y,t)=(r,0,0)$에서 unit이므로 $W$는 이 점에서 [보조정리 7](#lem7){: data-lid="rfbl6" }의 첫째 방정식으로 주어진다. $n=1$이면 $W$는 smooth이고 $F_p=W_p$는 $\mathrm{I}_1$이다. $n\geq2$이면 $F_p$의 component는 $1+(n-1)$개이므로 $F_p$는 $\mathrm{I}_n$이다. 

**$\alpha\geq1$, $\beta=1$.** $W$는 smooth이고 $F_p=W_p$는 cusp을 갖는 $\mathrm{II}$이다. 이하에서는 $\alpha\geq1$이고 $\beta\geq2$이므로 $W$는 원점에서 singular하고, type은 $\mathrm{I}_n$이 아니다. 

**$\alpha=1$, $\beta\geq2$.** $x^3+ax+b$의 $(x,t)$에 대한 leading form은 $t$와, 이와 비례하지 않는 일차식의 곱이다. 이러한 멱급수는 적당한 좌표에서 $s^2$의 계수가 $0$이 아닌 이차식 $x^2-c(0)s^2$을 leading form으로 가지므로, Weierstrass preparation theorem에 의하여 unit과 $(x-\gamma(s))^2-c(s)s^2$의 곱이다. 따라서 [보조정리 7](#lem7){: data-lid="mt8y4" }의 첫째 방정식에서 $n=2$인 경우이고, $F_p$의 component는 둘이므로 type은 $\mathrm{III}$이다. 

**$\alpha\geq2$, $\beta=2$.** $w=(ax+b)/t^2$은 unit이고 방정식은 $(y-t\sqrt{w})(y+t\sqrt{w})=x^3$이다. $y-t\sqrt{w}$, $y+t\sqrt{w}$, $x$는 좌표를 이루므로 [보조정리 7](#lem7){: data-lid="wo0pu" }의 첫째 방정식에서 $n=3$인 경우이고, $F_p$의 component는 셋이므로 type은 $\mathrm{IV}$이다. 

**$\alpha\geq2$, $\beta\geq3$.** $P(x,t)=x^3+(a/t^2)x+b/t^3$이라 하자. $W$의 원점에서의 blowup $W_1$은 두 chart로 덮인다. 

- $(x,y)$를 $(xt,yt)$로 바꾼 chart의 방정식은 $y^2=tP(x,t)$이다. 
- $y=y_1x$, $t=t_1x$인 chart의 방정식은 $y_1^2=x\bigl(1+(a/t^2)t_1^2+(b/t^3)t_1^3\bigr)$이다. 이 가운데 첫째 chart에 속하지 않는 exceptional curve의 점은 원점뿐이고, 여기에서 $W_1$은 smooth이다. 

$x=x_1y$, $t=t_1y$인 chart의 방정식은 $1=x_1^3y+(a/t^2)t_1^2x_1y+(b/t^3)t_1^3y$이므로 exceptional curve의 점을 갖지 않는다. Exceptional curve $G$는 첫째 chart에서 $\{y=t=0\}$인 하나의 $\mathbb{P}^1$이고, $W_1$의 singular point는 $P(x,0)$의 근에 해당하는 $G$의 점이다. $W_p$의 proper transform은 둘째 chart에서 $\{t_1=0,y_1^2=x\}$이므로 그 원점에서만 $G$와 만난다. 따라서 $X$에서 $\Theta_0$은 $G$와만 만나고, $\Theta_0$과 $G$를 제외한 component들은 $P(x,0)$의 근들 위에 놓인다. $P(x,0)$의 각 근 위에 놓인 component들의 합집합은 connected이다. 이는 $X\rightarrow W_1$이 normal surface로의 birational morphism이기 때문이다. 한편 type이 $\mathrm{I}_n$이 아니므로, component의 개수가 $5$ 이상이면 $F_p$의 type은 component의 개수와 다음의 사실로 결정된다. $n\geq1$인 $\mathrm{I}_n^\ast$에서 multiplicity가 $1$인 vertex와 그 이웃을 제거하면 connected가 아닌 그래프가 남고, $\mathrm{IV}^\ast,\mathrm{III}^\ast,\mathrm{II}^\ast$에서는 connected인 그래프가 남는다. $P(x,0)$의 세 근의 합은 $0$이므로, 근의 배치에는 다음의 세 경우가 있다. 

- **서로 다른 세 근.** $P$를 $x$에 대한 cubic으로 볼 때의 discriminant는 $-\Delta/t^6$이므로 이 경우는 $\ord_p(\Delta)=6$인 것과 같다. 각 근에서 $t$와 $P$는 좌표를 이루므로 방정식 $y^2=tP$는 [보조정리 7](#lem7){: data-lid="3az3w" }의 첫째 방정식에서 $n=2$인 경우이다. 따라서 component는 $2+3=5$개이고 type은 $\mathrm{I}_0^\ast$이다. 
- **이중근 하나와 다른 근 하나.** 이 때 세 근은 $r,r,-2r$이고 $r\neq0$이므로 $\alpha=2$, $\beta=3$이다. $n=\ord_p(\Delta)-6\geq1$이라 하자. $\alpha=\beta=0$인 경우와 같은 계산에 의하여, 이중근에서 방정식은 $y^2=t\bigl((x-\gamma)^2-\epsilon\bigr)$에 unit을 곱한 꼴이고 $\ord\epsilon=n$이다. 이는 [보조정리 7](#lem7){: data-lid="69cet" }의 둘째 방정식이므로 curve는 $n+2$개이고, 근 $-2r$에서는 하나이다. 따라서 component는 $2+(n+2)+1=n+5$개이고, 두 근 위에 놓인 component들은 만나지 않으므로 type은 $\mathrm{I}_n^\ast$이다. 
- **삼중근.** 세 근은 모두 $0$이고, 이는 $\alpha\geq3$, $\beta\geq4$인 것과 같다. $\Theta_0$과 $G$를 제외한 component들은 한 점 위에 놓이므로 그 합집합은 connected이고, $X$의 type은 component의 개수로 결정된다. $y^2=tP$의 원점 위에 놓이는 curve의 개수가 $5,6,7$임을 보이면 된다. 

**$\alpha\geq3$, $\beta=4$.** $a=t^3a'$, $b=t^4b'$이라 하면 $w=a'x+b'$은 unit이고

$$tP=tx^3+t^2w=w\Bigl(t+\frac{x^3}{2w}\Bigr)^2-\frac{x^6}{4w}$$

이다. $t+x^3/2w$를 새로운 좌표로 택하면 $y^2=tP$는 [보조정리 7](#lem7){: data-lid="4xoiq" }의 첫째 방정식에서 $s=x$, $n=6$인 경우이므로 curve는 $5$개이고, type은 $\mathrm{IV}^\ast$이다. 

**$\alpha=3$, $\beta\geq5$.** $a=t^3a'$, $b=t^5b'$이라 하면 $a'(0)\neq0$이고 $P=x^3+t(a'x+b't)$이다. $P$의 leading form $t(a'(0)x+b'(0)t)$는 비례하지 않는 두 일차식의 곱이므로, 앞에서와 같이 $P=h_1h_2$이고 $h_1$과 $h_2$의 leading form은 각각 $t$와 $a'(0)x+b'(0)t$이다. $h_2$와 $t$를 좌표로 택하고 $s=h_2$로 적자. $P(x,0)=x^3$이고 $h_2(x,0)$의 order는 $1$이므로 $h_1(x,0)$의 order는 $2$이고, 따라서 $h_1$은 unit과 $t-g(s)$, $\ord g=2$의 곱이다. 그럼

$$tP=(\text{unit})\cdot s\cdot t(t-g(s))=(\text{unit})\cdot s\Bigl(\Bigl(t-\frac{g(s)}{2}\Bigr)^2-\frac{g(s)^2}{4}\Bigr)$$

이고, 이는 [보조정리 7](#lem7){: data-lid="5ceir" }의 둘째 방정식에서 $n=4$인 경우이다. Curve는 $6$개이므로 type은 $\mathrm{III}^\ast$이다. 

**$\alpha\geq4$, $\beta=5$.** $a=t^4a'$, $b=t^5b'$이라 하면 $b'(0)\neq0$이고 방정식은 $y^2=t(x^3+t^2a'x+t^2b')$이다. 이를 원점에서 blowup하자. $x=x_1t$, $y=y_1t$인 chart의 방정식은 $y_1^2=t^2x_1^3+t^2a'x_1+tb'$이고, $t=0$에서 $t$에 대한 partial derivative가 $b'(0)\neq0$이므로 smooth이다. $x=x_1y$, $t=t_1y$인 chart의 방정식에서 우변의 각 항은 $y$로 나누어떨어지므로 이 chart는 exceptional curve의 점을 갖지 않는다. $y=y_1x$, $t=t_1x$인 chart의 방정식은

$$y_1^2=t_1x\bigl(x(1+t_1^2a')+t_1^2b'\bigr)$$

이다. Exceptional curve는 $\{x=y_1=0\}$ 하나이고, 첫째 chart에 속하지 않는 점은 원점뿐이다. $x(1+t_1^2a')+t_1^2b'$은 unit과 $x-g(t_1)$, $\ord g=2$의 곱이므로, 원점에서 방정식은 바로 앞의 경우와 같이 [보조정리 7](#lem7){: data-lid="8kd7y" }의 둘째 방정식에서 $s=t_1$, $n=4$인 경우이다. 따라서 curve는 $1+6=7$개이고 type은 $\mathrm{II}^\ast$이다. 
:::

$X\rightarrow W$가 contract하는 것은 $\sigma$와 만나지 않는 fiber의 component들이다. 거꾸로 section을 갖는 모든 relatively minimal elliptic fibration은 이렇게 얻어진다. 

::: 명제 10
$\operatorname{char}\mathbb{K}\neq2,3$이라 하고, $\varphi:X\rightarrow B$를 section $\sigma$를 갖는 relatively minimal elliptic fibration이라 하자. 그럼 minimal Weierstrass model $W$가 존재하여, $X$는 $\sigma$를 $[0:1:0]$으로 보내는 $B$ 위의 isomorphism에 의하여 [정리 9](#thm9){: data-lid="7hj9y" }의 surface와 같다. 이를 정의하는 $(\mathcal{L},a_4,a_6)$은 isomorphism을 무시하면 유일하고 $\mathcal{L}\cong\varphi_\ast\omega_{X/B}$이다. $\operatorname{char}\mathbb{K}=0$이면 $\deg\mathcal{L}=\rchi(\mathcal{O}_X)$이다. 
:::
::: 증명
$X$의 generic fiber $X_\eta$는 $\mathbb{K}(B)$-rational point를 갖는 genus $1$의 smooth curve이다. [\[곡선의 모듈라이\] §타원곡선의 moduli stack, ⁋명제 1](/ko/math/moduli_of_curves/elliptic_curves#prop1){: data-lid="ljqh3" }을 $T=\Spec\mathbb{K}(B)$에 적용하면, $X_\eta$는 $a,b\in\mathbb{K}(B)$에 대하여 $\y^2=\x^3+a\x+b$로 주어지고, 이 rational point는 $[0:1:0]$이다. $(a,b)$는 $u\in\mathbb{K}(B)^\times$에 대하여 $(u^4a,u^6b)$로 바꾸는 것을 제외하면 유일하다. $p\in B$에 대하여

$$\ord_p(a)+4e_p\geq0,\qquad\ord_p(b)+6e_p\geq0$$

인 가장 작은 정수를 $e_p$라 하자. $a$와 $b$가 모두 $0$이지는 않으므로 이는 존재하고, 유한개의 $p$를 제외하면 $0$이다. $\mathcal{L}=\mathcal{O}_B(\sum_pe_pp)$라 하면 $a$와 $b$는 각각 $\mathcal{L}^{\otimes4}$와 $\mathcal{L}^{\otimes6}$의 section $a_4,a_6$이고, $\ord_p(a_4)\geq4$와 $\ord_p(a_6)\geq6$이 동시에 성립하면 $e_p-1$도 위의 부등식을 만족하므로 이들이 정의하는 Weierstrass model은 minimal이다. 이로부터 [정리 9](#thm9){: data-lid="tdun0" }와 같이 얻은 $X'$의 generic fiber는 $X_\eta$이므로 $B$ 위의 birational map $X\dashrightarrow X'$이 존재하고, [§곡선 위의 fibration, ⁋정리 21](/ko/math/algebraic_surfaces/fibrations#thm21){: data-lid="j9xnt" }에 의하여 이는 isomorphism이다. 

$\omega_{X/B}\cong\varphi^\ast\mathcal{L}$이고 $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$이므로 $\varphi_\ast\omega_{X/B}\cong\mathcal{L}$이다. $\mathcal{L}$을 정의하는 $e_p$는 $(a,b)$로부터 결정되고 $(a,b)$를 $(u^4a,u^6b)$로 바꾸는 것은 $\mathcal{L}$을 $\operatorname{div}(u)$만큼 바꾸는 것이므로 $(\mathcal{L},a_4,a_6)$은 유일하다. 마지막 주장은 [§곡선 위의 fibration, ⁋명제 14](/ko/math/algebraic_surfaces/fibrations#prop14){: data-lid="7vjmd" }에서 $g=1$로 둔 것이다. 
:::

$\mathbb{K}=\mathbb{C}$일 때 표의 $\ord_p(\Delta)$는 식 (1)의 $e(F_p)$와 모든 행에서 같다. 따라서 이 경우에 식 (2)는 $\Delta$가 degree $12\deg\mathcal{L}$인 line bundle $\mathcal{L}^{\otimes12}$의 section이라는 것에서 다시 얻어진다. 또 $j=1728\cdot4a_4^3/\Delta$는 $B$에서 $\mathbb{P}^1$로의 morphism을 정의하고, 표에 의하여 $\mathrm{I}_n$과 $\mathrm{I}_n^\ast$ ($n\geq1$)에서 order $n$인 pole을 가지며 나머지 type에서는 유한한 값을 갖는다. 

::: 예시 11
$\operatorname{char}\mathbb{K}=0$, $B=\mathbb{P}^1$, $\mathcal{L}=\mathcal{O}(1)$이라 하고 homogeneous coordinate를 $[t:s]$로 적자. 그럼 $\rchi(\mathcal{O}_X)=1$이고, $a_4$와 $a_6$은 $s,t$에 대한 degree $4$와 $6$의 homogeneous polynomial이며 $\Delta$의 degree는 $12$이다. 

1. $a_4=0$, $a_6=t^ks^{6-k}$이면 $\Delta=27t^{2k}s^{12-2k}$이므로 singular fiber는 $t=0$과 $s=0$에만 있다. $k=1,2,3$일 때 두 fiber의 type은 각각 $(\mathrm{II},\mathrm{II}^\ast)$, $(\mathrm{IV},\mathrm{IV}^\ast)$, $(\mathrm{I}_0^\ast,\mathrm{I}_0^\ast)$이다. $a_4=t^ks^{4-k}$, $a_6=0$이고 $k=1$이면 $(\mathrm{III},\mathrm{III}^\ast)$이다. $e$의 합은 차례로 $2+10$, $4+8$, $6+6$, $3+9$이다. 

2. $1\leq n\leq6$에 대하여 $a_4=-3s^4$, $a_6=2s^6+t^ns^{6-n}$이라 하면

    $$\Delta=-108s^{12}+27(2s^6+t^ns^{6-n})^2=27t^ns^{12-2n}(4s^n+t^n)$$

    이다. $t=0$에서 $a_4a_6\neq0$이므로 이 점의 fiber는 $\mathrm{I}_n$이고, $4s^n+t^n=0$인 $n$개의 점의 fiber는 $\mathrm{I}_1$이다. $s=0$에서는 $\ord(a_4)=4$, $\ord(a_6)=6-n$이므로, 이 점의 fiber의 type은 $n=1,2,3,4,5,6$일 때 차례로 $\mathrm{II}^\ast,\mathrm{IV}^\ast,\mathrm{I}_0^\ast,\mathrm{IV},\mathrm{II},\mathrm{I}_0$이다. $e$의 합은 $n+n+(12-2n)=12$이다. 
:::

임의의 $n$에 대하여 $\y^2=\x^3-3\x+2+t^n$은 $t=0$에서 type $\mathrm{I}_n$의 fiber를 갖고, 이를 twist한 $\y^2=\x^3-3t^2\x+t^3(2+t^n)$은 type $\mathrm{I}_n^\ast$의 fiber를 갖는다. 따라서 [정리 2](#thm2){: data-lid="ngfv4" }의 모든 type은 실제로 나타난다. 

$\mathbb{P}^2$ 위의 cubic들의 pencil의 base point를 해소하여 얻는 surface에서는 Weierstrass equation을 구하지 않고 pencil의 원소들로부터 singular fiber를 직접 읽을 수 있다. 

::: 예시 12
$\mathbb{K}=\mathbb{C}$라 하고, $\lambda=[\lambda_0:\lambda_1]\in\mathbb{P}^1$에 대하여 cubic

$$C_\lambda:\quad\lambda_0(\x+\y)(\y+\z)(\z+\x)+\lambda_1\x\y\z=0$$

들의 pencil을 생각하자. $[0:0:1]$의 근방에서 $\z=1$로 두면 $\lambda_0\neq0$인 원소의 일차항은 $\lambda_0(\x+\y)$이므로, 이들은 이 점에서 smooth이고 직선 $\x+\y=0$에 접한다. 한편 $\x\y\z=0$은 이 점에서 node를 갖고 $\x+\y=0$은 그 두 tangent line이 아니므로, 두 curve의 intersection multiplicity는 $2$이다. 다른 두 coordinate point에서도 마찬가지이고, 나머지 base point는 $[0:1:-1]$, $[1:0:-1]$, $[1:-1:0]$에서 multiplicity가 $1$이다. 합은 $3\cdot2+3=9$이다. 

각 coordinate point에서 일반적인 원소의 proper transform을 따라 두 번, 나머지 세 점에서 한 번씩 blowup하면 surface $X$와 fibration $\varphi:X\rightarrow\mathbb{P}^1$을 얻는다. $K_X$는 $\mathbb{P}^2$의 canonical divisor의 pullback에 아홉 exceptional curve의 total transform을 더한 것이므로 $K_X\sim-F$이다. 따라서 $K_X^2=0$이고 [§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="nc79w" }에 의하여 $\varphi$는 relatively minimal이다. $e(X)=3+9=12$이다. 

1. $\lambda=[0:1]$. Coordinate point에서의 첫째 exceptional curve는 둘째 blowup 뒤에 $(-2)$-curve가 된다. $\x\y\z=0$의 이 점에서의 multiplicity는 $2$이고 일반적인 원소의 multiplicity는 $1$이므로, 이 curve는 $\lambda=[0:1]$의 fiber에 multiplicity $1$로 나타난다. 따라서 이 fiber는 세 직선과 세 $(-2)$-curve가 이루는 cycle이고 type은 $\mathrm{I}_6$이다. 
2. $\lambda=[1:0]$. 세 직선 $\x+\y=0$, $\y+\z=0$, $\z+\x=0$은 한 점에서 만나지 않고, 두 직선의 교점 $[1:1:-1]$, $[1:-1:1]$, $[-1:1:1]$은 base point가 아니다. 따라서 type은 $\mathrm{I}_3$이다. 
3. $\lambda=[1:1]$. 항등식

    $$(\x+\y)(\y+\z)(\z+\x)+\x\y\z=(\x+\y+\z)(\x\y+\y\z+\z\x)$$

    에 의하여 이 원소는 직선과 conic의 합집합이고, 이들은 $1$의 primitive cube root $\omega$에 대하여 $[1:\omega:\omega^2]$과 $[1:\omega^2:\omega]$의 두 점에서 만난다. 따라서 type은 $\mathrm{I}_2$이다. 
4. $\lambda=[1:-8]$. $C_\lambda$는 $[1:1:1]$에서 singular하다. $\z=1$로 두고 이 점에서의 이차항을 계산하면 $2u^2-2uv+2v^2$이고 이는 nondegenerate이므로, 이 점은 node이다. 

$e$의 합이 $12$이고 $6+3+2=11$이므로, 넷째 fiber의 type은 $\mathrm{I}_1$이고 다른 singular fiber는 없다. 또 $\rho(X)=1+9=10$은 $2+(6-1)+(3-1)+(2-1)=10$과 같으므로, 이 $X$에서는 [§곡선 위의 fibration, ⁋따름정리 7](/ko/math/algebraic_surfaces/fibrations#cor7){: data-lid="tlpd0" }의 부등식이 등호가 된다. 
:::

## Monodromy

이 절에서 $\mathbb{K}=\mathbb{C}$이다. $\varphi:X\rightarrow B$를 relatively minimal elliptic fibration, $p\in B$라 하고, $p$를 중심으로 하는 작은 disk $U$를 택하여 $U^\ast=U\setminus\{p\}$ 위의 모든 fiber가 smooth라 하자. $t$를 $U$의 좌표라 하고 $U$ 위의 점과 $t$의 값을 같은 것으로 본다. $t_0\in U^\ast$에서 시작하여 $p$를 반시계방향으로 한 바퀴 도는 loop를 따라 fiber들을 이어 가면 diffeomorphism $h:F_{t_0}\rightarrow F_{t_0}$의 isotopy class를 얻는다. 그 방향의 규약은 [\[곡선의 모듈라이\] §Mapping class group, §§Node 둘레의 monodromy](/ko/math/moduli_of_curves/mapping_class_groups#node-둘레의-monodromy){: data-lid="kpdvk" }와 같다. $H_1(F_{t_0};\mathbb{Z})$의 basis $a_1,a_2$를 $a_1\cdot a_2=1$이도록 택하고

$$\bigl(h_\ast(a_1),h_\ast(a_2)\bigr)=(a_1,a_2)M_p$$

라 하면 $h$는 intersection number를 보존하므로 $M_p\in\SL_2(\mathbb{Z})$이고, basis와 $t_0$의 선택을 바꾸면 $M_p$는 $\SL_2(\mathbb{Z})$에서 conjugate한 행렬로 바뀐다. $F_{t_0}=\mathbb{C}/(\mathbb{Z}\omega_1+\mathbb{Z}\omega_2)$에서 $\omega_1,\omega_2$로의 선분의 class를 $a_1,a_2$라 하면 $a_1\cdot a_2=1$인 것은 $\operatorname{Im}(\omega_2/\omega_1)>0$인 것과 같다. 

$M_p$를 계산할 때 $m=1$인 fiber의 근방에서는 section이 있다고 가정해도 좋다. 

::: 보조정리 13
$\varphi:X\rightarrow B$를 relatively minimal elliptic fibration이라 하고, $F_p$의 multiplicity가 $1$이라 하자. 그럼 smooth projective connected curve $B'$과 finite morphism $\psi:B'\rightarrow B$, $\psi$가 étale인 점 $p'\in\psi^{-1}(p)$, 그리고 section을 갖는 relatively minimal elliptic fibration $\varphi':X'\rightarrow B'$이 존재하여, $p$와 $p'$의 충분히 작은 analytic neighborhood 위에서 $\varphi$와 $\varphi'$은 isomorphic하다. 
:::
::: 증명
[정리 2](#thm2){: data-lid="2tvwm" }에 의하여 어느 type에나 $n_i=1$인 component $C_i$가 있다. $x\in C_i$를 $F_p$가 smooth인 점이라 하고, $X$를 projective space에 embed하자. $x$를 지나고 $X$의 $x$에서의 tangent plane과 한 직선에서 만나며 그 직선이 $T_xC_i$가 아닌 hyperplane을 택하면, 그 hyperplane section은 $x$에서 smooth이고 $C_i$와 transversal하게 만난다. $x$를 지나는 그 유일한 irreducible component를 $\Gamma$, $B'$을 $\Gamma$의 normalization, $p'\in B'$을 $x$ 위의 점, $\psi:B'\rightarrow\Gamma\rightarrow B$라 하자. $F_p$는 $x$에서 $\Gamma$와 transversal하게 만나므로 $\varphi\vert_\Gamma$는 $x$에서 étale이고, 특히 상수가 아니다. 

$\gamma:B'\rightarrow\Gamma\hookrightarrow X$를 normalization과 inclusion의 합성이라 하면 $X\times_BB'$은 $B'$ 위에서 section $b'\mapsto(\gamma(b'),b')$을 갖고, 그 generic fiber는 smooth이고 geometrically irreducible이다. 이를 desingularize한 뒤 [§곡선 위의 fibration, ⁋정리 21](/ko/math/algebraic_surfaces/fibrations#thm21){: data-lid="i0ayg" }에 의하여 얻는 relatively minimal model을 $X'$이라 하자. $p'$의 근방에서 $\psi$는 étale이므로 $X\times_BB'$은 이미 smooth이고 $X$와 local하게 isomorphic하며, 그 fiber는 $(-1)$-curve를 포함하지 않는다. 따라서 $X'$은 $p'$의 근방에서 $X\times_BB'$과 같다. 
:::

::: 정리 14
$\varphi:X\rightarrow B$를 $\mathbb{C}$ 위의 relatively minimal elliptic fibration이라 하고, $F_p=mD$라 하자. $M_p$의 $\SL_2(\mathbb{Z})$에서의 conjugacy class는 $D$의 type에 의하여 다음과 같이 결정되고 $m$에 의존하지 않는다. 

| type | $e(F_p)$ | $M_p$ | type | $e(F_p)$ | $M_p$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $\mathrm{I}_n$ ($n\geq0$) | $n$ | $\begin{pmatrix}1&n\\0&1\end{pmatrix}$ | $\mathrm{I}_n^\ast$ ($n\geq0$) | $n+6$ | $\begin{pmatrix}-1&-n\\0&-1\end{pmatrix}$ |
| $\mathrm{II}$ | $2$ | $\begin{pmatrix}1&1\\-1&0\end{pmatrix}$ | $\mathrm{II}^\ast$ | $10$ | $\begin{pmatrix}0&-1\\1&1\end{pmatrix}$ |
| $\mathrm{III}$ | $3$ | $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ | $\mathrm{III}^\ast$ | $9$ | $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ |
| $\mathrm{IV}$ | $4$ | $\begin{pmatrix}0&1\\-1&-1\end{pmatrix}$ | $\mathrm{IV}^\ast$ | $8$ | $\begin{pmatrix}-1&-1\\1&0\end{pmatrix}$ |
:::
::: 증명
$e(F_p)$는 식 (1)이다. 

**$m=1$인 $\mathrm{I}_n$.** $n=0$이면 $\varphi$는 $U$ 위에서 smooth이므로 $M_p=1$이다. $n\geq1$이면 $F_p$는 $n$개의 node를 갖는 reduced curve이다. 그 vanishing cycle들을 $\delta_1,\ldots,\delta_n\subset F_{t_0}$이라 하면, [\[곡선의 모듈라이\] §Mapping class group, ⁋정리 18](/ko/math/moduli_of_curves/mapping_class_groups#thm18){: data-lid="t05xz" }을 각 node에 적용하여 $h=T_{\delta_1}^{-1}\cdots T_{\delta_n}^{-1}$을 얻는다. $F_{t_0}$에서 이들을 제거한 것은 $F_p$에서 node들을 제거한 것과 diffeomorphic하고, 이는 $\mathbb{P}^1$에서 두 점을 뺀 것 $n$개의 disjoint union이다. 따라서 $\delta_i$들은 $F_{t_0}$을 $n$개의 annulus로 나누고 모두 서로 isotopic하며, $F_{t_0}\setminus\delta_1$은 connected이다. $a_1=[\delta_1]$로 두고 $a_1\cdot a_2=1$인 $a_2$를 택하면 $h_\ast(z)=z+n(a_1\cdot z)a_1$이므로 $h_\ast(a_1)=a_1$, $h_\ast(a_2)=a_2+na_1$이다. 

**$m\geq2$.** [명제 3](#prop3){: data-lid="sergx" }에 의하여 $D$의 type은 $\mathrm{I}_n$이다. $U$를 줄이면 $X_U=\varphi^{-1}(U)$에서 restriction $H^1(X_U,\mathbb{Q})\rightarrow H^1(D,\mathbb{Q})$는 isomorphism이다. (이는 [§곡선 위의 fibration, ⁋정리 15](/ko/math/algebraic_surfaces/fibrations#thm15){: data-lid="u7b76" }의 증명에서 보였다.) 먼저 $H_1(F_{t_0};\mathbb{Q})\rightarrow H_1(X_U;\mathbb{Q})$가 전사임을 보이자. $F_p$는 real codimension이 $2$이므로 $\pi_1(X_U\setminus F_p)\rightarrow\pi_1(X_U)$는 전사이고, $X_U\setminus F_p\rightarrow U^\ast$는 fiber bundle이므로 $\pi_1(X_U\setminus F_p)$는 $\pi_1(F_{t_0})$의 image와 $U^\ast$의 loop의 lift $\gamma$로 생성된다. 어떤 component의 한 점 둘레를 도는 작은 loop는 $U^\ast$에서 $m n_i$바퀴 돌고 $X_U$에서는 자명하므로, $\gamma$의 $H_1(X_U;\mathbb{Q})$에서의 class의 $mn_i$배는 $H_1(F_{t_0};\mathbb{Q})$의 image에 속한다. 이로부터 전사임을 얻는다. $z$와 $h_\ast(z)$는 $X_U$에서 homologous하므로, $H_1(F_{t_0};\mathbb{Q})$를 $h_\ast(z)-z$들이 생성하는 subspace로 나눈 것의 차원은 $b_1(D)$ 이상이다. 

$n=0$이면 $b_1(D)=2$이므로 $M_p=1$이다. $n\geq1$이면 $b_1(D)=1$이므로 $h_\ast$는 eigenvalue $1$을 갖고, $\det M_p=1$이므로 $M_p$는 어떤 $k\in\mathbb{Z}$에 대하여 $\begin{pmatrix}1&k\\0&1\end{pmatrix}$와 conjugate하다. $k=n$임을 보이자. $\mathcal{O}_{X_U}(D)$의 canonical section을 $s_D$라 하고, isomorphism $\mathcal{O}_{X_U}(mD)=\mathcal{O}_{X_U}(F_p)\cong\mathcal{O}_{X_U}$를 $s_D^m$이 $\varphi^\ast t$로 가도록 택하자. 이 isomorphism에 의하여 $m$제곱이 $1$이 되는 $\mathcal{O}_{X_U}(D)$의 원소들의 집합을 $Y$라 하면, $Y\rightarrow X_U$는 degree $m$인 cyclic étale cover이다. $v$를 $Y$ 위의 tautological section이라 하면 $\hat{t}=s_D/v$는 $\hat{t}^m=t$를 만족하는 holomorphic function이고, 그 divisor는 $D$의 pullback $\widehat{D}$이다. $\mathcal{O}_X(D)\vert_D$의 order가 $m$이므로 ([§곡선 위의 fibration, ⁋정리 11](/ko/math/algebraic_surfaces/fibrations#thm11){: data-lid="jf4z1" }) $\widehat{D}$는 $D$의 connected étale cover이고, 따라서 $mn$개의 node를 갖고 component들이 하나의 cycle을 이루는 reduced curve이다. $t\neq0$인 점 위에서 $v$는 $\hat{t}$의 값으로 결정되므로 $\hat{t}:Y\rightarrow\widehat{U}$의 $\hat{t}\neq0$ 위의 fiber는 $F_{\hat{t}^m}$과 isomorphic하고, $\hat{t}$가 $0$을 한 바퀴 돌 때 $t$는 $m$바퀴 돈다. 그러므로 $\hat{t}$의 monodromy는 $h^m$이다. 앞의 논증을 $\hat{t}$에 적용하면 $M_p^m$은 $\begin{pmatrix}1&mn\\0&1\end{pmatrix}$과 conjugate하다. $\begin{pmatrix}1&k\\0&1\end{pmatrix}$들은 서로 다른 $k$에 대하여 conjugate하지 않으므로 $mk=mn$이고 $k=n$이다. 

**나머지 type.** [명제 3](#prop3){: data-lid="hc2pr" }에 의하여 $m=1$이고, [보조정리 13](#lem13){: data-lid="1con7" }과 [명제 10](#prop10){: data-lid="mpl51" }에 의하여 $U$ 위의 $\varphi$는 [정리 9](#thm9){: data-lid="gvdww" }의 방정식 $y^2=x^3+ax+b$로 주어진다고 할 수 있다. 

$\mathrm{I}_n^\ast$이면 $a=t^2a'$, $b=t^3b'$으로 적을 수 있고, $\Delta'=4a'^3+27b'^2$은 $\ord(\Delta')=n$을 만족하며 $n\geq1$이면 $a'(0)b'(0)\neq0$이다. 따라서 $E_t:y'^2=x'^3+a'x'+b'$은 $t=0$에서 type $\mathrm{I}_n$의 fiber를 갖는 family이고, 앞에서 보인 것에 의하여 그 monodromy $h'$은 $\begin{pmatrix}1&n\\0&1\end{pmatrix}$로 주어진다. $t=t_0e^{i\theta}$를 따라 $t^{3/2}$의 branch를 연속적으로 택하면 $(x',y')\mapsto(tx',t^{3/2}y')$은 $E_t$에서 $F_t$로의 isomorphism이고, $\theta=2\pi$에서 $t^{3/2}$의 부호가 바뀐다. $(x,y)\mapsto(x,-y)$는 $H_1$에서 $-1$이므로 $h_\ast=-h'_\ast$이다. 

나머지 여섯 type에서는 $\Delta$의 leading term을 $a$와 $b$ 가운데 하나만이 결정한다. $k=\ord(b)$가 $1,2,4,5$인 $\mathrm{II},\mathrm{IV},\mathrm{IV}^\ast,\mathrm{II}^\ast$에서는 $3\ord(a)>2k$이다. $b$의 leading term을 $\beta_0t^k$이라 하고, $\tau\in[0,1]$에 대하여 $a_\tau=(1-\tau)a$, $b_\tau=(1-\tau)b+\tau\beta_0t^k$이라 하자. $4a_\tau^3+27b_\tau^2=t^{2k}(27\beta_0^2+O(t))$이고 $O(t)$는 $\tau$에 대하여 uniform하므로, $U$를 줄이면 모든 $\tau$와 $t\in U^\ast$에 대하여 $y^2=x^3+a_\tau x+b_\tau$는 smooth이다. 따라서 $\tau=0$과 $\tau=1$의 monodromy는 conjugate하고, $y^2=x^3+\beta_0t^k$의 monodromy를 계산하면 된다. $t=t_0e^{i\theta}$에 대하여

$$F_{t_0}\rightarrow F_t;\qquad(x,y)\mapsto(e^{ik\theta/3}x,e^{ik\theta/2}y)$$

는 $\theta$에 연속적으로 의존하고 $\theta=0$에서 identity인 isomorphism이므로 $h(x,y)=(e^{2\pi ik/3}x,e^{\pi ik}y)$이다. 따라서 $h^\ast(\dd{x}/y)=e^{2\pi ik/3-\pi ik}\dd{x}/y=\zeta^{-k}\dd{x}/y$, $\zeta=e^{\pi i/3}$이다. $\dd{x}/y$의 적분으로 $F_{t_0}$을 $\mathbb{C}/\Lambda$로 나타내면 $h$는 $\zeta^{-k}$을 곱하는 map이다. $k=1$일 때를 생각하면 $\zeta\Lambda=\Lambda$이므로 상수배를 제외하면 $\Lambda=\mathbb{Z}+\mathbb{Z}\zeta$이고, $(a_1,a_2)=(1,\zeta)$로 두면 $\zeta^{-1}\cdot1=1-\zeta$, $\zeta^{-1}\cdot\zeta=1$이므로

$$\zeta^{-1}\text{의 행렬}=\begin{pmatrix}1&1\\-1&0\end{pmatrix}$$

이다. 이것이 $\mathrm{II}$이고, 그 $2,4,5$제곱을 계산하면 $\mathrm{IV},\mathrm{IV}^\ast,\mathrm{II}^\ast$의 행렬을 얻는다. 

$k=\ord(a)$가 $1,3$인 $\mathrm{III}$과 $\mathrm{III}^\ast$에서는 $2\ord(b)>3k$이므로 같은 방법으로 $y^2=x^3+\alpha_0t^kx$로 바꿀 수 있다. 이 때 $F_{t_0}\rightarrow F_t$는 $(x,y)\mapsto(e^{ik\theta/2}x,e^{3ik\theta/4}y)$이고, $h$는 $\dd{x}/y$에 $e^{\pi ik-3\pi ik/2}=i^{-k}$을 곱한다. 앞에서와 같이 $\Lambda=\mathbb{Z}+\mathbb{Z}i$이고, $(a_1,a_2)=(1,i)$로 두면 $i^{-1}\cdot1=-i$, $i^{-1}\cdot i=1$이므로 $\mathrm{III}$의 행렬을 얻는다. $\mathrm{III}^\ast$의 행렬은 그 세제곱이다. 
:::

$\mathrm{II}$, $\mathrm{III}$, $\mathrm{IV}$의 행렬은 각각 order가 $6,4,3$이고, $\mathrm{II}^\ast$, $\mathrm{III}^\ast$, $\mathrm{IV}^\ast$의 행렬은 이들의 inverse이다. 이 여섯은 $\SL_2(\mathbb{Z})$에서 서로 conjugate하지 않다. Order와 trace로 구별되지 않는 것은 서로 inverse인 두 행렬뿐인데, 이들은 lattice에 각각 $\zeta^{-k}$과 $\zeta^k$, 또는 $i^{-1}$과 $i$를 곱하는 것이어서 $a_1\cdot a_2=1$인 basis에 대한 회전의 방향이 반대이다. 따라서 loop의 방향이나 basis의 orientation에 대한 규약을 하나만 바꾸면 표에서 $\mathrm{II}$와 $\mathrm{II}^\ast$, $\mathrm{III}$과 $\mathrm{III}^\ast$, $\mathrm{IV}$와 $\mathrm{IV}^\ast$의 행렬이 서로 바뀐다. 이로부터 multiplicity가 $1$인 fiber의 type은 $M_p$의 conjugacy class에 의하여 결정된다는 것도 알 수 있다. 

---

**참고문헌**

**[Kod]** K. Kodaira, *On compact analytic surfaces II*, Annals of Mathematics 77 (1963), 563–626.  
**[Tat]** J. Tate, *Algorithm for determining the type of a singular fiber in an elliptic pencil*, in *Modular functions of one variable IV*, Lecture Notes in Mathematics 476, Springer, 1975, 33–52.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Mir]** R. Miranda, *The basic theory of elliptic surfaces*, Dottorato di Ricerca in Matematica, ETS Editrice, Pisa, 1989.
