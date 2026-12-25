---
title: "Serre spectral sequence의 응용"
description: "Serre spectral sequence의 곱 구조를 이용하여 sphere의 loop space의 cohomology ring을 계산하고, Serre class를 이용한 Hurewicz 정리로 sphere의 homotopy group의 유한성을 증명한다. 마지막으로 3차원 sphere의 네 번째 homotopy group과 첫째 stable homotopy group을 결정한다."
excerpt: "Loop space의 cohomology, Serre class와 mod C Hurewicz 정리, sphere의 homotopy group의 유한성과 첫째 stable stem의 계산"

categories: [Math / Algebraic Topology]
permalink: /ko/math/algebraic_topology/applications_of_serre_spectral_sequence
sidebar: 
    nav: "algebraic_topology-ko"

date: 2026-12-22
weight: 21

published: false

---

[§호모토피의 계산, ⁋정리 15](/ko/math/algebraic_topology/fibrations#thm15){: data-lid="nmck5" }의 spectral sequence는 fibration의 base space와 fiber의 cohomology를 total space의 cohomology와 연결한다. 우리는 앞에서 path fibration $\Omega B\rightarrow PB\rightarrow B$와 homotopy fiber를 통해 homotopy group만을 다루는 fibration들을 얻었으므로, 여기에 이 spectral sequence를 적용하면 homotopy group에 대한 정보를 얻을 수 있다. 이번 글에서는 이 방법으로 sphere의 homotopy group이 대부분 유한함을 보이고, $\pi_4(S^3)$을 계산한다.

Homotopy fiber와 Postnikov tower의 표기는 [§Postnikov tower와 obstruction theory](/ko/math/algebraic_topology/postnikov_towers){: data-lid="64zq0" }의 것을 따른다. 계수를 적지 않은 homology와 cohomology는 $\mathbb{Z}$ 계수이다.

## 곱 구조와 edge homomorphism

우리가 사용할 것은 정수 계수 cohomology의 spectral sequence뿐만 아니라, 그 곱 구조와 homology에 대한 같은 결과이다. [§호모토피의 계산, ⁋정리 15](/ko/math/algebraic_topology/fibrations#thm15){: data-lid="ckceq" }에서와 마찬가지로 이들은 증명하지 않고 사용한다.

::: 정리 1 (Serre)
Commutative ring $R$과 Serre fibration $F\overset{i}{\rightarrow}E\overset{p}{\rightarrow}B$에 대하여, $B$와 $F$가 path-connected이고 $\pi_1(B)$가 $H^\bullet(F;R)$과 $H_\bullet(F;R)$에 자명하게 작용한다 하자.

1. First-quadrant spectral sequence

    $$E_2^{p,q}=H^p\bigl(B;H^q(F;R)\bigr)\Rightarrow H^{p+q}(E;R),\qquad d_r:E_r^{p,q}\rightarrow E_r^{p+r,q-r+1}$$

    이 존재한다. 각각의 $E_r$은 곱을 가지며, $x\in E_r^{p,q}$에 대하여

    $$d_r(xy)=d_r(x)y+(-1)^{p+q}xd_r(y)$$

    이다. $E_2^{p,q}\times E_2^{s,t}\rightarrow E_2^{p+s,q+t}$는 cup product의 $(-1)^{qs}$배이고, $E_{r+1}$의 곱은 $E_r$의 곱이, $E_\infty$의 곱은 $H^\bullet(E;R)$의 cup product가 유도한 것이다.
2. First-quadrant spectral sequence

    $$E^2_{p,q}=H_p\bigl(B;H_q(F;R)\bigr)\Rightarrow H_{p+q}(E;R),\qquad d^r:E^r_{p,q}\rightarrow E^r_{p-r,q+r-1}$$

    이 존재한다.
3. 다음의 네 합성

    $$H^n(B;R)=E_2^{n,0}\twoheadrightarrow E_\infty^{n,0}\hookrightarrow H^n(E;R),\qquad H^n(E;R)\twoheadrightarrow E_\infty^{0,n}\hookrightarrow E_2^{0,n}=H^n(F;R)$$

    $$H_n(F;R)=E^2_{0,n}\twoheadrightarrow E^\infty_{0,n}\hookrightarrow H_n(E;R),\qquad H_n(E;R)\twoheadrightarrow E^\infty_{n,0}\hookrightarrow E^2_{n,0}=H_n(B;R)$$

    은 차례로 $p^\ast,i^\ast,i_\ast,p_\ast$이다.
:::

셋째 결과의 합성들을 *edge homomorphism*이라 부른다. $q=0$인 행으로 들어오는 $d_r$들이 없애는 것이 정확히 $p^\ast$의 kernel이고, $p=0$인 열에서 모든 $d_r$이 $0$인 원소가 정확히 $i^\ast$의 image라는 뜻이다. 앞으로 다룰 fibration의 base space는 모두 단순연결이므로 action에 대한 가정은 항상 성립한다.

각각의 $H^q(F;R)$이 finitely generated free $R$-module이면 $E_2^{p,q}\cong H^p(B;R)\otimes_RH^q(F;R)$이고, 이 때 $b\in H^p(B;R)$과 $x\in H^q(F;R)$이 정하는 $E_2^{p,q}$의 원소는 $E_2^{p,0}$의 원소와 $E_2^{0,q}$의 원소의 곱 $bx$이다.

## Sphere의 loop space

$n\geq 2$에 대하여 path fibration $\Omega S^n\rightarrow PS^n\rightarrow S^n$을 생각하자. $PS^n$은 contractible이므로 이 spectral sequence의 $E_\infty$는 $E_\infty^{0,0}=\mathbb{Z}$뿐이고, 이 조건이 $H^\bullet(\Omega S^n)$을 결정한다.

::: 명제 2
$n\geq 2$라 하자. $H^q(\Omega S^n)$은 $q$가 $n-1$의 배수이면 $\mathbb{Z}$이고 그렇지 않으면 $0$이다. $H^{k(n-1)}(\Omega S^n)$의 generator $x_k$들을 적당히 고르면 $x_0=1$이고 다음이 성립한다.

1. $n$이 홀수이면 $x_1^k=k!x_k$이다.
2. $n$이 짝수이면 $x_1^2=0$, $x_1x_{2k}=x_{2k+1}$, $x_2^k=k!x_{2k}$이다.
:::
::: 증명
$s\in H^n(S^n)$을 generator라 하자. $E_2^{p,q}$는 $p=0,n$에서만 $H^q(\Omega S^n)$이고 나머지는 $0$이므로 $0$이 아닐 수 있는 미분은 $d_n$뿐이다.

{% diagram Math/Algebraic_Topology/Applications_of_Serre_Spectral_Sequence-1.svg width="21.91em" alt="path fibration의 spectral sequence" %}

$E_\infty^{p,q}$가 $(p,q)=(0,0)$을 제외하고 $0$이므로, 모든 $q>0$에 대하여

$$d_n:H^q(\Omega S^n)=E_n^{0,q}\rightarrow E_n^{n,q-n+1}=sH^{q-n+1}(\Omega S^n)$$

은 isomorphism이고 $q<n-1$이면 우변은 $0$이다. 따라서 $H^\bullet(\Omega S^n)$의 덧셈 구조를 얻고, $x_0=1$에서 시작하여 $d_n(x_k)=sx_{k-1}$이도록 generator $x_k$들을 고를 수 있다. $s$와 $x_k$의 degree의 곱은 $kn(n-1)$로 짝수이므로 $s$는 모든 $x_k$와 commute한다.

$n$이 홀수이면 $x_1$의 degree $n-1$은 짝수이므로 $d_n(x_1^k)=kx_1^{k-1}s$이다. $x_1^{k-1}=(k-1)!x_{k-1}$이라 하면 $d_n(x_1^k)=k!sx_{k-1}=d_n(k!x_k)$이고, $d_n$이 단사이므로 $x_1^k=k!x_k$이다.

$n$이 짝수이면 $x_1$의 degree는 홀수이고 $H^{2(n-1)}(\Omega S^n)$은 torsion-free이므로 $x_1^2=0$이다. $x_{2k-1}=x_1x_{2k-2}$라 하면 $x_1x_{2k-1}=0$이므로

$$d_n(x_1x_{2k})=sx_{2k}-x_1sx_{2k-1}=sx_{2k}=d_n(x_{2k+1})$$

이고, 따라서 $x_1x_{2k}=x_{2k+1}$이다. 마지막으로 $x_2$의 degree는 짝수이므로, $x_2^{k-1}=(k-1)!x_{2k-2}$라 하면

$$d_n(x_2^k)=kx_2^{k-1}sx_1=k!sx_1x_{2k-2}=k!sx_{2k-1}=d_n(k!x_{2k})$$

이고 $x_2^k=k!x_{2k}$이다.
:::

$n$이 홀수일 때에는 $x_jx_k=\binom{j+k}{j}x_{j+k}$이고, 이러한 곱을 갖는 ring을 *divided power algebra*라 부른다. 이를 polynomial ring과 비교하면 cohomology의 덧셈 구조만으로는 보이지 않는 차이를 알 수 있다. $\Omega S^3$과 $\CP^\infty$의 cohomology는 모두 짝수 degree마다 $\mathbb{Z}$이지만, $H^4(\CP^\infty)$은 $H^2(\CP^\infty)$의 generator의 제곱이 생성하는 반면 $H^4(\Omega S^3)$에서 $x_1^2$은 generator의 $2$배이다. 따라서 두 공간은 homotopy equivalent하지 않다. 또 $\mathbb{Q}$ 계수로는 $k!$이 unit이므로 이 차이는 사라진다.

## Serre class

$\pi_n(S^k)$을 직접 계산하는 것은 어렵지만, 이 group이 유한한지 혹은 어떤 prime $p$에 대한 $p$-torsion을 갖는지를 판정하는 것은 훨씬 쉽다. Serre의 방법은 무시하려는 group들을 모아 두고, 이 group들을 $0$처럼 취급하면서 Hurewicz 정리를 그대로 증명하는 것이다.

::: 정의 3
Abelian group들의 모임 $\mathcal{C}$가 $0$을 포함하고 isomorphism에 대하여 닫혀 있으며 다음을 만족할 때 이를 *Serre class*라 부른다.

1. Short exact sequence $0\rightarrow A'\rightarrow A\rightarrow A''\rightarrow 0$에 대하여, $A\in\mathcal{C}$인 것은 $A',A''\in\mathcal{C}$인 것과 동치이다.
2. $A,B\in\mathcal{C}$이면 $A\otimes B,\Tor(A,B)\in\mathcal{C}$이다.
3. $A\in\mathcal{C}$이면 모든 $i>0$에 대하여 $H_i(K(A,1))\in\mathcal{C}$이다.
:::

첫째 조건에 의하여 $\mathcal{C}$는 subgroup, quotient group, extension에 대하여 닫혀 있다. 둘째 조건은 base space와 fiber의 homology가 $\mathcal{C}$에 속할 때 Serre spectral sequence의 $E^2$ 항도 $\mathcal{C}$에 속하게 하는 데에, 셋째 조건은 $K(A,n)$의 homology에 대한 귀납법을 $n=1$에서 시작하는 데에 쓰인다. 문헌에 따라 첫째 조건만을 Serre class의 정의로 하고, 나머지는 필요할 때 추가로 가정하기도 한다. Homomorphism의 kernel과 cokernel이 모두 $\mathcal{C}$에 속할 때 이를 *$\mathcal{C}$-isomorphism*이라 부른다.

::: 명제 4
다음의 모임들은 Serre class이다.

1. Finitely generated abelian group들의 모임 $\mathcal{C}_{\mathrm{fg}}$.
2. Finite abelian group들의 모임 $\mathcal{C}_{\mathrm{fin}}$.
3. Prime $p$에 대하여, order가 $p$와 서로소인 finite abelian group들의 모임 $\mathcal{C}_{p'}$.
:::
::: 증명
첫째와 둘째 조건은 분명하다. $K(A\times B,1)=K(A,1)\times K(B,1)$이므로, [§코호몰로지, ⁋따름정리 10](/ko/math/algebraic_topology/cohomology#cor10){: data-lid="91ok3" }과 앞의 두 조건에 의하여 셋째 조건은 $A$가 cyclic인 경우에만 확인하면 된다. $K(\mathbb{Z},1)=S^1$이므로 $A=\mathbb{Z}$인 경우는 분명하다.

$A=\mathbb{Z}/m$이라 하자. $S^\infty\subseteq\mathbb{C}^\infty$에 $m$-th root of unity들의 group $\mu_m$이 곱셈으로 작용하고, $S^\infty$가 contractible이므로 $L=S^\infty/\mu_m$은 $K(\mathbb{Z}/m,1)$이다. $L\rightarrow S^\infty/S^1=\CP^\infty$는 fiber가 $S^1/\mu_m\cong S^1$인 fibration이고, $\CP^\infty$와 $S^1$의 homology가 모두 finitely generated이므로 [정리 1](#thm1){: data-lid="p6n0w" }의 둘째 결과에서 $H_i(L)$도 finitely generated이다. 한편 $L$의 singular simplex를 covering $S^\infty\rightarrow L$에 대한 $m$개의 lift의 합으로 보내는 chain map과 covering의 합성은 $m$배이고, 이는 $i>0$일 때 $H_i(S^\infty)=0$을 지난다. 따라서 $mH_i(L)=0$이고, $H_i(L)$은 order의 소인수가 모두 $m$을 나누는 finite group이다.
:::

이제 $\mathcal{C}$를 Serre class라 하자. Spectral sequence의 $E^\infty$는 $E^2$에서 subgroup과 quotient를 취하여 얻어지므로, 첫째 조건 덕분에 $\mathcal{C}$에 속하는지의 여부를 $E^2$에서 $E^\infty$로 옮길 수 있다.

::: 보조정리 5
Fibration $F\rightarrow E\rightarrow B$에서 $F$가 path-connected이고 $B$가 단순연결이라 하자.

1. 모든 $i>0$에 대하여 $H_i(F),H_i(B)\in\mathcal{C}$이면, 모든 $i>0$에 대하여 $H_i(E)\in\mathcal{C}$이다.
2. 모든 $i>0$에 대하여 $H_i(F),H_i(E)\in\mathcal{C}$이면, 모든 $i>0$에 대하여 $H_i(B)\in\mathcal{C}$이다.
:::
::: 증명
[정리 1](#thm1){: data-lid="hmdgq" }의 homology spectral sequence에서

$$E^2_{p,q}\cong\bigl(H_p(B)\otimes H_q(F)\bigr)\oplus\Tor\bigl(H_{p-1}(B),H_q(F)\bigr)$$

이다.

1. $(p,q)\neq(0,0)$이면 $E^2_{p,q}\in\mathcal{C}$이다. $p$와 $q$ 중 하나가 $0$이면 이 group은 $H_q(F)$ 혹은 $H_p(B)$이고, $p=1$이면 $\Tor$ 항은 $0$이며, 나머지 경우는 둘째 조건에 의하여 그러하다. 따라서 $E^\infty_{p,q}\in\mathcal{C}$이고, $i>0$일 때 $H_i(E)$는 이들의 유한 번의 extension이므로 $\mathcal{C}$에 속한다.
2. $n\geq 1$이고 $0<i<n$인 모든 $i$에 대하여 $H_i(B)\in\mathcal{C}$라 하자. $r\geq 2$에 대하여

    $$E^{r+1}_{n,0}=\ker\left(d^r:E^r_{n,0}\rightarrow E^r_{n-r,r-1}\right)$$

    이고, 귀납적 가정과 첫째 결과의 논증에 의하여 $E^2_{n-r,r-1}\in\mathcal{C}$이므로 $E^r_{n,0}/E^{r+1}_{n,0}\in\mathcal{C}$이다. $E^\infty_{n,0}$은 $H_n(E)$의 quotient이므로 $\mathcal{C}$에 속하고, 따라서 $E^2_{n,0}=H_n(B)$도 $\mathcal{C}$에 속한다.
:::

::: 따름정리 6
$A\in\mathcal{C}$이고 $n\geq 1$이면, 모든 $i>0$에 대하여 $H_i(K(A,n))\in\mathcal{C}$이다.
:::
::: 증명
$n=1$이면 Serre class의 셋째 조건이다. $n$에 대하여 성립한다 하면, path fibration $PK\rightarrow K=K(A,n+1)$의 fiber $\Omega K$는 $K(A,n)$과 weakly homotopy equivalent하고 $PK$는 contractible이므로 [보조정리 5](#lem5){: data-lid="ekzft" }의 둘째 결과를 적용하면 된다.
:::

::: 정리 7 (mod $\mathcal{C}$ Hurewicz)
$X$가 단순연결이고 $n\geq 2$라 하자. 모든 $i<n$에 대하여 $\pi_i(X)\in\mathcal{C}$이면, 모든 $0<i<n$에 대하여 $H_i(X)\in\mathcal{C}$이고 Hurewicz homomorphism $h_n:\pi_n(X)\rightarrow H_n(X)$는 $\mathcal{C}$-isomorphism이다.
:::
::: 증명
[§CW 복체, ⁋정리 20](/ko/math/algebraic_topology/cw_complexes#thm20){: data-lid="p9mi8" }과 [§CW 복체, ⁋명제 22](/ko/math/algebraic_topology/cw_complexes#prop22){: data-lid="c6nu9" }에 의하여 $X$가 CW complex라 해도 되므로, $X$의 Postnikov tower를 생각하자. $m\leq n-1$이면 모든 $i>0$에 대하여 $H_i(X_m)\in\mathcal{C}$이다. $X_1$은 weakly contractible이고, $m\geq 2$이면 $X_m$은 weak homotopy equivalence를 제외하고 base space가 $X_{m-1}$, fiber가 $K(\pi_m(X),m)$인 fibration의 total space이므로 [따름정리 6](#cor6){: data-lid="5zef1" }과 [보조정리 5](#lem5){: data-lid="oufvn" }의 첫째 결과를 반복하면 되기 때문이다.

$q_{n-1}:X\rightarrow X_{n-1}$의 homotopy fiber를 $F$라 하면, [§Postnikov tower와 obstruction theory, ⁋명제 2](/ko/math/algebraic_topology/postnikov_towers#prop2){: data-lid="ei6it" }의 exact sequence에 의하여 $F$는 $(n-1)$-connected이고 $i\geq n$이면 $\pi_i(F)\cong\pi_i(X)$이다. $X$를 이와 homotopy equivalent한 공간으로 바꾸면 $F\rightarrow X\rightarrow X_{n-1}$은 fibration이다. [§Homotopy excision과 suspension, ⁋명제 11](/ko/math/algebraic_topology/homotopy_excision#prop11){: data-lid="iycyc" }에 의하여 $0<q<n$이면 $H_q(F)=0$이고 $\pi_n(F)\cong H_n(F)$이다. 따라서 homology spectral sequence에서 $0<q<n$인 행은 모두 $0$이고, $0<i<n$이면 $H_i(X)\cong H_i(X_{n-1})\in\mathcal{C}$이며, degree $n$에서는 edge homomorphism으로 이루어진 다음의 exact sequence

$$H_{n+1}(X_{n-1})\overset{d^{n+1}}{\rightarrow}H_n(F)\rightarrow H_n(X)\rightarrow H_n(X_{n-1})$$

를 얻는다. 그러므로 $H_n(F)\rightarrow H_n(X)$는 $\mathcal{C}$-isomorphism이다. Hurewicz homomorphism의 자연스러움에 의하여 $h_n$은 이 homomorphism과 isomorphism $\pi_n(X)\cong\pi_n(F)\cong H_n(F)$의 합성이므로 원하는 결과를 얻는다.
:::

$\mathcal{C}$가 $0$만으로 이루어진 경우 이 정리는 단순연결인 공간에 대한 원래의 Hurewicz 정리이다.

::: 따름정리 8
$X$가 단순연결이고 $N\geq 2$라 하자. 모든 $i\leq N$에 대하여 $\pi_i(X)\in\mathcal{C}$인 것은 모든 $0<i\leq N$에 대하여 $H_i(X)\in\mathcal{C}$인 것과 동치이다. 특히 단순연결인 공간의 모든 homology group이 finitely generated라면 모든 homotopy group도 그러하다.
:::
::: 증명
$n\leq N$이고 $i<n$일 때 $\pi_i(X)\in\mathcal{C}$라 하면, [정리 7](#thm7){: data-lid="roc25" }에 의하여 $h_n$이 $\mathcal{C}$-isomorphism이므로 $\pi_n(X)\in\mathcal{C}$인 것은 $H_n(X)\in\mathcal{C}$인 것과 동치이다. 따라서 귀납법으로 원하는 결과를 얻는다. 마지막 주장은 $\mathcal{C}=\mathcal{C}_{\mathrm{fg}}$인 경우이다.
:::

따라서 $n\geq 2$일 때 $\pi_i(S^n)$은 모두 finitely generated이다. 단순연결이라는 가정은 필요하다. $S^1\vee S^2$는 finite CW complex이지만, 그 universal cover는 직선의 각 정수점에 $S^2$를 하나씩 붙인 공간이므로 $\pi_2(S^1\vee S^2)$는 infinite rank의 free abelian group이다.

## Sphere의 homotopy group의 유한성

$\pi_i(S^n)$의 rank를 알기 위해서는 rational cohomology를 계산하면 된다.

::: 명제 9
$n\geq 1$에 대하여 $H^\bullet(K(\mathbb{Z},n);\mathbb{Q})$는 $n$이 짝수이면 polynomial ring $\mathbb{Q}[\iota_n]$이고, $n$이 홀수이면 exterior algebra $\Lambda_\mathbb{Q}[\iota_n]$이다.
:::
::: 증명
$n=1$이면 $K(\mathbb{Z},1)=S^1$이므로 분명하다. $n$에 대하여 성립한다 하고, $K=K(\mathbb{Z},n+1)$의 path fibration에 $\mathbb{Q}$ 계수의 [정리 1](#thm1){: data-lid="q2p0e" }을 적용하자. Fiber는 $K(\mathbb{Z},n)$이고 $PK$는 contractible이다. $K$는 $n$-connected이므로 $0<i\leq n$이면 $H^i(K;\mathbb{Q})=0$이고, 따라서 $x=\iota_n$에 대하여 $y=d_{n+1}x$는 $H^{n+1}(K;\mathbb{Q})$를 생성하며 $0$이 아니다. Hurewicz 정리에 의하여 $\iota_{n+1}$도 이 $1$차원 공간의 $0$이 아닌 원소이므로 $y$는 $\iota_{n+1}$의 $0$이 아닌 상수배이다.

$n$이 홀수라 하자. $E_2^{p,q}$는 $q=0,n$에서만 $0$이 아니므로 유일한 미분은 $d_{n+1}(bx)=\pm by$이고, $E_\infty$가 $(0,0)$에서만 $0$이 아니므로 모든 $p\geq 0$에 대하여 $y$와의 곱 $H^p(K;\mathbb{Q})\rightarrow H^{p+n+1}(K;\mathbb{Q})$는 isomorphism이다. 따라서 $H^\bullet(K;\mathbb{Q})=\mathbb{Q}[y]$이다.

$n$이 짝수라 하자. $y$의 degree는 홀수이므로 $y^2=0$이고, $H^m(K;\mathbb{Q})\neq 0$인 $m>n+1$이 존재하지 않음을 보이면 충분하다. 존재한다면 그 중 가장 작은 $m$을 택하자. $m$보다 작은 열에서 $E_2$는 $x^k$들과 $yx^k$들이 생성하고

$$d_{n+1}(x^k)=kx^{k-1}y,\qquad d_{n+1}(x^ky)=0$$

이다. $k\geq 1$이면 $kx^{k-1}y\neq 0$이고 모든 $x^{k-1}y$가 이러한 image에 속하므로, $E_{n+2}$에서는 $m$보다 작은 열 중 $E_{n+2}^{0,0}$만이 남는다. $r\leq n$일 때 $d_r$은 이들 열에서 행의 위치가 $n$의 배수가 아니므로 $0$이고, $d_{n+1}$도 $0$번째 열을 $n+1$번째 열로, $n+1$번째 열을 $0$으로 보내므로 $E_2^{m,0}$에 도달하는 미분은 없다. 따라서 $E_\infty^{m,0}\neq 0$이 되어 모순이다.
:::

::: 정리 10 (Serre)
$n\geq 2$이고 $i>n$이라 하자. $n$이 짝수이고 $i=2n-1$인 경우를 제외하면 $\pi_i(S^n)$은 유한하다. $n$이 짝수이면 $\pi_{2n-1}(S^n)$은 $\mathbb{Z}$와 finite group의 direct sum이다.
:::
::: 증명
$\pi_n(S^n)$의 isomorphism을 유도하는 $f:S^n\rightarrow K(\mathbb{Z},n)$을 잡고 그 homotopy fiber를 $F$라 하자. $F$는 $n$-connected이고 $i>n$이면 $\pi_i(F)\cong\pi_i(S^n)$이며, [따름정리 8](#cor8){: data-lid="bv8t7" }에 의하여 $F$의 homotopy group과 homology group은 모두 finitely generated이다. $F\rightarrow S^n$은 fiber가 $\Omega K(\mathbb{Z},n)$인 fibration이고, 이 fiber는 $K(\mathbb{Z},n-1)$과 weakly homotopy equivalent하다. $\mathbb{Q}$ 계수의 spectral sequence에서 $x=\iota_{n-1}$, $s\in H^n(S^n;\mathbb{Q})$라 하면 $H^{n-1}(F;\mathbb{Q})=H^n(F;\mathbb{Q})=0$이므로 $d_nx$는 $s$의 $0$이 아닌 상수배이다.

$n$이 홀수이면 [명제 9](#prop9){: data-lid="1ed77" }에 의하여 fiber의 cohomology는 $\mathbb{Q}[x]$이다. $d_n(x^k)=kx^{k-1}d_nx$이므로 $d_n$은 $k\geq 1$일 때 $x^k$가 생성하는 공간을 $sx^{k-1}$이 생성하는 공간으로 isomorphic하게 옮기고, $i>0$이면 $H^i(F;\mathbb{Q})=0$이다. 따라서 $H_i(F)$는 finitely generated torsion group이므로 유한하고, $\mathcal{C}_{\mathrm{fin}}$에 대한 [따름정리 8](#cor8){: data-lid="wfg70" }에 의하여 $\pi_i(F)$도 모두 유한하다.

$n$이 짝수이면 fiber의 cohomology는 $\Lambda_\mathbb{Q}[x]$이고, $E_\infty$에는 $1$과 $sx$가 생성하는 부분만 남는다. 즉 $H^i(F;\mathbb{Q})$는 $i=0,2n-1$에서 $\mathbb{Q}$이고 나머지에서 $0$이다. $0<i<2n-1$이면 $H_i(F)$가 유한하므로 [따름정리 8](#cor8){: data-lid="s7m0s" }에 의하여 $\pi_i(F)$도 유한하고, [정리 7](#thm7){: data-lid="rja3z" }에 의하여 $\pi_{2n-1}(F)\rightarrow H_{2n-1}(F)$의 kernel과 cokernel은 유한하다. $H_{2n-1}(F)$의 rank는 $1$이므로 $\pi_{2n-1}(S^n)\cong\pi_{2n-1}(F)$는 $\mathbb{Z}$와 finite group의 direct sum이다.

$i\geq 2n$인 경우를 위하여 $F$를 그 CW approximation으로 바꾸자. $H^{2n-1}(F)$에서 torsion이 아닌 원소를 택하고, 이를 나타내는 $g:F\rightarrow K(\mathbb{Z},2n-1)$의 homotopy fiber를 $F'$이라 하자. $\pi_{2n-1}(F)\rightarrow\pi_{2n-1}(K(\mathbb{Z},2n-1))=\mathbb{Z}$는 $h_{2n-1}$과 $H_{2n-1}(F)\rightarrow\mathbb{Z}$의 합성이고 두 homomorphism의 cokernel이 유한하므로, 이 homomorphism은 유한한 cokernel을 갖는다. 따라서 $F'$은 단순연결이고 $\pi_i(F')$은 모두 finitely generated이며 $i\geq 2n$이면 $\pi_i(F')\cong\pi_i(S^n)$이다. $F'\rightarrow F$의 fiber의 rational cohomology는 $\mathbb{Q}[z]$, $z=\iota_{2n-2}$이고, $F'\rightarrow F$에 의한 $g^\ast\iota_{2n-1}$의 pullback은 $F'\rightarrow F\rightarrow K(\mathbb{Z},2n-1)$이 null-homotopic이므로 $0$이다. $H^{2n-1}(F;\mathbb{Q})=E_2^{2n-1,0}$으로 들어오는 $0$이 아닌 미분은 $E^{0,2n-2}$에서 오는 $d_{2n-1}$뿐이므로 $d_{2n-1}z$는 $g^\ast\iota_{2n-1}$의 $0$이 아닌 상수배이다. 이제 $n$이 홀수인 경우와 같은 계산에 의하여 $i>0$이면 $H^i(F';\mathbb{Q})=0$이고, 따라서 $\pi_i(F')$은 모두 유한하다.
:::

$n=2$일 때 예외인 $\pi_3(S^2)\cong\mathbb{Z}$는 Hopf map $\eta$가 생성하는 group이다. 또 [§Homotopy excision과 suspension, ⁋명제 14](/ko/math/algebraic_topology/homotopy_excision#prop14){: data-lid="6l9c0" }에서 충분히 큰 홀수 $k$에 대하여 $\pi_n^s\cong\pi_{n+k}(S^k)$이므로, $n\geq 1$이면 stable homotopy group $\pi_n^s$는 유한하다.

## 첫째 stable stem

Rational cohomology 대신 정수 계수 cohomology를 사용하면 [정리 10](#thm10){: data-lid="g5ran" }의 증명에서 실제 group의 정보를 얻는다. $S^3\rightarrow K(\mathbb{Z},3)$의 homotopy fiber를 $F$라 하면, $F$는 $3$-connected이고 $i\geq 4$일 때 $\pi_i(F)\cong\pi_i(S^3)$이다.

::: 명제 11
위의 $F$에 대하여, $k\geq 1$이면 $H_{2k}(F)\cong\mathbb{Z}/k$이고 $H_{2k-1}(F)=0$이다.
:::
::: 증명
$F\rightarrow S^3$은 fiber가 $\Omega K(\mathbb{Z},3)$인 fibration이고, 이 fiber는 $K(\mathbb{Z},2)=\CP^\infty$와 weakly homotopy equivalent하므로 그 cohomology는 $\mathbb{Z}[x]$이다. $s\in H^3(S^3)$을 generator라 하면 다음의 그림

{% diagram Math/Algebraic_Topology/Applications_of_Serre_Spectral_Sequence-2.svg width="18.51em" alt="3-connected cover of S^3" %}

에서와 같이 $0$이 아닐 수 있는 미분은 $d_3$뿐이다. 각각의 $d_3$에 적힌 수는 generator를 generator의 몇 배로 보내는지를 나타낸다. $H^2(F)=H^3(F)=0$이므로 $d_3:\mathbb{Z}x\rightarrow\mathbb{Z}s$는 isomorphism이고, $x$의 부호를 바꾸어 $d_3x=s$라 해도 된다. 그럼

$$d_3(x^k)=kx^{k-1}s$$

이므로 $E_\infty$에서 $p=0$인 열에는 $E_\infty^{0,0}$만 남고, $E_\infty^{3,2k-2}\cong\mathbb{Z}/k$이다. 즉 $k\geq 1$이면 $H^{2k}(F)=0$이고 $H^{2k+1}(F)\cong\mathbb{Z}/k$이다. $H_i(F)$는 finitely generated이므로 [§코호몰로지, ⁋정리 5](/ko/math/algebraic_topology/cohomology#thm5){: data-lid="67l3d" }에 의하여 $H^i(F)$는 $H_i(F)$의 free part와 $H_{i-1}(F)$의 torsion part의 direct sum과 isomorphic하고, 이로부터 원하는 결과를 얻는다.
:::

::: 정리 12
$\pi_4(S^3)\cong\mathbb{Z}/2$이고, 이는 Hopf map $\eta:S^3\rightarrow S^2$의 suspension이 생성한다. 따라서 $n\geq 3$이면 $\pi_{n+1}(S^n)\cong\mathbb{Z}/2$이고 $\pi_1^s\cong\mathbb{Z}/2$이다.
:::
::: 증명
$F$가 $3$-connected이므로 [§Homotopy excision과 suspension, ⁋명제 11](/ko/math/algebraic_topology/homotopy_excision#prop11){: data-lid="dasym" }과 [명제 11](#prop11){: data-lid="uuzhe" }에 의하여

$$\pi_4(S^3)\cong\pi_4(F)\cong H_4(F)\cong\mathbb{Z}/2$$

이다. 이 group이 $\eta$의 suspension으로 생성되고 $\pi_1^s\cong\pi_4(S^3)$이라는 것은 [§Homotopy excision과 suspension, ⁋예시 15](/ko/math/algebraic_topology/homotopy_excision#ex15){: data-lid="v05hm" }에서 보았다. $n\geq 3$이면 [§Homotopy excision과 suspension, ⁋정리 8](/ko/math/algebraic_topology/homotopy_excision#thm8){: data-lid="dqglv" }에 의하여 $\pi_{n+1}(S^n)\rightarrow\pi_{n+2}(S^{n+1})$은 isomorphism이다.
:::

[§Eilenberg–MacLane 공간, ⁋예시 15](/ko/math/algebraic_topology/eilenberg_maclane_spaces#ex15){: data-lid="codlo" }에서는 $\operatorname{Sq}^2$를 이용하여 이 group이 $0$이 아님을 보였다. [정리 12](#thm12){: data-lid="fouj1" }는 여기에 $2\Sigma\eta=0$을 더한 것이다. $\pi_3(S^2)$에서 $\eta$의 order는 무한하므로 이 관계는 suspension 이후에만 성립한다.

$H_i(F)$를 모두 알고 있으므로 더 높은 homotopy group의 정보도 얻을 수 있다. Finite abelian group에서 order가 $p$의 거듭제곱인 원소들의 subgroup을 $p$-component라 부르자.

::: 따름정리 13
Prime $p$에 대하여, $3<i<2p$이면 $\pi_i(S^3)$의 $p$-component는 $0$이고 $\pi_{2p}(S^3)$의 $p$-component는 $\mathbb{Z}/p$이다.
:::
::: 증명
[정리 10](#thm10){: data-lid="vuunb" }에 의하여 $i>3$이면 $\pi_i(S^3)$은 유한하다. $0<i<2p$이면 [명제 11](#prop11){: data-lid="zgock" }에 의하여 $H_i(F)$의 order는 $p$와 서로소이므로 [따름정리 8](#cor8){: data-lid="4kjry" }을 $\mathcal{C}_{p'}$에 적용하면 첫째 주장을 얻는다. 또 [정리 7](#thm7){: data-lid="8fd4u" }에 의하여 $\pi_{2p}(F)\rightarrow H_{2p}(F)\cong\mathbb{Z}/p$의 kernel과 cokernel의 order는 $p$와 서로소이다. Cokernel은 $\mathbb{Z}/p$의 quotient이므로 $0$이고, 따라서 $p$-component는 $\mathbb{Z}/p$로 isomorphic하게 옮겨진다.
:::

가령 $\pi_4(S^3)$과 $\pi_5(S^3)$의 $3$-component는 $0$이지만 $\pi_6(S^3)$은 $\mathbb{Z}/3$을, $\pi_{10}(S^3)$은 $\mathbb{Z}/5$를 포함한다. Prime은 무한히 많으므로 $S^3$은 $0$이 아닌 homotopy group을 무한히 많이 갖는다.

마지막으로 $\pi_4(S^3)$의 계산을 Postnikov tower의 언어로 옮기면, $S^3$의 첫째 $k$-invariant는 Steenrod square이다.

::: 예시 14
$X=S^3$이라 하면 $X_3=K(\mathbb{Z},3)$이고 $\pi_4(S^3)\cong\mathbb{Z}/2$이므로 $k^5\in H^5(K(\mathbb{Z},3);\mathbb{Z}/2)$이다. $X_4$는 $S^3$에 차원이 $6$ 이상인 cell들을 붙인 공간이므로 $H^5(X_4;\mathbb{Z}/2)\rightarrow H^5(S^3;\mathbb{Z}/2)=0$은 단사이고 $H^5(X_4;\mathbb{Z}/2)=0$이다. 따라서 [§Postnikov tower와 obstruction theory, ⁋예시 7](/ko/math/algebraic_topology/postnikov_towers#ex7){: data-lid="9myu7" }에서와 같이 $k^5$는 $H^5(K(\mathbb{Z},3);\mathbb{Z}/2)$을 생성한다.

한편 $\iota_3$의 modulo $2$ reduction을 $\overline{\iota}_3$이라 하면 $\operatorname{Sq}^2\overline{\iota}_3\neq 0$이다. $H^3(\Sigma\CP^2;\mathbb{Z})$의 generator에 대응되는 $\Sigma\CP^2\rightarrow K(\mathbb{Z},3)$에 의한 $\operatorname{Sq}^2\overline{\iota}_3$의 pullback이 [§Eilenberg–MacLane 공간, ⁋예시 15](/ko/math/algebraic_topology/eilenberg_maclane_spaces#ex15){: data-lid="h9ojl" }에 의하여 $0$이 아니기 때문이다. $k^5$가 생성하는 group의 $0$이 아닌 원소는 $k^5$뿐이므로

$$k^5=\operatorname{Sq}^2\overline{\iota}_3$$

이다.

이를 이용하면 $\dim W\leq 5$인 CW complex $W$와 $u\in H^3(W;\mathbb{Z})$에 대하여, $u$가 어떤 $f:W\rightarrow S^3$에 의한 $H^3(S^3;\mathbb{Z})$의 generator의 pullback인 것은 $u$의 modulo $2$ reduction $\overline{u}$가 $\operatorname{Sq}^2\overline{u}=0$을 만족하는 것과 동치임을 안다. [§Postnikov tower와 obstruction theory, ⁋따름정리 11](/ko/math/algebraic_topology/postnikov_towers#cor11){: data-lid="3flfv" }에 의하여 이 조건은 $u$에 대응되는 함수가 homotopy를 제외하고 $X_4$로 lift된다는 것이고, $(X_4,S^3)$이 $5$-connected이므로 그러한 lift는 $S^3$으로의 함수에서 온다. 가령 $W=\Sigma\CP^2$이면 $H^3(W;\mathbb{Z})\cong\mathbb{Z}$의 generator의 짝수배만이 $S^3$으로의 함수에서 온다.
:::

---

**참고문헌**

**[Ser1]** J.-P. Serre, *Homologie singulière des espaces fibrés. Applications*, Annals of Mathematics (2) 54 (1951), 425–505.  
**[Ser2]** J.-P. Serre, *Groupes d'homotopie et classes de groupes abéliens*, Annals of Mathematics (2) 58 (1953), 258–294.  
**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2002.  
**[MT]** R. E. Mosher and M. C. Tangora, *Cohomology Operations and Applications in Homotopy Theory*. Harper & Row, 1968.
