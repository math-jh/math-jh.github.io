---
title: "Monodromy와 분기 덮개"
description: "Branch point들을 제외한 Riemann surface의 covering space를 compact Riemann surface로 완성하고, branch point들이 주어진 holomorphic map들을 fundamental group의 transitive permutation representation으로 분류한다. 이를 이용하여 임의의 finite group이 compact Riemann surface에 act함을 보인다."
excerpt: "Branched cover의 분류, monodromy representation, 임의의 finite group의 action"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/monodromy
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 5

published: false

---

상수가 아닌 holomorphic map $F:X\rightarrow Y$가 compact Riemann surface 사이에 주어지면, branch point들을 포함하는 유한집합 $B\subseteq Y$에 대하여 $F$는 $Y\setminus B$ 위의 covering map이다. ([§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 7](/ko/math/riemann_surfaces/holomorphic_maps#thm7){: data-lid="glu36" }) Connected surface에서 유한 개의 점을 제외한 것은 여전히 connected이므로, 이 covering space $X\setminus F^{-1}(B)$는 connected이다. 이 글에서는 이 과정을 거꾸로 되돌린다. 즉 $Y\setminus B$의 임의의 finite connected covering space로부터 $X$와 $F$를 복원할 수 있음을 보인다. Covering space는 fundamental group의 action으로 분류되므로, 이를 통해 주어진 branch point를 갖는 holomorphic map들을 찾는 문제는 symmetric group에서의 계산으로 바뀐다.

앞으로 $Y$는 compact Riemann surface, $B\subseteq Y$는 유한집합이다. $B$가 $F$의 branch point를 모두 포함할 때 $F$가 $B$ *바깥에서 unramified*라고 말하며, $B$의 모든 점이 branch point일 필요는 없다.

## Covering space의 완성

우선 branch point 하나의 근방에서 무슨 일이 일어나는지를 살펴보자. 반지름이 $r$인 punctured disk를 $D_r^\ast=\{z\in\mathbb{C}\mid 0<\lvert z\rvert<r\}$로 적는다.

::: 보조정리 1
$p:V\rightarrow D_r^\ast$가 connected covering map이고 그 fiber가 $m$개의 점으로 이루어져 있다 하자. 그럼 homeomorphism $\zeta:V\rightarrow D_{r^{1/m}}^\ast$가 존재하여 $p=\zeta^m$이다.
:::
::: 증명
$D_r^\ast$는 원과 homotopy equivalent이므로 $\pi_1(D_r^\ast)\cong\mathbb{Z}$이다. ([\[대수적 위상수학\] §호모토피의 계산, ⁋예시 12](/ko/math/algebraic_topology/fibrations#ex12){: data-lid="r3gqb" }) $\mathbb{Z}$는 abelian이므로 그 subgroup의 conjugacy class는 subgroup 하나로 이루어지고, index가 $m$인 subgroup은 $m\mathbb{Z}$ 하나뿐이다. 따라서 [\[대수적 위상수학\] §피복공간, ⁋따름정리 12](/ko/math/algebraic_topology/covering_spaces#cor12){: data-lid="79oj7" }에 의하여 fiber가 $m$개의 점으로 이루어진 $D_r^\ast$의 connected covering space는 isomorphism을 제외하면 하나뿐이다. $D_{r^{1/m}}^\ast\rightarrow D_r^\ast$, $\zeta\mapsto\zeta^m$은 이러한 covering map이므로 원하는 결과를 얻는다.
:::

$\zeta\mapsto\zeta^m$은 punctured disk가 아니라 disk 전체로 확장되므로, 위의 $V$에는 점 하나를 추가하여 $p$를 disk 위의 holomorphic map으로 확장할 수 있다. $B$의 모든 점에서 이 과정을 반복하면 다음을 얻는다.

::: 정리 2
$p:E\rightarrow Y\setminus B$가 connected covering map이고 그 fiber가 $d<\infty$개의 점으로 이루어져 있다 하자. 그럼 compact Riemann surface $X$와 degree $d$의 holomorphic map $F:X\rightarrow Y$, 그리고 homeomorphism $\iota:E\rightarrow X\setminus F^{-1}(B)$가 존재하여 $F\circ\iota=p$이다.
:::
::: 증명
우선 $E$에 Riemann surface 구조를 주자. $Y\setminus B$의 evenly covered인 열린집합 $U$ 위에서 정의된 chart $z$와, $p^{-1}(U)$를 이루는 $U$의 copy $U'$에 대하여 $z\circ p\vert_{U'}$를 $E$의 chart로 택한다. 이들 사이의 transition map은 $Y$의 transition map의 restriction이므로 holomorphic이고, $E$는 Hausdorff이다. 또 $Y\setminus B$는 evenly covered인 countable개의 열린집합으로 덮이고 fiber가 finite이므로 $E$는 second countable이다. 이 구조에 대하여 $p$는 local biholomorphism이다.

이제 각각의 $b\in B$에 대하여 $b$를 중심으로 하는 local coordinate $z_b$와 $b$의 근방 $D_b=\{\lvert z_b\rvert<1\}$을 택하되, 이들이 서로소이도록 하자. $D_b^\ast=D_b\setminus\{b\}$라 하면 $p^{-1}(D_b^\ast)$는 $D_b^\ast$의 covering space이고 fiber가 finite이므로 유한 개의 connected component $V_1,\ldots,V_k$를 갖는다. 각각의 $V_j\rightarrow D_b^\ast$는 connected covering map이므로, fiber의 점의 개수를 $m_j$라 하면 $\sum_jm_j=d$이고 [보조정리 1](#lem1){: data-lid="jai8h" }에 의하여 $z_b\circ p=\zeta_j^{m_j}$를 만족하는 homeomorphism $\zeta_j:V_j\rightarrow D_1^\ast$가 존재한다. $z_b\circ p$와 $\zeta\mapsto\zeta^{m_j}$이 모두 local biholomorphism이므로 $\zeta_j$는 biholomorphism이다.

$V_j$마다 disk $\{\lvert\zeta\rvert<1\}$의 copy를 하나씩 준비하여 $\zeta_j$를 따라 $E$에 차례로 붙여 얻은 공간을 $X$라 하자. $p$와 $\zeta\mapsto z_b^{-1}(\zeta^{m_j})$들은 붙인 부분에서 일치하므로 연속함수 $F:X\rightarrow Y$를 정의한다. $X$의 서로 다른 두 점을 생각하자. 이들의 $F$에 의한 image가 다르다면 $Y$의 열린집합들의 preimage가 두 점을 분리하고, 두 점이 모두 $E$에 속하는 경우에는 $E$가 Hausdorff이다. 남은 것은 두 점이 같은 $b$ 위에 새로 추가된 점들인 경우인데, 이들은 각각 $V_i$와 $V_j$에 붙은 disk들에 속하고 이 disk들은 서로소인 열린집합이다. 따라서 $X$는 Hausdorff이고, disk를 일부만 붙인 공간들도 $X$의 열린집합이므로 Hausdorff이다. 이제 [§리만 곡면, ⁋명제 10](/ko/math/riemann_surfaces/riemann_surfaces#prop10){: data-lid="s39eo" }을 disk를 붙일 때마다 적용하면 $X$는 Riemann surface이다. $F$는 $E$에서 $p$와 같고 추가된 disk에서는 $z_b=\zeta^{m_j}$으로 나타나므로 holomorphic이다.

마지막으로 $X$가 compact임을 보이자. $K=Y\setminus\bigcup_b\{\lvert z_b\rvert<1/2\}$은 compact이고 $B$와 만나지 않는다. $K$의 각 점은 evenly covered인 compact 근방을 가지므로 $K$는 이러한 근방들 유한 개로 덮이고, 이들의 preimage는 각각 자신의 copy $d$개의 합집합이므로 compact이다. 따라서 $F^{-1}(K)$는 compact이다. 한편 $F^{-1}(\{\lvert z_b\rvert\leq 1/2\})$은 유한 개의 closed disk $\{\lvert\zeta\rvert\leq 2^{-1/m_j}\}$들의 합집합이므로 역시 compact이다. $X$는 이들 유한 개의 합집합이다. $q\in Y\setminus B$의 preimage는 중복도가 $1$인 $d$개의 점이므로 $\deg F=d$이다.
:::

이렇게 얻은 $X$와 $F$가 유일하다는 것은 다음의 더 일반적인 결과로부터 얻어진다.

::: 정리 3
Compact Riemann surface $X_1,X_2$와 $B$ 바깥에서 unramified인 두 holomorphic map $F_1:X_1\rightarrow Y$, $F_2:X_2\rightarrow Y$에 대하여, $E_i=X_i\setminus F_i^{-1}(B)$라 하자. 만일 연속함수 $\varphi:E_1\rightarrow E_2$가 $F_2\circ\varphi=F_1$을 만족한다면, $\varphi$는 $F_2\circ\Phi=F_1$을 만족하는 holomorphic map $\Phi:X_1\rightarrow X_2$로 유일하게 확장된다. $\varphi$가 homeomorphism이라면 $\Phi$는 biholomorphism이다.
:::
::: 증명
$E_i$에서 $F_i$는 local biholomorphism이므로, $E_1$의 각 점의 근방에서 $\varphi$는 $F_1$과 $F_2$의 local inverse의 합성이고 따라서 holomorphic이다. $E_1$은 $X_1$에서 유한 개의 점을 제외한 것이므로 dense이고, $X_2$가 Hausdorff이므로 연속인 확장은 많아야 하나이다.

$b\in B$, $p\in F_1^{-1}(b)$라 하고 $b$를 중심으로 하는 local coordinate $w$를 고정하자. [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 7](/ko/math/riemann_surfaces/holomorphic_maps#thm7){: data-lid="h3a2l" }의 증명에 의하여, $W\cap B=\{b\}$를 만족하는 충분히 작은 $W=\{\lvert w\rvert<\rho\}$에 대하여 $F_2^{-1}(W)$는 $F_2^{-1}(b)$의 점을 하나씩 포함하는 서로소인 열린집합 $U_1',\ldots,U_k'$의 합집합이고, 각각의 $U_j'$에는 $F_2$가 $w=\zeta_j^{m_j}$으로 나타나도록 하는 local coordinate $\zeta_j:U_j'\rightarrow\{\lvert\zeta\rvert<\rho^{1/m_j}\}$가 있다. $p$의 열린근방 $U$를 충분히 작은 disk로 택하여 $F_1(U)\subseteq W$, $U\cap F_1^{-1}(b)=\{p\}$라 하면, $U\setminus\{p\}$는 connected이므로 $\varphi(U\setminus\{p\})$는 하나의 $U_j'$에 포함된다. $\zeta_j\circ\varphi$는 $U\setminus\{p\}$에서 bounded holomorphic function이므로 [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋정리 5](/ko/math/complex_analysis/isolated_singularities#thm5){: data-lid="5ynpr" }에 의하여 $p$로 holomorphic하게 확장되고, $(\zeta_j\circ\varphi)^{m_j}=w\circ F_1$이 $p$에서 $0$으로 수렴하므로 $p$에서의 값은 $0$이다. 따라서 $\Phi(p)$를 $U_j'$에서 $\zeta_j=0$인 점으로 정의하면 $\Phi$는 $p$의 근방에서 holomorphic이고, $F_2\circ\Phi=F_1$이 $p$에서도 성립한다.

$\varphi$가 homeomorphism이라면 $\varphi^{-1}$ 또한 holomorphic map $\Psi:X_2\rightarrow X_1$로 확장된다. $\Psi\circ\Phi$와 $\id_{X_1}$은 dense인 $E_1$에서 일치하므로 서로 같고, $\Phi\circ\Psi$도 마찬가지이다.
:::

이제 $F_1:X_1\rightarrow Y$와 $F_2:X_2\rightarrow Y$가 *isomorphic*이라는 것을 $F_2\circ\Phi=F_1$을 만족하는 biholomorphism $\Phi:X_1\rightarrow X_2$가 존재하는 것으로 정의하자. 그럼 [정리 2](#thm2){: data-lid="bh6sr" }와 [정리 3](#thm3){: data-lid="u2989" }은 $B$ 바깥에서 unramified인 degree $d$의 holomorphic map들의 isomorphism class와, $Y\setminus B$의 connected인 degree $d$의 covering space들의 isomorphism class가 일대일로 대응한다는 것을 보여준다.

## Monodromy representation

$Y\setminus B$의 covering space는 [\[대수적 위상수학\] §피복공간, ⁋정리 11](/ko/math/algebraic_topology/covering_spaces#thm11){: data-lid="xi72y" }에 의하여 분류된다. 이를 permutation을 이용하여 명시적으로 적기 위해 점 $q_0\in Y\setminus B$를 고정하자. Degree $d$의 holomorphic map $F:X\rightarrow Y$가 $B$ 바깥에서 unramified라면 $F^{-1}(q_0)$은 $d$개의 점으로 이루어지고, $q_0$에서 시작하고 끝나는 loop $\gamma$는 transport map $T_{[\gamma]}:F^{-1}(q_0)\rightarrow F^{-1}(q_0)$을 정의한다. 이는 $x$를 $x$에서 시작하는 $\gamma$의 lifting의 끝점으로 보내는 전단사함수이다. ([\[대수적 위상수학\] §피복공간, ⁋정의 8](/ko/math/algebraic_topology/covering_spaces#def8){: data-lid="dq6if" })

Loop의 곱 $\gamma\ast\delta$는 $\gamma$를 먼저 따라가는 것이므로 $T_{[\gamma\ast\delta]}=T_{[\delta]}\circ T_{[\gamma]}$이다. 이 순서를 맞추기 위해 $\rho_F([\gamma])=T_{[\gamma]}^{-1}$로 정의하면

$$\rho_F([\gamma][\delta])=(T_{[\delta]}\circ T_{[\gamma]})^{-1}=\rho_F([\gamma])\circ\rho_F([\delta])$$

이므로 $\rho_F$는 group homomorphism이다. $\rho_F([\gamma])$는 $x$를 $x$에서 <em-ko>끝나는</em-ko> $\gamma$의 lifting의 시작점으로 보낸다.

::: 정의 4
$F^{-1}(q_0)$의 점들에 $1,\ldots,d$의 번호를 붙여 얻어지는 group homomorphism

$$\rho_F:\pi_1(Y\setminus B,q_0)\rightarrow S_d$$

을 $F$의 *monodromy representation*이라 부르고, 그 image를 *monodromy group*이라 부른다.
:::

번호를 다르게 붙이면 $\rho_F$는 $S_d$의 원소에 의한 conjugation만큼 바뀐다. 또, $X\setminus F^{-1}(B)$가 connected이므로 $F^{-1}(q_0)$의 임의의 두 점은 path로 연결되고, 이 path의 $F$에 의한 image는 한 점을 다른 점으로 옮기는 loop이다. 즉 monodromy group은 $\{1,\ldots,d\}$에 transitive하게 act한다. 이제 다음 정리를 얻는다.

::: 정리 5
Compact Riemann surface $Y$와 유한집합 $B\subseteq Y$, 점 $q_0\in Y\setminus B$, 그리고 정수 $d\geq 1$에 대하여, $F\mapsto\rho_F$는 다음 두 집합 사이의 일대일 대응을 정의한다.

1. Compact Riemann surface $X$에서 $Y$로의, $B$ 바깥에서 unramified인 degree $d$의 holomorphic map들의 isomorphism class들
2. Image가 transitive인 group homomorphism $\pi_1(Y\setminus B,q_0)\rightarrow S_d$들을 $S_d$의 원소에 의한 conjugation으로 나눈 것
:::
::: 증명
앞에서 살펴본 것과 같이 첫째 집합은 $Y\setminus B$의 connected degree $d$ covering space들의 isomorphism class들과 대응된다. [\[대수적 위상수학\] §피복공간, ⁋정리 11](/ko/math/algebraic_topology/covering_spaces#thm11){: data-lid="z6bk3" }에 의하여 covering space들의 category는 functor $\Pi_1(Y\setminus B)\rightarrow\Set$들의 category와 equivalent하고, $Y\setminus B$가 path-connected이므로 이러한 functor는 $q_0$에서의 값인 집합 $S=p^{-1}(q_0)$과 그 위의 transport map들, 즉 $[\gamma]\mapsto T_{[\gamma]}^{-1}$이 정의하는 $\pi_1(Y\setminus B,q_0)$의 action으로 isomorphism을 제외하면 결정된다. Covering space가 connected인 것은 이 action이 transitive인 것과 동치이고, degree가 $d$인 것은 $S$가 $d$개의 원소를 갖는 것과 동치이다. 원소가 $d$개인 집합 위의 action의 isomorphism class는 group homomorphism $\pi_1(Y\setminus B,q_0)\rightarrow S_d$의 conjugacy class와 같은 것이다.
:::

$\rho_F$는 $F$의 중복도에 대한 정보를 담고 있다. $b\in B$에 대하여 $b$를 중심으로 하고 $B$와 $b$에서만 만나는 disk $D_b$와, $D_b^\ast=D_b\setminus\{b\}$ 안에서 $b$를 반시계방향으로 한 바퀴 도는 loop $c$, 그리고 $q_0$에서 $c$의 시작점까지의 $Y\setminus B$에서의 path $\alpha$를 택하자. 그럼 $\gamma=\alpha\ast c\ast\overline{\alpha}$는 $\pi_1(Y\setminus B,q_0)$의 원소를 정의한다. 이러한 $\gamma$를 $b$를 *도는 loop*라 부르기로 하자. $\alpha$를 다르게 택하면 $[\gamma]$는 conjugate로 바뀌므로, $\rho_F([\gamma])$의 cycle들의 길이는 $b$에 의해서만 결정된다.

::: 명제 6
$b\in B$를 도는 loop $\gamma$에 대하여, $\rho_F([\gamma])$를 서로소인 cycle들의 곱으로 나타내었을 때 cycle들의 길이는 $F^{-1}(b)$의 점들에서의 $F$의 중복도와 같다. 이 때 길이가 $1$인 cycle들도 포함하여 센다.
:::
::: 증명
$T_{[\gamma]}=T_{[\alpha]}^{-1}\circ T_{[c]}\circ T_{[\alpha]}$이고 permutation과 그 inverse는 같은 길이의 cycle들을 가지므로, $c$의 시작점 $q_1$의 fiber 위에서 $T_{[c]}$의 cycle들을 살펴보면 충분하다. [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 7](/ko/math/riemann_surfaces/holomorphic_maps#thm7){: data-lid="vmoli" }의 증명에 의하여 $D_b$를 충분히 작게 잡으면 $F^{-1}(D_b)$는 $F^{-1}(b)=\{p_1,\ldots,p_k\}$의 점을 하나씩 포함하는 disk들 $U_j'$의 분리합집합이고, $U_j'$에서 $F$는 $m_j=\mult_{p_j}(F)$에 대하여 $w=\zeta_j^{m_j}$으로 나타난다. $c(t)=w_1e^{2\pi it}$이라 하고 $\zeta_j^{m_j}=w_1$인 점 $\zeta_j=a$를 택하면, 이 점에서 시작하는 $c$의 lifting은 $t\mapsto ae^{2\pi it/m_j}$이고 그 끝점은 $ae^{2\pi i/m_j}$이다. 따라서 $T_{[c]}$는 $F^{-1}(q_1)\cap U_j'$의 $m_j$개의 점을 하나의 길이 $m_j$인 cycle로 옮긴다.
:::

특히 $b\in B$가 branch point가 아닌 것은 $\rho_F([\gamma])=e$인 것과 동치이다.

## 사영직선의 branched cover

[정리 5](#thm5){: data-lid="bo1so" }를 계산에 사용하려면 $\pi_1(Y\setminus B,q_0)$을 알아야 한다. $Y=\mathbb{P}^1$인 경우를 살펴보자. $B=\{b_1,\ldots,b_n\}$이 공집합이 아니라면 coordinate를 바꾸어 $b_n=\infty$이고 $b_1,\ldots,b_{n-1}\in\mathbb{C}$의 실수부가 서로 다르다고 가정할 수 있다. 다시 번호를 붙여

$$\operatorname{Re}b_1>\operatorname{Re}b_2>\cdots>\operatorname{Re}b_{n-1}$$

이라 하자. 충분히 큰 $M$에 대하여 $b_j$들은 모두 $\lvert\operatorname{Im}z\rvert<M$을 만족하며, $\operatorname{Im}q_0=-M$이도록 $q_0$을 택한다. $\gamma_j$를 $q_0$에서 직선 $\operatorname{Im}z=-M$을 따라 $\operatorname{Re}z=\operatorname{Re}b_j$인 점까지 간 후, $b_j$를 향해 수직으로 올라가 $b_j$를 중심으로 하는 작은 원을 반시계방향으로 한 바퀴 돌고, 온 길을 따라 되돌아오는 loop라 하자. 또, $\Gamma$를 모든 $b_j$들을 내부에 포함하는 직사각형의 boundary를 $q_0$에서 시작하여 반시계방향으로 도는 loop라 하자. $n=4$일 때 이들은 각각 다음 그림의 loop들과 homotopic하다.

{% diagram Math/Riemann_Surfaces/Monodromy-1.svg width="35.12em" alt="q_0에서 시작하여 b_1, b_2, b_3을 각각 반시계방향으로 한 바퀴 도는 loop들과 이들의 곱에 해당하는 큰 loop" %}

::: 명제 7
위의 상황에서 $\pi_1(\mathbb{P}^1\setminus B,q_0)$은 $[\gamma_1],\ldots,[\gamma_{n-1}]$을 generator로 갖는 free group이고, $[\gamma_1][\gamma_2]\cdots[\gamma_{n-1}]=[\Gamma]$이다. $\gamma_n=\overline{\Gamma}$는 $b_n=\infty$를 도는 loop이며, 따라서

$$[\gamma_1][\gamma_2]\cdots[\gamma_n]=e$$

이다.
:::
::: 증명
$\mathbb{P}^1\setminus B=\mathbb{C}\setminus\{b_1,\ldots,b_{n-1}\}$이다. 첫째 주장을 보이기 위해, 직선 $\operatorname{Im}z=-M$과 만나는 임의의 열린 띠 $\{s<\operatorname{Re}z<t\}$에 대하여, $s=-\infty$이거나 $t=\infty$인 경우를 포함하여 이 띠에서 그 안의 $b_j$들을 제외한 공간의 fundamental group이 해당하는 $[\gamma_j]$들로 생성되는 free group이라는 것을 $b_j$들의 개수에 대한 귀납법으로 보이자. 이 때 $\gamma_j$의 base point는 띠 안에서 $\operatorname{Im}z=-M$ 위에 있는 임의의 점으로 잡아도 되는데, 이러한 두 점은 이 직선을 따라 연결할 수 있고 이 path를 따라 base point를 옮기면 $[\gamma_j]$는 $[\gamma_j]$로 옮겨지기 때문이다.

띠가 $b_j$를 포함하지 않으면 이는 convex이므로 자명하다. $b_j$를 하나만 포함한다면, 이 공간은 $b_j$를 중심으로 하는 작은 원으로 deformation retract되고, 이에 의해 $[\gamma_j]$는 원을 반시계방향으로 한 바퀴 도는 $\pi_1(S^1)\cong\mathbb{Z}$의 generator와 대응된다. $b_j$를 둘 이상 포함한다면, 그 중 $\operatorname{Re}b_j$가 가장 큰 것과 그 다음 것 사이에 $c<c'$을 택하여 $\{\operatorname{Re}z>c\}$에 속하는 부분을 $U$, $\{\operatorname{Re}z<c'\}$에 속하는 부분을 $V$라 하자. $U\cap V$는 convex이므로 simply connected이고, [\[대수적 위상수학\] §피복공간, ⁋따름정리 14](/ko/math/algebraic_topology/covering_spaces#cor14){: data-lid="ypy5c" }에 의하여 구하는 group은 $\pi_1(U)$와 $\pi_1(V)$의 free product이다. 귀납적 가정에 의하여 이는 해당하는 $[\gamma_j]$들로 생성되는 free group이다.

이제 $\Gamma$가 직사각형 $R$의 boundary라 하고, $R$을 $b_j$들 사이의 수직선들로 나누어 각각 $b_j$를 하나씩 포함하는 직사각형 $R_1,\ldots,R_{n-1}$을 얻자. $\gamma_j'$를 $q_0$에서 $R$의 아랫변을 따라 $R_j$의 왼쪽 아래 꼭짓점까지 간 후 $R_j$의 boundary를 반시계방향으로 돌고 온 길을 따라 되돌아오는 loop라 하면, $R_j\setminus\{b_j\}$ 안에서 $R_j$의 boundary는 $b_j$를 중심으로 하는 작은 원으로 변형되므로 $[\gamma_j']=[\gamma_j]$이다. $\gamma_1'\ast\gamma_2'\ast\cdots\ast\gamma_{n-1}'$에서 아랫변의 왕복하는 부분들과, $R_j$와 $R_{j+1}$의 공통된 변을 내려온 후 다시 올라가는 부분은 서로 상쇄되고, 남는 것은 $R$의 boundary를 반시계방향으로 도는 $\Gamma$이다.

{% diagram Math/Riemann_Surfaces/Monodromy-2.svg width="23.68em" alt="직사각형 R을 b_j를 하나씩 포함하는 R_1, R_2, R_3으로 나누고 각각의 boundary를 반시계방향으로 돈 것: 공통된 변에서는 방향이 반대이다" %}

마지막으로, $\Gamma$는 $q_0$에서 충분히 큰 $r$에 대한 원 $\lvert z\rvert=r$까지의 path를 따라간 후 이 원을 반시계방향으로 돌고 되돌아오는 loop와 homotopic하다. $\infty$를 중심으로 하는 local coordinate $1/z$에서 이 원은 $0$을 시계방향으로 돌므로, $\overline{\Gamma}$는 $\infty$를 도는 loop이다.
:::

이 generator들에 대하여 homomorphism $\rho:\pi_1(\mathbb{P}^1\setminus B,q_0)\rightarrow S_d$는 $\sigma_j=\rho([\gamma_j])$들로 결정되고, $\sigma_1,\ldots,\sigma_{n-1}$은 임의로 택할 수 있으며 $\sigma_n$은 $\sigma_1\cdots\sigma_n=e$로부터 결정된다. 따라서 [정리 5](#thm5){: data-lid="vrhv9" }와 [명제 6](#prop6){: data-lid="zh124" }, 그리고 [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 11](/ko/math/riemann_surfaces/holomorphic_maps#thm11){: data-lid="7abez" }로부터 다음을 얻는다.

::: 따름정리 8
[명제 7](#prop7){: data-lid="2lcci" }과 같이 번호를 붙인 $B=\{b_1,\ldots,b_n\}\subseteq\mathbb{P}^1$과 정수 $d\geq 1$에 대하여, $B$ 바깥에서 unramified인 degree $d$의 holomorphic map $F:X\rightarrow\mathbb{P}^1$들의 isomorphism class들은 다음의 두 조건

1. $\sigma_1\sigma_2\cdots\sigma_n=e$이다.
2. $\sigma_1,\ldots,\sigma_n$이 생성하는 $S_d$의 subgroup은 $\{1,\ldots,d\}$에 transitive하게 act한다.

을 만족하는 $S_d$의 원소들의 tuple $(\sigma_1,\ldots,\sigma_n)$들을 동시에 conjugate하는 것으로 나눈 집합과 일대일로 대응된다. 이 때 $F^{-1}(b_j)$의 점들에서의 중복도는 $\sigma_j$의 cycle들의 길이이고, $c(\sigma_j)$를 길이 $1$인 것들을 포함한 $\sigma_j$의 cycle의 개수라 하면

$$2g(X)-2=-2d+\sum_{j=1}^n(d-c(\sigma_j))$$

이다.
:::

특히 이러한 tuple들은 유한 개이므로, $B$와 $d$를 고정하면 $B$ 바깥에서 unramified인 degree $d$의 map은 isomorphism을 제외하면 유한 개뿐이다.

$d=2$라면 $\sigma_j$는 $e$이거나 transposition $(12)$이다. 모든 $b_j$가 실제로 branch point라면 $\sigma_j=(12)$이고, 첫째 조건은 $n$이 짝수라는 것이며, transitive라는 조건은 $n\geq 1$이라는 것이다. 따라서 원소의 개수가 양의 짝수인 유한집합 $B$마다 정확히 $B$에서 분기하는 degree $2$의 map이 isomorphism을 제외하면 유일하게 존재한다. [§정칙사상과 Riemann–Hurwitz 공식, ⁋예시 13](/ko/math/riemann_surfaces/holomorphic_maps#ex13){: data-lid="d2hez" }에서 $h(\x)=\prod_{b\in B\setminus\{\infty\}}(\x-b)$로 두면 $\y^2=h(\x)$에서 얻어지는 $\pi$가 바로 $B$에서 분기하는 degree $2$의 map이므로, $\mathbb{P}^1$로의 degree $2$의 holomorphic map을 갖는 compact Riemann surface는 모두 $\y^2=h(\x)$ 꼴의 식으로 정의된다.

::: 예시 9
$d=3$이고, $n=4$개의 점 $b_1,\ldots,b_4$ 위에서 중복도들이 각각 $2,1$인 경우를 생각하자. 이는 $\sigma_j$들이 모두 transposition인 것이다. $\sigma_1,\sigma_2,\sigma_3$을 $S_3$의 transposition 중에서 임의로 택하면 그 곱은 odd permutation이고 $S_3$의 odd permutation은 모두 transposition이므로, $\sigma_4=(\sigma_1\sigma_2\sigma_3)^{-1}$도 transposition이다. 따라서 첫째 조건을 만족하는 tuple은 $27$개이다. 이들 중 transitive가 아닌 것은 네 transposition이 모두 같은 경우의 $3$개이고, 서로 다른 두 transposition은 $S_3$을 생성하므로 나머지 $24$개는 모두 transitive이다. $S_3$의 center가 자명하므로 $S_3$은 conjugation으로 이 $24$개의 tuple 위에 stabilizer가 자명하게 act하고, isomorphism class는 $24/6=4$개이다. 이들 각각에 대해

$$2g(X)-2=-6+4\cdot 1=-2$$

이므로 $g(X)=0$이다. 즉 네 점을 고정하면 정확히 이들 위에서만 분기하고 그 위의 중복도가 $2,1$인 degree $3$의 map은 isomorphism을 제외하면 네 개이고, 그 정의역의 genus는 모두 $0$이다.
:::

[따름정리 8](#cor8){: data-lid="aj2dq" }의 마지막 식은 $F$가 존재하기 위한 필요조건이지만 충분조건은 아니다.

::: 예시 10
$d=4$, $n=3$이고 $b_1,b_2,b_3$ 위에서의 중복도들이 각각 $\{2,2\}$, $\{2,2\}$, $\{3,1\}$인 holomorphic map $F:X\rightarrow\mathbb{P}^1$을 찾아 보자. 각각의 점 위에서 중복도의 합은 $4$이고, Riemann–Hurwitz 공식의 우변은 $-8+2+2+2=-2$이므로 $g(X)=0$과 모순되지 않는다. 그러나 이러한 $F$는 존재하지 않는다. 만일 존재한다면 $\sigma_1,\sigma_2$는 서로소인 두 transposition의 곱이다. $S_4$에서 이러한 원소들은 $e$와 함께 order $4$인 subgroup을 이루므로, $\sigma_3=(\sigma_1\sigma_2)^{-1}$의 order는 $1$이거나 $2$이고 길이 $3$의 cycle일 수 없다.
:::

## Quotient map의 monodromy

이제 이를 [§군의 작용과 몫](/ko/math/riemann_surfaces/group_actions){: data-lid="bouck" }의 결과와 결합하자. Finite group $G$가 compact Riemann surface $X$에 act할 때, quotient map $X\rightarrow X/G$의 monodromy는 $G$ 자신의 원소들로 나타난다.

::: 정리 11
$b_1,\ldots,b_n\in\mathbb{P}^1$과 $\gamma_1,\ldots,\gamma_n$이 [명제 7](#prop7){: data-lid="x54oc" }과 같다 하고, $G$를 finite group, $r_1,\ldots,r_n$을 양의 정수라 하자. 다음 두 조건이 동치이다.

1. $G$의 원소 $g_1,\ldots,g_n$이 존재하여, 이들이 $G$를 생성하고 $g_1g_2\cdots g_n=e$이며 $g_j$의 order는 $r_j$이다.
2. Compact Riemann surface $X$와, $X$ 위의 $G$의 holomorphic하고 effective한 action, 그리고 biholomorphism $X/G\cong\mathbb{P}^1$이 존재하여, quotient map $\pi:X\rightarrow\mathbb{P}^1$은 $B=\{b_1,\ldots,b_n\}$ 바깥에서 unramified이고 $b_j$ 위의 점들의 stabilizer의 order는 $r_j$이다.
:::
::: 증명
첫째 조건을 가정하자. $\pi_1(\mathbb{P}^1\setminus B,q_0)$은 $[\gamma_1],\ldots,[\gamma_{n-1}]$로 생성되는 free group이므로, $[\gamma_j]\mapsto g_j$를 만족하는 homomorphism $\theta:\pi_1(\mathbb{P}^1\setminus B,q_0)\rightarrow G$가 존재하고, $g_j$들이 $G$를 생성하므로 이는 전사이다. $\pi_1(\mathbb{P}^1\setminus B,q_0)$을 집합 $G$에 $[\gamma]\cdot x=\theta([\gamma])x$로 act하도록 하면 이는 transitive이므로, [정리 5](#thm5){: data-lid="d6fcq" }에 의하여 degree $\lvert G\rvert$의 holomorphic map $F:X\rightarrow\mathbb{P}^1$을 정의하고 $F^{-1}(q_0)$은 $G$와 identify된다. $g_j$를 왼쪽에 곱하는 permutation의 cycle들은 모두 길이가 $r_j$이므로, [명제 6](#prop6){: data-lid="2e3po" }에 의하여 $b_j$ 위의 점들에서 $F$의 중복도는 모두 $r_j$이다.

각각의 $h\in G$에 대하여 $x\mapsto xh^{-1}$는 위의 $\pi_1(\mathbb{P}^1\setminus B,q_0)$의 action과 교환되므로, [\[대수적 위상수학\] §피복공간, ⁋정리 11](/ko/math/algebraic_topology/covering_spaces#thm11){: data-lid="maes8" }에 의하여 covering space $X\setminus F^{-1}(B)$의 automorphism을 정의하고, 이는 [정리 3](#thm3){: data-lid="ct3tc" }에 의하여 $F\circ\Phi_h=F$를 만족하는 $X$의 biholomorphism $\Phi_h$로 확장된다. 확장의 유일성에 의하여 $h\mapsto\Phi_h$는 $G$의 $X$ 위의 action을 정의하며, $F^{-1}(q_0)$ 위에서 stabilizer가 자명하므로 이는 effective이다. [§군의 작용과 몫, ⁋정리 3](/ko/math/riemann_surfaces/group_actions#thm3){: data-lid="7plih" }에 의하여 $F=\overline{F}\circ\pi$를 만족하는 holomorphic map $\overline{F}:X/G\rightarrow\mathbb{P}^1$이 존재한다. $F^{-1}(q_0)$은 하나의 orbit이고 이 점들에서 $F$의 중복도가 $1$이므로, $\overline{F}^{-1}(q_0)$은 중복도가 $1$인 한 점이다. 따라서 $\deg\overline{F}=1$이고 [§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 10](/ko/math/riemann_surfaces/holomorphic_maps#cor10){: data-lid="2tbui" }에 의하여 $\overline{F}$는 biholomorphism이다. 다시 [§군의 작용과 몫, ⁋정리 3](/ko/math/riemann_surfaces/group_actions#thm3){: data-lid="pkowa" }에 의하여 $b_j$ 위의 점의 stabilizer의 order는 그 점에서의 중복도 $r_j$이다.

거꾸로 둘째 조건을 가정하고 $x_0\in\pi^{-1}(q_0)$을 고정하자. $q_0\not\in B$이므로 $\pi^{-1}(q_0)$은 stabilizer가 자명한 하나의 orbit이고, 임의의 $[\gamma]$에 대하여 $\rho_\pi([\gamma])x_0=h_\gamma x_0$을 만족하는 $h_\gamma\in G$가 유일하게 존재한다. $\pi\circ g=\pi$이므로 $g\in G$는 $\gamma$의 lifting을 $\gamma$의 lifting으로 옮기고, 따라서 $\rho_\pi([\gamma])$는 $G$의 action과 교환된다. 그럼

$$\rho_\pi([\gamma][\delta])x_0=\rho_\pi([\gamma])h_\delta x_0=h_\delta\rho_\pi([\gamma])x_0=h_\delta h_\gamma x_0$$

이므로 $\theta([\gamma])=h_\gamma^{-1}$은 group homomorphism이다. Monodromy group이 transitive이므로 $\theta$는 전사이고, 따라서 $g_j=\theta([\gamma_j])$들은 $G$를 생성하며 [명제 7](#prop7){: data-lid="0ap1f" }에 의하여 $g_1\cdots g_n=e$이다. 위의 식에서 $\rho_\pi([\gamma_j])^kx_0=g_j^{-k}x_0$이므로, $x_0$을 포함하는 $\rho_\pi([\gamma_j])$의 cycle의 길이는 $g_j$의 order이다. $b_j$ 위의 점들에서의 중복도는 모두 stabilizer의 order인 $r_j$이므로, [명제 6](#prop6){: data-lid="gquwh" }에 의하여 이 길이는 $r_j$이다.
:::

::: 따름정리 12
임의의 finite group $G$에 대하여, $G$가 holomorphic하고 effective하게 act하며 $X/G\cong\mathbb{P}^1$인 compact Riemann surface $X$가 존재한다.
:::
::: 증명
$G$를 생성하는 원소 $g_1,\ldots,g_{n-1}$을 택하고 $g_n=(g_1\cdots g_{n-1})^{-1}$이라 한 후, 서로 다른 $n$개의 점에 대하여 [정리 11](#thm11){: data-lid="2kd87" }을 적용하면 된다.
:::

$\mathbb{P}^1$에 effective하게 act하는 finite group은 [§군의 작용과 몫, ⁋명제 7](/ko/math/riemann_surfaces/group_actions#prop7){: data-lid="80fx1" }의 제약을 받았지만, $X$를 자유롭게 고를 수 있다면 이러한 제약이 사라지는 것이다. 한편 [정리 11](#thm11){: data-lid="cwpfu" }은 [§군의 작용과 몫, ⁋정리 8](/ko/math/riemann_surfaces/group_actions#thm8){: data-lid="z2jo5" }의 등호가 성립하는 경우를 group에 대한 조건으로 바꾸어 준다.

::: 따름정리 13
Nontrivial finite group $G$에 대하여 다음 두 조건이 동치이다.

1. $G$가 holomorphic하고 effective하게 act하는 genus $g\geq 2$의 compact Riemann surface $X$가 존재하여 $X/G\cong\mathbb{P}^1$이고 $\lvert G\rvert=84(g-1)$이다.
2. $G$를 생성하는 원소 $g_1,g_2,g_3$이 존재하여 $g_1g_2g_3=e$이고 이들의 order가 각각 $2,3,7$이다.
:::
::: 증명
첫째 조건을 가정하면 [§군의 작용과 몫, ⁋정리 8](/ko/math/riemann_surfaces/group_actions#thm8){: data-lid="44dv5" }에 의하여 quotient map은 세 점 위에서 분기하며 그 위의 점들의 stabilizer의 order는 각각 $2,3,7$이다. [\[복소해석학\] §등각사상과 Möbius 변환, ⁋정리 10](/ko/math/complex_analysis/conformal_maps#thm10){: data-lid="s14nh" }에 의하여 이들 세 점을 각각 $1,0,\infty$로 옮길 수 있으므로 [정리 11](#thm11){: data-lid="u5pbq" }을 $(b_1,b_2,b_3)=(1,0,\infty)$에 적용하면 둘째 조건을 얻는다. 거꾸로 둘째 조건을 가정하면 [정리 11](#thm11){: data-lid="630xt" }에서 $X$를 얻고, [§군의 작용과 몫, ⁋따름정리 4](/ko/math/riemann_surfaces/group_actions#cor4){: data-lid="sojak" }에 의하여

$$2g(X)-2=\lvert G\rvert\left(-2+\frac{1}{2}+\frac{2}{3}+\frac{6}{7}\right)=\frac{\lvert G\rvert}{42}$$

이다. 우변이 양수이므로 $g(X)\geq 2$이고 $\lvert G\rvert=84(g(X)-1)$이다.
:::

첫째 조건에서 $\lvert G\rvert=84(g-1)$이라면 $X/G$의 genus는 자동으로 $0$이다. 뒤에서 보일 것과 같이 genus가 $0$인 compact Riemann surface는 모두 $\mathbb{P}^1$과 biholomorphic하므로 ([§Riemann–Roch 정리, ⁋따름정리 8](/ko/math/riemann_surfaces/riemann_roch_theorem#cor8){: data-lid="fpmun" }) $X/G\cong\mathbb{P}^1$이라는 가정은 사실 불필요하지만, 위의 증명은 이 사실을 사용하지 않으므로 이를 가정에 포함하였다.

::: 예시 14
$G=\operatorname{PSL}_2(\mathbb{F}_7)=\SL_2(\mathbb{F}_7)/\{\pm I\}$라 하자. $\mathbb{F}_7^2$의 basis의 개수를 세면 $\lvert\GL_2(\mathbb{F}_7)\rvert=48\cdot 42$이므로 $\lvert\SL_2(\mathbb{F}_7)\rvert=48\cdot 42/6=336$이고 $\lvert G\rvert=168$이다. 다음의 행렬

$$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad C=\begin{pmatrix}0&1\\-1&-1\end{pmatrix},\qquad AC=\begin{pmatrix}1&1\\0&1\end{pmatrix}$$

을 생각하자. $A^2=-I$, $C^3=I$이고 $(AC)^k=\begin{pmatrix}1&k\\0&1\end{pmatrix}$이므로, $G$에서 $A$, $C$, $(AC)^{-1}$의 order는 각각 $2,3,7$이고 이들의 곱은 $e$이다. 또

$$A\begin{pmatrix}1&k\\0&1\end{pmatrix}A^{-1}=\begin{pmatrix}1&0\\-k&1\end{pmatrix}$$

이고 $\SL_2(\mathbb{F}_7)$은 이러한 두 종류의 행렬들로 생성되므로 $A$와 $C$는 $G$를 생성한다. 따라서 [따름정리 13](#cor13){: data-lid="v4jpw" }에 의하여 $G$가 act하는 genus $g=1+168/84=3$의 compact Riemann surface가 존재한다. 즉 [§군의 작용과 몫, ⁋정리 8](/ko/math/riemann_surfaces/group_actions#thm8){: data-lid="butnj" }의 상한 $84(g-1)$은 $g=3$에서 실제로 얻어진다.
:::

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.
