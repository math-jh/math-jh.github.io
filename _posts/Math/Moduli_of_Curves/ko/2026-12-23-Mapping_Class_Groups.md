---
title: "Mapping class group"
description: "Mapping class group과 Dehn twist를 정의하고 유한 개의 Dehn twist가 이를 생성함을 증명한다. Teichmüller space 위의 action이 properly discontinuous임을 보여 moduli space의 rational cohomology를 group cohomology와 비교하고, node 둘레의 monodromy에 대한 Picard–Lefschetz 공식을 얻는다."
excerpt: "Dehn twist, Teichmüller space 위의 action과 Picard–Lefschetz 공식"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/mapping_class_groups
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 21

published: false
---

Teichmüller space $\operatorname{Teich}_{g,n}$은 marking이 주어진 곡선들의 공간이고, contractible이다. ([§Teichmüller 공간, ⁋정리 13](/ko/math/moduli_of_curves/teichmuller_spaces#thm13){: data-lid="uh1ui" }) 곡선들의 moduli space는 여기에서 marking을 잊어 얻어지므로, 그 위상은 모두 marking을 바꾸는 group이 담고 있다. 이번 글에서는 이 group을 정의하고, 그 generator들을 찾은 뒤, 이것이 moduli space의 cohomology와 node 둘레의 monodromy를 어떻게 결정하는지 살펴본다. 

앞선 글에서와 같이 $\overline{S}$는 genus $g$의 closed connected oriented surface이고, $P=\{s_1,\ldots,s_n\}\subseteq\overline{S}$, $S=\overline{S}\setminus P$이다. 곡선 $C$ 위의 점 $p_1,\ldots,p_n$에 대하여 $D=\sum p_i$로 적는다. Oriented surface 위의 방향이 주어진 두 닫힌 곡선 $a,b$의 algebraic intersection number를 $a\cdot b$로 적고, $a$의 방향과 $b$의 방향이 차례로 surface의 oriented basis를 이루는 교점을 $+1$로 센다. 따라서 $a\cdot b=-b\cdot a$이고, $a$가 동쪽을, $b$가 북쪽을 향하며 한 점에서 만나면 $a\cdot b=1$이다. 

## Mapping class group의 정의

::: 정의 1
$P$의 각 점을 고정하는 $\overline{S}$의 orientation-preserving diffeomorphism들을, $P$를 고정하는 isotopy에 대하여 동일시하여 얻는 group을 *mapping class group*이라 부르고 $\operatorname{Mod}_{g,n}$으로 적는다. 또 boundary를 갖는 compact oriented surface $\Sigma$에 대하여, $\partial\Sigma$의 근방에서 identity인 diffeomorphism들을 $\partial\Sigma$의 근방에서 identity인 isotopy에 대하여 동일시한 group을 $\operatorname{Mod}(\Sigma)$로 적는다. 
:::

$\operatorname{Mod}_g=\operatorname{Mod}_{g,0}$으로 적는다. 우리의 정의는 $P$의 점들을 서로 바꾸는 것을 허용하지 않는다. $\operatorname{Mod}_{g,n}$은 $H_1(\overline{S};\mathbb{Z})\cong\mathbb{Z}^{2g}$ 위에 작용하고 algebraic intersection number를 보존하므로, homomorphism

$$\operatorname{Mod}_{g,n}\rightarrow\Sp_{2g}(\mathbb{Z})$$

을 얻는다. $g=1$이고 $n\leq1$이면 이 homomorphism이 전부이다. 

::: 명제 2
$H_1(\overline{S};\mathbb{Z})$ 위의 action은 isomorphism $\operatorname{Mod}_1\cong\SL_2(\mathbb{Z})$과 $\operatorname{Mod}_{1,1}\cong\SL_2(\mathbb{Z})$를 정의한다. 
:::
::: 증명
$\overline{S}=\mathbb{R}^2/\mathbb{Z}^2$, $s_1=0$이라 하자. $\SL_2(\mathbb{Z})$의 원소는 $0$을 고정하는 $\overline{S}$의 diffeomorphism을 정의하므로 두 homomorphism은 모두 전사이다. $\overline{S}$의 orientation-preserving diffeomorphism $\varphi$가 $H_1(\overline{S};\mathbb{Z})=\pi_1(\overline{S})$ 위에 자명하게 작용한다 하자. $\overline{S}$의 universal cover는 contractible이므로 $\varphi$는 identity와 homotopic하고, [§Teichmüller 공간, ⁋정리 6](/ko/math/moduli_of_curves/teichmuller_spaces#thm6){: data-lid="j5tlv" }의 첫째 결과는 torus에 대해서도 성립하므로 isotopy $\varphi_t$가 존재하여 $\varphi_0=\id$, $\varphi_1=\varphi$이다. 따라서 $\operatorname{Mod}_1\rightarrow\SL_2(\mathbb{Z})$는 단사이다. $\varphi(0)=0$이라면 $\psi_t(x)=\varphi_t(x)-\varphi_t(0)$은 $0$을 고정하는 isotopy이고 $\psi_0=\id$, $\psi_1=\varphi$이므로 $\operatorname{Mod}_{1,1}\rightarrow\SL_2(\mathbb{Z})$도 단사이다. 
:::

## Dehn twist

$[0,1]\times\mathbb{R}/\mathbb{Z}$에 좌표 $(u,v)$와 $\dd{u}\wedge\dd{v}$에 해당하는 orientation을 주고, $0$의 근방에서 $0$이고 $1$의 근방에서 $1$인 monotone increasing smooth function $\chi:[0,1]\rightarrow[0,1]$을 고정하자. 

::: 정의 3
$a$를 $S$ 위의 simple closed curve라 하고, $a$를 $\{1/2\}\times\mathbb{R}/\mathbb{Z}$의 image로 갖는 orientation-preserving embedding $j:[0,1]\times\mathbb{R}/\mathbb{Z}\rightarrow S$를 택하자. $j$의 image 위에서

$$j(u,v)\mapsto j(u,v+\chi(u))$$

이고 그 바깥에서 identity인 diffeomorphism의 class $T_a$를 $a$에 대한 *Dehn twist*라 부른다. 
:::

$j$와 $\chi$의 선택은 $T_a$의 isotopy class를 바꾸지 않는다. 또 $a$의 방향을 뒤집으려면 $(u,v)\mapsto(1-u,-v)$를 $j$에 합성하면 되는데, 이 좌표에서 위의 map은 다시 $v\mapsto v+\bigl(1-\chi(1-u)\bigr)$ 꼴이므로 $T_a$는 $a$의 방향에 의존하지 않는다. $u$가 증가하는 방향을 동쪽, $v$가 증가하는 방향을 북쪽으로 보면 서쪽에서 $a$로 다가가는 곡선은 $T_a$에 의하여 북쪽으로, 동쪽에서 다가가는 곡선은 남쪽으로 꺾인다. 즉 $T_a$는 <em-ko>어느 쪽에서 다가가든 $a$를 만나면 왼쪽으로 꺾어 $a$를 한 바퀴 돌고 지나가게 하는</em-ko> diffeomorphism이고, 이는 $S$의 orientation에만 의존하는 설명이다. 문헌에 따라서는 오른쪽으로 꺾는 것, 즉 우리의 $T_a^{-1}$을 Dehn twist라 부르기도 한다. 

{% diagram Math/Moduli_of_Curves/Mapping_Class_Groups-1.svg width="26.39em" alt="위와 아래의 변을 붙인 annulus에서 곡선 b와 그 image T_a(b): b는 a에 다가가면서 왼쪽으로 꺾어 a를 따라 한 바퀴 돈다" %}

::: 명제 4
$S$ 위의 simple closed curve $a,b$에 대하여 다음이 성립한다. 

1. 임의의 $\varphi\in\operatorname{Mod}_{g,n}$에 대하여 $\varphi T_a\varphi^{-1}=T_{\varphi(a)}$이다. 
2. $a,b$가 서로소이면 $T_aT_b=T_bT_a$이다. 
3. 임의의 $k\in\mathbb{Z}$와 $z\in H_1(\overline{S};\mathbb{Z})$에 대하여

    $$(T_a^k)_\ast(z)=z+k(z\cdot a)[a]$$

    이다. 우변은 $a$의 방향에 의존하지 않는다. 
:::
::: 증명
$j$가 $a$에 대한 embedding이면 $\varphi\circ j$는 $\varphi(a)$에 대한 embedding이므로 첫째 주장을 얻고, 서로소인 $a,b$에 대해서는 서로소인 annulus를 택할 수 있으므로 둘째 주장을 얻는다. 셋째 주장은 $z$가 $a$와 transversal하게 만나는 닫힌 곡선 $b$의 class일 때 보이면 충분하다. $a$를 북쪽을 향하는 곡선으로 보자. $T_a^k(b)$는 $b$에서 각각의 교점마다 $a$를 따라 도는 부분을 추가한 것이다. $b$가 동쪽으로 $a$를 건너는 교점은 $b\cdot a$에 $+1$로 기여하고 이 때 추가되는 것은 $k[a]$이다. $b$가 서쪽으로 건너는 교점은 $-1$로 기여하고 추가되는 것은 $-k[a]$이다. 이들을 모두 더하면 된다. 
:::

특히 $a$가 $\overline{S}$를 분리하면 $[a]=0$이므로 $T_a$는 $H_1(\overline{S};\mathbb{Z})$ 위에 자명하게 작용한다. 

::: 예시 5
$\overline{S}$가 torus이고 $a,b$가 $a\cdot b=1$인 simple closed curve라 하자. [명제 4](#prop4){: data-lid="btn5t" }에 의하여

$$T_a(b)=b+(b\cdot a)a=b-a,\qquad T_b(a)=a+(a\cdot b)b=a+b$$

이다. 이는 $T_a$에 대한 앞의 설명과 맞는다. $a$가 북쪽을 향하면 $a\cdot b=1$이므로 $b$는 서쪽을 향하고, $a$를 만나 왼쪽으로 꺾어 남쪽으로 한 바퀴 돌므로 $-a$가 더해진다. $H_1$의 basis $([a],[b])$에 대하여 이들은

$$T_a=\begin{pmatrix}1&-1\\0&1\end{pmatrix},\qquad T_b=\begin{pmatrix}1&0\\1&1\end{pmatrix},\qquad T_aT_b=\begin{pmatrix}0&-1\\1&1\end{pmatrix}$$

이고, 직접 계산하면 $T_aT_bT_a=T_bT_aT_b$, $(T_aT_b)^3=-1$이다. $T_a$와 $T_b$는 $\SL_2(\mathbb{Z})$을 생성하므로, [명제 2](#prop2){: data-lid="ehivd" }에 의하여 $\operatorname{Mod}_1$과 $\operatorname{Mod}_{1,1}$은 두 Dehn twist로 생성된다. $(T_aT_b)^6=1$이므로 이들은 자명하지 않은 torsion을 갖는다. 
:::

위의 관계식은 torus에서만 성립하는 것이 아니다. 

::: 명제 6
$S$ 위의 simple closed curve $a,b$가 한 점에서만 transversal하게 만난다 하자. 그럼 $a$와 $b$에 방향을 주어 $a\cdot b=1$이 되도록 할 때, 방향까지 고려하여 $T_aT_b(a)$는 $b$와 isotopic하고 $T_bT_a^2T_b(a)$는 $a$의 방향을 뒤집은 것과 isotopic하다. 또 *braid relation*

$$T_aT_bT_a=T_bT_aT_b$$

이 성립한다. 
:::
::: 증명
$a\cup b$의 근방은 torus에서 disk를 뺀 surface $\Sigma$이다. Torus $E$에서 점 $s$의 작은 disk 근방을 뺀 것을 $\Sigma$와 동일시하자. 우선 $E$를 분리하지 않는 $E\setminus\{s\}$ 위의 두 simple closed curve $c,c'$이 $H_1(E;\mathbb{Z})$에서 같은 class를 가지면 이들은 $E\setminus\{s\}$에서 isotopic함을 보이자. $E\setminus\{s\}$를 $c$ 또는 $c'$으로 자르면 모두 구면에서 두 disk와 한 점을 뺀 것이므로, $\varphi(c)=c'$이고 방향을 보존하는 $\varphi\in\operatorname{Mod}_{1,1}$이 존재한다. $\varphi_\ast$는 $[c]$를 고정하고 intersection number를 보존하므로, 어떤 $k$에 대하여 $H_1$ 위에서 $\varphi_\ast=(T_c^k)_\ast$이다. [명제 2](#prop2){: data-lid="1g8bj" }에 의하여 $\varphi=T_c^k$이고, $T_c^k(c)=c$이므로 $c'$은 $c$와 isotopic하다. Isotopy가 지나는 영역은 $s$의 어떤 근방과 만나지 않으므로, 이 isotopy는 $\Sigma$ 안에서 이루어지는 것으로 바꿀 수 있다. 

이제 [예시 5](#ex5){: data-lid="9sm05" }의 계산에서 $H_1(E;\mathbb{Z})$의 class로는 $T_aT_b(a)=T_a(a+b)=b$이고 $T_bT_a^2T_b(a)=T_bT_a^2(a+b)=T_b(b-a)=-a$이므로 처음의 두 주장을 얻는다. 마지막으로 [명제 4](#prop4){: data-lid="c4zst" }의 첫째 결과에 의하여

$$(T_aT_b)T_a(T_aT_b)^{-1}=T_{T_aT_b(a)}=T_b$$

이고, 이를 정리하면 braid relation을 얻는다. 
:::

## Dehn–Lickorish 정리

우리의 목표는 $g\geq1$일 때 $\operatorname{Mod}_{g,n}$이 유한 개의 Dehn twist로 생성된다는 것이다. 증명은 genus와 marked point의 개수에 대한 귀납법이고, 이를 위해서는 점을 하나 더하거나 곡선을 따라 자를 때 mapping class group이 어떻게 바뀌는지를 알아야 한다. Diffeomorphism group에서 점, tangent frame, 부분다양체로의 restriction map들이 fibration이라는 Palais와 Cerf의 결과를 받아들이면, 이는 fibration의 long exact sequence에서 바로 나온다. 

::: 보조정리 7
1. $s_{n+1}\in S$라 하자. $s_{n+1}$을 잊는 homomorphism $\operatorname{Mod}_{g,n+1}\rightarrow\operatorname{Mod}_{g,n}$은 다음의 exact sequence

    $$\pi_1(S,s_{n+1})\overset{\operatorname{Push}}{\rightarrow}\operatorname{Mod}_{g,n+1}\rightarrow\operatorname{Mod}_{g,n}\rightarrow1$$

    에 들어간다. $\alpha$가 simple loop이고 $\alpha_1,\alpha_2\subseteq S\setminus\{s_{n+1}\}$이 각각 $\alpha$를 왼쪽과 오른쪽으로 조금 민 곡선이면 $\operatorname{Push}(\alpha)=T_{\alpha_1}T_{\alpha_2}^{-1}$이다. 
2. $\Sigma$를 $\overline{S}$에서 각각의 $s_i$를 중심으로 하는 서로소인 open disk $n$개를 뺀 surface라 하자. Disk 위에서 identity로 연장하는 homomorphism $\operatorname{Mod}(\Sigma)\rightarrow\operatorname{Mod}_{g,n}$은 전사이고, 그 kernel은 $\partial\Sigma$의 각 component와 평행한 곡선들에 대한 Dehn twist로 생성된다. 
:::
::: 증명
$\Diff^+(\overline{S},P)$를 $P$의 각 점을 고정하는 $\overline{S}$의 orientation-preserving diffeomorphism들의 topological group이라 하자. 

1. $\varphi\mapsto\varphi(s_{n+1})$은 fibration $\Diff^+(\overline{S},P)\rightarrow S$이고 $s_{n+1}$ 위의 fiber는 $\Diff^+(\overline{S},P\cup\{s_{n+1}\})$이다. $S$가 path-connected이므로 [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 10](/ko/math/algebraic_topology/fibrations#thm10){: data-lid="ctlvp" }에서 exact sequence를 얻는다. Connecting homomorphism은 loop $\alpha$를 따라 $s_{n+1}$을 옮기는 $(\overline{S},P)$의 isotopy의 마지막 diffeomorphism을 주는 것이다. $\alpha$가 simple이면 [정의 3](#def3){: data-lid="ahnvp" }의 좌표에서 $\alpha=\{1/2\}\times\mathbb{R}/\mathbb{Z}$라 하고, $\lambda(1/2)=1$이며 $0$과 $1$의 근방에서 $0$인 bump function $\lambda$에 대하여 isotopy $(u,v)\mapsto(u,v+t\lambda(u))$를 택하면 된다. $t=1$에서 이 map은 $u\leq1/2$에서는 $\lambda$가 $0$에서 $1$로 증가하므로 $T_{\alpha_1}$이고, $u\geq1/2$에서는 $1$에서 $0$으로 감소하므로 $T_{\alpha_2}^{-1}$이다. 

2. $\varphi\mapsto(\dd{\varphi_{s_i}})_i$는 $\Diff^+(\overline{S},P)$에서 $\prod_i\GL^+(T_{s_i}\overline{S})$로의 fibration이고, identity 위의 fiber는 $s_i$들의 근방에서 identity인 diffeomorphism들의 group과 weakly homotopy equivalent하다. $\GL_2^+(\mathbb{R})$은 connected이고 $\pi_1(\GL_2^+(\mathbb{R}))\cong\mathbb{Z}$이므로 같은 long exact sequence에서 exact sequence

    $$\mathbb{Z}^n\rightarrow\operatorname{Mod}(\Sigma)\rightarrow\operatorname{Mod}_{g,n}\rightarrow1$$

    을 얻는다. $\mathbb{Z}^n$의 $i$번째 generator의 image는 $s_i$를 중심으로 하는 disk를 한 바퀴 회전시키는 isotopy의 마지막 diffeomorphism이고, 이는 $\partial\Sigma$의 $i$번째 component와 평행한 곡선에 대한 Dehn twist 또는 그 역이다. 
:::

$S$ 위의 simple closed curve $a$에 대하여 $\overline{S}\setminus a$가 connected일 때 $a$를 *nonseparating*이라 하자. 어떤 닫힌 곡선 $b$에 대하여 $a\cdot b\neq0$이거나 $[a]\neq0$이면 $a$는 nonseparating이다. 다음 결과는 nonseparating curve들을 vertex로 하고 한 번 만나는 두 곡선을 잇는 그래프가 connected라는 것이다. 

::: 보조정리 8
$g\geq1$이라 하자. $S$ 위의 임의의 두 nonseparating simple closed curve $a,b$에 대하여, nonseparating simple closed curve들의 유한한 열 $a=c_0,c_1,\ldots,c_k$가 존재하여, $c_k$는 $b$와 isotopic하고 각각의 $i$에 대하여 $c_i$와 $c_{i+1}$은 한 점에서만 transversal하게 만난다. 
:::
::: 증명
필요하면 $b$를 isotopy로 옮겨 $a$와 $b$가 transversal하게 만난다 하고, 교점의 개수 $m$에 대한 귀납법을 사용한다. $m=1$이면 자명하다. 

$m=0$이라 하자. $a$와 $b$를 각각 한 번씩 만나는 simple closed curve $c$를 찾으면 충분하다. $\overline{S}$를 $a,b$를 따라 자른 surface가 connected라면, $a$의 한쪽과 $b$의 한쪽을 잇는 arc를 택하고, 이 arc를 따라 더 잘라도 surface는 connected이므로 $a$의 다른 쪽과 $b$의 다른 쪽을 잇는 arc를 택할 수 있다. 자른 surface가 connected가 아니라면 두 component를 갖고, $a$와 $b$가 nonseparating이므로 각각의 component는 $a$의 한쪽과 $b$의 한쪽을 boundary로 갖는다. 따라서 각 component에서 $a$와 $b$를 잇는 arc를 택한다. 어느 경우든 두 arc의 끝점을 $a$와 $b$ 위에서 맞추고 $P$를 피하도록 하여 이어 붙이면 $c$를 얻는다. 

$m\geq2$라 하자. $b$에 방향을 주고, $b$를 따라 연속한 두 교점 $x,y$와 $x$에서 $y$까지의 $b$의 부분 $\beta$를 택하자. $\beta$의 interior는 $a$와 만나지 않는다. 우리는 $a$와 $b$를 각각 $m$번보다 적게 만나는 nonseparating simple closed curve $c$를 찾을 것이다. 그럼 귀납적 가정을 $a,c$와 $c,b$에 적용하면 된다. 

첫째로 $x$와 $y$에서 $b$가 $a$를 같은 방향으로 건넌다 하자. $a$에 방향을 주고 $y$에서 $x$까지의 $a$의 부분을 $\alpha$라 하자. $\beta$를 따라간 뒤 $\alpha$를 따라 돌아오는 닫힌 곡선을 $\alpha$가 $y$에서 떠나는 쪽으로 조금 밀어 simple closed curve $c$를 만든다. $c$는 $x$의 근방에서 $a$와 한 번 만나고 그 밖에서는 $a$와 만나지 않으므로 $a\cdot c=\pm1$이고, $c$는 nonseparating이다. $c$와 $b$의 교점은 $\alpha$의 interior에 있는 $a$와 $b$의 교점들에서 많아야 $m-2$개, 그리고 $x$의 근방에서 한 개이므로 많아야 $m-1$개이다. 

둘째로 $x$와 $y$에서 $b$가 $a$를 반대 방향으로 건넌다 하자. $x$와 $y$는 $a$를 두 부분 $\alpha_1,\alpha_2$로 나눈다. $\beta\cup\alpha_i$를 $\alpha_i$가 놓인 쪽으로 조금 밀어 얻은 simple closed curve를 $c_i$라 하자. $\beta$는 $a$의 한쪽에서 떠나 같은 쪽으로 돌아오므로 $c_i$는 $a$와 만나지 않고, $b$와는 $\alpha_i$의 interior에 있는 $a$와 $b$의 교점들에서만 만나므로 그 개수는 많아야 $m-2$이다. $c_1$과 $c_2$에 $\beta$의 방향을 주면 $[c_1]-[c_2]=\pm[a]$이고, $a$가 nonseparating이므로 $[a]\neq0$이다. 따라서 $[c_1]$과 $[c_2]$ 중 적어도 하나는 $0$이 아니고, 그 곡선은 nonseparating이다. 
:::

{% diagram Math/Moduli_of_Curves/Mapping_Class_Groups-2.svg width="32.00em" alt="연속한 두 교점 x, y에서 부호가 같은 경우의 c와 부호가 다른 경우의 c_1, c_2" %}

왼쪽 그림에서는 직사각형의 마주보는 변들을 각각 붙인다. 

::: 정리 9 (Dehn–Lickorish)
$g\geq1$이고 $n\geq0$이면 $\operatorname{Mod}_{g,n}$은 유한 개의 nonseparating simple closed curve에 대한 Dehn twist들로 생성된다. 
:::
::: 증명
$(g,n)=(1,0)$인 경우는 [예시 5](#ex5){: data-lid="9kztf" }이다. 우선 $\operatorname{Mod}_{g,n}$에 대하여 결과가 성립하면 $\operatorname{Mod}_{g,n+1}$에 대해서도 성립함을 보이자. $\operatorname{Mod}_{g,n}$을 생성하는 Dehn twist의 곡선들을 isotopy로 옮겨 $s_{n+1}$을 지나지 않도록 하면, 이들에 대한 $\operatorname{Mod}_{g,n+1}$의 Dehn twist는 $\operatorname{Mod}_{g,n}$의 generator들로 옮겨진다. [보조정리 7](#lem7){: data-lid="2yfbd" }의 첫째 결과에 의하여, $\pi_1(S,s_{n+1})$이 $\overline{S}$에서 nonseparating인 simple loop들로 생성됨을 보이면 충분하다. 그러한 $\alpha$에 대하여 $\alpha_1,\alpha_2$는 nonseparating이고 $\pi_1(S,s_{n+1})$은 finitely generated이므로 유한 개의 $\alpha$로 충분하기 때문이다. 

이러한 loop들로 생성되는 subgroup을 $H\subseteq\pi_1(S,s_{n+1})$이라 하자. $\overline{S}$의 standard generator들은 이러한 loop으로 택할 수 있으므로 $H$는 $\pi_1(\overline{S},s_{n+1})$로 전사이다. 이러한 loop들의 집합은 $\operatorname{Mod}_{g,n+1}$의 action으로 보존되고, 임의의 $\beta\in\pi_1(S,s_{n+1})$에 의한 conjugation은 $\operatorname{Push}(\beta)$ 또는 그 역의 action이므로 $H$는 normal subgroup이다. 각각의 $s_i$에 대하여, nonseparating simple loop $\alpha$를 $s_i$를 넘어 민 loop을 $\alpha'$이라 하면 $\alpha'\alpha^{-1}\in H$는 $s_i$를 한 바퀴 도는 loop과 conjugate이다. $\pi_1(S,s_{n+1})\rightarrow\pi_1(\overline{S},s_{n+1})$의 kernel은 $s_i$들을 한 바퀴 도는 loop의 conjugate들로 생성되므로 $H=\pi_1(S,s_{n+1})$이다. 

이제 $g\geq2$라 하고, $\operatorname{Mod}_{g-1,2}$에 대하여 결과가 성립하면 $\operatorname{Mod}_g$에 대해서도 성립함을 보이면 귀납법이 끝난다. 한 점에서만 transversal하게 만나는 simple closed curve $a,b$를 택하고, $a$와 $b$에 방향을 주자. $\overline{S}$를 $a$를 따라 자른 surface $\Sigma$는 genus가 $g-1$이고 두 boundary component를 갖는다. [보조정리 7](#lem7){: data-lid="raxvp" }의 둘째 결과와 가정에 의하여 $\operatorname{Mod}(\Sigma)$는 유한 개의 Dehn twist $T_{c_1},\ldots,T_{c_r}$과 두 boundary component에 평행한 곡선에 대한 Dehn twist들로 생성된다. 여기서 $c_i$는 $\Sigma$에서 nonseparating이고, 따라서 $\overline{S}$에서도 그러하다. 

$$G=\langle T_{c_1},\ldots,T_{c_r},T_a,T_b\rangle\subseteq\operatorname{Mod}_g$$

라 하자. $\varphi\in\operatorname{Mod}_g$가 $a$를 방향까지 고려하여 $a$와 isotopic한 곡선으로 보내면, $\varphi$를 isotopy로 고쳐 $a$의 근방에서 identity라 할 수 있다. 그럼 $\varphi$는 $\operatorname{Mod}(\Sigma)$의 원소에서 오고, $\Sigma$의 boundary에 평행한 곡선들은 $\overline{S}$에서 $a$와 isotopic하므로 $\varphi\in G$이다. $\varphi(a)$가 $a$의 방향을 뒤집은 것과 isotopic하면 [명제 6](#prop6){: data-lid="ue6i1" }에 의하여 $T_bT_a^2T_b\varphi$가 앞의 경우에 해당하므로 역시 $\varphi\in G$이다. 즉 방향을 무시하고 $a$의 isotopy class를 보존하는 원소는 모두 $G$에 속한다. 

임의의 $\varphi\in\operatorname{Mod}_g$에 대하여, [보조정리 8](#lem8){: data-lid="ojjw5" }에 의하여 $a=c_0,\ldots,c_k=\varphi(a)$를 연속한 두 곡선이 한 번씩만 만나도록 택하자. 각각의 $i$에 대하여 $\psi_i(a)=c_i$인 $\psi_i\in G$가 존재함을 귀납적으로 보인다. $\psi_0=1$이고, $\psi_i$가 주어졌다 하자. $c'=\psi_i^{-1}(c_{i+1})$은 $a$와 한 번 만난다. $a\cup b$의 근방과 $a\cup c'$의 근방은 모두 torus에서 disk를 뺀 것이고 그 complement는 모두 genus $g-1$이고 boundary component가 하나인 surface이므로, $\eta(a)=a$이고 $\eta(b)=c'$인 $\eta\in\operatorname{Mod}_g$가 존재한다. 앞의 문단에 의하여 $\eta\in G$이다. [명제 6](#prop6){: data-lid="fa3hs" }에 의하여 $T_aT_b(a)=b$이므로 $\psi_{i+1}=\psi_i\eta T_aT_b\in G$가 $\psi_{i+1}(a)=\psi_i(c')=c_{i+1}$을 만족한다. 

따라서 $\psi_k(a)=\varphi(a)$인 $\psi_k\in G$가 존재하고, $\psi_k^{-1}\varphi$는 $a$의 isotopy class를 보존하므로 $G$에 속한다. 즉 $\varphi\in G$이다. 
:::

위의 증명은 generator의 개수를 줄이려 하지 않았다. Humphries에 의하면 $g\geq2$일 때 $\operatorname{Mod}_g$는 $2g+1$개의 Dehn twist로 생성되고, 이보다 적은 개수의 Dehn twist로는 생성되지 않는다. 

## Teichmüller 공간 위의 action

이 절부터 $2g-2+n>0$이라 가정한다. $\varphi\in\operatorname{Mod}_{g,n}$과 $[C,f]\in\operatorname{Teich}_{g,n}$에 대하여

$$\varphi\cdot[C,f]=[C,f\circ\varphi^{-1}]$$

으로 정의하자. Homotopy class $c$의 길이에 대해서는 $\ell_c(\varphi\cdot x)=\ell_{\varphi^{-1}(c)}(x)$가 성립한다. 

::: 명제 10
위의 식은 $\operatorname{Mod}_{g,n}$의 $\operatorname{Teich}_{g,n}$ 위의 holomorphic action을 정의한다. 두 점 $[C,f]$, $[C',f']$이 같은 orbit에 속하는 것은 $(C,p_1,\ldots,p_n)\cong(C',p_1',\ldots,p_n')$인 것과 동치이고, $[C,f]$의 stabilizer는 $\Aut(C,p_1,\ldots,p_n)$과 isomorphic하다. 또 pants decomposition $\{c_1,\ldots,c_N\}$의 Fenchel–Nielsen 좌표 $(\ell,t)$에서 $T_{c_i}$는 $t_i$를 $t_i-\ell_i$로 바꾸고 나머지 좌표를 보존한다. 
:::
::: 증명
$\operatorname{Teich}_{g,n}$ 위의 universal family에서 marking을 모두 $\varphi^{-1}$과 합성한 것은 다시 marked family이므로, [§Teichmüller 공간, ⁋정리 15](/ko/math/moduli_of_curves/teichmuller_spaces#thm15){: data-lid="qht7k" }의 둘째 결과에 의하여 $\varphi$의 action은 holomorphic이다. Isomorphism $\psi:C\rightarrow C'$이 주어지면 $\varphi=f'^{-1}\circ\psi\circ f$는 $[C',f'\circ\varphi]=[C,f]$를 만족하므로 둘째 주장을 얻는다. $\varphi\cdot[C,f]=[C,f]$인 것은 $\psi\circ f\circ\varphi^{-1}$이 $f$와 isotopic한 $\psi\in\Aut(C,p_1,\ldots,p_n)$이 존재하는 것, 즉 $\varphi=[f^{-1}\circ\psi\circ f]$인 것과 같다. 따라서 homomorphism $\psi\mapsto[f^{-1}\circ\psi\circ f]$는 stabilizer로의 전사이다. 만일 $\psi$가 identity와 isotopic하면, $\psi$는 $X=\mathbb{H}/\Gamma$의 isometry이고 적당한 lift $\mathbb{H}\rightarrow\mathbb{H}$는 $\Gamma$의 모든 원소와 commute한다. $\Gamma$는 fixed point가 서로 다른 두 원소를 가지므로 이 lift는 identity이고, $\psi=\id$이다. 

마지막 주장을 보이자. $\rho$가 $[C,f]$의 holonomy이면 $T_{c_i}^{-1}\cdot[C,f]=[C,f\circ T_{c_i}]$의 holonomy는 $\rho\circ(T_{c_i})_\ast$이다. [§Teichmüller 공간, ⁋정의 12](/ko/math/moduli_of_curves/teichmuller_spaces#def12){: data-lid="uy5yk" }의 기호를 사용하여, $T_{c_i}$의 universal cover $\widetilde{S}$로의 lift를 생각하자. $c_i$의 preimage의 근방 $\widetilde{N}$ 바깥에서 $T_{c_i}$는 identity이므로, 각각의 component $\Omega$에 대하여 $\Omega\setminus\widetilde{N}$ 위에서 lift는 하나의 deck transformation과 같다. Lift를 $\Omega_i^-\setminus\widetilde{N}$ 위에서 identity이도록 택하면, $\tilde{c}_i$를 오른쪽에서 왼쪽으로 건너는 곡선은 왼쪽으로 꺾여 $c_i$의 반대 방향으로 한 바퀴 돌므로 이 lift는 $\Omega_i^+\setminus\widetilde{N}$ 위에서 $x_i^{-1}$과 같다. 따라서 $(T_{c_i})_\ast$는 $y_i^-$를 고정하고 $y_i^+$를 $x_i^{-1}y_i^+x_i$로 보낸다. 그럼 $p_i^-$는 변하지 않고 $p_i^+$는 $\rho(x_i)^{-1}$에 의하여 음의 방향으로 $\ell_i$만큼 옮겨지므로, $p_i^+$에서 $p_i^-$까지의 거리 $t_i$는 $t_i+\ell_i$로 바뀐다. $T_{c_i}$는 각각의 $c_j$를 보존하므로 길이들은 변하지 않는다. $j\neq i$이면 $\tilde{c}_j$의 양쪽의 component 위에서 lift는 하나의 deck transformation과 같으므로 $t_j$도 변하지 않는다. $T_{c_i}$ 자신은 이의 역이다. 
:::

$(g,n)=(1,1)$인 경우 이는 [§Teichmüller 공간, ⁋예시 14](/ko/math/moduli_of_curves/teichmuller_spaces#ex14){: data-lid="znwwd" }의 계산과 맞는다. $T_a(b)$는 $a^{-1}b$로 나타나고, 그 길이는 $b$의 길이의 식에서 $t$를 $t+\ell$로 바꾼 것이었다. 

임의의 essential simple closed curve $a$는 pants decomposition의 일부이므로 ([§Teichmüller 공간, ⁋보조정리 11](/ko/math/moduli_of_curves/teichmuller_spaces#lem11){: data-lid="7vpf4" }), [명제 10](#prop10){: data-lid="m4iji" }으로부터 $T_a$의 order가 무한함을 안다. $[a]=0$이면 $T_a$는 homology에 자명하게 작용하므로 이는 [명제 4](#prop4){: data-lid="p96k5" }로는 알 수 없는 것이다. 

이제 이 action이 properly discontinuous임을 보이자. 핵심은 복소구조를 조금 바꾸면 닫힌 측지선의 길이도 조금만 바뀐다는 것이다. Diffeomorphism $F:X\rightarrow X'$의 Beltrami coefficient $\mu_F$에 대하여 $k=\sup\lvert\mu_F\rvert<1$이라 하자. 

::: 보조정리 11 (Wolpert)
$X$와 $X'$이 [§Teichmüller 공간, ⁋명제 4](/ko/math/moduli_of_curves/teichmuller_spaces#prop4){: data-lid="3xufg" }의 hyperbolic surface이고 $F:X\rightarrow X'$이 위와 같은 orientation-preserving diffeomorphism이라 하자. $K=(1+k)/(1-k)$로 두면, 임의의 essential closed curve $c$에 대하여 $\ell(F(c))\leq K\ell(c)$이다. 
:::
::: 증명
$c$에 해당하는 hyperbolic element를 $\gamma$라 하고 $\ell=\ell(c)$, $\ell'=\ell(F(c))$라 하자. $\gamma(z)=e^\ell z$라 하면 $z=e^\zeta$는 covering space $A=\mathbb{H}/\langle\gamma\rangle$을 $\{\zeta=\xi+i\eta:0<\eta<\pi\}/\langle\zeta\mapsto\zeta+\ell\rangle$과 biholomorphic하게 동일시한다. $F(c)$에 해당하는 covering space $A'$도 둘레가 $\ell'$이고 높이가 $\pi$인 원기둥이고, $F$는 diffeomorphism $\widetilde{F}:A\rightarrow A'$으로 들어올려진다. $\lvert\mu_{\widetilde{F}}\rvert\leq k$이다. 

각각의 $\eta$에 대하여 원 $\{\operatorname{Im}\zeta=\eta\}$의 image는 $A'$을 한 바퀴 도는 곡선이므로, 평평한 metric $\lvert\dd{\zeta'}\rvert^2$에 대한 그 길이는 $\ell'$ 이상이다. 따라서

$$\pi\ell'\leq\int_0^\pi\int_0^\ell\lvert\partial_\xi\widetilde{F}\rvert\dd{\xi}\dd{\eta}\leq\int_A\bigl(\lvert\widetilde{F}_\zeta\rvert+\lvert\widetilde{F}_{\bar{\zeta}}\rvert\bigr)\dd{\xi}\dd{\eta}$$

이다. $\widetilde{F}$의 Jacobian $\lvert\widetilde{F}_\zeta\rvert^2-\lvert\widetilde{F}_{\bar{\zeta}}\rvert^2$을 $J$라 하면

$$\bigl(\lvert\widetilde{F}_\zeta\rvert+\lvert\widetilde{F}_{\bar{\zeta}}\rvert\bigr)^2=\frac{1+\lvert\mu_{\widetilde{F}}\rvert}{1-\lvert\mu_{\widetilde{F}}\rvert}J\leq KJ$$

이고, $\int_AJ$는 $A'$의 평평한 넓이 $\pi\ell'$이다. Cauchy–Schwarz 부등식에 의하여 $(\pi\ell')^2\leq\pi\ell\cdot K\pi\ell'$이고, 이로부터 $\ell'\leq K\ell$을 얻는다. 
:::

::: 정리 12 (Fricke)
$2g-2+n>0$이면 $\operatorname{Mod}_{g,n}$은 $\operatorname{Teich}_{g,n}$ 위에 properly discontinuous하게 작용한다. 즉 임의의 compact subset $K\subseteq\operatorname{Teich}_{g,n}$에 대하여 $\varphi K\cap K\neq\emptyset$인 $\varphi\in\operatorname{Mod}_{g,n}$은 유한 개이다. 
:::
::: 증명
우선 임의의 $B>0$에 대하여, 어떤 $x\in K$에서 $\ell_c(x)\leq B$인 $S$의 essential homotopy class $c$가 유한 개임을 보이자. $\operatorname{Teich}_{g,n}$의 각 점은, universal family가 section들과 함께 smooth하게 자명한 compact neighborhood를 갖는다. 이러한 근방 $K_0$의 두 점 $x,x'$에 대하여 trivialization은 marking과 양립하는 diffeomorphism $X_x\rightarrow X_{x'}$을 주고, 그 Beltrami coefficient의 절댓값은 compact space $K_0\times K_0\times\overline{S}$ 위의 $1$보다 작은 연속함수이므로 그 최댓값도 $1$보다 작다. $K$를 이러한 근방 유한 개로 덮고 각각에서 점 $x_i$를 하나씩 고르면, [보조정리 11](#lem11){: data-lid="t5zis" }에 의하여 상수 $K'$이 존재하여 위의 $c$는 어떤 $i$에 대하여 $\ell_c(x_i)\leq K'B$를 만족한다. [§Teichmüller 공간, ⁋명제 5](/ko/math/moduli_of_curves/teichmuller_spaces#prop5){: data-lid="qr9tn" }의 셋째 결과에 의하여 이러한 $c$는 유한 개이다. 

다음으로 finite subset $W\subseteq\pi_1(S)$를, 임의의 $\rho\in\mathcal{R}_{g,n}$에 대하여 $\lvert\tr\rho(w)\rvert$ ($w\in W$)들이 $\operatorname{Teich}_{g,n}$의 점을 유한 개의 가능성을 제외하고 결정하도록 택할 수 있음을 보이자. $\operatorname{Teich}_{g,n}$이 한 점이면 자명하므로, essential simple closed curve에 해당하는 $a\in\pi_1(S)$와, $a$의 lift를 다른 lift로 보내는 $\delta\in\pi_1(S)$에 대한 $b=\delta a\delta^{-1}$을 택하자. 임의의 $\rho$에 대하여 $\operatorname{Ax}(\rho(a))$와 $\operatorname{Ax}(\rho(b))$는 하나의 compact simple closed geodesic의 서로 다른 lift이므로 양의 거리만큼 떨어져 있고, 따라서 $\rho(a)$와 $\rho(b)$는 fixed point를 공유하지 않는다. $\SL_2(\mathbb{R})$에서의 $\rho(a),\rho(b)$의 대표를 $A_1,A_2$라 하자. $A_1$은 대각행렬 $\operatorname{diag}(\lambda,\lambda^{-1})$이라 할 수 있고, $A_2=\begin{pmatrix}p&q\\r&s\end{pmatrix}$이면 $\tr A_2=p+s$와 $\tr A_1A_2=\lambda p+\lambda^{-1}s$가 $p,s$를 결정하며 $qr=ps-1$이다. $A_1$과 $A_2$는 eigenvector를 공유하지 않으므로 $qr\neq0$이고, 대각행렬에 의한 conjugation으로 $q=1$이라 할 수 있다. 즉 $\tr A_1$, $\tr A_2$, $\tr A_1A_2$는 $(A_1,A_2)$를 $\GL_2(\mathbb{R})$에서의 conjugation을 제외하고 결정한다. 또 $qr\neq0$이므로 $1,A_1,A_2,A_1A_2$는 $2\times2$ 행렬들의 공간의 basis이고, 이 공간 위의 bilinear form $(M,M')\mapsto\tr(MM')$은 nondegenerate이므로, 임의의 $M\in\SL_2(\mathbb{R})$은 $\tr M,\tr MA_1,\tr MA_2,\tr MA_1A_2$로 결정된다. 따라서 $\pi_1(S)$의 generator $w_1,\ldots,w_m$에 대하여 $W$를 $a,b,ab$와 $w_j,w_ja,w_jb,w_jab$들의 집합으로 두면, 이들의 trace의 절댓값은 부호의 유한한 선택을 제외하고 $\rho$를 $\GL_2(\mathbb{R})$에서의 conjugation을 제외하고 결정하고, $\operatorname{PSL}_2(\mathbb{R})$은 $\operatorname{PGL}_2(\mathbb{R})$에서 index가 $2$이다. 

이제 $\varphi K\cap K\neq\emptyset$이라 하고 $x,\varphi\cdot x\in K$라 하자. $B$를 $W$의 essential인 원소 $w$들에 대한 $K$ 위의 $\ell_w$의 최댓값이라 하면 $\ell_{\varphi^{-1}(w)}(x)=\ell_w(\varphi\cdot x)\leq B$이므로, 첫째 문단에 의하여 $\varphi^{-1}(w)$의 homotopy class는 유한 개의 가능성만을 갖는다. $W$의 essential이 아닌 원소의 conjugacy class는 $\operatorname{Mod}_{g,n}$의 모든 원소가 보존한다. 따라서 이러한 $\varphi$들은, $W$의 모든 원소의 conjugacy class를 고정하는 원소들의 subgroup $H\subseteq\operatorname{Mod}_{g,n}$의 유한 개의 right coset에 포함된다. 한 점 $x\in\operatorname{Teich}_{g,n}$을 고정하면 $H\cdot x$의 모든 점은 $W$의 원소들에 대하여 같은 trace의 절댓값을 가지므로 $H\cdot x$는 유한집합이다. $x=[C,f]$의 stabilizer는 [명제 10](#prop10){: data-lid="efk7l" }에 의하여 $\Aut(C,p_1,\ldots,p_n)$이고, 이는 유한하다. 실제로 $g\geq2$이면 이는 [§곡선의 family, ⁋정리 4](/ko/math/moduli_of_curves/families_of_curves#thm4){: data-lid="1fe66" }이고, $g=1$이면 $p_1$을 고정하는 automorphism은 lattice를 보존하는 복소수의 곱이므로 유한 개이며, $g=0$이면 세 점을 고정하는 $\mathbb{P}^1$의 automorphism은 identity뿐이다. 따라서 $H$는 유한하고, $H$의 유한 개의 right coset에 포함되는 $\varphi$들 또한 유한 개이다. 
:::

[명제 10](#prop10){: data-lid="5kf8j" }과 [정리 12](#thm12){: data-lid="yld4n" }에 의하여, orbit space

$$M_{g,n}=\operatorname{Teich}_{g,n}/\operatorname{Mod}_{g,n}$$

의 점은 $n$-pointed genus $g$ curve의 isomorphism class이고, 각 점 $[C,f]$의 근방은 $\mathbb{C}^{3g-3+n}$의 open subset을 finite group $\Aut(C,p_1,\ldots,p_n)$으로 나눈 것이다. 특히 $M_{g,n}$은 normal complex space이다. 이는 stack $\mathcal{M}_{g,n}$의 coarse moduli space에 해당하는 complex space와 같다. 실제로 complex manifold $B$ 위의 family는 local하게 marking을 가지므로 holomorphic map $B\rightarrow\operatorname{Teich}_{g,n}/\operatorname{Mod}_{g,n}$을 정의한다. $\mathcal{M}_{g,n}$은 [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="t6i8d" }에 의하여 smooth Deligne–Mumford stack이므로 이를 smooth scheme으로부터의 étale cover에 적용할 수 있고, 이 map은 fiber의 isomorphism class에만 의존하므로 coarse moduli space에서 orbit space로의 holomorphic 전단사를 얻는다. Coarse moduli space는 local하게 smooth scheme을 finite group으로 나눈 것이므로 normal이고, 같은 차원의 normal complex space 사이의 holomorphic 전단사는 biholomorphism이다. 우리는 이 둘을 같은 기호로 적는다. 

일반적인 곡선이 nontrivial automorphism을 갖는지는 이 action이 effective인지로 알 수 있다. 

::: 명제 13
$2g-2+n>0$이라 하자. $(g,n)$이 $(1,1)$ 또는 $(2,0)$이면 $\operatorname{Teich}_{g,n}$ 위에 자명하게 작용하는 원소들의 subgroup은 모든 곡선의 hyperelliptic involution에 해당하는 원소로 생성되고 order가 $2$이다. 그 밖의 경우에는 $\operatorname{Mod}_{g,n}$의 action은 effective이다. 
:::
::: 증명
Action의 kernel에 속하는 $\varphi\neq1$이 있다 하고 $x=[C,f]$를 택하자. [명제 10](#prop10){: data-lid="0per8" }에 의하여 $\varphi$는 $\psi\in\Aut(C,p_1,\ldots,p_n)$에 해당하고, [정리 12](#thm12){: data-lid="ev2lt" }에 의하여 $\psi$의 order는 유한하다. $\varphi$의 action은 universal family의 automorphism으로 들어올려지고 $x$ 위에서 이는 $\psi$이므로, $\varphi$의 $x$에서의 cotangent map은 [§Teichmüller 공간, ⁋명제 17](/ko/math/moduli_of_curves/teichmuller_spaces#prop17){: data-lid="rpic1" }의 동일시 아래에서 $V=H^0(C,\omega_C^{\otimes2}(D))$ 위의 $\psi$의 action이다. 따라서 $\psi$는 $V$ 위에 자명하게 작용한다. 

우선 $\psi$의 order가 소수 $p$라 하자. Quotient map $q:C\rightarrow C'=C/\langle\psi\rangle$에 대하여 $C'$의 genus를 $h$, branch point의 개수를 $r$이라 하자. $p_1,\ldots,p_n$은 $\psi$의 fixed point이므로 $n\leq r$이다. Fixed point의 근방에서 $w=z^p$인 좌표를 택하면 $\dd{w}^2=p^2z^{2p-2}\dd{z}^2$이므로, $w=0$에서 order $m$의 pole을 갖는 $C'$의 quadratic differential은 $z=0$에서 order $mp-2p+2$의 pole을 갖는다. 이 값은 $m\leq1$이면 $0$ 이하이고 $m\geq2$이면 $2$ 이상이다. 따라서 $V$의 $\psi$-invariant subspace는 branch point들의 합 $D'$에 대한 $H^0(C',\omega_{C'}^{\otimes2}(D'))$이다. [\[리만 곡면\] §정칙사상과 Riemann–Hurwitz 공식, ⁋정리 11](/ko/math/riemann_surfaces/holomorphic_maps#thm11){: data-lid="7w6y1" }에 의하여

$$2g-2=p(2h-2)+r(p-1)\tag{1}$$

이고, $0<2g-2+n\leq p(2h-2)+r(p-1)+r=p(2h-2+r)$이므로 $2h-2+r>0$이다. 그럼 invariant subspace의 차원은 $3h-3+r$이고, 이것이 $\dim V=3g-3+n$과 같아야 한다. 식 (1)을 이용하면 차이는

$$(3g-3+n)-(3h-3+r)=3(p-1)(h-1)+\frac{3p-5}{2}r+n$$

이다. $h\geq2$이면 이는 양수이고, $h=1$이면 $r>0$이므로 역시 양수이다. $h=0$이면 $r=2+2g/(p-1)$이고, 이를 대입하면 차이는

$$3g-2+n-\frac{2g}{p-1}$$

이다. $p\geq3$이면 이는 $2g-2+n>0$ 이상이고, $p=2$이면 $g+n-2$이다. $g+n=2$이고 $2g-2+n>0$인 것은 $(1,1)$과 $(2,0)$뿐이며, 이 경우 $h=0$이고 $p=2$이므로 $\psi$는 hyperelliptic involution이다. 

일반적으로 $\varphi\neq1$이 kernel에 속하면 그 적당한 거듭제곱은 소수 order를 가지므로, $(1,1)$과 $(2,0)$ 이외의 경우에는 action이 effective이다. 남은 두 경우에 $\psi$가 $V$ 위에 자명하게 작용한다 하자. $(1,1)$이면 $V$는 $\dd{z}^2$으로 생성되고 $\psi$는 $\alpha\in\mathbb{C}^\times$의 곱이므로 $\alpha^2=1$이다. $(2,0)$이면 $\psi$의 $H^0(C,\omega_C)$ 위의 두 eigenvalue $\lambda_1,\lambda_2$는, $V$가 두 eigenvector $\omega_1,\omega_2$의 곱 $\omega_1^2,\omega_1\omega_2,\omega_2^2$을 포함하므로 $\lambda_1^2=\lambda_1\lambda_2=\lambda_2^2=1$을 만족하고, 따라서 $\lambda_1=\lambda_2=\pm1$이다. 그럼 $\psi$는 canonical map $C\rightarrow\mathbb{P}^1$의 fiber를 보존하고, 이는 degree $2$의 map이므로 ([\[리만 곡면\] §Canonical map, ⁋정리 2](/ko/math/riemann_surfaces/canonical_maps#thm2){: data-lid="bdr0z" }) $\psi$는 identity이거나 hyperelliptic involution이다. 따라서 어느 경우든 kernel의 order는 많아야 $2$이다. 

거꾸로 $(g,n)$이 $(1,1)$ 또는 $(2,0)$이면, 한 점 $x=[C,f]$에서 hyperelliptic involution $\iota$에 해당하는 $\varphi\in\operatorname{Mod}_{g,n}$을 생각하자. 위의 계산에서 $V$의 invariant subspace의 차원과 $\dim V$가 같으므로 $\varphi$는 $x$에서의 tangent space 위에 자명하게 작용한다. $x$를 원점으로 하는 local coordinate들로 이루어진 vector-valued function $\zeta$를 $\frac{1}{2}(\zeta+\zeta\circ\varphi)$로 바꾸면 이는 여전히 $x$에서의 local coordinate이고 $\varphi$에 대하여 invariant이므로, $\varphi$는 $x$의 근방에서 identity이다. $\operatorname{Teich}_{g,n}$은 connected이므로 holomorphic map $\varphi$는 identity이다. 
:::

따라서 $(1,1)$과 $(2,0)$ 이외의 경우 일반적인 $(C,p_1,\ldots,p_n)$은 nontrivial automorphism을 갖지 않는다. 특히 marked point를 갖는 genus $2$의 곡선이나 두 점 이상을 갖는 타원곡선도 그러하다. 이는 marked point의 순서를 기억하기 때문이다. 점들을 서로 바꾸는 것을 허용하면 $(0,4)$에서는 네 점의 cross ratio를 보존하는 order $4$의 group이, $(1,2)$에서는 두 점을 서로 바꾸는 $z\mapsto p_1+p_2-z$가 모든 곡선에 작용한다. 

## Moduli space의 rational cohomology

$\operatorname{Teich}_{g,n}$이 contractible이므로, 만일 $\operatorname{Mod}_{g,n}$의 action이 자유로웠다면 $M_{g,n}$은 $\operatorname{Mod}_{g,n}$의 classifying space가 되었을 것이다. 실제로는 automorphism을 갖는 곡선에서 stabilizer가 자명하지 않지만, 이들은 유한하므로 rational coefficient로는 보이지 않는다. 

::: 보조정리 14
1. Finite group $G$가 manifold $Y$ 위에 smooth하게 작용하면, quotient map $q:Y\rightarrow Y/G$에 대하여 $q^\ast:H^k(Y/G;\mathbb{Q})\rightarrow H^k(Y;\mathbb{Q})^G$는 isomorphism이다. 
2. $\Gamma'$이 group $\Gamma$의 유한한 index의 normal subgroup이면 $H^k(\Gamma;\mathbb{Q})\cong H^k(\Gamma';\mathbb{Q})^{\Gamma/\Gamma'}$이다. 
:::
::: 증명
$\mathbb{Q}$ 위의 vector space에 finite group $G$가 작용할 때 $G$-invariant를 취하는 functor는, averaging operator $\lvert G\rvert^{-1}\sum_{\sigma\in G}\sigma$가 있으므로 exact이다. 

1. $q$는 finite fiber를 갖는 closed map이므로 $q_\ast$는 exact이고 $H^k(Y;\mathbb{Q})=H^k(Y/G;q_\ast\mathbb{Q})$이다. $q_\ast\mathbb{Q}$의 $\bar{y}$에서의 stalk는 fiber $q^{-1}(\bar{y})$ 위의 함수들의 공간이고 $G$는 이 fiber에 transitive하게 작용하므로 $(q_\ast\mathbb{Q})^G=\mathbb{Q}$이다. 따라서 averaging으로 얻는 direct sum decomposition에서 $H^k(Y/G;\mathbb{Q})=H^k(Y/G;q_\ast\mathbb{Q})^G$이다. $Y/G$는 local하게 Euclidean space를 finite group의 linear action으로 나눈 것이므로 locally contractible이고, sheaf cohomology는 singular cohomology와 같다. 

2. $\mathbb{Z}$의 free $\mathbb{Z}\Gamma$-resolution $F_\bullet$은 free $\mathbb{Z}\Gamma'$-resolution이기도 하고, $\Hom_{\mathbb{Z}\Gamma}(F_\bullet,\mathbb{Q})=\Hom_{\mathbb{Z}\Gamma'}(F_\bullet,\mathbb{Q})^{\Gamma/\Gamma'}$이다. Invariant를 취하는 functor가 exact이므로 group cohomology의 정의에서 주장을 얻는다. ([\[호몰로지 대수학\] §군 코호몰로지, ⁋정의 3](/ko/math/homological_algebra/group_cohomology#def3){: data-lid="owh3o" })
:::

::: 보조정리 15
$2g-2+n>0$이라 하자. $\psi\in\Aut(C,p_1,\ldots,p_n)$이 $H_1(C;\mathbb{Z}/3)$ 위에 자명하게 작용하면 $\psi=\id$이다. 
:::
::: 증명
$g=0$이면 $\Aut(C,p_1,\ldots,p_n)$이 자명하므로 $g\geq1$이라 하자. $\psi\neq\id$이면 [정리 12](#thm12){: data-lid="zfl1g" }에 의하여 $\psi$의 order는 유한하므로, $\psi$를 적당한 거듭제곱으로 바꾸어 그 order가 소수 $p$라 하자. $H_1(C;\mathbb{Z})$ 위의 $\psi$의 행렬을 $M$이라 하면 $M\equiv1\pmod3$이다. $M\neq1$이라 하고 $M=1+3^kN$, $k\geq1$, $N\not\equiv0\pmod3$으로 적자. $M^p=1$에서

$$pN+\binom{p}{2}3^kN^2+\cdots+3^{(p-1)k}N^p=0$$

이다. $p\neq3$이면 이는 $pN\equiv0\pmod3$이 되어 모순이다. $p=3$이면 $3N+3^{k+1}N^2+3^{2k}N^3=0$이고, $3$으로 나누면 $N\equiv0\pmod3$이 되어 역시 모순이다. 따라서 $M=1$이다. 

[보조정리 14](#lem14){: data-lid="gx3al" }에 의하여 $H^1(C/\langle\psi\rangle;\mathbb{Q})\cong H^1(C;\mathbb{Q})^{\langle\psi\rangle}=H^1(C;\mathbb{Q})$이므로 $C/\langle\psi\rangle$의 genus도 $g$이다. Fixed point의 개수를 $r$이라 하면 Riemann–Hurwitz 공식은 $2g-2=p(2g-2)+r(p-1)$이고, 따라서 $2g-2+r=0$이다. $n\leq r$이므로 이는 $2g-2+n>0$에 모순이다. 
:::

::: 정리 16
$2g-2+n>0$이면 모든 $k$에 대하여

$$H^k(M_{g,n};\mathbb{Q})\cong H^k(\operatorname{Mod}_{g,n};\mathbb{Q})$$

이다. 특히 $k>6g-6+2n$이면 $H^k(\operatorname{Mod}_{g,n};\mathbb{Q})=0$이다. 
:::
::: 증명
$\Gamma=\operatorname{Mod}_{g,n}$이라 하고, $\Gamma'$을 $\Gamma\rightarrow\Aut H_1(\overline{S};\mathbb{Z}/3)$의 kernel이라 하자. $\Gamma'$은 유한한 index의 normal subgroup이고, $G=\Gamma/\Gamma'$이라 하자. [명제 10](#prop10){: data-lid="jj06h" }과 [보조정리 15](#lem15){: data-lid="6nj7y" }에 의하여 $\Gamma'$은 $\operatorname{Teich}_{g,n}$ 위에 자유롭게 작용하고, [정리 12](#thm12){: data-lid="1k84d" }에 의하여 이 action은 properly discontinuous이다. 따라서 $Y=\operatorname{Teich}_{g,n}/\Gamma'$은 manifold이고 $\operatorname{Teich}_{g,n}\rightarrow Y$는 그 universal cover이다. 

$\operatorname{Teich}_{g,n}$의 singular chain complex $C_\bullet$은 contractibility에 의하여 $\mathbb{Z}$의 resolution이고, free $\mathbb{Z}\Gamma'$-module들로 이루어져 있으며, $\Gamma$가 작용한다. $\mathbb{Z}$의 free $\mathbb{Z}\Gamma$-resolution $F_\bullet$에서 $C_\bullet$으로의 $\Gamma$-equivariant chain map을 택하자. 이는 $\mathbb{Z}\Gamma'$ 위에서는 두 free resolution 사이의 chain homotopy equivalence이므로, isomorphism

$$H^k(Y;\mathbb{Q})=H^k\bigl(\Hom_{\mathbb{Z}\Gamma'}(C_\bullet,\mathbb{Q})\bigr)\rightarrow H^k\bigl(\Hom_{\mathbb{Z}\Gamma'}(F_\bullet,\mathbb{Q})\bigr)=H^k(\Gamma';\mathbb{Q})$$

를 유도하고, 이는 $G$의 action과 양립한다. 양변에서 $G$-invariant를 취하면 [보조정리 14](#lem14){: data-lid="37c64" }에 의하여 왼쪽은 $H^k(Y/G;\mathbb{Q})=H^k(M_{g,n};\mathbb{Q})$이고 오른쪽은 $H^k(\Gamma;\mathbb{Q})$이다. 마지막 주장은 $Y$가 $6g-6+2n$차원 manifold라는 것에서 나온다. 
:::

$g\geq1$일 때 $\Sp_{2g}(\mathbb{Z})$는 primitive vector $v$에 대한 transvection $z\mapsto z+(z\cdot v)v$들로 생성되고, 이러한 $v$는 simple closed curve의 class이므로 [명제 4](#prop4){: data-lid="87rod" }에 의하여 $\operatorname{Mod}_{g,n}\rightarrow\Sp_{2g}(\mathbb{Z})$는 전사이다. $\Sp_{2g}(\mathbb{Z})\rightarrow\Sp_{2g}(\mathbb{Z}/3)$ 또한 전사이므로, 증명에 사용한 $Y$는 $n$-pointed genus $g$ curve와 $H_1(C;\mathbb{Z}/3)$의 symplectic basis의 쌍들의 moduli space이다. 이러한 쌍은 [보조정리 15](#lem15){: data-lid="79ocx" }에 의하여 nontrivial automorphism을 갖지 않으므로, [§곡선의 family, ⁋정리 9](/ko/math/moduli_of_curves/families_of_curves#thm9){: data-lid="5hyol" }에서와 같은 fine moduli space의 장애물이 사라지고, $M_{g,n}$은 manifold를 finite group으로 나눈 것이 된다. 

::: 예시 17
$(g,n)=(1,1)$이라 하자. $\operatorname{Teich}_{1,1}=\mathbb{H}$이고 $\operatorname{Mod}_{1,1}\cong\SL_2(\mathbb{Z})$이며, $M_{1,1}$은 [\[스택\] §모듈라이 공간, ⁋예시 9](/ko/math/stacks/moduli_spaces#ex9){: data-lid="3skc2" }의 $\mathbb{A}^1_j=\mathbb{C}$이므로 contractible이다. 따라서 [정리 16](#thm16){: data-lid="bdpo3" }에 의하여 $k>0$이면 $H^k(\SL_2(\mathbb{Z});\mathbb{Q})=0$이다. 

같은 결과는 $\mathbb{Z}$ 계수로는 성립하지 않는다. Short exact sequence $0\rightarrow\mathbb{Z}\rightarrow\mathbb{Q}\rightarrow\mathbb{Q}/\mathbb{Z}\rightarrow0$이 유도하는 long exact sequence에서

$$H^2(\SL_2(\mathbb{Z});\mathbb{Z})\cong H^1(\SL_2(\mathbb{Z});\mathbb{Q}/\mathbb{Z})=\Hom(\SL_2(\mathbb{Z}),\mathbb{Q}/\mathbb{Z})$$

이다. [예시 5](#ex5){: data-lid="bj2t5" }의 $T_a,T_b$는 $\SL_2(\mathbb{Z})$를 생성하고, braid relation에 의하여 $\SL_2(\mathbb{Z})$의 abelianization에서 같은 원소가 되며, $(T_aT_b)^6=1$이므로 그 원소의 order는 $12$의 약수이다. 한편 $\SL_2(\mathbb{Z})\rightarrow\SL_2(\mathbb{Z}/2)$는 전사이고, $\SL_2(\mathbb{Z}/2)$는 세 nonzero vector의 permutation group $\mathfrak{S}_3$과 같으므로 sign은 $\SL_2(\mathbb{Z})$에서 $\mathbb{Z}/2$로의 전사를 준다. 따라서 $H^2(\SL_2(\mathbb{Z});\mathbb{Z})\neq0$이지만 $H^2(M_{1,1};\mathbb{Z})=0$이다. 실제로 이 abelianization은 $\mathbb{Z}/12$이다. 
:::

이 차이는 coarse space가 stabilizer를 잊기 때문에 생긴다. Quotient stack $[\operatorname{Teich}_{g,n}/\operatorname{Mod}_{g,n}]$의 cohomology는 $\operatorname{Teich}_{g,n}$이 contractible이므로 임의의 coefficient에 대하여 $\operatorname{Mod}_{g,n}$의 group cohomology와 같다. 

## Node 둘레의 monodromy

마지막으로 곡선이 node를 얻으며 퇴화하는 경우를 살펴보자. $\Delta\subseteq\mathbb{C}$를 $0$을 중심으로 하는 disk라 하고 $\Delta^\ast=\Delta\setminus\{0\}$이라 하자. $\pi:\mathcal{C}\rightarrow\Delta$가 smooth complex surface $\mathcal{C}$로부터의 proper holomorphic map이고, connected fiber를 가지며, $\Delta^\ast$ 위에서 genus $g$의 곡선들의 family라 하자. $\Delta^\ast$ 위에서 $\pi$는 smooth fiber bundle이므로, $\varepsilon\in\Delta^\ast$에서 시작하여 $0$을 반시계방향으로 한 바퀴 도는 loop $\varepsilon e^{i\theta}$를 따라 fiber들을 이어 가면 diffeomorphism $\mathcal{C}_\varepsilon\rightarrow\mathcal{C}_\varepsilon$의 isotopy class $h$를 얻는다. 이를 $\pi$의 *monodromy*라 부른다. 

$\mathcal{C}_0$의 유일한 singular point $x_0$이 node라 하고, $x_0$의 근방의 좌표 $(x,y)$를 $\pi=xy$가 되도록 택하자. 좌표와 $\Delta$의 parameter에 상수를 곱하여 $B=\{\lvert x\rvert\leq1,\lvert y\rvert\leq1\}$이 이 근방에 포함된다 하고, $\varepsilon>0$을 작은 실수라 하자. $\mathcal{C}_\varepsilon\cap B$는 $x$를 좌표로 하는 annulus $\{\varepsilon\leq\lvert x\rvert\leq1\}$이고, simple closed curve

$$\delta=\{(x,\varepsilon/x):\lvert x\rvert=\sqrt{\varepsilon}\}\subseteq\mathcal{C}_\varepsilon$$

은 $\varepsilon\rightarrow0$일 때 $x_0$으로 줄어든다. 이를 이 node의 *vanishing cycle*이라 부른다. 

::: 정리 18 (Picard–Lefschetz)
위의 상황에서 monodromy $h$는 $T_\delta^{-1}$과 같다. 따라서 임의의 $z\in H_1(\mathcal{C}_\varepsilon;\mathbb{Z})$에 대하여

$$h_\ast(z)=z-(z\cdot\delta)\delta=z+(\delta\cdot z)\delta$$

이다. 
:::
::: 증명
$\pi$는 $\mathcal{C}\setminus\{x_0\}$에서 submersion이다. $t=\pi(x,y)$라 할 때, $\partial B$ 중 $\lvert x\rvert=1$인 부분은 $(x,t)$를, $\lvert y\rvert=1$인 부분은 $(y,t)$를 좌표로 갖는다. $\Delta$를 줄이면 $\pi$는 $\mathcal{C}\setminus\interior B$ 위에서 proper submersion이고 이는 $\partial B$로 제한해도 그러하므로, boundary가 있는 경우의 Ehresmann 정리에 의하여 $\mathcal{C}\setminus\interior B$는 $\Delta$ 위에서 자명한 bundle이고, 그 trivialization을 $\partial B$의 근방에서 위의 좌표가 정하는 것과 같도록 택할 수 있다. 즉 $\theta$에 대한 transport를, $B$ 바깥에서는 이 trivialization에 의하여 정의하되 $\lvert x\rvert=1$ 근방에서는 $x$를, $\lvert y\rvert=1$ 근방에서는 $y$를 보존하도록 할 수 있다. $\Delta$ 전체에서 자명하므로 $\theta=2\pi$일 때 이 transport는 $B$ 바깥에서 identity이다. 

$B$ 안에서는 $\log\lvert x\rvert$의 smooth function $\chi$를, $\lvert x\rvert=\varepsilon$의 근방에서 $1$이고 $\lvert x\rvert=1$의 근방에서 $0$이며 monotone이도록 택하고

$$h_\theta:\mathcal{C}_\varepsilon\cap B\rightarrow\mathcal{C}_{\varepsilon e^{i\theta}}\cap B;\qquad(x,y)\mapsto\bigl(xe^{i\theta\chi},ye^{i\theta(1-\chi)}\bigr)$$

으로 정의하자. 두 성분의 곱은 $\varepsilon e^{i\theta}$이고, $\lvert x\rvert=1$의 근방에서는 $x$를, $\lvert y\rvert=1$의 근방에서는 $y$를 보존하므로 이는 $B$ 바깥에서의 transport와 이어진다. 따라서 $h$는 $B$ 바깥에서 identity이고 $B$ 안에서 $x\mapsto xe^{2\pi i\chi}$이다. 

$\log x=\sigma+i\phi$로 적으면 annulus $\mathcal{C}_\varepsilon\cap B$는 $\sigma\in[\log\varepsilon,0]$과 $\phi\in\mathbb{R}/2\pi\mathbb{Z}$를 좌표로 갖고, 그 orientation은 $\dd{\sigma}\wedge\dd{\phi}$이다. 이 좌표에서 $h$는 $(\sigma,\phi)\mapsto(\sigma,\phi+2\pi\chi(\sigma))$이고 $\chi$는 $1$에서 $0$으로 감소한다. $T_\delta$는 [정의 3](#def3){: data-lid="cdq81" }에 의하여 이 식에서 $\chi$를 $0$에서 $1$로 증가하는 함수로 바꾼 것이고, $\chi$와 $\chi-1$은 같은 map을 정의하므로 $h=T_\delta^{-1}$이다. 마지막 식은 [명제 4](#prop4){: data-lid="oaab6" }에서 $k=-1$로 둔 것이다. 
:::

$\pi$가 $x_0$을 지나지 않는 서로소인 section들을 가지면 위의 trivialization을 이들과 양립하도록 택할 수 있으므로, 같은 결과가 $\operatorname{Mod}_{g,n}$에서 성립한다. 또 $\mathcal{C}_0$이 여러 개의 node를 가지면 서로소인 $B$들을 택하여 같은 논증을 적용할 수 있고, vanishing cycle $\delta_1,\ldots,\delta_r$에 대하여 $h=T_{\delta_1}^{-1}\cdots T_{\delta_r}^{-1}$을 얻는다. $\mathcal{C}$가 $xy=t^k$ 꼴의 점을 갖는 경우는 local하게 $xy=s$를 $s=t^k$로 당긴 것이고, $t$가 $0$을 한 바퀴 돌 때 $s$는 $k$바퀴 돌므로 이 node의 기여는 $T_\delta^{-k}$이다. 

::: 예시 19
[정리 18](#thm18){: data-lid="yy68l" }의 부호를 genus $1$에서 독립적으로 확인하자. $0<\lvert q\rvert<1$에 대하여 $E_q=\mathbb{C}^\times/q^\mathbb{Z}$라 하자. 이들은 $q=0$에서 node 하나를 갖는 rational curve로 연장되는 Weierstrass 방정식의 family를 이루고, 그 discriminant $q\prod_{m\geq1}(1-q^m)^{24}$는 $q=0$에서 simple zero를 가지므로 total space는 smooth이다. $q=e^{2\pi i\tau}$로 적고 $\mathbb{C}^\times$의 좌표를 $e^{2\pi iz}$로 두면 $E_q=\mathbb{C}/(\mathbb{Z}+\mathbb{Z}\tau)$이다. $0$에서 $1$과 $\tau$로의 선분에 해당하는 class를 각각 $a,b$라 하면 $\operatorname{Im}\tau>0$이므로 $a\cdot b=1$이다. $a$는 $\mathbb{C}^\times$의 원 $\lvert e^{2\pi iz}\rvert=\text{상수}$이고, 이것이 vanishing cycle $\delta$이다. 

$q$가 $0$을 반시계방향으로 한 바퀴 돌면 $\tau$는 $\tau+1$로 이어지므로, $1$과 $\tau$로의 선분은 각각 $1$과 $\tau+1$로의 선분으로 옮겨진다. 따라서

$$h_\ast(a)=a,\qquad h_\ast(b)=a+b$$

이다. 이는 $h_\ast(b)=b+(\delta\cdot b)\delta$와 일치하고, [예시 5](#ex5){: data-lid="7v4ne" }의 $T_a(b)=b-a$의 역이다. $\delta=-a$로 두어도 결과는 같다. 
:::

[명제 2](#prop2){: data-lid="lmrt3" }에 의하여 genus $1$에서는 homology 위의 monodromy가 $h$를 결정한다. Genus가 $2$ 이상이면 이는 성립하지 않는다. 

::: 예시 20
$g\geq2$라 하고, $\mathcal{C}_0$이 genus가 각각 $i\geq1$과 $g-i\geq1$인 두 smooth curve를 한 점에서 붙인 것이라 하자. $\mathcal{C}_\varepsilon\setminus\delta$는 두 component를 가지므로 $[\delta]=0$이고, [정리 18](#thm18){: data-lid="ydr5e" }에 의하여 $h_\ast$는 $H_1(\mathcal{C}_\varepsilon;\mathbb{Z})$ 위의 identity이다. 그러나 양쪽의 genus가 모두 $1$ 이상이므로 $\delta$는 essential이고, [명제 10](#prop10){: data-lid="5j5ak" }에 의하여 $h=T_\delta^{-1}$은 무한한 order를 갖는다. 따라서 $\Delta^\ast$ 위의 family는 $\Delta$를 어떻게 줄이고 $t=s^k$로 어떻게 당기더라도 $\Delta$ 위의 smooth curve의 family로 연장되지 않는다. 만일 연장된다면 monodromy가 $\operatorname{Mod}_g$에서 자명해야 하기 때문이다. 이는 $\mathcal{C}_0$이 stable curve이고 stable curve로의 연장이 유일하다는 [§Stable reduction 정리, ⁋정리 8](/ko/math/moduli_of_curves/stable_reduction#thm8){: data-lid="vrwcn" }과도 맞는다. Homology 위의 monodromy, 따라서 $H^1(\mathcal{C}_t;\mathbb{Z})$들이 이루는 local system만으로는 이를 알 수 없다. 
:::

---

**참고문헌**

**[FM]** B. Farb and D. Margalit, *A primer on mapping class groups*, Princeton Mathematical Series 49, Princeton University Press, 2012.  
**[ACG]** E. Arbarello, M. Cornalba and P. A. Griffiths, *Geometry of algebraic curves*, Vol. II, Grundlehren der mathematischen Wissenschaften 268, Springer, 2011.  
**[Hum]** S. P. Humphries, *Generators for the mapping class group*, in *Topology of low-dimensional manifolds*, Lecture Notes in Mathematics 722, Springer, 1979, 44–47.  
**[Wol]** S. Wolpert, *The length spectra as moduli for compact Riemann surfaces*, Annals of Mathematics 109 (1979), 323–351.
