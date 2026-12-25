---
title: "Lagrangian Floer homology"
description: "두 Lagrangian submanifold의 교점을 basis로 하고 이들을 잇는 pseudo-holomorphic strip을 세는 Lagrangian Floer homology를 개관한다. Disk bubbling이 없는 경우의 구성과 불변성, disk bubbling에 의한 obstruction, 곡면 위의 곡선에서의 계산을 다룬다."
excerpt: "Pseudo-holomorphic strip과 Maslov index, Lagrangian Floer complex, disk bubbling과 obstruction, 곡선의 Floer homology"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/lagrangian_floer_homology
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2026-12-22
weight: 13

published: false
---

Symplectomorphism $\varphi:M\rightarrow M$의 fixed point는 $M\times M$에서 diagonal $\Delta$와 $\varphi$의 graph의 교점이고, [§사교다양체, ⁋참고 12](/ko/math/symplectic_geometry/symplectic_manifold#rmk12){: data-lid="guxfx" }에 의해 이 둘은 $M\times M$에 $\pr_1^\ast\omega-\pr_2^\ast\omega$를 준 symplectic manifold의 Lagrangian submanifold이다. 따라서 Hamiltonian diffeomorphism의 fixed point의 개수에 대한 문제는, Lagrangian submanifold $L$과 이를 Hamiltonian diffeomorphism으로 옮긴 $\varphi(L)$의 교점의 개수에 대한 문제의 특수한 경우로 볼 수 있다.

이 문제에서는 일반적으로 $\#(L\cap\varphi(L))\geq\sum_k\dim H_k(L;\mathbb{Z}/2)$가 성립하지 않는다. 평면 $\mathbb{R}^2$의 원은 Lagrangian submanifold이고, 평행이동은 Hamiltonian diffeomorphism이므로 충분히 먼 평행이동은 원을 자기 자신과 만나지 않게 한다. Floer는 $L$에 boundary를 갖는 disk에 대한 가정 아래에서 이 부등식을 증명하였고, 이번 글에서 우리는 이를 위해 도입된 Floer homology의 구성과, 위의 원과 같은 경우에 이 구성에서 일어나는 일을 살펴본다. [§Hamiltonian Floer homology](/ko/math/symplectic_geometry/hamiltonian_floer_homology){: data-lid="88k68" }에서와 같이 Fredholm 성질과 index 공식, transversality, compactness, gluing에 대한 결과는 진술만 하고 증명하지 않는다.

이 글에서 $(M,\omega)$는 $2n$차원 symplectic manifold이고 $L_0,L_1$은 connected이고 compact인, boundary가 없는 Lagrangian submanifold이다. $M$은 closed이거나, cotangent bundle 또는 $\mathbb{R}^{2n}$과 같이 무한원 근방에서 적당한 $J$를 택하면 energy가 bounded인 $J$-holomorphic curve들이 하나의 compact set에 포함되는 경우를 생각한다.

## Strip과 Maslov index

$L_0$과 $L_1$이 transverse하게 만난다고 하자. 그럼 $L_0\cap L_1$은 유한집합이다. $\omega$와 compatible한 almost complex structure들의 족 $J=(J_t)_{t\in[0,1]}$을 택하고 metric $g_{J_t}(v,w)=\omega(v,J_tw)$를 준다.

::: 정의 1
$p,q\in L_0\cap L_1$에 대하여, $p$에서 $q$로 가는 *pseudo-holomorphic strip*은 다음의 조건

$$\frac{\partial u}{\partial s}+J_t(u)\frac{\partial u}{\partial t}=0,\qquad u(s,0)\in L_0,\quad u(s,1)\in L_1\tag{1}$$

과 $\lim_{s\rightarrow-\infty}u(s,t)=p$, $\lim_{s\rightarrow\infty}u(s,t)=q$를 만족하는 $C^\infty$ 함수 $u:\mathbb{R}\times[0,1]\rightarrow M$이다.
:::

이는 $L_0$의 점에서 출발하여 $L_1$의 점에서 끝나는 path들의 공간에서의 negative gradient flow의 방정식이다. $x:[0,1]\rightarrow M$이 이러한 path이고 $\xi$가 $x$를 따라 정의된 벡터장으로서 $\xi(0)\in T_{x(0)}L_0$, $\xi(1)\in T_{x(1)}L_1$이라 하자. 이 공간의 universal cover 위에서 path들의 족이 쓸고 지나간 넓이의 부호를 바꾼 것을 $\mathcal{A}$라 하면, [§Hamiltonian Floer homology, ⁋명제 4](/ko/math/symplectic_geometry/hamiltonian_floer_homology#prop4){: data-lid="nuowg" }에서와 같이

$$\dd{\mathcal{A}}(\xi)=-\int_0^1\omega(\xi,\dot{x})\dd{t}=\int_0^1g_{J_t}(J_t\dot{x},\xi)\dd{t}$$

이다. 따라서 $\mathcal{A}$의 critical point는 상수인 path, 즉 $L_0\cap L_1$의 점이고 (1)은 $\partial_su=-\nabla\mathcal{A}(u(s,-))$이다. 두 path의 족이 homotopic하지 않으면 쓸고 지나간 넓이가 다를 수 있으므로, $\mathcal{A}$는 일반적으로 path들의 공간 위의 함수가 되지 않는다.

$p$에서 $q$로 가는 strip과 같은 boundary condition을 갖는 연속함수 $u:\mathbb{R}\times[0,1]\rightarrow M$들의, 이 조건을 유지하는 homotopy class의 집합을 $\pi_2(p,q)$로 적는다. $L_i$는 Lagrangian이므로 $\int u^\ast\omega$는 $u$의 class $\beta\in\pi_2(p,q)$에만 의존하고, 이를 $\omega(\beta)$로 적는다. $u$가 pseudo-holomorphic이면 $\omega(\partial_su,\partial_tu)=\lvert\partial_su\rvert^2$이므로

$$\omega(\beta)=\int_{-\infty}^\infty\int_0^1\left\lvert\frac{\partial u}{\partial s}\right\rvert_{J_t}^2\dd{t}\dd{s}\tag{2}$$

이다. 특히 $u$가 상수함수가 아니면 $\omega(\beta)>0$이다.

$\mathbb{R}\times[0,1]$은 biholomorphism을 통해 닫힌 원판에서 boundary의 두 점을 뺀 것과 같으므로, strip은 두 점 $p$, $q$를 지나고 그 사이의 boundary가 각각 $L_0$과 $L_1$로 가는 disk로 볼 수 있다. $M$이 곡면이고 $J$가 $t$와 무관하면 $u$는 holomorphic function이다. 가령 $u$가 immersion이고 image가 두 곡선 $L_0$, $L_1$의 호로 둘러싸인 bigon이면, $s$가 증가하는 방향을 따라 $L_0$을 $p$에서 $q$로 지나갈 때 이 영역은 왼쪽에 있다.

{% diagram Math/Symplectic_Geometry/Lagrangian_Floer_Homology-1.svg width="30.18em" alt="p에서 q로 가는 strip: 왼쪽의 띠의 아래쪽 변은 L_0으로, 위쪽 변은 L_1로 가고, 곡면에서 그 image는 p와 q를 꼭짓점으로 하는 bigon이다" %}

Strip들의 공간의 차원은 Lagrangian subspace들이 회전한 정도로 주어진다. $\mathbb{R}^{2n}=\mathbb{C}^n$의 Lagrangian subspace들의 공간을 $LGr(n)$으로 적자. Lagrangian subspace의 orthonormal basis는 $\mathbb{C}^n$의 unitary basis이므로 $U(n)$은 $LGr(n)$에 transitive하게 작용하고, $\mathbb{R}^n$의 stabilizer는 $O(n)$이므로 $LGr(n)\cong U(n)/O(n)$이다. $\det^2:U(n)/O(n)\rightarrow U(1)$은 fiber가 $SU(n)/SO(n)$인 fiber bundle이다. $SU(n)$이 simply connected이고 $SO(n)$이 connected이므로 이 fiber는 connected이고 simply connected이며, 따라서 homotopy exact sequence에 의해 $\det^2$은 isomorphism $\pi_1(LGr(n))\cong\mathbb{Z}$를 유도한다. Loop에 대응되는 정수를 그 *Maslov index*라 부른다. 가령 $\mathbb{C}$의 직선 $e^{i\pi t}\mathbb{R}$, $t\in[0,1]$이 이루는 loop의 Maslov index는 $1$이다.

연속함수 $v:(D^2,\partial D^2)\rightarrow(M,L)$에 대해서는 symplectic vector bundle $v^\ast TM$의 trivialization을 택하면 $v\vert_{\partial D^2}^\ast TL$이 $LGr(n)$의 loop가 되고, 그 Maslov index를 $\mu(v)$로 적는다. $\mathbb{C}$의 원판에 대하여 $v$가 inclusion이고 $L=\partial D^2$이면 $T_{e^{i\theta}}L=ie^{i\theta}\mathbb{R}$이므로 $\mu(v)=2$이다. Strip $u$의 경우에는 $u^\ast TM$의 trivialization에서 $L_0$의 tangent space들을 $p$에서 $q$로 따라간 뒤, $q$에서 $T_qL_0$을 $T_qL_1$로 옮기고, $L_1$의 tangent space들을 $q$에서 $p$로 따라온 뒤 $T_pL_1$을 $T_pL_0$으로 옮기면 loop를 얻는다. 여기서 $T_qL_0$에서 $T_qL_1$로의 path는 이 둘을 각각 $\mathbb{R}^n$과 $i\mathbb{R}^n$으로 옮기는 선형인 symplectic isomorphism 아래에서 $e^{-i\pi t/2}\mathbb{R}^n$, $t\in[0,1]$에 해당하는 것을 택하고, $T_pL_1$에서 $T_pL_0$으로의 path는 같은 방법으로 정한 $T_pL_0$에서 $T_pL_1$로의 path를 거꾸로 따라간 것을 택한다. 두 끝에서 path를 같은 방법으로 정하고 서로 반대로 따라가므로, 뒤에서 $q$에서 끝나는 strip과 $q$에서 시작하는 strip을 이어 붙일 때 $q$에서의 두 path는 상쇄된다. 또 $e^{-i\pi t/2}\mathbb{R}^n$ 대신 $e^{i\pi t/2}\mathbb{R}^n$을 사용하더라도 loop의 Maslov index는 $q$에서 $n$, $p$에서 $-n$만큼 바뀌므로 같은 값을 얻는다. 이 loop의 Maslov index는 $u$의 class $\beta$에만 의존하고, 이를 $\mu(\beta)$로 적는다.

::: 예시 2
$M=\mathbb{C}$에서 $L_0$이 원점 근방에서 실수축이고, $u$가 위쪽 반원판 $\{\lvert z\rvert\leq 1,\Img z\geq 0\}$을 image로 가지며 $p=-1$에서 $q=1$로 가는 strip이라 하자. 아래쪽 boundary인 $[-1,1]$은 $L_0$에, 위쪽 boundary인 반원은 $L_1$에 포함된다. $L_0$의 tangent space는 $\mathbb{R}$로 일정하고, $q=1$에서 $T_qL_1=i\mathbb{R}$이므로 $q$에서 직선은 $\mathbb{R}$에서 $e^{-i\pi t/2}\mathbb{R}$을 따라 시계 방향으로 $\pi/2$만큼 회전한다. 반원을 $q$에서 $p$로 따라가면 접선은 반시계 방향으로 $\pi$만큼 회전하고, $p=-1$에서 $i\mathbb{R}$을 $\mathbb{R}$로 옮기는 path는 반시계 방향으로 $\pi/2$만큼 회전한다. 전체 회전각은 $-\pi/2+\pi+\pi/2=\pi$이므로 $\mu(\beta)=1$이다.
:::

$p$에서 $q$로 가는 strip $u_1$과 $q$에서 $r$로 가는 strip $u_2$를 이어 붙인 것의 class를 $\beta_1+\beta_2$로 적으면 $\mu$와 $\omega$는 모두 이에 대하여 additive이다. 또 $\beta$의 boundary의 한 점에서 disk $v:(D^2,\partial D^2)\rightarrow(M,L_i)$를 붙이면 $\mu(\beta)$와 $\omega(\beta)$에는 각각 $\mu(v)$와 $\int v^\ast\omega$가 더해진다.

## Floer complex

$\mathcal{M}(p,q;\beta)$를 $\beta\in\pi_2(p,q)$에 속하는 pseudo-holomorphic strip들의 공간이라 하자. $\mathbb{R}$이 $s$ 방향의 평행이동으로 작용하고, $\beta$가 상수함수의 class가 아닐 때 그 quotient를 $\mathcal{L}(p,q;\beta)$로 적는다. 다음의 결과는 진술만 한다.

::: 정리 3
Generic $J=(J_t)$에 대하여, 모든 $p,q$와 상수함수의 class가 아닌 $\beta\in\pi_2(p,q)$에 대해 $\mathcal{M}(p,q;\beta)$는 공집합이거나 $\mu(\beta)$차원 manifold이고 $\mathcal{L}(p,q;\beta)$는 $\mu(\beta)-1$차원 manifold이다. 또 임의의 $C>0$에 대하여 $\mu(\beta)=1$, $\omega(\beta)\leq C$이고 $\mathcal{L}(p,q;\beta)\neq\emptyset$인 $\beta$는 유한 개이고, $M$ 안의 상수가 아닌 $J_t$-holomorphic sphere와 $L_0$ 또는 $L_1$에 boundary를 갖는 상수가 아닌 $J$-holomorphic disk가 존재하지 않으면 이들 각각의 $\mathcal{L}(p,q;\beta)$는 유한집합이다.
:::

여기서 $L_0$에 boundary를 갖는 disk는 $J_0$에 대하여, $L_1$에 boundary를 갖는 disk는 $J_1$에 대하여 holomorphic한 것을 말한다. $C$를 고정하지 않으면 무한히 많은 $\beta$가 나타날 수 있으므로, 계수로 다음의 field를 사용한다.

::: 정의 4
*Novikov field*는 형식적인 합들의 집합

$$\Lambda=\left\{\sum_{i=0}^\infty a_iT^{\lambda_i}\mid a_i\in\mathbb{Z}/2,\quad\lambda_i\in\mathbb{R},\quad\lim_{i\rightarrow\infty}\lambda_i=\infty\right\}$$

에 $T^\lambda T^{\lambda'}=T^{\lambda+\lambda'}$으로 정해지는 덧셈과 곱셈을 준 것이다.
:::

지수가 가장 작은 항을 $T^{\lambda_0}$이라 하면 $0$이 아닌 원소는 $T^{\lambda_0}(1+c)$ 꼴이고, $c$의 지수는 모두 양수이므로 $T^{-\lambda_0}(1+c+c^2+\cdots)$이 그 역원이다. 따라서 $\Lambda$는 field이다. [§Hamiltonian Floer homology](/ko/math/symplectic_geometry/hamiltonian_floer_homology){: data-lid="1m74t" }의 $\Lambda_\omega$에서 $q^A$를 $T^{\omega(A)}$로 보내는 ring homomorphism이 존재한다. $\Lambda$에서는 homotopy class 대신 그 넓이만을 기록하므로, $\pi_2(p,q)$의 원소들을 비교할 필요 없이 모든 $\beta$에 대한 합을 쓸 수 있다.

::: 정의 5
$L_0$과 $L_1$이 transverse하고 [정리 3](#thm3){: data-lid="wc9zb" }의 모든 $\mathcal{L}(p,q;\beta)$ ($\mu(\beta)=1$)가 유한집합이라 하자. $CF(L_0,L_1)$을 $L_0\cap L_1$을 basis로 갖는 $\Lambda$-벡터공간이라 하고, $\Lambda$-선형사상 $d$를

$$dp=\sum_{q\in L_0\cap L_1}\sum_{\substack{\beta\in\pi_2(p,q)\\\mu(\beta)=1}}\#\mathcal{L}(p,q;\beta)T^{\omega(\beta)}q$$

로 정의한다. $d^2=0$일 때 $HF(L_0,L_1)=\ker d/\im d$를 $L_0$과 $L_1$의 *Lagrangian Floer homology*라 부른다.
:::

[정리 3](#thm3){: data-lid="qzzr9" }의 둘째 결과에 의해 우변의 계수는 $\Lambda$의 원소이다. 계수를 $\mathbb{Z}/2$ 대신 characteristic이 $2$가 아닌 field에서 가져오려면 $\mathcal{L}(p,q;\beta)$들에 방향을 주어야 하고, 이를 위해서는 $L_0$과 $L_1$이 orientable이라는 것만으로는 부족하여 이들에 spin 구조와 같은 추가적인 구조를 주어야 한다. 이 글에서는 $\mathbb{Z}/2$ 위에서만 계산하므로 이러한 선택은 필요하지 않다.

$\mu(\beta)$가 $p$와 $q$에만 의존하면 $\lvert p\rvert-\lvert q\rvert=\mu(\beta)$를 만족하는 정수 $\lvert p\rvert$들을 택하여 $CF(L_0,L_1)$에 grading을 줄 수 있고, 이 때 $d$는 차수를 $1$만큼 낮춘다. 일반적으로는 $p$에서 $q$로 가는 서로 다른 두 class의 Maslov index가 $N$의 배수만큼 다를 수 있고, 이 경우 차수는 $\mathbb{Z}/N$에서만 정의된다. $L_0\cap L_1$의 점들이 $\pi_2(p,q)=\emptyset$인 것들로 나누어지면 complex는 직합으로 분해되고, 각각의 직합성분에서 차수의 원점은 따로 택할 수 있다.

$d^2=0$을 확인하기 위해 $\mu(\beta)=2$인 1차원 manifold $\mathcal{L}(p,r;\beta)$를 생각하자. (2)에 의해 이 공간의 원소들의 energy는 $\omega(\beta)$로 일정하므로, 이들의 수열이 수렴하지 않는 방법은 세 가지이다. 첫째로 strip이 두 개의 strip으로 끊어질 수 있다. 둘째로 energy가 $\mathbb{R}\times[0,1]$의 interior의 점에 집중되어 $J_t$-holomorphic sphere가 떨어져 나갈 수 있다. 셋째로 energy가 boundary의 점에 집중될 수 있고, 이 때 그 점의 근방을 확대하면 극한에서 $L_0$ 또는 $L_1$에 boundary를 갖는 $J$-holomorphic disk를 얻는다. 마지막 현상을 *disk bubbling*이라 부른다. 첫째 현상만 일어나는 경우 다음을 얻는다.

::: 명제 6
$M$ 안의 상수가 아닌 $J_t$-holomorphic sphere와 $L_0$ 또는 $L_1$에 boundary를 갖는 상수가 아닌 $J$-holomorphic disk가 존재하지 않는다 하자. 그럼 generic $J$에 대하여 $d^2=0$이다.
:::
::: 증명
$\mu(\beta)=2$이면 compactness와 gluing에 의해 $\mathcal{L}(p,r;\beta)$는 compact 1차원 manifold with boundary의 interior이고, 그 boundary는 $\beta=\beta_1+\beta_2$이고 $\mu(\beta_1)=\mu(\beta_2)=1$인 모든 $q$, $\beta_1\in\pi_2(p,q)$, $\beta_2\in\pi_2(q,r)$에 대한 $\mathcal{L}(p,q;\beta_1)\times\mathcal{L}(q,r;\beta_2)$의 분리합집합이다. 한편 $d^2p$에서 $r$의 계수는

$$\sum_{\beta}\left(\sum_{\beta_1+\beta_2=\beta}\#\mathcal{L}(p,q;\beta_1)\#\mathcal{L}(q,r;\beta_2)\right)T^{\omega(\beta)}$$

이다. 여기서 바깥쪽의 합은 $\mu(\beta)=2$인 $\beta\in\pi_2(p,r)$에 대한 것이고, 괄호 안은 compact 1차원 manifold의 경계점의 개수이므로 짝수이다.
:::

::: 정리 7 (Floer)
$i=0,1$에 대하여 모든 disk $v:(D^2,\partial D^2)\rightarrow(M,L_i)$가 $\int v^\ast\omega=0$을 만족한다 하자.

1. Generic $J$에 대하여 $CF(L_0,L_1)$은 정의되고 $d^2=0$이다.
2. $HF(L_0,L_1)$은 $J$의 선택과 무관하고, Hamiltonian diffeomorphism $\varphi,\psi$에 대하여 $\varphi(L_0)$과 $\psi(L_1)$이 transverse하면 $HF(\varphi(L_0),\psi(L_1))\cong HF(L_0,L_1)$이다.
3. $L$이 이 가정을 만족하고 $\varphi(L)$이 $L$과 transverse하면 $HF(L,\varphi(L))\cong H_\bullet(L;\mathbb{Z}/2)\otimes_{\mathbb{Z}/2}\Lambda$이다.
:::

이 정리의 가정은 $\pi_2(M,L_i)=0$이거나 $L_i$가 exact이면 성립한다. 여기서 $L_i$가 *exact*라는 것은 $\omega=-\dd{\lambda}$이고 $\lambda\vert_{L_i}=\dd{k_i}$인 1-form $\lambda$와 함수 $k_i$가 존재하는 것이다. 이 경우 Stokes 정리에 의해 $\int v^\ast\omega=-\int_{\partial D^2}v^\ast\dd{k_i}=0$이다. 임의의 sphere $S^2\rightarrow M$은 한 점을 $L_i$의 점으로 옮기는 homotopy에 의해 boundary가 상수함수인 disk로 볼 수 있으므로, $M$이 connected이면 가정으로부터 $\omega$의 sphere 위에서의 적분도 $0$이다. Pseudo-holomorphic sphere와 disk의 energy는 $\omega$의 적분과 같으므로, 이 가정 아래에서 상수가 아닌 것은 존재하지 않는다. 따라서 첫째 결과는 [명제 6](#prop6){: data-lid="w5n3m" }에서 나온다.

둘째 결과는 [§Hamiltonian Floer homology, ⁋정리 14](/ko/math/symplectic_geometry/hamiltonian_floer_homology#thm14){: data-lid="56eaj" }와 같이 증명된다. $\lvert s\rvert$가 큰 곳에서 $s$와 무관한 Hamiltonian isotopy $\psi_s$를 택하고, $L_1$이 이를 따라 $s$와 함께 움직이는 boundary condition $u(s,1)\in\psi_s(L_1)$을 갖는 strip을 세어 chain map을 정의하고, 족들 사이의 족을 사용하여 chain homotopy를 얻는다. 이 때 필요한 energy의 상한은 isotopy가 Hamiltonian이라는 것에서 나온다. $\psi_s$를 생성하는 Hamiltonian을 $K_s$라 하면

$$\int u^\ast\omega-\int_{-\infty}^\infty K_s(u(s,1))\dd{s}$$

는 $u$의 homotopy class에만 의존한다. 실제로 boundary condition을 유지하며 $u$를 $\xi$ 방향으로 변화시키면, $u(s,1)$에서 $\partial_su-X_{K_s}$와 $\xi$는 모두 $\psi_s(L_1)$에 접하므로 $\omega(\xi,\partial_su)=\omega(\xi,X_{K_s})=-\dd{K_s}(\xi)$이다. $t=1$에서 boundary의 방향은 $s$가 감소하는 방향이고 $t=0$에서는 $\omega(\xi,\partial_su)=0$이므로, 넓이의 변화는

$$-\int_{-\infty}^\infty\omega(\xi,\partial_su)\dd{s}=\int_{-\infty}^\infty\dd{K_s}(\xi)\dd{s}$$

이고 이는 둘째 항의 변화와 상쇄된다. $L_1$은 compact이고 $K_s$는 유한한 구간의 $s$에서만 $0$이 아니므로 $\int K_s(u(s,1))\dd{s}$는 $u$와 무관한 상수들 사이에 있다. 따라서 하나의 homotopy class에 속하는 pseudo-holomorphic strip들의 energy는 bounded이다. Chain map에서 $T$의 지수로는 위의 값을 사용한다. 셋째 결과는 다음 절에서 살펴본다.

::: 따름정리 8
Compact Lagrangian submanifold $L$이 [정리 7](#thm7){: data-lid="tudjo" }의 가정을 만족하고, Hamiltonian diffeomorphism $\varphi$에 대하여 $L$과 $\varphi(L)$이 transverse하면

$$\#(L\cap\varphi(L))\geq\sum_k\dim H_k(L;\mathbb{Z}/2)$$

이다.
:::
::: 증명
좌변은 $CF(L,\varphi(L))$의 $\Lambda$ 위에서의 차원이고, 우변은 [정리 7](#thm7){: data-lid="igvf8" }의 셋째 결과에 의해 그 homology의 차원이다.
:::

특히 이러한 $L$은 Hamiltonian diffeomorphism에 의해 자기 자신과 만나지 않게 옮겨질 수 없다. $M=\mathbb{R}^{2n}$에서는 모든 compact subset이 평행이동에 의해 그렇게 옮겨지므로, $\mathbb{R}^{2n}$은 compact exact Lagrangian submanifold를 갖지 않는다. 이는 M. Gromov가 1985년에 증명한 결과이다. Floer의 원래 정리는 $M$이 compact이고 $\pi_2(M,L)=0$인 경우이다.

## Cotangent bundle과 Morse complex

$L$의 Hamiltonian diffeomorphism에 의한 작은 이동을 이해하기 위해서는 $M=T^\ast L$인 경우를 보면 충분하다. Weinstein의 Lagrangian neighborhood theorem에 의해, compact Lagrangian submanifold $L\subset M$의 어떤 근방은 $T^\ast L$의 zero section의 근방과 $L$을 보존하며 symplectomorphic하기 때문이다.

$T^\ast L$에 [§사교다양체, ⁋예시 2](/ko/math/symplectic_geometry/symplectic_manifold#ex2){: data-lid="savwc" }의 $\omega=-\dd{\lambda}=\sum\dd{q_i}\wedge\dd{p_i}$를 주고, zero section을 $L_0$으로 적자. $C^\infty$ 함수 $f:L\rightarrow\mathbb{R}$과 projection $\pi:T^\ast L\rightarrow L$에 대하여 $H=f\circ\pi$라 하면

$$X_H=-\sum_i\frac{\partial f}{\partial q_i}\frac{\partial}{\partial p_i}$$

이므로 $\varphi_H^1(L_0)$은 $-\dd{f}$의 graph이고, 이를 $L_1$이라 하자. $L_0\cap L_1=\Crit(f)$이고, 두 부분다양체가 transverse한 것은 $f$가 Morse function인 것과 같다. ([\[미분다양체\] §Morse function, ⁋명제 1](/ko/math/manifolds/morse_functions#prop1){: data-lid="2gp8e" }) [§사교다양체, ⁋명제 11](/ko/math/symplectic_geometry/symplectic_manifold#prop11){: data-lid="tnw5v" }의 증명에서 보인 것과 같이 $L$ 위의 1-form $\alpha$를 section $s_\alpha:L\rightarrow T^\ast L$로 보면 $s_\alpha^\ast\lambda=\alpha$이다. 이를 $\alpha=0$과 $\alpha=-\dd{f}$에 적용하면 $\lambda\vert_{L_0}=0$이고 $\lambda\vert_{L_1}=-\dd{(f\circ\pi)}\vert_{L_1}$이므로 두 Lagrangian submanifold는 모두 exact이다.

$p$에서 $q$로 가는 strip $u$의 넓이를 계산하자. $\mathbb{R}\times[0,1]$의 boundary에서 $t=0$은 $s$가 증가하는 방향으로, $t=1$은 $s$가 감소하는 방향으로 방향이 주어지므로

$$\int u^\ast\omega=-\int_{t=0}u^\ast\lambda+\int_{t=1}u^\ast\lambda=0-(f(q)-f(p))=f(p)-f(q)\tag{3}$$

이다. 여기서 $t=1$에서의 적분은 $s$가 증가하는 방향으로 한 것이다. (3)과 (2)로부터 상수가 아닌 strip은 $f$의 값이 감소하는 방향으로만 존재하는데, 이는 Morse complex에서 trajectory가 가는 방향과 같다. $f$가 $C^2$에서 충분히 작을 때 이 대응은 정확하다.

::: 정리 9 (Floer)
$f:L\rightarrow\mathbb{R}$이 Morse function이고 $g$가 $L$ 위의 metric으로서 $(f,g)$가 Morse–Smale이라 하자. 충분히 작은 $\varepsilon>0$에 대하여 $L_1$을 $-\varepsilon\dd{f}$의 graph라 하면, $g$로부터 정해지는 적당한 $J=(J_t)$에 대하여 $\mu(\beta)=1$인 strip들과, index의 차이가 $1$인 두 critical point를 잇는 $-\varepsilon\nabla f$의 trajectory들은 $u\mapsto u(-,0)$을 통해 일대일로 대응되고, 이 strip들에서 (1)의 linearization은 전사이다. 또 $\mu(\beta)=\ind_p(f)-\ind_q(f)$이다.
:::

이 역시 진술만 하지만, trajectory에서 strip을 얻는 방법은 간단하다. $\omega$와 compatible하고 zero section에서 $TL$을 fiber 방향으로 옮기며 $g_J\vert_L=g$인 $T^\ast L$의 almost complex structure $J$를 택하고, $H=\varepsilon f\circ\pi$에 대하여 $J_t=\dd{\varphi_H^t}\circ J\circ(\dd{\varphi_H^t})^{-1}$이라 하자. $\gamma:\mathbb{R}\rightarrow L$에 대하여 $u(s,t)=\varphi_H^t(\gamma(s))$라 하면 $u(s,0)\in L_0$이고 $u(s,1)\in\varphi_H^1(L_0)=L_1$이며

$$\frac{\partial u}{\partial s}+J_t(u)\frac{\partial u}{\partial t}=\dd{\varphi_H^t}\left(\dot{\gamma}+JX_H(\gamma)\right)=\dd{\varphi_H^t}\left(\dot{\gamma}+\varepsilon\nabla f(\gamma)\right)$$

이다. 마지막 등식은 $JX_H$가 $g_J$에 대한 $H$의 gradient이고, zero section에서 fiber 방향은 $g_J$에 대하여 $TL$과 수직이며 $H$의 fiber 방향의 미분은 $0$이라는 것에서 나온다. 따라서 $\gamma$가 $-\varepsilon\nabla f$의 trajectory인 것과 $u$가 (1)의 해인 것은 동치이다. [정리 9](#thm9){: data-lid="80pyf" }의 내용은 $\varepsilon$이 작으면 $\mu(\beta)=1$인 strip이 이들뿐이고, 이들에서 linearization이 전사라는 것이다.

(3)으로부터 이 경우의 Floer complex의 differential은

$$dp=\sum_{\ind_q(f)=\ind_p(f)-1}\#\mathcal{L}(p,q)T^{\varepsilon f(p)-\varepsilon f(q)}q$$

이고, 여기서 $\mathcal{L}(p,q)$는 [\[미분다양체\] §Morse homology, ⁋정의 5](/ko/math/manifolds/morse_homology#def5){: data-lid="8wjr0" }의 trajectory들의 공간이다. $\tilde{p}=T^{-\varepsilon f(p)}p$라 하면 $d\tilde{p}=\sum\#\mathcal{L}(p,q)\tilde{q}$이므로, 이는 $f$의 Morse complex $C_\bullet(f;\mathbb{Z}/2)$에 $\Lambda$를 tensor한 것과 isomorphic하다. 따라서 [\[미분다양체\] §Morse homology, ⁋정리 20](/ko/math/manifolds/morse_homology#thm20){: data-lid="h3egr" }에 의해

$$HF(L_0,L_1)\cong H_\bullet(L;\mathbb{Z}/2)\otimes_{\mathbb{Z}/2}\Lambda$$

이다. 일반적인 $M$에서 [정리 7](#thm7){: data-lid="kfg7o" }의 셋째 결과를 얻기 위해서는, 둘째 결과에 의해 $\varphi(L)$이 $L$의 Weinstein neighborhood 안에서 $-\varepsilon\dd{f}$의 graph인 경우를 보면 충분하다. $p$에서 $q$로 가는 strip의 $\varphi(L)$ 위의 boundary를 $T^\ast L$의 fiber를 따라 $L$로 옮기면 $L$에 boundary를 갖는 disk를 얻고, 이 때 넓이의 변화를 (3)과 같이 계산하면 strip의 넓이는 이 disk의 넓이와 $\varepsilon(f(p)-f(q))$의 합이다. 가정에 의해 disk의 넓이는 $0$이므로 모든 strip의 energy는 $\varepsilon(\max f-\min f)$ 이하이다. 한편 $L$의 Weinstein neighborhood를 벗어나는 pseudo-holomorphic strip은, $L$의 근방과 이 neighborhood의 boundary 사이를 지나는 동안 $\varepsilon$과 무관한 양수 이상의 energy를 갖는다. 이 사실은 진술만 한다. 그러므로 $\varepsilon$이 충분히 작으면 모든 strip은 Weinstein neighborhood에 포함되고, $T^\ast L$에서의 계산으로부터 셋째 결과를 얻는다.

## 곡선의 Floer homology

$M$이 orientable surface이면 모든 connected 1차원 부분다양체는 Lagrangian이다. ([§사교다양체, ⁋예시 10](/ko/math/symplectic_geometry/symplectic_manifold#ex10){: data-lid="bpp16" }) 이 경우 (1)의 해는 holomorphic function이므로 strip을 조합론적으로 셀 수 있다. $M$의 복소구조 $J$를 하나 고정하면, $\mu(\beta)=1$인 strip들은 평행이동을 제외하고 immersion $u:D\rightarrow M$ 중 $D$의 두 꼭짓점 이외의 boundary에서도 immersion이고 $p$와 $q$에서 볼록한 꼭짓점을 갖는 것들과 일대일로 대응되고, 이들에서 linearization은 항상 전사이다. 여기서 $D$는 boundary에 두 꼭짓점을 갖는 닫힌 원판이고, $u$와 $D$의 자기 자신으로의 diffeomorphism을 합성한 것은 같은 것으로 본다. 이러한 $u$는 $J$를 $D$로 당겨온 것에 Riemann mapping theorem을 적용하면 유일한 holomorphic strip이 된다. 거꾸로 holomorphic strip의 Maslov index는 $1$에 interior와 boundary의 critical point들, 그리고 볼록하지 않은 꼭짓점들의 기여를 더한 것이고 이 기여는 모두 양수이므로, $\mu(\beta)=1$이면 이러한 점들이 없다. 이 공식과 linearization이 전사라는 것은 진술만 한다.

$\mu(\beta)$는 $\beta$에 속하는 strip이 $L_0\cup L_1$의 여집합의 각 영역을 몇 번 덮는지로부터 구할 수도 있다. $x\in L_0\cap L_1$의 근방은 $L_0$과 $L_1$에 의해 네 조각으로 나누어지고, 이 네 조각을 덮는 횟수의 합을 $m_x$라 하면 $p$에서 $q$로 가는 strip에 대하여

$$\mu(\beta)=\frac{m_p+m_q}{2}\tag{4}$$

이다. 가령 [예시 2](#ex2){: data-lid="36ljf" }의 반원판에서는 $m_p=m_q=1$이다. 또 $p\neq q$이면 strip의 boundary 중 $L_0$에 놓인 부분은 $p$에서 출발하여 $q$에서 끝나고, $L_0$을 가로지를 때 덮는 횟수는 boundary가 그곳을 지나는 횟수만큼 바뀐다. 따라서 $p$와 $q$ 각각에서, 네 조각 중 마주보는 두 쌍이 덮이는 횟수의 합은 서로 $1$만큼 다르다. 공식 (4)도 진술만 하고, 이하에서는 이 사실들을 사용한다.

::: 예시 10
Cylinder $M=T^\ast S^1$, $S^1=\mathbb{R}/\mathbb{Z}$에 좌표 $(q,p)$와 $\omega=\dd{q}\wedge\dd{p}$를 주자. $L_0$은 zero section이다. $\pi_2(M,L_0)=0$이므로 $L_0$은 [정리 7](#thm7){: data-lid="j08tn" }의 가정을 만족한다.

$f(q)=\varepsilon\cos 2\pi q$에 대하여 $L_1$을 $-\dd{f}$의 graph, 즉 $p=2\pi\varepsilon\sin 2\pi q$라 하자. $L_0\cap L_1$은 $f$의 최대점 $x=(0,0)$과 최소점 $y=(1/2,0)$으로 이루어진다. $L_0$과 $L_1$은 두 개의 bigon을 둘러싼다. $0\leq q\leq 1/2$에서 $L_1$은 $L_0$의 위쪽에 있으므로 $L_0$을 $x$에서 $y$로 지날 때 bigon은 왼쪽에 있다. $1/2\leq q\leq 1$에서 $L_1$은 아래쪽에 있고, $L_0$을 $q=1$의 $x$에서 $y$로, 즉 $q$가 감소하는 방향으로 지날 때 bigon은 왼쪽에 있다. 따라서 둘 모두 $x$에서 $y$로 가는 strip이고, 그 넓이는

$$\int_0^{1/2}2\pi\varepsilon\sin 2\pi q\dd{q}=2\varepsilon=f(x)-f(y)$$

로 같다. 그러므로 $dx=(T^{2\varepsilon}+T^{2\varepsilon})y=0$이고 $dy=0$이다. $HF(L_0,L_1)$의 차원은 $2$이고, 이는 $H_\bullet(S^1;\mathbb{Z}/2)$의 차원의 합이다.

이제 $a\neq 0$에 대하여 $L_1=\{p=a\}$라 하자. $L_1$은 $L_0$을 symplectomorphism $(q,p)\mapsto(q,p+a)$로 옮긴 것이고, 이 symplectomorphism은 identity와 symplectomorphism들을 통해 이어진다. 그러나 $L_0\cap L_1=\emptyset$이므로 $HF(L_0,L_1)=0$이고, 따라서 [따름정리 8](#cor8){: data-lid="65yn0" }에 의해 $L_1$은 $L_0$의 Hamiltonian diffeomorphism에 의한 image가 아니다. 이는 직접 확인할 수도 있다. $L_0$과 $L_1$ 사이의 넓이는 $a$인데, Hamiltonian isotopy를 따라 $L_0$이 쓸고 지나가는 넓이는 $\int_0^1\int_{\varphi_H^t(L_0)}\dd{H_t}\dd{t}$에 부호를 제외하고 같으므로 $0$이기 때문이다.

이 두 경우를 함께 보기 위해 $0<a<2\pi\varepsilon$에 대하여 $L_1$을 $p=a+2\pi\varepsilon\sin 2\pi q$라 하자. 이는 앞의 $L_1$을 $a$만큼 평행이동한 것이다. $L_0\cap L_1$은 여전히 두 점이고, $L_1$이 $L_0$의 위쪽에 있는 구간의 끝점을 $x$, $y$라 하면 앞에서와 같이 두 bigon은 모두 $x$에서 $y$로 가는 strip이다. 위쪽과 아래쪽 bigon의 넓이를 각각 $A$, $B$라 하면

$$A-B=\int_0^1(a+2\pi\varepsilon\sin 2\pi q)\dd{q}=a$$

이므로 $dx=(T^A+T^B)y\neq 0$이고 $HF(L_0,L_1)=0$이다. $L_1$이 $\{p=a\}$로부터 Hamiltonian isotopy로 얻어진다는 것과 [정리 7](#thm7){: data-lid="bzhnr" }의 둘째 결과가 이와 맞는다. 만일 $T$ 없이 $\mathbb{Z}/2$ 계수로 strip의 개수만을 세었다면 $d=0$이 되어, homology는 Hamiltonian isotopy에 대하여 불변이 아니게 된다.

{% diagram Math/Symplectic_Geometry/Lagrangian_Floer_Homology-2.svg width="43.74em" alt="cylinder를 펼친 그림의 zero section L_0과 세 곡선 L_1: 왼쪽은 exact인 경우로 두 bigon의 넓이가 같고, 가운데는 위쪽 넓이 A가 아래쪽 넓이 B보다 크며, 오른쪽은 L_0과 만나지 않는다" %}
:::

::: 예시 11
$\mathbb{T}^2=\mathbb{R}^2/\mathbb{Z}^2$에 $\omega=\dd{x}\wedge\dd{y}$를 주고, 서로소인 정수의 쌍 $(a,b)$에 대하여 방향벡터가 $(a,b)$인 직선의 image를 $L_{(a,b)}$라 하자. 이는 $\mathbb{T}^2$의 contractible하지 않은 단순닫힌 곡선이고, $\pi_1(L_{(a,b)})\rightarrow\pi_1(\mathbb{T}^2)$가 단사이고 $\pi_2(\mathbb{T}^2)=0$이므로 homotopy exact sequence에 의해 $\pi_2(\mathbb{T}^2,L_{(a,b)})=0$이다.

$L_0=L_{(a,b)}$와 $L_1=L_{(c,e)}$가 평행하지 않다 하고 $m=\lvert ae-bc\rvert$라 하자. 두 곡선은 $m$개의 점에서 transverse하게 만난다. $\mathbb{R}\times[0,1]$은 단순연결이므로 임의의 strip은 $\mathbb{R}^2$로 lift되고, 그 lift의 boundary condition은 $L_0$과 $L_1$의 lift인 두 직선 $\ell_0$, $\ell_1$로 주어진다. $\ell_0$과 $\ell_1$은 한 점에서만 만나므로 lift의 양 끝의 극한은 같은 점이고, $\mathbb{R}^2$에서 $\omega$와 두 직선은 exact이므로 lift의 넓이는 $0$이다. 따라서 (2)에 의해 모든 strip은 상수함수이고 $d=0$이다. 그러므로 $HF(L_0,L_1)$의 차원은 $m$이고, [정리 7](#thm7){: data-lid="1djoh" }에 의해 $L_1$을 어떤 Hamiltonian diffeomorphism으로 옮기더라도 $L_0$과 transverse하면 교점의 개수는 $m$ 이상이다.

$L_1$이 $L_0$의 평행이동이면 $L_0=L_1$이거나 $L_0\cap L_1=\emptyset$이다. [정리 7](#thm7){: data-lid="mxllr" }에 의해 전자의 경우 $L_1$을 Hamiltonian diffeomorphism으로 조금 옮겨 계산한 $HF$의 차원은 $2$이고, 후자의 경우 $HF(L_0,L_1)=0$이다.
:::

## Disk bubbling과 obstruction

이제 [정리 7](#thm7){: data-lid="oaf05" }의 가정이 성립하지 않는 경우를 보자. $\mu(\beta)=2$인 $\mathcal{L}(p,r;\beta)$에서 disk가 떨어져 나가면, disk가 떨어진 뒤 남은 strip의 class를 $\beta'$, disk의 class를 $\gamma$라 할 때 $\mu(\beta')+\mu(\gamma)=2$이다. $\mu(\gamma)=2$이면 $\mu(\beta')=0$이므로 generic $J$에 대하여 남은 strip은 상수함수이고 $p=r$이다. 이 경우 $\mathcal{L}(p,p;\beta)$는 disk가 $p$를 지나는 순간에 끝나는데, 이는 $d^2$에 기여하는 끊어진 strip이 아니다. 다음의 예시에서 이러한 현상이 실제로 일어난다.

::: 예시 12
$M=\mathbb{C}$에서 $L_1$을 반지름이 $r$이고 중심이 원점인 원이라 하고, $L_0$을 원판 $\lvert z\rvert\leq r$의 근방에서 실수축과 같고 원판 밖에서 위쪽으로 멀리 돌아 닫히는 단순닫힌 곡선이라 하자. $p=-r$, $q=r$에서 두 곡선이 만난다. 위쪽 반원판은 [예시 2](#ex2){: data-lid="np87u" }에서와 같이 $p$에서 $q$로 가는 strip $u$이고, 아래쪽 반원판은 $L_0$을 $q$에서 $p$로 지날 때 왼쪽에 있으므로 $q$에서 $p$로 가는 strip $v$이다. 이들의 Maslov index는 $1$이고 넓이는 $\pi r^2/2$이다. 두 곡선이 나누는 나머지 영역은 $L_0$이 둘러싸는 영역에서 위쪽 반원판을 뺀 것과 바깥의 unbounded 영역이다. 전자의 넓이가 $\pi r^2$보다 크도록 $L_0$을 잡으면, $\mu=1$이고 넓이가 $\pi r^2$ 이하인 다른 strip은 없다. 넓이가 $\pi r^2$ 이하인 strip은 위쪽과 아래쪽 반원판만을 덮고, 이들을 덮는 횟수를 각각 $a$, $b$라 하면 (4)에 의해 $\mu=a+b$이므로 $\mu=1$이면 둘 중 하나만을 한 번 덮기 때문이다. 따라서 넓이가 더 큰 항을 무시하면

$$dp=T^{\pi r^2/2}q,\qquad dq=T^{\pi r^2/2}p$$

이고 $d^2p=T^{\pi r^2}p$, $d^2q=T^{\pi r^2}q$이다. 특히 $d^2\neq 0$이다.

$\mathcal{L}(q,q;\beta)$에서 $\beta$가 $v$와 $u$를 이어 붙인 class일 때 이 1차원 공간의 양 끝을 살펴보자. 이 class의 strip들은, 원판 $\lvert z\rvert\leq r$에서 실수축 위의 선분 $[\alpha,r]$을 자른 영역을 image로 갖는다. 여기서 $\alpha\in(-r,r)$이다. $D=\{\lvert z\rvert\leq 1,\Img z\geq 0\}$에서 정의된 함수

$$u_\alpha(z)=r\frac{z^2+\alpha/r}{1+(\alpha/r)z^2}$$

를 보면, $z\in[-1,1]$에서 $u_\alpha(z)$는 실수이고 $[\alpha,r]$에 속하며 $\lvert z\rvert=1$에서 $\lvert u_\alpha(z)\rvert=r$이고, $u_\alpha(\pm1)=r=q$이다. $D$에서 $\pm1$을 뺀 것은 strip과 biholomorphic하므로, $u_\alpha$는 $q$에서 $q$로 가는 strip이고 $\mu(\beta)=2$이다. 이 class의 strip은 원판의 두 반원판을 한 번씩 덮으므로, 그 interior에서 원판의 interior 중 $[\alpha,r]$을 뺀 영역으로의 biholomorphism이다. Riemann mapping theorem에 의해 이는 $\alpha$에 의해 평행이동을 제외하고 정해지므로, $\mathcal{L}(q,q;\beta)$의 원소는 $u_\alpha$들뿐이다. $\alpha\rightarrow-r$이면 선분은 원판을 두 반원판으로 나누고, strip은 $v$와 $u$로 끊어진다. $\alpha\rightarrow r$이면 선분이 사라지고 $u_\alpha$는 $z=i$를 제외한 곳에서 상수함수 $q$로 수렴하며, $z=i$에서 원판 $\lvert z\rvert\leq r$ 전체를 image로 갖고 $L_1$에 boundary를 갖는 holomorphic disk가 떨어져 나온다. $\mathcal{L}(q,q;\beta)$의 한쪽 끝만이 끊어진 strip이므로, 끊어진 strip의 개수는 홀수이고 $d^2q$에서 $T^{\pi r^2}$의 계수는 $1$이다.

{% diagram Math/Symplectic_Geometry/Lagrangian_Floer_Homology-3.svg width="41.98em" alt="직선 L_0과 원 L_1: 왼쪽은 p에서 q로 가는 strip u와 q에서 p로 가는 strip v이고, 가운데는 q에서 q로 가는 strip의 image인 slit이 있는 원판이며, 오른쪽은 slit이 사라져 q에 붙은 disk bubble이다" %}
:::

일반적으로 $d^2$은 $L_0$과 $L_1$에 boundary를 갖는 disk들의 개수로 나타난다. $L$에 boundary를 갖는 $J$-holomorphic disk $v$ 중 class가 $\gamma\in\pi_2(M,L)$이고 boundary에 marked point $1$이 주어진 것들을, 이 점을 보존하는 disk의 automorphism으로 나눈 공간을 $\mathcal{M}_1(L;\gamma)$라 하자. 그 차원은 $n+\mu(\gamma)-2$이고, $v\mapsto v(1)$은 $\mathcal{M}_1(L;\gamma)$에서 $L$로의 함수 $\ev$를 준다. $\mathcal{M}_1(L;\gamma)$에 fundamental class가 정의되는 경우

$$m_0(L)=\sum_{\omega(\gamma)>0}T^{\omega(\gamma)}\ev_\ast[\mathcal{M}_1(L;\gamma)]\in H_\bullet(L;\mathbb{Z}/2)\otimes\Lambda$$

라 하자. $\mu(\gamma)=2$인 항은 $n$차원 cycle이므로 $[L]$의 배수이고, 그 계수는 $L$의 generic한 점을 지나는 disk의 개수이다. Y.-G. Oh는 $L_0$과 $L_1$이 *monotone*이고 *minimal Maslov number*가 $2$ 이상인 경우를 다루었다. 여기서 monotone은 $\pi_2(M,L)$ 위에서 $\omega$와 $\mu$가 양의 상수배로 비례하는 것이고, minimal Maslov number는 $\mu$의 양의 값 중 가장 작은 것이다. 이 경우 넓이가 양수인 disk의 Maslov index는 $2$ 이상이고, $\mu=2$인 disk들로부터 얻어지는 $m_0(L_i)$의 항은 $W(L_i)[L_i]$ 꼴이다. 즉 $W(L_i)\in\Lambda$는 $L_i$의 한 점을 지나는 $\mu=2$인 disk들을 $T^{\omega(\gamma)}$를 weight로 하여 센 것이다. Generic $J$에 대하여 $\mu(\beta)=2$인 strip들의 공간에서 sphere가 떨어져 나가는 일은 차원을 세어 배제할 수 있고, disk bubbling은 [예시 12](#ex12){: data-lid="05sqj" }와 같이 $\mathcal{L}(p,p;\beta)$의 끝점으로만 나타나므로

$$d^2=(W(L_0)+W(L_1))\id\tag{5}$$

이다. 방향을 주어 characteristic이 $2$가 아닌 계수를 사용하면 우변은 부호를 제외하고 $W(L_1)-W(L_0)$이 된다. $\mu=2$는 넓이가 양수인 disk의 Maslov index 중 가장 작은 값이므로, $J$를 변화시키는 동안 $\mu=2$인 disk는 더 작은 disk들로 나누어지지 않고, 따라서 $W(L)$은 generic $J$의 선택과 무관하다. 또 symplectomorphism $\varphi$는 $J$에 대한 $L$의 disk를 $\varphi_\ast J$에 대한 $\varphi(L)$의 disk로 넓이와 Maslov index를 보존하며 옮기므로 $W(\varphi(L))=W(L)$이다. 특히 $L_1$이 $L_0$의 Hamiltonian diffeomorphism에 의한 image이면 $W(L_0)=W(L_1)$이므로 $d^2=0$이고 $HF(L_0,L_1)$이 정의된다. [예시 12](#ex12){: data-lid="6kx12" }에서 $W(L_1)=T^{\pi r^2}$이고, $L_0$이 넓이가 큰 영역을 둘러싸므로 $W(L_0)$은 $W(L_1)$과 다르다.

그러나 disk가 존재하면 $d^2=0$이더라도 [정리 7](#thm7){: data-lid="yf8jr" }의 셋째 결과는 성립하지 않을 수 있다.

::: 예시 13
$M=\mathbb{C}$에서 $L_0$을 원이라 하고 $L_1$을 $L_0$을 오른쪽으로 조금 평행이동한 원이라 하자. 두 원은 위쪽의 점 $p$와 아래쪽의 점 $q$에서 만난다. 두 원이 공통으로 둘러싸는 영역의 넓이를 $A$라 하고, 하나의 원에만 둘러싸인 두 영역 각각의 넓이를 $B$라 하자.

$L_0$만이 둘러싸는 왼쪽 영역에서 $L_0$의 호를 $p$에서 $q$로 지나면 영역은 왼쪽에 있고, $L_1$만이 둘러싸는 오른쪽 영역에서도 $L_0$의 호를 $p$에서 $q$로 지나면 영역은 왼쪽에 있다. 따라서 이 두 영역은 $p$에서 $q$로 가는 strip이다. 반면 가운데 영역은 그 boundary인 $L_0$의 호를 $q$에서 $p$로 지날 때 왼쪽에 있으므로 $q$에서 $p$로 가는 strip이다. 이외에 $\mu=1$인 strip은 없다. 바깥 영역은 넓이가 무한하므로 strip은 이를 덮지 않는다. Strip이 왼쪽 영역, 가운데 영역, 오른쪽 영역을 각각 $a$, $b$, $c$번 덮는다 하자. $p$와 $q$ 각각의 근방에서 왼쪽 영역과 오른쪽 영역이 마주보고, 가운데 영역과 바깥 영역이 마주본다. 따라서 $m_p=m_q=a+b+c$이고 $a+c$와 $b$는 $1$만큼 다르다. 위의 세 영역에서 확인한 방향으로부터 $p$에서 $q$로 가는 strip에서는 $b=a+c-1$이고 $q$에서 $p$로 가는 strip에서는 $b=a+c+1$이므로, (4)에 의해 $\mu$는 각각 $2(a+c)-1$과 $2(a+c)+1$이다. $\mu=1$이면 전자에서는 $a+c=1$, $b=0$이고 후자에서는 $a=c=0$, $b=1$이다. 한편 $p$ 또는 $q$에서 자기 자신으로 가는 strip에서는 $a+c=b$이므로 $\mu=2b$는 짝수이다. 그러므로

$$dp=(T^B+T^B)q=0,\qquad dq=T^Ap$$

이다. $d^2=0$이지만 $\ker d$와 $\im d$는 모두 $p$로 생성되므로 $HF(L_0,L_1)=0$이다.

{% diagram Math/Symplectic_Geometry/Lagrangian_Floer_Homology-4.svg width="16.09em" alt="평면의 원 L_0과 이를 평행이동한 L_1: 두 원은 위의 점 p와 아래의 점 q에서 만나고, 바깥의 두 영역의 넓이는 B로 같으며 가운데 영역의 넓이는 A이다" %}
:::

이는 원을 자기 자신과 만나지 않게 옮길 수 있다는 것과 맞는다. [예시 10](#ex10){: data-lid="laa8l" }의 cylinder에서와 비교하면, 작은 두 bigon은 [정리 9](#thm9){: data-lid="ln7lf" }의 trajectory에 해당하고 이들은 여전히 상쇄되지만, 원판 전체에 가까운 가운데 영역이 추가로 나타나 homology를 $0$으로 만든다. 일반적으로 $L$이 monotone이고 minimal Maslov number가 $2$ 이상인 경우, Oh는 $H_\bullet(L;\mathbb{Z}/2)\otimes\Lambda$에서 시작하여 $HF(L,L)$로 수렴하는 spectral sequence가 존재함을 보였고 ([\[호몰로지 대수학\] §스펙트럼 열, ⁋정의 1](/ko/math/homological_algebra/spectral_sequences#def1){: data-lid="td6tu" }), 이후의 page의 differential은 상수가 아닌 disk들이 주는 것이다. 여기서 $HF(L,L)$은 $L$을 Hamiltonian diffeomorphism으로 옮긴 $\varphi(L)$에 대한 $HF(L,\varphi(L))$이고, monotone인 경우에도 이는 $\varphi$의 선택과 무관하다.

K. Fukaya, Y.-G. Oh, H. Ohta, K. Ono는 일반적인 경우에 이러한 obstruction을 체계적으로 다루는 방법을 제시하였다. $L$이 orientable이고 $w_2(TL)\in H^2(L;\mathbb{Z}/2)$가 $H^2(M;\mathbb{Z}/2)$의 어떤 원소의 restriction일 때 $L$을 *relatively spin*이라 하는데, 이는 disk들의 공간에 방향을 주기 위한 조건이다. 이들은 relatively spin인 compact Lagrangian submanifold $L$에 대하여, boundary에 여러 개의 marked point를 갖는 disk들을 세어 $L$의 cohomology 위에 연산들 $m_k$ ($k\geq 0$)를 정의한다. 이 경우 계수는 characteristic이 $0$인 field를 사용한다. 이들은 $A_\infty$-relation이라 불리는 식들을 만족하고, 그 첫 번째는

$$m_1(m_0)=0,\qquad m_1(m_1(x))\pm m_2(m_0,x)\pm m_2(x,m_0)=0$$

이다. 둘째 식은 $m_0\neq 0$이면 $m_1^2=0$이 보장되지 않음을 뜻하고, (5)는 $L_0$과 $L_1$의 쌍에 대한 같은 종류의 식이다. 양의 지수의 $T$만을 갖는 홀수 차수의 원소 $b$로서

$$m_0+m_1(b)+m_2(b,b)+\cdots=0$$

을 만족하는 것을 *bounding cochain*이라 부른다. $b$가 존재하면 이를 사용하여 연산들을 변형해 새로운 $m_0$이 $0$이 되도록 할 수 있고, 이로부터 Floer cohomology를 정의한다. 이러한 $b$를 갖는 $L$을 *unobstructed*라 한다. 이 때 $HF$는 $L_0$, $L_1$뿐만 아니라 각각의 bounding cochain의 선택에도 의존한다.

---

**참고문헌**

**[Aur]** D. Auroux, *A beginner's introduction to Fukaya categories*, arXiv:1301.7056.  
**[Flo1]** A. Floer, *Morse theory for Lagrangian intersections*, J. Differential Geom. **28** (1988), 513–547.  
**[Flo2]** A. Floer, *The unregularized gradient flow of the symplectic action*, Comm. Pure Appl. Math. **41** (1988), 775–813.  
**[Flo3]** A. Floer, *Witten's complex and infinite-dimensional Morse theory*, J. Differential Geom. **30** (1989), 207–221.  
**[Oh1]** Y.-G. Oh, *Floer cohomology of Lagrangian intersections and pseudo-holomorphic disks I*, Comm. Pure Appl. Math. **46** (1993), 949–993. Addendum, **48** (1995), 1299–1302.  
**[Oh2]** Y.-G. Oh, *Floer cohomology, spectral sequences, and the Maslov class of Lagrangian embeddings*, Internat. Math. Res. Notices **1996**, no. 7, 305–346.  
**[dSRS]** V. de Silva, J. W. Robbin and D. A. Salamon, *Combinatorial Floer homology*, Mem. Amer. Math. Soc. **230** (2014), no. 1080.  
**[FOOO]** K. Fukaya, Y.-G. Oh, H. Ohta and K. Ono, *Lagrangian Intersection Floer Theory: Anomaly and Obstruction*, Parts I, II, AMS/IP Studies in Advanced Mathematics **46**, American Mathematical Society, 2009.  
**[MS]** D. McDuff and D. Salamon, *J-holomorphic Curves and Symplectic Topology*, 2nd ed., AMS Colloquium Publications **52**, American Mathematical Society, 2012.

---
