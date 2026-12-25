---
title: "군의 작용과 몫"
description: "Riemann surface에 finite group이 act할 때 stabilizer가 cyclic임을 보이고, quotient 위에 Riemann surface 구조를 준다. Riemann–Hurwitz 공식을 quotient map에 적용하여 genus가 2 이상일 때 group의 order가 84(g-1) 이하임을 증명한다."
excerpt: "Finite group action의 stabilizer, quotient Riemann surface, Hurwitz의 84(g-1)"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/group_actions
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 4

published: false

---

$\y^2=h(\x)$가 정의하는 compact Riemann surface $X$에는 hyperelliptic involution $\sigma$가 존재하고, holomorphic map $\pi:X\rightarrow\mathbb{P}^1$의 두 점이 같은 image를 갖는 것은 이들이 $\sigma$에 의해 서로 옮겨지는 것과 같았다. 즉 집합으로서 $\mathbb{P}^1$은 $X$를 $\{\id_X,\sigma\}$의 action으로 나눈 quotient이다. 이 글에서는 거꾸로 finite group $G$가 Riemann surface $X$에 act할 때 quotient space $X/G$ 위에 Riemann surface 구조를 만들고, 이로부터 얻어지는 quotient map $X\rightarrow X/G$에 [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 11](/ko/math/riemann_surfaces/holomorphic_maps#thm11){: data-lid="v9mhb" }을 적용한다.

## Holomorphic action과 stabilizer

Riemann surface $X$에서 자기 자신으로의 biholomorphism들은 합성에 대하여 group을 이루며, 이를 $\Aut(X)$로 적는다. Group $G$가 $X$ 위에 *holomorphic*하게 act한다는 것은 이 action이 group homomorphism $G\rightarrow\Aut(X)$로 주어지는 것이다. 이 homomorphism이 단사일 때, 즉 $e$가 아닌 $G$의 어떤 원소도 항등함수로 작용하지 않을 때 이 action이 *effective*라 한다. Effective가 아닌 action은 $G$를 이 homomorphism의 kernel로 나눈 quotient group의 effective action과 같은 orbit을 가지므로, 앞으로는 effective action만 생각하면 충분하다. 점 $p\in X$의 stabilizer는 $G_p=\{g\in G\mid gp=p\}$로 적는다. ([\[대수적 구조\] §군의 작용, ⁋정의 6](/ko/math/algebraic_structures/group_actions#def6){: data-lid="l5uo2" })

::: 명제 1
Finite group $G$가 Riemann surface $X$ 위에 holomorphic하고 effective하게 act한다 하고, $p\in X$, $m=\lvert G_p\rvert$라 하자.

1. $p$를 중심으로 하는 임의의 local coordinate $z$에 대하여, $g\in G_p$를 $z$로 나타낸 함수의 $0$에서의 derivative를 $a(g)$라 하면 $a(g)$는 $z$의 선택에 의존하지 않고, $a:G_p\rightarrow\mathbb{C}^\times$는 단사인 group homomorphism이다.
2. $G_p$는 cyclic group이고, $a(G_p)$는 $m$-th root of unity들의 group이다.
3. $G_p\neq\{e\}$를 만족하는 점 $p$들의 집합은 $X$ 안에 limit point를 갖지 않는다.
:::
::: 증명
1. $g,h\in G_p$를 $z$로 나타낸 함수들은 모두 $0$을 $0$으로 보내므로, 연쇄법칙에 의하여 $a(gh)=a(g)a(h)$이다. 또 다른 local coordinate $w=S(z)$를 사용하면 $g$를 나타내는 함수는 $S\circ g\circ S^{-1}$로 바뀌고, 그 derivative는 $S'(0)a(g)S'(0)^{-1}=a(g)$이다. 이제 $a(g)=1$이지만 $g\neq e$라 가정하자. Action이 effective이므로 $g$는 $X$에서 항등함수가 아니고, [§정칙사상과 Riemann–Hurwitz 공식, ⁋명제 1](/ko/math/riemann_surfaces/holomorphic_maps#prop1){: data-lid="86cif" }에 의하여 $p$의 근방에서도 항등함수가 아니다. 따라서 $g$는 적당한 $n\geq 2$와 $c\neq 0$에 대하여

    $$g(z)=z+cz^n+(\text{$z$에 대한 order가 $n$보다 큰 항들})$$

    으로 나타난다. 이를 $k$번 합성하면 귀납적으로 $g^k(z)=z+kcz^n+\cdots$을 얻으므로, 모든 $k\geq 1$에 대하여 $g^k\neq e$이다. 이는 $G$가 finite이라는 가정에 모순이다.

2. $a(G_p)$는 $\mathbb{C}^\times$의 order $m$인 subgroup이므로 그 원소들은 모두 $\zeta^m=1$을 만족한다. 이 식의 해는 정확히 $m$개이므로 $a(G_p)$는 $m$-th root of unity들 전체와 같고, 이는 $e^{2\pi i/m}$에 의해 생성된다. 첫째 결과에 의하여 $G_p\cong a(G_p)$이다.

3. $g\neq e$를 고정하면 $gp=p$인 점들은 서로 다른 두 holomorphic map $g$와 $\id_X$가 일치하는 점들이므로, [§정칙사상과 Riemann–Hurwitz 공식, ⁋명제 1](/ko/math/riemann_surfaces/holomorphic_maps#prop1){: data-lid="phon1" }에 의하여 이들의 집합은 limit point를 갖지 않는다. $G$가 finite이므로 주어진 집합은 이러한 집합들의 유한한 합집합이다.
:::

둘째 결과에서 $G$가 finite이라는 가정은 생략할 수 없다. 가령 $\mathbb{C}^\times$는 곱셈으로 $\mathbb{C}$에 act하고 $0$의 stabilizer는 $\mathbb{C}^\times$ 전체이다.

## Quotient Riemann surface

$X/G$에 quotient topology를 주고 quotient map을 $\pi:X\rightarrow X/G$라 하자. $X$의 열린집합 $W$에 대하여 $\pi^{-1}(\pi(W))=\bigcup_{g\in G}gW$는 열린집합이므로 $\pi$는 open map이다. $X/G$에 chart를 주기 위해서는 $\pi$가 점 $p$의 근방에서 어떤 모양인지를 알아야 하는데, 다음 보조정리는 적절한 local coordinate에서 $G_p$가 회전으로 작용한다는 것을 보여준다.

::: 보조정리 2
[명제 1](#prop1){: data-lid="s5lo2" }의 상황에서, $p$의 열린근방 $U$와 $p$를 중심으로 하는 local coordinate $\zeta:U\rightarrow\mathbb{C}$가 존재하여 다음을 만족한다.

1. $g\in G_p$라면 $gU=U$이고, $g\not\in G_p$라면 $gU\cap U=\emptyset$이다.
2. $\zeta(U)$는 $0$을 중심으로 하는 open disk이고, 모든 $g\in G_p$와 $x\in U$에 대하여 $\zeta(gx)=a(g)\zeta(x)$이다.
:::
::: 증명
각각의 $g\not\in G_p$에 대하여 $p$와 $gp$는 서로 다른 점이므로, 서로소인 열린집합 $V_g\ni p$와 $V_g'\ni gp$가 존재한다. 이제

$$V=\bigcap_{g\not\in G_p}\left(V_g\cap g^{-1}V_g'\right)$$

라 하면 $V$는 $p$의 열린근방이고, $g\not\in G_p$에 대하여 $V\cap gV\subseteq V_g\cap V_g'=\emptyset$이다. $V$를 줄여 $V$ 위에서 정의된 $p$를 중심으로 하는 local coordinate $z$가 존재한다고 가정할 수 있다. $V_0=\bigcap_{h\in G_p}hV$라 하면 이는 $G_p$의 action에 의해 보존되는 $p$의 열린근방이다. $V_0$ 위의 holomorphic function

$$\zeta(x)=\frac{1}{m}\sum_{h\in G_p}a(h)^{-1}z(hx)$$

을 생각하자. $z(hx)$를 $z$에 대한 함수로 볼 때 그 $0$에서의 derivative는 $a(h)$이므로, $\zeta(p)=0$이고 $\zeta$의 $z$에 대한 $0$에서의 derivative는 $1$이다. 또, $g\in G_p$에 대하여

$$\zeta(gx)=\frac{1}{m}\sum_{h\in G_p}a(h)^{-1}z(hgx)=\frac{a(g)}{m}\sum_{h\in G_p}a(hg)^{-1}z(hgx)=a(g)\zeta(x)$$

이다. $\zeta$의 derivative가 $0$이 아니므로 $p$의 적당한 열린근방 $V_1\subseteq V_0$에서 $\zeta$는 단사이고 local coordinate이다. $V_1$을 $\bigcap_{h\in G_p}hV_1$로 바꾸어 이것이 $G_p$의 action에 의해 보존된다고 가정하고, $\{\lvert \zeta\rvert<r\}\subseteq\zeta(V_1)$을 만족하는 $r>0$을 택하자. 이제 $U=\{x\in V_1\mid \lvert\zeta(x)\rvert<r\}$로 두면, $\lvert a(g)\rvert=1$이므로 $U$는 $G_p$의 action에 의해 보존되고 나머지 조건들도 모두 만족한다.
:::

$U$ 안의 두 점이 같은 orbit에 속하는 것은 $G_p$의 원소에 의해 서로 옮겨지는 것과 같고, 이는 $\zeta$의 값이 $m$-th root of unity만큼 차이나는 것, 즉 $\zeta^m$의 값이 같은 것과 같다. 따라서 $\zeta^m$은 $\pi(U)$ 위의 local coordinate가 되어야 한다.

::: 정리 3
Finite group $G$가 Riemann surface $X$ 위에 holomorphic하고 effective하게 act한다 하자.

1. $X/G$ 위에는 $\pi:X\rightarrow X/G$가 holomorphic이 되도록 하는 Riemann surface 구조가 유일하게 존재한다.
2. 임의의 $p\in X$에 대하여 $\mult_p(\pi)=\lvert G_p\rvert$이다. $X$가 compact라면 $\deg\pi=\lvert G\rvert$이다.
3. Riemann surface $Y$와, 모든 $g\in G$에 대하여 $F\circ g=F$를 만족하는 holomorphic map $F:X\rightarrow Y$가 주어지면, $F=\overline{F}\circ\pi$를 만족하는 holomorphic map $\overline{F}:X/G\rightarrow Y$가 유일하게 존재한다. 만일 $F$가 전사이고 $F$의 각각의 fiber가 하나의 orbit이라면 $\overline{F}$는 biholomorphism이다.
:::
::: 증명
우선 $X/G$의 위상을 살펴보자. $\pi$는 전사인 continuous open map이므로 $X/G$는 connected이고 second countable이다. $\pi(p)\neq\pi(q)$라면 모든 $g\in G$에 대하여 $p\neq gq$이므로 서로소인 열린집합 $A_g\ni p$와 $B_g\ni gq$를 잡을 수 있다. $A=\bigcap_gA_g$, $B=\bigcap_gg^{-1}B_g$라 하면 모든 $g$에 대하여 $A\cap gB=\emptyset$이므로, $\pi(A)$와 $\pi(B)$는 $\pi(p)$와 $\pi(q)$를 분리하는 서로소인 열린집합이다. 즉 $X/G$는 Hausdorff이다.

$p\in X$마다 [보조정리 2](#lem2){: data-lid="prr57" }의 $U$와 $\zeta$를 택하고, $\zeta(U)$의 반지름을 $r$이라 하자. 위에서 살펴본 것과 같이 $\pi(x)\mapsto\zeta(x)^m$은 $\pi(U)$에서 반지름 $r^m$인 disk $D$로의 전단사 $\varphi_U$를 잘 정의한다. $\varphi_U\circ\pi=\zeta^m$이 continuous open map이고 $\pi$ 또한 그러하므로 $\varphi_U$는 homeomorphism이다. 이들이 holomorphic atlas를 이룬다는 것을 보이기 위해 다음 두 사실을 보이자.

첫째로, $\varphi_U\circ\pi$는 $\pi^{-1}(\pi(U))$에서 holomorphic이다. 실제로 $\pi^{-1}(\pi(U))=\bigcup_ggU$이고, $gU$에서 이 함수는 $x\mapsto\zeta(g^{-1}x)^m$이다. 둘째로, $X/G$의 열린집합 $W$ 위의 함수 $f:W\rightarrow\mathbb{C}$에 대하여 $f\circ\pi$가 holomorphic이라면 $f\circ\varphi_U^{-1}$은 $\varphi_U(W\cap\pi(U))$에서 holomorphic이다. 이를 위해 $x\in U$, $w=\zeta(x)^m$이라 하면 $f(\varphi_U^{-1}(w))=f(\pi(x))$이다. $w_0\neq 0$의 근방에서는 $m$-th root의 branch $w^{1/m}$을 하나 택하여 $f(\varphi_U^{-1}(w))=(f\circ\pi)(\zeta^{-1}(w^{1/m}))$으로 적을 수 있으므로 이는 holomorphic이다. 만일 $0\in\varphi_U(W\cap\pi(U))$라면, $\pi$가 quotient map이므로 $f$는 연속이고 따라서 $f\circ\varphi_U^{-1}$은 $0$의 근방에서 bounded이다. 그럼 [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋정리 5](/ko/math/complex_analysis/isolated_singularities#thm5){: data-lid="opooa" }와 연속성에 의하여 이는 $0$에서도 holomorphic이다.

이제 두 chart $\varphi_U,\varphi_{U'}$에 대하여, 첫째 사실에 의해 $\varphi_{U'}\circ\pi$는 holomorphic이고 따라서 둘째 사실을 $f=\varphi_{U'}$에 적용하면 $\varphi_{U'}\circ\varphi_U^{-1}$은 holomorphic이다. 즉 이들은 holomorphic atlas를 이루고, 첫째 사실에 의하여 $\pi$는 holomorphic이다. $\pi$는 local coordinate $\zeta$와 $\varphi_U$에 대하여 $w=\zeta^m$으로 나타나므로 $\mult_p(\pi)=m=\lvert G_p\rvert$이다. $X$가 compact라면 [명제 1](#prop1){: data-lid="rk7mp" }에 의하여 $G_p=\{e\}$인 점 $p$가 존재하고, $\pi^{-1}(\pi(p))$는 중복도가 $1$인 $\lvert G\rvert$개의 점으로 이루어지므로 $\deg\pi=\lvert G\rvert$이다.

셋째 결과를 보이자. $F$는 각각의 orbit 위에서 상수이므로 $\overline{F}$는 함수로서 유일하게 정의되고, $\pi$가 quotient map이므로 연속이다. $Y$의 chart $\psi$에 대하여 $\psi\circ\overline{F}\circ\pi=\psi\circ F$는 holomorphic이므로, 둘째 사실에 의하여 $\psi\circ\overline{F}$는 $X/G$의 chart들에서 holomorphic이다. $F$가 전사이고 그 fiber들이 orbit이라면 $\overline{F}$는 전단사이고, [\[복소해석학\] §편각원리와 Rouché 정리, ⁋따름정리 9](/ko/math/complex_analysis/argument_principle#cor9){: data-lid="fctt5" }를 chart마다 적용하면 그 inverse도 holomorphic이다.

마지막으로 $X/G$ 위에 $\pi$를 holomorphic으로 만드는 또 다른 Riemann surface 구조가 존재한다면, 이를 $Y$라 하고 $F=\pi$에 셋째 결과를 적용하자. 그럼 $X/G$의 항등함수가 두 구조 사이의 biholomorphism이므로 이들 구조는 같다.
:::

셋째 결과를 $Y=\mathbb{P}^1$에 적용하고 [§정칙사상과 Riemann–Hurwitz 공식, ⁋명제 2](/ko/math/riemann_surfaces/holomorphic_maps#prop2){: data-lid="57v2b" }를 사용하면, $X/G$ 위의 유리형함수는 $X$ 위의 $G$-invariant 유리형함수와 같은 것이다. 즉 $f\mapsto f\circ\pi$는 field isomorphism $\mathcal{M}(X/G)\cong\mathcal{M}(X)^G$를 정의한다. 또, [§정칙사상과 Riemann–Hurwitz 공식, ⁋예시 15](/ko/math/riemann_surfaces/holomorphic_maps#ex15){: data-lid="cs4m1" }의 유리형함수 $f_a$가 정의하는 degree $2$의 map $\mathbb{C}/\Lambda\rightarrow\mathbb{P}^1$은 $f_a(-z)=f_a(z)$를 만족하고 $2p=0$인 점 $p$에서의 중복도가 $2$이므로, 그 fiber는 정확히 $\{\pm1\}$의 action에 의한 orbit이다. 따라서 $(\mathbb{C}/\Lambda)/\{\pm 1\}\cong\mathbb{P}^1$이다.

## Quotient에 대한 Riemann–Hurwitz 공식

$X$가 compact일 때, 점 $q\in X/G$에 대하여 $\pi^{-1}(q)$의 점들의 stabilizer는 서로 conjugate이므로 그 order는 모두 같다. 이를 $r_q$로 적자. $r_q\geq 2$인 점 $q$들이 정확히 $\pi$의 branch point들이다.

::: 따름정리 4
Finite group $G$가 compact Riemann surface $X$ 위에 holomorphic하고 effective하게 act한다 하고, quotient map의 branch point들을 $q_1,\ldots,q_k$, $r_i=r_{q_i}$라 하자. 그럼 다음의 식

$$2g(X)-2=\lvert G\rvert\left(2g(X/G)-2+\sum_{i=1}^k\left(1-\frac{1}{r_i}\right)\right)$$

이 성립한다.
:::
::: 증명
[\[대수적 구조\] §군의 작용, ⁋정리 14](/ko/math/algebraic_structures/group_actions#thm14){: data-lid="tepdd" }에 의하여 $\pi^{-1}(q_i)$는 $\lvert G\rvert/r_i$개의 점으로 이루어지고, [정리 3](#thm3){: data-lid="yh3su" }에 의하여 이들 각각에서의 중복도는 $r_i$이다. 따라서

$$\sum_{p\in X}(\mult_p(\pi)-1)=\sum_{i=1}^k\frac{\lvert G\rvert}{r_i}(r_i-1)=\lvert G\rvert\sum_{i=1}^k\left(1-\frac{1}{r_i}\right)$$

이고, $\deg\pi=\lvert G\rvert$이므로 [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 11](/ko/math/riemann_surfaces/holomorphic_maps#thm11){: data-lid="qrks8" }에서 원하는 식을 얻는다.
:::

::: 예시 5
$\Lambda=\mathbb{Z}+\mathbb{Z}i$라 하자. $i\Lambda=\Lambda$이므로 $z\mapsto iz$는 $X=\mathbb{C}/\Lambda$의 biholomorphism을 정의하고, 이는 order $4$인 cyclic group $G$의 action을 생성한다. $iz-z\in\Lambda$를 만족하는 점 $z$는 $(i-1)^{-1}\Lambda/\Lambda$의 원소이고, $[\Lambda:(i-1)\Lambda]=2$이므로 이는 두 점 $0$과 $\frac{1+i}{2}$이다. 이들의 stabilizer는 $G$ 전체이다. $z\mapsto i^2z=-z$에 의해 고정되는 점은 이들 외에 $\frac{1}{2}$과 $\frac{i}{2}$가 있고, 이 두 점은 $z\mapsto iz$에 의해 서로 옮겨지므로 하나의 orbit을 이루며 그 stabilizer의 order는 $2$이다. 따라서 $(r_1,r_2,r_3)=(4,4,2)$이고, [따름정리 4](#cor4){: data-lid="v3pdy" }에서

$$0=4\left(2g(X/G)-2+\frac{3}{4}+\frac{3}{4}+\frac{1}{2}\right)=8g(X/G)$$

이므로 $X/G$의 genus는 $0$이다. 다음 그림에서 $X/G$는 색칠한 정사각형의 네 변을 같은 색끼리 표시된 방향에 맞추어 붙인 것이다.

{% diagram Math/Riemann_Surfaces/Group_Actions-1.svg width="13.52em" alt="C/(Z+Zi)에서 z↦iz가 생성하는 group의 stabilizer가 자명하지 않은 점들과, X/G를 얻기 위해 변들을 붙이는 작은 정사각형" %}
:::

::: 예시 6 (Fermat curve의 symmetry)
$d\geq 2$에 대하여 [§정칙사상과 Riemann–Hurwitz 공식, ⁋예시 14](/ko/math/riemann_surfaces/holomorphic_maps#ex14){: data-lid="wolvg" }에서 살펴본 $X=\{x_0^d+x_1^d+x_2^d=0\}\subseteq\mathbb{P}^2$를 생각하자. $d$-th root of unity $a_0,a_1,a_2$에 대하여 $[x_0:x_1:x_2]\mapsto[a_0x_0:a_1x_1:a_2x_2]$는 $X$의 biholomorphism이고, $a_i$들이 모두 같을 때에만 항등함수이므로 이들은 order $d^2$인 abelian group $N$을 이룬다. 또 세 coordinate의 permutation들도 $X$의 biholomorphism이고, 이들과 $N$은 order가 $6d^2$인 group $G$를 생성한다. 항등함수가 아닌 $G$의 원소가 고정하는 $\mathbb{P}^2$의 점들은 유한 개의 점과 직선의 합집합에 속하고 $X$는 직선을 포함하지 않으므로 이 action은 effective이다. $X/G$를 계산하자.

우선 $L=\{[y_0:y_1:y_2]\in\mathbb{P}^2\mid y_0+y_1+y_2=0\}\cong\mathbb{P}^1$이라 하면, $y_i=x_i^d$으로 정의된 holomorphic map $X\rightarrow L$은 전사이고 그 fiber는 정확히 $N$의 orbit들이다. 따라서 [정리 3](#thm3){: data-lid="0mts8" }에 의하여 $X/N\cong L$이다. $x_0=0$인 점의 $N$에서의 stabilizer는 $[x_0:x_1:x_2]\mapsto[ax_0:x_1:x_2]$ 꼴의 원소들로 이루어진 order $d$의 group이고 다른 coordinate에 대해서도 마찬가지이므로, $X\rightarrow L$의 branch point는 다음의 세 점

$$[0:1:-1],\qquad[1:0:-1],\qquad[1:-1:0]$$

이고 그 위의 점들에서의 중복도는 $d$이다. 한편 $L$에는 coordinate의 permutation으로 $S_3$이 effective하게 act하고, $X\rightarrow L$과 $L\rightarrow L/S_3$의 합성의 fiber는 정확히 $G$의 orbit들이므로 $X/G\cong L/S_3$이다. $L$에서 두 coordinate의 transposition에 의해 고정되는 점은 위의 세 점과 다음의 세 점

$$[-2:1:1],\qquad[1:-2:1],\qquad[1:1:-2]$$

이며, $\omega=e^{2\pi i/3}$이라 할 때 order가 $3$인 원소에 의해 고정되는 점은 $[1:\omega:\omega^2]$과 $[1:\omega^2:\omega]$이다. 즉 $L\rightarrow L/S_3$의 branch point는 $3$개이고, 그 위의 점들에서의 중복도는 각각 $2,2,3$이다.

Local normal form으로부터 중복도는 합성에 대하여 곱해지므로, $X\rightarrow X/G$의 branch point는 $3$개이고 $(r_1,r_2,r_3)=(2d,2,3)$이다. $X/G\cong L/S_3$의 genus는 $0$이므로 ([§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 12](/ko/math/riemann_surfaces/holomorphic_maps#cor12){: data-lid="u45bl" }) [따름정리 4](#cor4){: data-lid="f5wmc" }에 의하여

$$2g(X)-2=6d^2\left(-2+\left(1-\frac{1}{2d}\right)+\frac{1}{2}+\frac{2}{3}\right)=6d^2\left(\frac{1}{6}-\frac{1}{2d}\right)=d(d-3)$$

이고, 이는 $g(X)=\frac{(d-1)(d-2)}{2}$와 일치한다. $d=4$라면 $g(X)=3$이고 $\lvert G\rvert=96$이다.
:::

## 유한군의 order에 대한 상한

[따름정리 4](#cor4){: data-lid="dejgr" }의 우변의 괄호 안의 값은 $g(X/G)$와 $r_i$들에 의해서만 결정되고, $g(X)\geq 2$라면 이 값은 양수이다. $r_i$들이 $2$ 이상의 정수라는 것으로부터 이 값은 양수이면서 $0$에 임의로 가까워질 수 없고, 이를 이용하면 $G$의 order를 $g(X)$로 제한할 수 있다. 우선 $g(X)=0$인 경우를 살펴보자.

::: 명제 7
Nontrivial finite group $G$가 $\mathbb{P}^1$ 위에 holomorphic하고 effective하게 act한다면, $\mathbb{P}^1/G\cong\mathbb{P}^1$이고 $r_i$들과 $\lvert G\rvert$는 순서를 제외하면 다음 중 하나이다.

1. $k=2$이고 $(r_1,r_2)=(n,n)$, $\lvert G\rvert=n$이다.
2. $k=3$이고 $(r_1,r_2,r_3)=(2,2,n)$, $\lvert G\rvert=2n$이다.
3. $k=3$이고 $(r_1,r_2,r_3)=(2,3,3),(2,3,4),(2,3,5)$이며, $\lvert G\rvert$는 각각 $12,24,60$이다.
:::
::: 증명
[§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 12](/ko/math/riemann_surfaces/holomorphic_maps#cor12){: data-lid="fhwfv" }에 의하여 $\mathbb{P}^1/G$의 genus는 $0$이므로, [따름정리 4](#cor4){: data-lid="9234d" }는

$$\sum_{i=1}^k\left(1-\frac{1}{r_i}\right)=2-\frac{2}{\lvert G\rvert}\tag{1}$$

이 된다. 우변은 $1$ 이상이고 $2$보다 작다. 좌변의 각 항은 $\frac{1}{2}$ 이상이고 $1$보다 작으므로 $k=2$이거나 $k=3$이다. $k=2$라면 식 (1)은 $\frac{\lvert G\rvert}{r_1}+\frac{\lvert G\rvert}{r_2}=2$이고 좌변의 두 항은 양의 정수이므로 $r_1=r_2=\lvert G\rvert$이다.

$k=3$이고 $r_1\leq r_2\leq r_3$이라 하면 식 (1)은

$$\frac{1}{r_1}+\frac{1}{r_2}+\frac{1}{r_3}=1+\frac{2}{\lvert G\rvert}>1$$

이다. $r_1\geq 3$이라면 좌변이 $1$ 이하이므로 $r_1=2$이고 $\frac{1}{r_2}+\frac{1}{r_3}>\frac{1}{2}$이다. $r_2=2$라면 $\lvert G\rvert=2r_3$이다. $r_2\geq 4$라면 $\frac{1}{r_2}+\frac{1}{r_3}\leq\frac{1}{2}$이므로 남은 경우는 $r_2=3$이고, 이 때 $\frac{1}{r_3}>\frac{1}{6}$에서 $r_3\in\{3,4,5\}$이다. 각각의 경우 $\frac{2}{\lvert G\rvert}$는 $\frac{1}{6},\frac{1}{12},\frac{1}{30}$이다.

마지막으로 $\mathbb{P}^1/G\cong\mathbb{P}^1$임을 보이자. $G_p=\{e\}$인 점 $p$를 택하고, 필요하다면 coordinate를 바꾸어 $p=\infty$라 하자. 그럼 $f(z)=\sum_{g\in G}g(z)$는 $G$-invariant인 유리형함수로, $g(z)$는 $g^{-1}(\infty)$에서만 단순극을 갖는다. $g^{-1}(\infty)$들은 서로 다른 $\lvert G\rvert$개의 점이므로 $f$의 극은 정확히 $\infty$의 orbit이고 모두 단순극이다. 따라서 $f$가 정의하는 $\overline{f}:\mathbb{P}^1/G\rightarrow\mathbb{P}^1$은 $\pi(\infty)$에서만 단순극을 갖는 유리형함수이고, [§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 10](/ko/math/riemann_surfaces/holomorphic_maps#cor10){: data-lid="old8m" }에 의하여 이는 biholomorphism이다.
:::

첫째 경우는 $n$-th root of unity를 곱하는 $z\mapsto e^{2\pi i/n}z$가 생성하는 cyclic group에서, 둘째 경우는 여기에 $z\mapsto 1/z$를 추가한 order $2n$의 group에서 얻어진다. 후자의 quotient map은 $z\mapsto z^n+z^{-n}$이다. 이들에서 $n$은 $2$ 이상의 임의의 정수가 될 수 있으므로 $\mathbb{P}^1$ 위에 effective하게 act하는 finite group의 order에는 상한이 없다. 복소토러스 $\mathbb{C}/\Lambda$의 경우에도 $\frac{1}{n}\Lambda/\Lambda$의 원소만큼의 translation들이 order $n^2$인 group을 이루므로 마찬가지이다. 그러나 genus가 $2$ 이상이라면 상황은 완전히 달라진다.

::: 정리 8 (Hurwitz)
Finite group $G$가 genus $g\geq 2$인 compact Riemann surface $X$ 위에 holomorphic하고 effective하게 act한다면 $\lvert G\rvert\leq 84(g-1)$이다. 등호가 성립하는 것은 $g(X/G)=0$이고 $r_i$들이 순서를 제외하면 $(2,3,7)$인 것과 동치이다.
:::
::: 증명
$h=g(X/G)$, $R=\sum_{i=1}^k\left(1-\frac{1}{r_i}\right)$라 하면 [따름정리 4](#cor4){: data-lid="ikmqa" }는 $2g-2=\lvert G\rvert(2h-2+R)$이다. 좌변이 양수이므로 $2h-2+R>0$이고, 우리는 이 값이 항상 $\frac{1}{42}$ 이상이며 등호는 주어진 조건에서만 성립한다는 것을 보이면 된다.

$h\geq 2$라면 $2h-2+R\geq 2$이다. $h=1$이라면 $R>0$이므로 $k\geq 1$이고 $2h-2+R=R\geq\frac{1}{2}$이다. 이제 $h=0$이라 하자. 그럼 $R>2$이고 각각의 $1-\frac{1}{r_i}$는 $1$보다 작으므로 $k\geq 3$이다. $k\geq 5$라면 $R-2\geq\frac{5}{2}-2=\frac{1}{2}$이다. $k=4$라면 $r_i$들이 모두 $2$일 때 $R=2$이므로 적어도 하나의 $r_i$는 $3$ 이상이고, $R-2\geq\frac{3}{2}+\frac{2}{3}-2=\frac{1}{6}$이다. 남은 것은 $k=3$인 경우이고, $r_1\leq r_2\leq r_3$이라 하면 이 때

$$R-2=1-\frac{1}{r_1}-\frac{1}{r_2}-\frac{1}{r_3}$$

이다. 이 값이 양수라는 조건 아래에서 다음과 같이 나누어 살펴보자.

1. $r_1\geq 4$라면 $R-2\geq 1-\frac{3}{4}=\frac{1}{4}$이다.
2. $r_1=3$이라면 $(3,3,3)$일 때의 값이 $0$이므로 $r_3\geq 4$이고, $R-2\geq 1-\frac{2}{3}-\frac{1}{4}=\frac{1}{12}$이다.
3. $r_1=2$, $r_2\geq 5$라면 $R-2\geq\frac{1}{2}-\frac{2}{5}=\frac{1}{10}$이다.
4. $r_1=2$, $r_2=4$라면 $(2,4,4)$일 때의 값이 $0$이므로 $r_3\geq 5$이고, $R-2\geq\frac{1}{4}-\frac{1}{5}=\frac{1}{20}$이다.
5. $r_1=2$, $r_2=3$이라면 $R-2=\frac{1}{6}-\frac{1}{r_3}$이므로 $r_3\geq 7$이고, $R-2\geq\frac{1}{6}-\frac{1}{7}=\frac{1}{42}$이다. 등호는 $r_3=7$일 때만 성립한다.
6. $r_1=r_2=2$라면 $R-2=-\frac{1}{r_3}<0$이므로 이 경우는 일어나지 않는다.

따라서 $2g-2\geq\frac{1}{42}\lvert G\rvert$이고, 등호는 다섯째 경우의 $(2,3,7)$에서만 성립한다.
:::

가령 $g=3$이라면 이 상한은 $168$이고, [예시 6](#ex6){: data-lid="rdupk" }의 $d=4$인 Fermat curve에서 얻은 order $96$의 group은 $(2,3,8)$에 해당한다. 이는 증명의 다섯째 경우에서 $(2,3,7)$ 다음으로 작은 값 $R-2=\frac{1}{24}$을 준다.

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[FK]** H. M. Farkas and I. Kra, *Riemann Surfaces*, 2nd ed., Graduate Texts in Mathematics 71, Springer, 1992.
