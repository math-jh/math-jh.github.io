---
title: "Auslander–Reiten 이론"
description: "유한차원 대수 위에서 irreducible morphism과 almost split sequence를 정의하고, transpose와 AR translate를 구성하여 almost split sequence의 존재와 유일성을 증명한다."
excerpt: "Almost split sequence와 Auslander–Reiten 정리"

categories: [Math / Representation Theory]
permalink: /ko/math/representation_theory/auslander_reiten
sidebar: 
    nav: "representation_theory-ko"

date: 2026-06-20
weight: 102

published: false

---

앞선 글에서 우리는 유한차원 $kQ$-module이 indecomposable들의 direct sum으로 본질적으로 유일하게 분해됨을 보았다 ([§Krull–Schmidt 정리, ⁋정리 6](/ko/math/representation_theory/krull_schmidt#thm6){: data-lid="pfq7l" }). 이로써 유한차원 representation을 이해하는 문제는 indecomposable들을 분류하고, 그들 사이의 morphism을 기술하는 문제로 환원된다. *Auslander–Reiten theory*은 후자에 대한 체계적인 답을 제공한다. 핵심 발상은 indecomposable들 사이의 가장 기본적인 morphism, 곧 *irreducible morphism*들을 표준적인 short exact sequence인 *almost split sequence*로 한꺼번에 포착하는 것이다. Indecomposable이 isomorphism을 무시하여 유한개뿐인 경우에는 indecomposable들 사이의 isomorphism이 아닌 모든 morphism이 irreducible morphism들의 합성의 합으로 적힌다 ([참고 10](#rmk10){: data-lid="xpw9a" }). 이 자료를 그래프로 정리한 것이 *Auslander–Reiten quiver*이고, 이 quiver는 module category의 구조를 시각적으로 압축한다.

이 글에서 $A$는 field $k$ 위의 유한차원 결합대수이고, module이라 하면 별다른 언급이 없는 한 유한차원 left $A$-module을 뜻한다. 이러한 module들이 이루는 category를 $\operatorname{mod} A$로 적는다. Path algebra $kQ$가 $Q$에 oriented cycle이 없을 때 유한차원이므로 ([§Quiver와 경로대수, ⁋명제 5](/ko/math/representation_theory/path_algebras#prop5){: data-lid="aqbm2" }), $A=kQ$인 경우가 우리의 주된 관심사이며, 이때 $\operatorname{mod} A$는 유한차원 representation들의 category $\Rep(Q)$와 동치이다 ([§Quiver와 경로대수, ⁋정리 12](/ko/math/representation_theory/path_algebras#thm12){: data-lid="xq27r" }). 유한차원성 덕분에 모든 module은 유한 길이를 가지며, 따라서 Krull–Schmidt 정리가 적용된다. $M,N$이 module일 때 $\Hom_A(M,N)$은 $A$-linear morphism들의 $k$-벡터공간이고, $M$이 indecomposable이면 $\End_A(M)$은 local ring이다 ([§Krull–Schmidt 정리, ⁋따름정리 4](/ko/math/representation_theory/krull_schmidt#cor4){: data-lid="ttxvf" }).

## Irreducible morphism

Indecomposable들 사이의 morphism 가운데 어떤 것이 가장 기본적인가를 먼저 결정한다. Isomorphism은 분류의 관점에서 자명하고, 둘로 쪼개지는 morphism, 곧 split monomorphism이나 split epimorphism도 direct sum의 포함이나 projection에 다름 아니므로 새로운 정보를 담지 않는다. 우리는 이들을 제외한 뒤, 비자명한 방식으로 더 작은 morphism들의 합성으로 분해되지 않는 morphism을 골라낸다. 여기서 *section*은 left inverse를 가지는 morphism(split monomorphism), *retraction*은 right inverse를 가지는 morphism(split epimorphism)을 뜻한다.

::: 정의 1
$A$-module morphism $f:M\rightarrow N$이 *irreducible<sub>기약</sub>*이라는 것은 다음 두 조건이 성립하는 것이다.

1. $f$는 section도 retraction도 아니다.
2. $f=gh$로 분해될 때마다, $h$가 section이거나 $g$가 retraction이다. 곧 $f$가 $M\xrightarrow{h}X\xrightarrow{g}N$으로 적히면 $h$가 split monomorphism이거나 $g$가 split epimorphism이다.
:::

조건 (1)은 $f$가 isomorphism이 아닐 뿐 아니라 direct sum 인자의 포함이나 projection처럼 분해를 동반하지도 않음을 뜻한다. 실제로 irreducible morphism은 자동으로 단사이거나 전사이다. $f$의 image $I=\im f$를 통하여 $f$를 전사 $M\twoheadrightarrow I$와 단사 $I\hookrightarrow N$의 합성으로 적으면, 조건 (2)에 의하여 둘 중 하나가 split이고, 그럼 $f$ 자신이 단사 또는 전사가 되기 때문이다. 조건 (2)는 $f$가 더 단순한 두 단계로 비자명하게 쪼개지지 않는다는 *최소성*을 표현한다. 비자명한 분해란 $h$가 split mono도 아니고 $g$가 split epi도 아닌 분해를 말하며, irreducible morphism은 그러한 분해를 허용하지 않는다.

::: 명제 2
$M,N$이 indecomposable이고 $f:M\rightarrow N$이 isomorphism이 아닌 nonzero morphism이라 하자. 그럼 $f$가 section이거나 retraction일 수 없다. 따라서 indecomposable 사이의 morphism에 대하여 [정의 1](#def1){: data-lid="jy8qs" }의 조건 (1)은 "$f$가 isomorphism이 아니다"와 동치이다.
:::
::: 증명
$f:M\rightarrow N$이 section이라 하자. 그럼 left inverse $g:N\rightarrow M$이 있어 $gf=\id_M$이다. 이때 $e=fg\in\End_A(N)$은 $e^2=fgfg=f\id_M g=fg=e$이므로 idempotent이고, $N=\im e\oplus\ker e$이다. $N$이 indecomposable이므로 $e=0$ 또는 $e=\id_N$이다. $e=0$이면 $fgf=ef=0$이지만 $gf=\id_M$에서 $fgf=f$이므로 $f=0$이 되어 $f\neq 0$에 모순이다. 따라서 $e=fg=\id_N$이고, 이는 $gf=\id_M$과 함께 $f$가 isomorphism임을 뜻하여 가정에 모순이다.

$f$가 retraction인 경우도 symmetric이다. Right inverse $g:N\rightarrow M$이 있어 $fg=\id_N$이면 $e=gf\in\End_A(M)$이 idempotent이고, $M$이 indecomposable이므로 $e=0$ 또는 $e=\id_M$이다. $e=0$이면 $gfg=0$인데 $fg=\id_N$에서 $gfg=g$이므로 $g=0$, 따라서 $\id_N=fg=0$이 되어 $N\neq 0$에 모순이다. 따라서 $e=gf=\id_M$이고 $f$는 isomorphism이어서 가정에 모순이다. 어느 경우에도 모순이 나오므로 $f$는 section도 retraction도 아니다.

역으로 $f$가 isomorphism이면 $f$ 자신이 section이자 retraction이므로 조건 (1)이 깨진다. 따라서 indecomposable 사이에서 조건 (1)은 $f$가 isomorphism이 아니라는 것과 같다.
:::

명제 2는 indecomposable 사이의 morphism을 다룰 때 irreducible morphism의 조건 (1)을 "isomorphism이 아니다"로 단순화할 수 있게 해 준다. 따라서 indecomposable $M,N$에 대하여 irreducible morphism $f:M\rightarrow N$이란, isomorphism이 아니면서 임의의 분해 $f=gh$에서 $h$가 split mono이거나 $g$가 split epi인 nonzero morphism이다. 이러한 morphism들이 module category에서 <em-ko>한 칸 떨어진</em-ko> 가장 가까운 이웃 사이의 morphism을 나타내며, Auslander–Reiten quiver의 arrow가 된다.

## Almost split sequence

Irreducible morphism들을 한 module $C$ 둘레에서 한꺼번에 포착하기 위하여, $C$로 들어오는 모든 비자명한 morphism이 단 하나의 morphism을 통하여 인수분해되는 표준적인 morphism을 찾는다. 이것이 *right almost split morphism*이며, symmetric으로 *left almost split morphism*도 정의한다.

::: 정의 3
$A$-module morphism에 대하여 다음을 정의한다.

1. Morphism $g:B\rightarrow C$가 *right almost split<sub>오른쪽 거의 분할</sub>*이라는 것은 $g$가 retraction이 아니며, retraction이 아닌 임의의 morphism $h:X\rightarrow C$가 $g$를 통하여 인수분해되는 것이다. 곧 $h=g h'$인 $h':X\rightarrow B$가 존재한다.
2. Morphism $f:L\rightarrow B$가 *left almost split<sub>왼쪽 거의 분할</sub>*이라는 것은 $f$가 section이 아니며, section이 아닌 임의의 morphism $h:L\rightarrow Y$가 $f$를 통하여 인수분해되는 것이다. 곧 $h=h' f$인 $h':B\rightarrow Y$가 존재한다.

Short exact sequence

$$0\rightarrow L\xrightarrow{f}B\xrightarrow{g}C\rightarrow 0$$

이 *almost split sequence<sub>거의 분할 수열</sub>* 또는 *Auslander–Reiten sequence<sub>아우스란더-라이텐 수열</sub>*라는 것은, 이 열이 split하지 않으며, $f$가 left almost split이고 $g$가 right almost split인 것이다.
:::

이 정의의 비대칭적 모양에도 불구하고 두 조건은 서로를 강하게 제약한다. $g$가 right almost split이고 $C$로의 split epimorphism이 아니라는 것은, $C$로 가는 모든 morphism 가운데 split epi로 들어오지 못하는 것들이 전부 $B$를 경유함을 뜻한다. 특히 항등사상 $\id_C:C\rightarrow C$는 retraction이지만, $C$가 indecomposable일 때 $C$의 proper submodule이나 다른 indecomposable로부터 들어오는 비자명한 morphism은 모두 $g$를 통과한다. Almost split sequence에서 $L$과 $C$가 자동으로 indecomposable이 됨을 다음에서 확인한다.

::: 명제 4
$0\rightarrow L\xrightarrow{f}B\xrightarrow{g}C\rightarrow 0$이 almost split sequence이면 $L$과 $C$는 모두 indecomposable이며, $C$는 projective가 아니고 $L$은 injective가 아니다. 또한 이러한 almost split sequence는 $C$에 의하여 isomorphism을 무시하면 유일하게 결정된다. 곧 $0\rightarrow L'\xrightarrow{f'}B'\xrightarrow{g'}C\rightarrow 0$이 같은 끝점 $C$를 가지는 또 하나의 almost split sequence이면, 세 수직사상이 모두 isomorphism이고 두 사각형이 commute하는 exact sequence의 동형

{% diagram Math/Representation_Theory/Auslander-Reiten_Theory-1.svg width="18.61em" alt="두 almost split sequence 사이의 동형" %}

이 존재한다.
:::
::: 증명
먼저 $C$가 indecomposable임을 보인다. $C=C_1\oplus C_2$가 nonzero direct sum이라 하면, 각 인자의 포함 $\iota_t:C_t\rightarrow C$ ($t=1,2$)는 split mono이고, $C$가 nonzero direct sum으로 갈라지므로 $\iota_t$는 retraction이 아니다. (만일 $\iota_t$가 retraction이면 $\iota_t$는 전사이자 단사이므로 isomorphism이 되어 $C_t=C$, 곧 다른 인자가 $0$이 되어 모순이다.) 따라서 $\iota_t$는 $g$를 통하여 인수분해되어 $\iota_t=gs_t$인 $s_t:C_t\rightarrow B$가 있다. 이들을 모으면 $s=(s_1,s_2):C_1\oplus C_2\rightarrow B$가 $gs=\id_C$를 만족하므로 $g$가 retraction이 되는데, 이는 almost split sequence가 split하지 않는다는 가정에 모순이다. 따라서 $C$는 indecomposable이다. Symmetric으로 $f$가 left almost split이라는 조건으로부터 $L$이 indecomposable임을 얻는다.

$C$가 projective가 아님을 보인다. $C$가 projective이면 전사 $g:B\rightarrow C$가 분할되어 $g$가 retraction이 되는데, 이는 right almost split의 정의에 모순이다. Symmetric으로 $L$이 injective이면 단사 $f:L\rightarrow B$가 분할되어 $f$가 section이 되어 left almost split에 모순이므로, $L$은 injective가 아니다.

이제 유일성을 보인다. 두 almost split sequence가 같은 $C$로 끝난다 하자. $g':B'\rightarrow C$는 retraction이 아니므로 right almost split인 $g$를 통하여 $g'=g\varphi$로 인수분해되고, 마찬가지로 $g:B\rightarrow C$가 $g=g'\psi$로 인수분해되어 morphism $\varphi:B'\rightarrow B$, $\psi:B\rightarrow B'$를 얻는다. 그럼 $\theta:=\varphi\psi\in\End_A(B)$가 $g\theta=g'\psi=g$를 만족한다. 여기서 $\theta$가 automorphism임을 보인다. $g(\id_B-\theta)=0$이므로 $\id_B-\theta$는 image가 $\ker g=\im f$에 들어가며, $f$가 단사이므로 유일한 $\rho:B\rightarrow L$에 대하여 $\id_B-\theta=f\rho$로 적힌다. 곧 $\theta=\id_B-f\rho$이다. 합성 $\rho f\in\End_A(L)$을 보자. $L$은 유한 길이를 갖는 indecomposable module이므로 [§Krull–Schmidt 정리, ⁋보조정리 3](/ko/math/representation_theory/krull_schmidt#lem3){: data-lid="kd2s0" }에 의하여 $\rho f$는 automorphism이거나 nilpotent이다. 만일 $\rho f$가 automorphism이면 $(\rho f)^{-1}\rho$가 $f$의 왼쪽 역이 되어 $f$가 section, 곧 split mono가 되는데 이는 $f$가 left almost split이라는 데에 모순이다. 따라서 $\rho f$는 nilpotent이고, 적당한 $n$에 대하여 $(\rho f)^n=0$이다. 그럼

$$(f\rho)^{n+1}=f(\rho f)^n\rho=0$$

이므로 $f\rho$는 $\End_A(B)$에서 nilpotent이고, 따라서

$$\theta^{-1}=\id_B+(f\rho)+(f\rho)^2+\cdots+(f\rho)^n$$

이 $\theta=\id_B-f\rho$의 역이 되어 $\theta=\varphi\psi$가 automorphism이다. Symmetric으로, $g'\psi\varphi=g'$와 $f'$의 단사성을 이용하여 같은 논법을 $\psi\varphi\in\End_A(B')$에 적용하면 $\psi\varphi$ 또한 automorphism이다. 따라서 $\varphi,\psi$는 모두 isomorphism이다. 끝으로 $g'\psi=g$로부터 $\psi$가 두 열의 오른쪽 사각형을 commute하게 하고, $\psi$가 isomorphism이므로 $\ker g=\im f$를 $\ker g'=\im f'$ 위로 옮긴다. 따라서 $\psi f$가 $\im f'$로 들어가 $L\xrightarrow{\sim}L'$을 유도한다. 이로써 세 수직사상이 모두 isomorphism인 exact sequence의 동형을 얻는다.
:::

명제 4의 유일성은 almost split sequence를 $C$의 불변량으로 만든다. 곧 non-projective indecomposable $C$ 하나에 대하여 그것으로 끝나는 almost split sequence가 (존재한다면) 본질적으로 하나뿐이므로, 시작점 $L$과 중간항 $B$가 $C$로부터 결정된다. 이 시작점 $L$을 $C$로부터 구성하는 표준적인 방법이 다음 절의 *AR translate*이며, 존재성 자체는 [정리 7](#thm7){: data-lid="dfwiq" }에서 다룬다. 

한편 almost split sequence $0\rightarrow L\rightarrow B\xrightarrow{g}C\rightarrow 0$에서 $B=\bigoplus_i B_i$를 indecomposable 분해라 하면, $C$로 가는 irreducible morphism을 가지는 indecomposable들은 isomorphism을 무시하면 정확히 이 $B_i$들이다. 먼저 $g_i=g\vert_{B_i}$가 irreducible임을 보이자. $g$가 retraction이 아니므로 $g_i$도 retraction이 아니다. $g_i$가 section이면 $C$가 indecomposable이므로 [명제 2](#prop2){: data-lid="hm4x5" }에 의하여 $g_i$는 isomorphism이고, 이는 $g_i$가 retraction이 아니라는 것에 모순이다. 이제 $g_i$가 $B_i\xrightarrow{a}X\xrightarrow{b}C$로 분해되고 $b$가 retraction이 아니라 하자. $g$가 right almost split이므로 $b=gb'$인 $b':X\rightarrow B$가 있다. $B_i$ 위에서는 $b'a$로, 나머지 $B_j$ 위에서는 포함으로 주어지는 $\theta:B\rightarrow B$는 $g\theta=g$를 만족한다. [명제 4](#prop4){: data-lid="1nyf0" }의 증명에서 본 것처럼 $g\theta=g$이면 $\theta$는 automorphism이므로, $b'a=\theta\vert_{B_i}$는 section이고 따라서 $a$도 section이다. 곧 $g_i$는 irreducible이다. 거꾸로 $X$가 indecomposable이고 $h:X\rightarrow C$가 irreducible이라 하자. $h$는 retraction이 아니므로 $h=gh'$인 $h':X\rightarrow B$가 있고, $g$가 retraction이 아니므로 $h'$이 section이다. 따라서 $X$는 $B$의 indecomposable direct summand이고, [§Krull–Schmidt 정리, ⁋정리 6](/ko/math/representation_theory/krull_schmidt#thm6){: data-lid="pjp3z" }에 의하여 어떤 $B_i$와 isomorphic하다. 이것이 [정의 8](#def8){: data-lid="vje8f" }에서 Auslander–Reiten quiver의 arrow $B_i\rightarrow C$를 정의하는 근거가 된다.

## Transpose와 AR translate

이제 non-projective indecomposable $C$로부터 almost split sequence의 시작점이 될 module을 구성한다. 두 단계를 거치는데, 먼저 right module 쪽으로 옮기는 *transpose* $\Tr$를, 다음으로 다시 left module로 되돌리는 *duality* $\D$를 적용한다. Transpose는 $C$의 minimal projective presentation을 dualize하여 얻는다. 여기서 $C$의 *projective cover*는 projective module에서 나오는 전사 $P\twoheadrightarrow C$ 가운데 $P$의 차원이 최소인 것이다. 유한차원 module은 적당한 $A^n$의 quotient이므로 projective cover는 항상 존재한다.

Projective cover를 판별하기 위하여 module $M$의 *radical* $\rad M$을 $M$의 maximal submodule들의 교집합으로 정의하자. Morphism $f:M\rightarrow N$과 $N$의 maximal submodule $N'$에 대하여 $f^{-1}(N')$은 $M$ 전체이거나 $M$의 maximal submodule이므로 $f(\rad M)\subseteq\rad N$이다. 또 submodule $M'\subseteq M$이 $M'+\rad M=M$을 만족하면 $M'=M$이다. $M'\neq M$이면 $M'$을 포함하는 maximal submodule이 있고, 이는 $\rad M$도 포함하기 때문이다. 이제 $P$가 projective이고 $p:P\rightarrow C$가 전사이면 다음 세 조건이 동치이다.

1. $p$는 projective cover이다.
2. $p\theta=p$를 만족하는 $\theta\in\End_A(P)$는 모두 automorphism이다.
3. $\ker p\subseteq\rad P$이다.

조건 1을 가정하고 $p\theta=p$라 하자. [§Krull–Schmidt 정리, ⁋보조정리 3](/ko/math/representation_theory/krull_schmidt#lem3){: data-lid="otgyz" }에 의하여 충분히 큰 $n$에 대하여 $P=\ker\theta^n\oplus\im\theta^n$이므로 $\im\theta^n$은 projective이다. $p\theta^n=p$이므로 $p$는 $\im\theta^n$ 위에서도 전사이고, 차원의 최소성에 의하여 $\im\theta^n=P$이다. 곧 $\theta$는 automorphism이다. 다음으로 조건 2를 가정하자. $\ker p\not\subseteq\rad P$이면 $\ker p$를 포함하지 않는 maximal submodule $N$이 있고, $N+\ker p=P$이므로 $p\vert_N:N\rightarrow C$는 전사이다. $P$가 projective이므로 $p=p\vert_N\theta$인 $\theta:P\rightarrow N$이 있는데, 이를 $P$의 endomorphism으로 보면 $p\theta=p$이면서 $\im\theta\subseteq N\neq P$이므로 모순이다. 마지막으로 조건 3을 가정하고, $p':P'\rightarrow C$를 projective module에서 나오는 임의의 전사라 하자. $P$와 $P'$이 projective이므로 $p=p'a$인 $a:P\rightarrow P'$과 $p'=pb$인 $b:P'\rightarrow P$가 있다. $p(\id_P-ba)=0$이므로 $\im(\id_P-ba)\subseteq\rad P$이고, 따라서 $\im(ba)+\rad P=P$에서 $ba$는 전사, 곧 automorphism이다. 그럼 $a$가 단사이므로 $\dim P\leq\dim P'$이고, $p$는 projective cover이다.

마지막 논증에서 $P'=a(P)\oplus\ker b$이고 $p'=pb$는 $\ker b$ 위에서 $0$이다. 따라서 $p'$도 projective cover이면 차원을 비교하여 $a$가 isomorphism이므로, projective cover는 isomorphism을 무시하면 유일하다. 반대로 $p'$이 projective cover가 아니면 $P'$은 $p'$이 $0$이 되는 nonzero direct summand $\ker b$를 가진다.

::: 정의 5
유한차원 left $A$-module $C$의 *minimal projective presentation<sub>최소 사영 표시</sub>*은 exact sequence

$$P_1\xrightarrow{\ p_1\ }P_0\xrightarrow{\ p_0\ }C\rightarrow 0$$

으로서, $p_0:P_0\rightarrow C$가 projective cover이고 $p_1:P_1\rightarrow\ker p_0$이 다시 projective cover인 것이다. $(-)^{\ast}=\Hom_A(-,A)$를 적용하면 right $A$-module의 사상열

$$P_0^{\ast}\xrightarrow{\ p_1^{\ast}\ }P_1^{\ast}\rightarrow \Tr C\rightarrow 0$$

을 얻으며, $C$의 *transpose<sub>전치</sub>*를

$$\Tr C=\coker\bigl(p_1^{\ast}:P_0^{\ast}\rightarrow P_1^{\ast}\bigr)$$

으로 정의한다. 이는 right $A$-module이다.
:::

Functor $(-)^{\ast}=\Hom_A(-,A)$는 left $A$-module을 right $A$-module로 보내며, projective module $P$에 대하여 $P^{\ast}$ 또한 projective right module이다. Minimal projective presentation은 projective cover의 유일성에 의하여 isomorphism을 무시하면 유일하게 결정되므로, $\Tr C$ 또한 그러하다. 다만 $\Tr$는 projective summand에 둔감하다. $C$가 projective이면 $P_1=0$으로 둘 수 있어 $\Tr C=0$이 되며, 일반적으로 $\Tr$는 projective를 제외한 부분에서만 잘 정의된 대응을 준다. 다음으로 $k$ 위의 duality를 도입하여 right module을 다시 left module로 되돌린다.

::: 정의 6
유한차원 대수 $A$ 위의 module $M$에 대하여, $k$ 위의 *duality<sub>쌍대성</sub>*를

$$\D M=\Hom_k(M,k)$$

로 정의한다. $M$이 left $A$-module이면 $\D M$ 위에 $(\xi\cdot a)(m)=\xi(am)$ ($\xi\in\D M$, $a\in A$, $m\in M$) 으로 right $A$-action을 주어 $\D M$을 right $A$-module로 만들고, symmetric으로 right module을 left module로 옮긴다. 유한차원 벡터공간 위에서 evaluation morphism $M\rightarrow\D\D M$이 isomorphism이므로 $\D$는 left와 right module category 사이의 contravariant equivalence이다. 이를 이용하여 non-projective indecomposable left $A$-module $C$의 *Auslander–Reiten translate<sub>아우스란더-라이텐 변환</sub>*를

$$\tau C=\D\Tr C$$

로 정의한다. $\tau C$는 다시 left $A$-module이다.
:::

$C$가 projective summand를 가지지 않으면 $\Tr\Tr C\cong C$이다. 이를 보이기 위하여 module $M,N$에 대하여

$$\rad(M,N)=\{f\in\Hom_A(M,N)\mid \text{$\id_M-gf$ is an automorphism for all $g\in\Hom_A(N,M)$}\}$$

이라 하자. $u$가 $\id_M-gf$의 역이면 $\id_N+fug$가 $\id_N-fg$의 역이고 거꾸로도 마찬가지이므로, 이 조건은 모든 $g$에 대하여 $\id_N-fg$가 automorphism이라는 것과 같다. $P,P'$이 projective이면 $f:P\rightarrow P'$이 $\rad(P,P')$에 속하는 것은 $\im f\subseteq\rad P'$인 것과 동치이다. $\im f\subseteq\rad P'$이면 임의의 $g:P'\rightarrow P$에 대하여 $\im(gf)\subseteq\rad P$이므로 $\im(\id_P-gf)+\rad P=P$이고, $\id_P-gf$는 전사, 곧 automorphism이다. $\im f\not\subseteq\rad P'$이면 $\im f+N=P'$인 maximal submodule $N$이 있다. Projection $\pi:P'\rightarrow P'/N$에 대하여 $\pi f$가 전사이므로 $\pi=\pi fg$인 $g:P'\rightarrow P$가 있고, 그럼 $\im(\id_{P'}-fg)\subseteq N$이므로 $\id_{P'}-fg$는 automorphism이 아니다.

Finitely generated projective module $P$에 대하여 자연스럽게 $P^{\ast\ast}\cong P$이므로, $(-)^\ast$는 finitely generated projective left module들과 right module들 사이의 contravariant equivalence이다. 따라서 projective module 사이의 morphism $f$가 $\rad(P,P')$에 속하는 것과 $f^\ast$가 $\rad(P'^\ast,P^\ast)$에 속하는 것이 동치이다.

이제 $C$의 minimal projective presentation $P_1\xrightarrow{p_1}P_0\xrightarrow{p_0} C\rightarrow 0$을 택하자. $\im p_1=\ker p_0\subseteq\rad P_0$이므로 $p_1\in\rad(P_1,P_0)$이고, 따라서 $\im p_1^{\ast}\subseteq\rad P_1^{\ast}$이다. $\im p_1^\ast$은 전사 $P_1^{\ast}\rightarrow\Tr C$의 kernel이므로 이 전사는 projective cover이다. 만일 $P_0^{\ast}\rightarrow\im p_1^{\ast}$이 projective cover가 아니라면 $p_1^{\ast}$은 $P_0^{\ast}$의 어떤 nonzero direct summand $R$ 위에서 $0$이고, 그럼 $p_1$의 image가 $P_0$의 summand $R^{\ast}$의 complement에 들어가 $R^{\ast}$가 $C$의 projective summand가 되므로 모순이다. 따라서 $P_0^{\ast}\xrightarrow{p_1^{\ast}}P_1^{\ast}\rightarrow\Tr C\rightarrow 0$은 $\Tr C$의 minimal projective presentation이고, 여기에 $(-)^\ast$를 적용하면 $\Tr\Tr C\cong\coker p_1\cong C$이다.

또 $\Tr C$가 nonzero projective module $R$을 direct summand로 가지면 전사 $P_1^{\ast}\rightarrow\Tr C\rightarrow R$이 split하므로, $P_1^\ast$는 $R$과 $\im p_1^\ast$을 포함하는 complement의 direct sum이다. 그럼 $p_1$이 $P_1$의 summand $R^\ast$ 위에서 $0$이 되어 $P_1\rightarrow\ker p_0$이 projective cover라는 것에 모순이므로, $\Tr C$도 projective summand를 가지지 않는다. $\Tr$는 direct sum을 보존하고, projective summand를 가지지 않는 nonzero module $X$에 대하여 $\Tr\Tr X\cong X$이므로 $\Tr X\neq 0$이다. 따라서 $C$가 non-projective indecomposable이면 $\Tr C$도 그러하고, $\Tr$는 left와 right의 non-projective indecomposable module들의 isomorphism class 사이의 전단사를 준다.

한편 $\D$는 $\D\D M\cong M$을 만족하는 contravariant equivalence이므로 projective를 injective로, injective를 projective로 보낸다. 따라서 $\tau=\D\Tr$는 non-projective indecomposable module들을 non-injective indecomposable module들로 일대일 대응시키며, 그 역대응은 $\tau^{-1}=\Tr\D$이다. 곧 $\tau$는 projective를 제외한 indecomposable과 injective를 제외한 indecomposable을 맞바꾸며, 다음 정리가 이 대응이 almost split sequence의 시작점과 끝점의 관계임을 말해 준다.

## Auslander–Reiten 정리

이제 모든 non-projective indecomposable $C$에 대하여 그것으로 끝나는 almost split sequence가 실제로 존재하고, 그 시작점이 정확히 $\tau C$임을 증명한다. 먼저 $\tau C$로 가는 morphism의 확장과 $C$에서 나오는 morphism의 lift를 비교하는 등식을 얻는다. 임의의 module $C$와 그 minimal projective presentation $P_1\rightarrow P_0\rightarrow C\rightarrow 0$을 생각하자. $P$가 finitely generated projective이면 $P^\ast\otimes_AX\cong\Hom_A(P,X)$이다. $P=A$일 때 이는 자명하고, 양변이 $P$에 대하여 direct sum과 그 summand를 보존하기 때문이다. 따라서

$$\D\Hom_A(P,X)\cong\Hom_k(P^\ast\otimes_AX,k)\cong\Hom_A(X,\D P^\ast)$$

이 $P$와 $X$에 대하여 자연스럽게 성립한다. $\Tr C$를 정의하는 exact sequence에 $\D$를 적용하면 exact sequence $0\rightarrow\tau C\rightarrow\D P_1^\ast\rightarrow\D P_0^\ast$을 얻고, 여기에 $\Hom_A(X,-)$를 적용하면

$$0\rightarrow\Hom_A(X,\tau C)\rightarrow\D\Hom_A(P_1,X)\rightarrow\D\Hom_A(P_0,X)\rightarrow\D\Hom_A(C,X)\rightarrow 0$$

이 exact임을 안다. 오른쪽 부분은 $C$의 presentation에 left exact functor $\Hom_A(-,X)$를 적용한 뒤 $\D$를 적용한 것이다. 이로부터

$$\dim\Hom_A(X,\tau C)-\dim\Hom_A(C,X)=\dim\Hom_A(P_1,X)-\dim\Hom_A(P_0,X)\tag{1}$$

이다. 이제 임의의 short exact sequence $0\rightarrow L\rightarrow B\rightarrow X\rightarrow 0$이 주어졌다 하자. $P_0,P_1$이 projective이므로 (1)의 우변을 $L$, $X$에 대하여 더하고 $B$에 대하여 빼면 $0$이고, 좌변에 같은 계산을 하면

$$\dim\coker\bigl(\Hom_A(B,\tau C)\rightarrow\Hom_A(L,\tau C)\bigr)=\dim\coker\bigl(\Hom_A(C,B)\rightarrow\Hom_A(C,X)\bigr)\tag{2}$$

를 얻는다. 특히 모든 morphism $L\rightarrow\tau C$가 $B$로 확장되는 것과, 모든 morphism $C\rightarrow X$가 $B$로 lift되는 것이 동치이다.

::: 정리 7
(Auslander–Reiten) $A$를 field $k$ 위의 유한차원 대수라 하자.

1. 임의의 non-projective indecomposable left $A$-module $C$에 대하여, $C$로 끝나는 almost split sequence

$$0\rightarrow \tau C\xrightarrow{\ f\ }B\xrightarrow{\ g\ }C\rightarrow 0$$

이 존재한다. 곧 그 시작점은 [정의 6](#def6){: data-lid="1x5xb" }의 AR translate $\tau C=\D\Tr C$와 isomorphic하다.

2. Symmetric으로, 임의의 non-injective indecomposable $M$에 대하여 $M$으로 시작하는 almost split sequence $0\rightarrow M\rightarrow B\rightarrow \tau^{-1}M\rightarrow 0$이 존재한다.

[명제 4](#prop4){: data-lid="uo9r3" }에 의하여 이 almost split sequence는 $C$ (각각 $M$)에 의하여 isomorphism을 무시하면 유일하게 결정된다.
:::
::: 증명
첫째 결과를 보인다. $C$가 non-projective indecomposable이므로 $\tau C$도 indecomposable이다.

*Split하지 않는 열의 존재.* Projective cover $p_0:P_0\rightarrow C$의 kernel을 $K$라 하면 $C$가 projective가 아니므로 $0\rightarrow K\rightarrow P_0\rightarrow C\rightarrow 0$은 split하지 않는다. 곧 $\id_C$는 $P_0$으로 lift되지 않으므로, (2)에 의하여 $P_0$으로 확장되지 않는 morphism $\varphi:K\rightarrow\tau C$가 존재한다. $B$를 $\tau C\oplus P_0$을 $\{(\varphi(x),-x)\mid x\in K\}$로 나눈 quotient라 하면 short exact sequence

$$0\rightarrow\tau C\xrightarrow{f}B\xrightarrow{g}C\rightarrow 0$$

을 얻는다. 이것이 split하면 $f$의 left inverse와 $P_0\rightarrow B$의 합성이 $\varphi$의 확장이 되어 모순이므로, 이 열은 split하지 않는다.

*열의 선택.* $\mathfrak{m}$을 $C$의 automorphism이 아닌 endomorphism들의 집합이라 하자. 이는 유한차원 local ring $\End_A(C)$의 양측 ideal이고, 충분히 큰 $n$에 대하여 $\mathfrak{m}^n=0$이다. 실제로 차원을 비교하면 $\mathfrak{m}^n=\mathfrak{m}^{n+1}$인 $n$이 있다. $\mathfrak{m}^n\neq 0$이라 하고 left ideal $\mathfrak{m}^n$의 generator들 $x_1,\ldots,x_r$을 $r$이 최소가 되도록 택하면, $\mathfrak{m}^n=\mathfrak{m}\mathfrak{m}^n$이므로 $x_1=\sum_j\mu_jx_j$인 $\mu_j\in\mathfrak{m}$들이 있다. $\id_C-\mu_1$은 가역이므로 $x_1$이 나머지 $x_j$들로 생성되어 $r$의 최소성에 모순이다.

이제 위의 split하지 않는 열에서 어떤 $t_1\in\mathfrak{m}$이 $B$로 lift되지 않는다고 하자. $B_1=\{(b,c)\in B\oplus C\mid g(b)=t_1(c)\}$는 short exact sequence $0\rightarrow\tau C\rightarrow B_1\rightarrow C\rightarrow 0$을 주고, $s\in\End_A(C)$가 $B_1$로 lift되는 것은 $t_1s$가 $B$로 lift되는 것과 같다. 특히 $\id_C$가 $B_1$로 lift되지 않으므로 이 열도 split하지 않는다. 다시 어떤 $t_2\in\mathfrak{m}$이 $B_1$로 lift되지 않으면 $t_1t_2$가 $B$로 lift되지 않으며, 같은 구성을 반복할 수 있다. $\mathfrak{m}^n=0$이고 $0$은 항상 lift되므로 이 과정은 $n$번 안에 멈춘다. 따라서 처음부터 위의 열이 split하지 않고, 모든 $t\in\mathfrak{m}$이 $B$로 lift된다고 해도 좋다.

*$g$는 right almost split이다.* 열이 split하지 않으므로 $g$는 retraction이 아니다. $h:X\rightarrow C$가 $B$로 lift되지 않는다고 하고, $h$가 retraction임을 보이자. $B'=\{(b,x)\in B\oplus X\mid g(b)=h(x)\}$가 주는 short exact sequence $0\rightarrow\tau C\rightarrow B'\rightarrow X\rightarrow 0$은 split하지 않으므로 $\id_{\tau C}$는 $B'$으로 확장되지 않는다. 따라서 (2)에 의하여 $B'$으로 lift되지 않는 $t:C\rightarrow X$가 존재하고, 이는 $ht\in\End_A(C)$가 $B$로 lift되지 않는다는 것과 같다. 위의 선택에 의하여 $ht\notin\mathfrak{m}$, 곧 $ht$는 automorphism이므로 $h$는 retraction이다.

*$f$는 left almost split이다.* 열이 split하지 않으므로 $f$는 section이 아니다. $u:\tau C\rightarrow Y$가 $f$를 통하여 인수분해되지 않는다고 하고, $u$가 section임을 보이자. $B''$을 $Y\oplus B$를 $\{(u(x),-f(x))\mid x\in\tau C\}$로 나눈 quotient라 하고 $j:Y\rightarrow B''$과 $b:B\rightarrow B''$을 자연스러운 morphism이라 하면 $ju=bf$이고, $g''b=g$인 $g'':B''\rightarrow C$에 대하여

$$0\rightarrow Y\xrightarrow{j}B''\xrightarrow{g''}C\rightarrow 0$$

은 short exact sequence이다. 이것이 split하면 $j$의 left inverse와 $b$의 합성이 $u$를 $f$를 통하여 인수분해하므로, 이 열은 split하지 않고 $g''$은 retraction이 아니다. $g$가 right almost split이므로 $g''=gw$인 $w:B''\rightarrow B$가 있다. $gwj=g''j=0$이므로 $wj=fv$인 $v:Y\rightarrow\tau C$가 있다. 한편 $g(\id_B-wb)=g-g''b=0$이므로 $\id_B-wb=f\rho$인 $\rho:B\rightarrow\tau C$가 있다. 그럼

$$f\rho f=f-wbf=f-wju=f-fvu$$

이고 $f$가 단사이므로 $vu=\id_{\tau C}-\rho f$이다. $f$가 section이 아니므로 $\rho f$는 $\tau C$의 automorphism이 아니고, $\End_A(\tau C)$가 local ring이므로 $vu$는 automorphism이다. 따라서 $u$는 section이다.

이로써 첫째 결과를 얻는다. 둘째 결과를 보이기 위하여 $M$이 non-injective indecomposable이라 하자. $\tau^{-1}M=\Tr\D M$은 non-projective indecomposable이고 $\tau(\tau^{-1}M)\cong M$이므로, 첫째 결과를 $\tau^{-1}M$에 적용하면 된다. 마지막 주장 가운데 $M$으로 시작하는 almost split sequence의 유일성은, 끝점이 $C$인 almost split sequence의 시작점이 [명제 4](#prop4){: data-lid="fgai7" }에 의하여 $\tau C$이고 $\tau$가 전단사이므로 끝점이 $\tau^{-1}M$으로 정해지는 것에서 따라온다.
:::

위 증명의 마지막 단계는 $g$가 right almost split이고 시작점이 indecomposable이라는 것만 사용하였다. 곧 indecomposable $L$에서 시작하는 short exact sequence $0\rightarrow L\xrightarrow{f}B\xrightarrow{g}C\rightarrow 0$은 $g$가 right almost split이기만 하면 almost split sequence이다.

정리 7에 의하여 non-projective indecomposable $C$마다 almost split sequence $0\rightarrow\tau C\rightarrow B\rightarrow C\rightarrow 0$이 하나씩 대응하고, 그 중간항 $B$의 indecomposable 분해가 $C$의 이웃들을 결정한다. Projective indecomposable $P$는 almost split sequence의 끝점이 될 수 없지만, 대신 포함 $\rad P\hookrightarrow P$가 right almost split morphism이다. 먼저 $P$의 maximal submodule은 하나뿐이다. 서로 다른 maximal submodule $M_1,M_2$가 있으면 $M_1+M_2=P$이므로 projection $\pi:P\rightarrow P/M_1$은 $M_2$ 위에서도 전사이고, $P$가 projective이므로 $\pi\varphi=\pi$이고 $\im\varphi\subseteq M_2$인 $\varphi\in\End_A(P)$가 있다. 그럼 $\im(\id_P-\varphi)\subseteq M_1$이므로 $\varphi$와 $\id_P-\varphi$는 모두 automorphism이 아닌데, 이는 $\End_A(P)$가 local ring이라는 것에 모순이다. 따라서 $\rad P$가 $P$의 유일한 maximal submodule이다. $h:X\rightarrow P$가 retraction이 아니면 $P$가 projective이므로 $h$는 전사가 아니고, 그 image는 $\rad P$에 들어간다. 포함 $g:\rad P\hookrightarrow P$는 단사이므로 $g\theta=g$인 $\theta\in\End_A(\rad P)$는 항등사상뿐이고, 앞에서 $B_i$들에 대하여 한 논증이 그대로 적용된다. 곧 $P$로 가는 irreducible morphism을 가지는 indecomposable들은 isomorphism을 무시하면 정확히 $\rad P$의 indecomposable summand들이다. 이로써 모든 indecomposable과 그 사이의 irreducible morphism이 하나의 조합론적 자료로 묶이며, 이를 정리한 것이 다음의 Auslander–Reiten quiver이다.

## Auslander–Reiten quiver

::: 정의 8
유한차원 대수 $A$의 *Auslander–Reiten quiver* $\Gamma_A$는 다음의 quiver이다. Vertex는 indecomposable $A$-module들의 isomorphism class이다. 두 indecomposable $M,N$에 대하여, irreducible morphism $M\rightarrow N$이 존재할 때 vertex $[M]$에서 $[N]$으로 arrow를 하나 그린다. (보다 정밀하게는 $\rad(M,X)$와 $\rad(X,N)$의 원소들의 합성이 모든 module $X$에 걸쳐 생성하는 $\rad(M,N)$의 부분공간을 $\rad^2(M,N)$이라 하고, arrow에 $\Irr(M,N)=\rad(M,N)/\rad^2(M,N)$의 차원을 valuation으로 붙인다. $k$가 algebraically closed이면 valuation 대신 그 차원만큼의 arrow를 나란히 그리는 것으로 갈음한다. 아래에서 다루는 $A_3$에서는 indecomposable들 사이의 $\Hom$이 모두 $1$차원 이하이므로 arrow 하나로 충분하다.) 또한 $\tau$가 정의되는 non-projective vertex $[C]$마다 점선 $[C]\dashrightarrow[\tau C]$를 그려 AR translate를 기록한다.
:::

Auslander–Reiten quiver는 정리 7이 보장하는 구조를 그래프로 압축한 것이다. 각 almost split sequence $0\rightarrow\tau C\rightarrow\bigoplus_i B_i\rightarrow C\rightarrow 0$은 quiver 안에서 *mesh*라 불리는 diagram, 곧 $\tau C$에서 각 $B_i$로 향하는 arrow들과 각 $B_i$에서 $C$로 향하는 arrow들로 이루어진 평행사변형 모양을 이룬다. $C$의 차원은 $\bigoplus_iB_i$의 차원에서 $\tau C$의 차원을 뺀 것이고, $A=kQ$이면 각 vertex에서도 그러하다. 따라서 projective들에서 시작하여 mesh를 따라 indecomposable들의 차원을 차례로 계산할 수 있다. Indecomposable이 유한개뿐이면 $\Gamma_A$는 모든 indecomposable과 그 사이의 irreducible morphism을 담은 유한 그래프이다. 구체적인 모양을 선형 $A_3$ quiver에서 계산한다.

::: 예시 9
선형 $A_3$ quiver $1\xrightarrow{\alpha}2\xrightarrow{\beta}3$ ([§Quiver와 경로대수, ⁋예시 6](/ko/math/representation_theory/path_algebras#ex6){: data-lid="39h8j" }) 를 생각하자. 각 $1\leq i\leq j\leq 3$에 대하여 vertex $i,i+1,\ldots,j$에 $k$를, 그 사이의 arrow에 $\id_k$를, 나머지에 $0$을 둔 representation을 $M_{[i,j]}$라 하자. 이들의 dimension vector $(\dim V_1,\dim V_2,\dim V_3)$은

$$M_{[1,1]}=(1,0,0),\quad M_{[2,2]}=(0,1,0),\quad M_{[3,3]}=(0,0,1),$$

$$M_{[1,2]}=(1,1,0),\quad M_{[2,3]}=(0,1,1),\quad M_{[1,3]}=(1,1,1)$$

이다. $\End(M_{[i,j]})=k$이므로 이들은 모두 indecomposable이고, dimension vector가 서로 다르므로 어느 둘도 isomorphic하지 않다.

거꾸로 임의의 indecomposable representation $V$는 이 여섯 개 중 하나와 isomorphic하다. $V_\alpha$가 단사가 아니면 $V_1=\ker V_\alpha\oplus V_1'$에서 vertex $1$에 $\ker V_\alpha$만을 둔 representation이 $V$의 direct summand이므로 $V\cong M_{[1,1]}$이다. $V_\beta$가 전사가 아니면 $\im V_\beta$의 complement를 vertex $3$에만 둔 representation이 $V$의 direct summand이므로 $V\cong M_{[3,3]}$이다. 이제 $V_\alpha$가 단사이고 $V_\beta$가 전사라 하고, $V_\alpha$를 통하여 $V_1$을 $V_2$의 부분공간으로 보자. $K=\ker V_\beta$에 대하여

$$V_1=(V_1\cap K)\oplus U_1,\qquad K=(V_1\cap K)\oplus U_2,\qquad V_2=(V_1+K)\oplus U_3$$

인 $U_1,U_2,U_3$을 택하면 $V_2=(V_1\cap K)\oplus U_1\oplus U_2\oplus U_3$이고, $V_\beta$는 $U_1\oplus U_3$을 $V_3$ 위로 옮기는 isomorphism을 준다. 따라서 $V$는 네 부분공간 $V_1\cap K,U_1,U_2,U_3$에 대응하는 representation들의 direct sum이고, 이들은 각각 $M_{[1,2]},M_{[1,3]},M_{[2,2]},M_{[2,3]}$의 direct sum이다. $V$가 indecomposable이므로 $V$는 이 넷 중 하나이다.

$M_{[1,1]},M_{[2,2]},M_{[3,3]}$은 세 simple module이다. Projective indecomposable은 $P_i=kQ\cdot e_i$이고, 그 vertex $j$ 위의 공간은 $i$에서 $j$로 가는 path들로 생성된다. Injective indecomposable은 $I_i=\D(e_i\cdot kQ)$이고, 그 vertex $j$ 위의 공간은 $j$에서 $i$로 가는 path들이 생성하는 공간의 dual이다. 따라서 이 orientation에서 $P_1=M_{[1,3]}$, $P_2=M_{[2,3]}$, $P_3=M_{[3,3]}$이고, $I_1=M_{[1,1]}$, $I_2=M_{[1,2]}$, $I_3=M_{[1,3]}$이다.

Non-projective indecomposable은 $M_{[1,1]},M_{[2,2]},M_{[1,2]}$의 셋이며, 각각에 대한 almost split sequence는 다음과 같다.

$$0\rightarrow M_{[2,2]}\rightarrow M_{[1,2]}\rightarrow M_{[1,1]}\rightarrow 0,$$

$$0\rightarrow M_{[2,3]}\rightarrow M_{[1,3]}\oplus M_{[2,2]}\rightarrow M_{[1,2]}\rightarrow 0,$$

$$0\rightarrow M_{[3,3]}\rightarrow M_{[2,3]}\rightarrow M_{[2,2]}\rightarrow 0.$$

이를 확인하자. $M_{[i,j]}$의 nonzero submodule은 $M_{[i',j]}$ ($i\leq i'\leq j$)이고 nonzero quotient는 $M_{[i,j']}$ ($i\leq j'\leq j$)이다. Morphism의 image는 정의역의 quotient이면서 공역의 submodule이므로, nonzero morphism $M_{[i,j]}\rightarrow M_{[k,l]}$은 $k\leq i\leq l\leq j$일 때에만 존재하고, 이 때 $\Hom(M_{[i,j]},M_{[k,l]})$은 $M_{[i,l]}$을 image로 가지는 morphism 하나로 생성되는 $1$차원 공간이다. 위의 세 열은 이러한 morphism들로 이루어진 exact sequence이며, 둘째 열에서는 한 성분의 부호를 바꾼다. 첫째와 셋째 열은 중간항이 indecomposable이므로 split하지 않고, 둘째 열은 $\Hom(M_{[1,2]},M_{[1,3]})=\Hom(M_{[1,2]},M_{[2,2]})=0$이므로 split하지 않는다. 이제 $C$가 $M_{[1,1]},M_{[1,2]},M_{[2,2]}$ 중 하나일 때, retraction이 아닌 morphism $X\rightarrow C$가 중간항을 통하여 인수분해됨을 보이자. $X$의 각 indecomposable summand 위에서 보이면 충분하고, 그 위의 restriction은 isomorphism이 아니다. $M_{[1,1]}$로 가는 isomorphism이 아닌 nonzero morphism은 $M_{[1,2]}$와 $M_{[1,3]}$에서만 나오고, 후자는 $M_{[1,3]}\rightarrow M_{[1,2]}\rightarrow M_{[1,1]}$로 분해된다. $M_{[1,2]}$로 가는 것은 $M_{[1,3]}$, $M_{[2,2]}$, $M_{[2,3]}$에서만 나오고, 마지막 것은 $M_{[2,3]}\rightarrow M_{[2,2]}\rightarrow M_{[1,2]}$로 분해된다. $M_{[2,2]}$로 가는 것은 $M_{[2,3]}$에서만 나온다. 따라서 세 열의 오른쪽 morphism은 모두 right almost split이고, 시작점이 indecomposable이므로 [정리 7](#thm7){: data-lid="fr7fa" } 뒤에서 본 것처럼 세 열은 모두 almost split sequence이다.

그럼 [정리 7](#thm7){: data-lid="ambnz" }에 의하여 AR translate는 $\tau M_{[1,1]}=M_{[2,2]}$, $\tau M_{[1,2]}=M_{[2,3]}$, $\tau M_{[2,2]}=M_{[3,3]}$이다. 이는 정의로부터 직접 계산할 수도 있다. 가령 $M_{[1,1]}$의 minimal projective presentation은 $P_2\rightarrow P_1\rightarrow M_{[1,1]}\rightarrow 0$이고 $\D(P_i^\ast)=\D(e_i\cdot kQ)=I_i$이므로

$$\tau M_{[1,1]}=\ker(I_2\rightarrow I_1)=\ker(M_{[1,2]}\rightarrow M_{[1,1]})=M_{[2,2]}$$

이다. Arrow를 모으면 Auslander–Reiten quiver $\Gamma_{kQ}$는 다음 모양이 된다.

{% diagram Math/Representation_Theory/Auslander-Reiten_Theory-2.svg width="22.83em" alt="A3 Auslander-Reiten quiver" %}

여기서 각 arrow는 $M_{[i,j]}$에서 한 끝을 늘이거나 줄이는 inclusion이나 quotient에 해당하는 irreducible morphism이다. 가장 아래 행 $M_{[3,3]},M_{[2,2]},M_{[1,1]}$과 가운데 행 $M_{[2,3]},M_{[1,2]}$ 위에서 $\tau$는 각각 한 칸씩 왼쪽으로 옮기는 대응 $\tau M_{[2,2]}=M_{[3,3]}$, $\tau M_{[1,1]}=M_{[2,2]}$, $\tau M_{[1,2]}=M_{[2,3]}$으로 나타나고, 맨 위의 $M_{[1,3]}=P_1$은 projective이므로 $\tau$의 정의역에 들지 않는다. 이 quiver는 type $A_3$의 Dynkin diagram 모양을 따른다.
:::


::: 참고 10
Irreducible morphism은 앞에서 정의한 $\rad$로도 특징지어진다. $M$이 indecomposable이고 $X$가 임의의 module일 때, $h:M\rightarrow X$가 section이 아닌 것과 $h\in\rad(M,X)$인 것은 동치이다. $h$가 section이 아니면 모든 $u:X\rightarrow M$에 대하여 $uh$가 automorphism이 아니고, $\End_A(M)$이 local ring이므로 $\id_M-uh$가 automorphism이다. $h$가 section이면 $uh=\id_M$인 $u$가 있다. 마찬가지로 $N$이 indecomposable이면 $g:X\rightarrow N$이 retraction이 아닌 것과 $g\in\rad(X,N)$인 것이 동치이다. 특히 [명제 2](#prop2){: data-lid="wkv9y" }에 의하여 indecomposable $M,N$에 대한 $\rad(M,N)$은 isomorphism이 아닌 morphism들의 집합이다. 또한 $h_i\in\rad(M,X_i)$와 $g_i\in\rad(X_i,N)$에 대하여 $\sum_ig_ih_i$는 $h=(h_i):M\rightarrow\bigoplus_iX_i$와 $g=(g_i):\bigoplus_iX_i\rightarrow N$의 합성이고, local ring에서 비가역원들의 합은 비가역이므로 $h$는 section이 아니고 $g$는 retraction이 아니다. 따라서 $\rad^2(M,N)$은 section이 아닌 $h$와 retraction이 아닌 $g$의 합성 $gh$들의 집합과 같고, 이로부터 $f:M\rightarrow N$이 irreducible인 것은

$$f\in\rad(M,N)\setminus\rad^2(M,N)$$

인 것과 동치이다. 따라서 $\Irr(M,N)=\rad(M,N)/\rad^2(M,N)$이 $0$이 아닌 것이 [정의 8](#def8){: data-lid="bn4xr" }에서 $[M]$에서 $[N]$으로 arrow를 그리는 조건이고, 그 차원이 arrow의 multiplicity(valuation)를 준다.

Indecomposable이 isomorphism을 무시하여 $M_1,\ldots,M_r$의 유한개뿐이라 하고 $M=\bigoplus_iM_i$라 하자. $f,f'\in\rad(M,M)$과 $g\in\End_A(M)$에 대하여 $\id_M-g(f+f')=(\id_M-gf)\bigl(\id_M-(\id_M-gf)^{-1}gf'\bigr)$이 가역이므로, $\rad(M,M)$은 유한차원 대수 $\End_A(M)$의 양측 ideal이고 그 임의의 원소 $x$에 대하여 $\id_M-x$가 가역이다. 따라서 [정리 7](#thm7){: data-lid="wpvud" }의 증명에서 $\mathfrak{m}$에 대하여 한 논증에 의하여 $\rad(M,M)^n=0$인 $n$이 있다. Isomorphism이 아닌 morphism $M_i\rightarrow M_j$를 projection $M\rightarrow M_i$와 포함 $M_j\rightarrow M$ 사이에 합성한 것은 $\rad(M,M)$에 속하므로, 이러한 morphism을 $n$개 합성하면 항상 $0$이다. 이제 isomorphism이 아닌 morphism $M_i\rightarrow M_j$를 $M_1,\ldots,M_r$ 사이의 isomorphism이 아닌 morphism들의 합성의 합으로 적었을 때, 어떤 항에 irreducible이 아닌 인자가 있으면 그 인자는 $\rad^2$에 속하므로 그 항을 인자가 더 많은 항들의 합으로 바꾸어 적을 수 있다. 인자가 $n$개 이상인 항은 $0$이므로 이를 반복하면 irreducible morphism들의 합성의 합만이 남는다.
:::

---

**참고문헌**

**[ASS]** I. Assem, D. Simson, and A. Skowroński, *Elements of the representation theory of associative algebras, Volume 1: Techniques of representation theory*, Cambridge University Press, 2006.  
**[ARS]** M. Auslander, I. Reiten, and S. O. Smalø, *Representation theory of Artin algebras*, Cambridge University Press, 1995.  
**[Sch]** R. Schiffler, *Quiver representations*, Springer, 2014.  
**[ASm]** M. Auslander and I. Reiten, *Representation theory of Artin algebras III: Almost split sequences*, Communications in Algebra **3** (1975), 239–294.
