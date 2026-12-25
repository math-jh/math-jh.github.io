---
title: "반사 함자"
description: "Sink과 source에서의 BGP reflection functor를 정의하고, dimension vector 위에서 simple reflection으로 작용함을 증명한다."
excerpt: "BGP reflection functor의 정의와 Coxeter 함자"

categories: [Math / Representation Theory]
permalink: /ko/math/representation_theory/reflection_functors
sidebar: 
    nav: "representation_theory-ko"

date: 2026-06-21
weight: 103

published: false
---

유한차원 representation을 분류하는 문제는 indecomposable들을 찾는 문제로 환원되며 ([§Krull–Schmidt 정리, ⁋정리 6](/ko/math/representation_theory/krull_schmidt#thm6){: data-lid="hls5i" }), 같은 quiver라도 arrow의 방향을 바꾸면 그 indecomposable들의 모임이 어떻게 달라지는지를 묻는 것은 자연스럽다. *Reflection functor*는 이 물음에 답하는 도구이다. Quiver $Q$의 한 vertex $k$가 모든 arrow를 받기만 하는 *sink*이거나 내보내기만 하는 *source*일 때, 그 vertex에 인접한 arrow를 모두 뒤집어 새 quiver $\sigma_k Q$를 얻고, 동시에 representation을 $\Rep(Q)$에서 $\Rep(\sigma_k Q)$로 옮기는 functor $S_k^+$ 또는 $S_k^-$를 구성한다. 핵심은 이 조작이 dimension vector 위에서 정확히 root lattice의 simple reflection $s_k$로 작용한다는 것이며, 이로써 quiver의 representation 이론과 root system의 조합론이 직접 연결된다. 이 연결은 Gabriel 정리, 곧 representation-finite quiver가 정확히 Dynkin quiver임을 밝히는 정리의 핵심 도구가 된다. 여기서 *Dynkin quiver*는 arrow의 방향을 잊은 그래프, 곧 *underlying graph*가 type $A$, $D$, $E$의 Dynkin diagram인 connected quiver를 뜻한다 ([\[리 이론\] §Borel subgroup, ⁋정의 1](/ko/math/lie_theory/borel_subgroup#def1){: data-lid="er0ht" }, [⁋정리 6](/ko/math/lie_theory/borel_subgroup#thm6){: data-lid="qyn6o" }).

이 글에서 $k$는 field를 가리키고 (vertex를 가리킬 때는 문맥에서 구별된다), $Q=(Q_0,Q_1,s,t)$는 oriented cycle을 가지지 않는 finite quiver이며 ([§Quiver와 경로대수, ⁋정의 1](/ko/math/representation_theory/path_algebras#def1){: data-lid="4gytx" }), representation이라 하면 유한차원 representation을 뜻한다 ([§Quiver와 경로대수, ⁋정의 9](/ko/math/representation_theory/path_algebras#def9){: data-lid="jfc9o" }). Root system과 그 위의 reflection, root lattice의 일반론은 [\[리 이론\] §근계](/ko/math/lie_theory/root_systems){: data-lid="3ksmb" }를 따른다.

## Sink과 source, 그리고 quiver의 반사

먼저 반사의 대상이 되는 vertex를 정의하고, 그러한 vertex에서 quiver를 어떻게 바꾸는지를 기술한다.

::: 정의 1
Quiver $Q$의 vertex $k\in Q_0$가 *sink<sub>들임 꼭짓점</sub>*이라는 것은 $s(\alpha)=k$인 arrow $\alpha\in Q_1$이 하나도 없는 것이다. 곧 $k$에 인접한 모든 arrow가 $k$를 target으로 가진다. Symmetric으로 $k$가 *source<sub>냄 꼭짓점</sub>*라는 것은 $t(\alpha)=k$인 arrow가 하나도 없는 것이다. 곧 $k$에 인접한 모든 arrow가 $k$를 source로 가진다.
:::

Vertex $k$가 sink이면 $k$로 들어오는 arrow들만 있고, source이면 $k$에서 나가는 arrow들만 있다. $Q$에 oriented cycle이 없으므로 적어도 하나의 sink와 하나의 source가 항상 존재한다. 임의의 vertex가 sink일 필요는 없으나, 반사 functor는 sink 또는 source인 vertex에서만 정의된다. 이제 그러한 vertex에서 인접한 arrow를 모두 뒤집는 조작을 정의한다.

::: 정의 2
Quiver $Q$와 vertex $k\in Q_0$에 대하여, $k$에서의 *반사<sub>reflection</sub>* $\sigma_k Q$는 같은 vertex 집합 $Q_0$를 가지며, arrow 집합은 $k$에 인접하지 않은 arrow는 그대로 두고 $k$에 인접한 각 arrow $\alpha$의 방향만 뒤집어 얻는 quiver이다. 곧 $\alpha:i\rightarrow k$는 $\bar{\alpha}:k\rightarrow i$로, $\alpha:k\rightarrow j$는 $\bar{\alpha}:j\rightarrow k$로 바꾼다.
:::

$k$가 $Q$에서 sink이면, $k$에 인접한 arrow는 모두 $k$로 들어오므로 반사 후에는 모두 $k$에서 나가게 되어 $k$는 $\sigma_k Q$에서 source가 된다. Symmetric으로 $k$가 $Q$에서 source이면 $\sigma_k Q$에서는 sink가 된다. $Q$에 oriented cycle이 없고 $k$가 sink 또는 source인 한, 한 vertex의 인접 arrow만 뒤집는 이 조작은 oriented cycle을 만들지 않으므로 $\sigma_k Q$도 다시 oriented cycle을 가지지 않는다.

## Sink에서의 reflection functor

이제 sink $k$에서 representation을 옮기는 functor를 구성한다. 발상은 다음과 같다. $k$가 sink이면 $k$로 들어오는 arrow들이 정보를 $V_k$로 모으는데, 이 모음 morphism의 *kernel*이 $V_k$가 채 담아내지 못한 부분을 측정한다. 새 representation에서는 이 kernel을 vertex $k$ 위의 공간으로 삼고, 뒤집힌 arrow들이 이 kernel에서 각 $V_i$로 자연스럽게 사상되도록 한다.

::: 정의 3
$k$가 $Q$의 sink라 하고, $V=(V_i,V_\alpha)$를 $Q$의 representation이라 하자. $k$로 들어오는 arrow들 $\alpha:i\rightarrow k$ (이때 $i=s(\alpha)$) 로부터 morphism

$$V_{\mathrm{in}}=(V_\alpha)_\alpha:\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\rightarrow V_k$$

을 각 성분에서 $V_\alpha$로 주어지는 morphism으로 정의한다. *Sink에서의 reflection functor* $S_k^+:\Rep(Q)\rightarrow\Rep(\sigma_k Q)$를 다음과 같이 둔다. $W=S_k^+ V$는

$$W_k=\ker\Bigl(V_{\mathrm{in}}:\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\rightarrow V_k\Bigr),\qquad W_i=V_i\ (i\neq k)$$

를 vertex 위의 공간으로 가진다. $k$에 인접하지 않은 arrow $\beta$에는 $W_\beta=V_\beta$를 두고, 뒤집힌 각 arrow $\bar{\alpha}:k\rightarrow s(\alpha)$에는 합성

$$W_{\bar{\alpha}}:W_k\hookrightarrow\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\xrightarrow{\ \mathrm{pr}_\alpha\ }V_{s(\alpha)}$$

곧 $W_k$를 direct sum에 포함한 뒤 $\alpha$-성분으로 사영하는 morphism을 둔다. Morphism $f=(f_i):V\rightarrow V'$에 대해서는 $i\neq k$에서 $(S_k^+ f)_i=f_i$로 두고, vertex $k$에서는 $f$가 $V_{\mathrm{in}}$과 $V'_{\mathrm{in}}$을 교환시키므로 direct sum 위의 morphism $\bigoplus_\alpha f_{s(\alpha)}$가 kernel을 kernel로 보내는 것으로부터 유도되는 restriction morphism $(S_k^+ f)_k:W_k\rightarrow W'_k$를 둔다.
:::

$W_k$는 $\bigoplus_\alpha V_{s(\alpha)}$의 부분공간이고, 뒤집힌 arrow $\bar{\alpha}$의 action $W_{\bar{\alpha}}$는 이 부분공간을 $\alpha$-좌표로 읽어 낸 것이다. 따라서 $S_k^+ V$는 $\sigma_k Q$의 올바른 representation이다. $\sigma_k Q$에서 $k$는 source이므로, $k$에서 나가는 arrow $\bar{\alpha}:k\rightarrow s(\alpha)$들에 morphism을 배정하는 것이 마땅하며 위 정의가 바로 그것이다. Morphism에 대한 정의가 잘 됨은 다음을 보면 된다. $f:V\rightarrow V'$가 morphism이면 각 $\alpha:i\rightarrow k$에 대하여 $f_k\circ V_\alpha=V'_\alpha\circ f_{s(\alpha)}$이므로, direct sum 위의 morphism $F=\bigoplus_\alpha f_{s(\alpha)}$이 $V'_{\mathrm{in}}\circ F=f_k\circ V_{\mathrm{in}}$을 만족한다. 따라서 $F$는 $\ker V_{\mathrm{in}}$을 $\ker V'_{\mathrm{in}}$ 안으로 보내고, 그 restriction이 $(S_k^+ f)_k$이다.

$S_k^+$가 functor임은 kernel로의 restriction이 합성과 항등사상을 보존한다는 사실에서 곧바로 따라온다. 다음 예시는 가장 단순한 경우에서 이 functor가 무엇을 하는지를 보여 준다.

::: 예시 4
선형 $A_2$ quiver $Q:1\xrightarrow{\ \alpha\ }2$를 생각하자. Vertex $2$는 sink이다. Representation $V$는 선형사상 $V_\alpha:V_1\rightarrow V_2$ 하나로 주어진다. 이때 $\sigma_2 Q$는 $1\xleftarrow{\ \bar{\alpha}\ }2$이고, $S_2^+ V$는

$$W_2=\ker(V_\alpha:V_1\rightarrow V_2),\qquad W_1=V_1,\qquad W_{\bar{\alpha}}:W_2\hookrightarrow V_1$$

로 주어진다. 가령 $V_\alpha=\id:k\rightarrow k$인 indecomposable $V=(k\xrightarrow{\id}k)$에 대해서는 $W_2=\ker\id=0$이므로 $S_2^+ V=(k\xleftarrow{}0)$, 곧 vertex $1$에만 $k$가 놓인 simple representation이다. 한편 simple representation $V=(k\xrightarrow{0}0)$, 곧 dimension vector $(1,0)$인 것에 대해서는 $W_2=\ker(0:k\rightarrow 0)=k$, $W_1=k$이고 $W_{\bar{\alpha}}:k\xrightarrow{\id}k$가 되어 $S_2^+ V=(k\xleftarrow{\id}k)$이다.
:::

예시 4의 마지막 경우에서 simple representation $(1,0)$이 $\sigma_2 Q$의 indecomposable $(1,1)$로 옮겨졌다. 이것이 dimension vector 위에서 simple reflection이 일으키는 전형적인 변화이며, 다음 절에서 이를 일반적으로 정식화한다. 한편 source에서의 functor는 위 구성을 완전히 쌍대화하여 얻는다.

::: 정의 5
$k$가 $Q$의 source라 하고, $V$를 $Q$의 representation이라 하자. $k$에서 나가는 arrow들 $\alpha:k\rightarrow j$ (이때 $j=t(\alpha)$) 로부터 morphism

$$V_{\mathrm{out}}=(V_\alpha)_\alpha:V_k\rightarrow\bigoplus_{\alpha:k\rightarrow j}V_{t(\alpha)}$$

을 각 성분이 $V_\alpha$인 morphism으로 정의한다. *Source에서의 reflection functor* $S_k^-:\Rep(Q)\rightarrow\Rep(\sigma_k Q)$는 $W=S_k^- V$를

$$W_k=\coker\Bigl(V_{\mathrm{out}}:V_k\rightarrow\bigoplus_{\alpha:k\rightarrow j}V_{t(\alpha)}\Bigr),\qquad W_i=V_i\ (i\neq k)$$

로 두고, $k$에 인접하지 않은 arrow에는 $V$의 morphism을, 뒤집힌 각 arrow $\bar{\alpha}:t(\alpha)\rightarrow k$에는 합성

$$W_{\bar{\alpha}}:V_{t(\alpha)}\xrightarrow{\ \iota_\alpha\ }\bigoplus_{\alpha:k\rightarrow j}V_{t(\alpha)}\twoheadrightarrow W_k$$

곧 $\alpha$-성분으로의 포함과 cokernel로의 projection의 합성을 둔다. Morphism에 대해서는 $S_k^+$와 symmetric으로 cokernel로 내려가는 유도사상을 둔다.
:::

$\sigma_k Q$에서 source였던 $k$는 sink가 되며, 이번에는 $k$로 들어오는 arrow들에 morphism을 배정해야 한다. 정의의 $W_{\bar{\alpha}}:V_{t(\alpha)}\rightarrow W_k$가 바로 그 morphism이다. $S_k^+$가 kernel을 취해 정보를 <em-ko>되돌려 받았다</em-ko>면, $S_k^-$는 cokernel을 취해 <em-ko>내보내고 남은</em-ko> 부분을 vertex $k$ 위에 둔다. 두 구성이 서로 쌍대이며, 다음 절에서 이들이 dimension vector 위에서 같은 reflection을 일으키고 서로 거의 역임을 본다.

## Dimension vector와 simple reflection

Quiver $Q$의 vertex 집합 $Q_0$를 $\{1,\ldots,n\}$으로 두면, representation $V$의 *dimension vector*

$$\underline{\dim} V=(\dim_k V_1,\ldots,\dim_k V_n)\in\mathbb{Z}^{n}$$

은 $V$가 각 vertex에 얹은 공간의 차원을 기록한다. $\mathbb{Z}^n$을 vertex들을 simple root로 가지는 root lattice로 보면, 반사 functor가 dimension vector에 미치는 효과는 정확히 한 simple root에 대한 reflection으로 나타난다. 이를 정확히 적기 위해 $Q$의 *Euler form*과 그에 딸린 symmetric form을 도입한다.

::: 정의 6
Oriented cycle이 없는 quiver $Q$의 *Euler form<sub>오일러 형식</sub>*은 $\mathbb{Z}^n$ 위의 bilinear form

$$\langle d,e\rangle=\sum_{i\in Q_0}d_i e_i-\sum_{\alpha\in Q_1}d_{s(\alpha)}e_{t(\alpha)}$$

이다. 그 대칭화 $(d,e)=\langle d,e\rangle+\langle e,d\rangle$를 $Q$의 *symmetric Euler form<sub>대칭 오일러 형식</sub>*이라 부르고, 이에 딸린 이차형식 $q(d)=\langle d,d\rangle$을 $Q$의 *Tits form<sub>티츠 형식</sub>*이라 부른다.
:::

표준 basis vector $e_k\in\mathbb{Z}^n$ (vertex $k$에 대응) 에 대하여 $(e_k,e_k)=2$임을 직접 확인할 수 있다. Loop가 없으므로 $\langle e_k,e_k\rangle=1$이고 따라서 $(e_k,e_k)=2$이다. 그럼 각 vertex $k$에 대하여 root lattice 위의 simple reflection

$$s_k(d)=d-(d,e_k)e_k$$

을 정의할 수 있다. 이는 [\[리 이론\] §근계, ⁋정의 9](/ko/math/lie_theory/root_systems#def9){: data-lid="hnt01" }의 reflection과 같은 꼴이며, vertex $k$ 좌표만 바꾸는 변환이다. 구체적으로 $k$가 sink일 때 $(d,e_k)$의 계산에서 $s_k(d)$의 $k$-좌표는 $\sum_{\alpha:i\rightarrow k}d_{s(\alpha)}-d_k$로 바뀐다. 다음 명제가 이 변환이 정확히 반사 functor의 효과임을 말한다.

::: 명제 7
$k$가 $Q$의 sink이고 $V$가 $Q$의 indecomposable representation으로서 vertex $k$에 얹힌 simple representation $S_k$ (곧 dimension vector $e_k$인 것) 와 isomorphic하지 않다고 하자. 그럼 morphism $V_{\mathrm{in}}$이 전사이고,

$$\underline{\dim}(S_k^+ V)=s_k(\underline{\dim} V)$$

가 성립한다. Symmetric으로 $k$가 source이고 $V$가 simple representation $S_k$와 isomorphic하지 않은 indecomposable이면 $V_{\mathrm{out}}$이 단사이고 $\underline{\dim}(S_k^- V)=s_k(\underline{\dim} V)$이다.
:::
::: 증명
Sink의 경우를 보이고 source의 경우는 쌍대적으로 따라온다. $k$가 sink이므로 $V$에서 vertex $k$ 위의 공간 $V_k$로 들어오는 정보는 morphism $V_{\mathrm{in}}:\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\rightarrow V_k$로 전부 모인다. 먼저 $V_{\mathrm{in}}$이 전사임을 보인다. $U=\im V_{\mathrm{in}}\subseteq V_k$라 하고, $V_k$의 부분공간 $U$의 한 보충공간 $C$를 택해 $V_k=U\oplus C$로 적자. 그럼 vertex $k$에만 $C$를 얹고 나머지 vertex에는 $0$을 얹은 representation $V'=(C\text{ at }k)$는 $V$의 subrepresentation이다. 실제로 $k$가 sink이므로 $k$에서 나가는 arrow가 없어 $C$가 arrow를 따라 옮겨질 곳이 없고, 따라서 부분공간 조건이 자명하게 성립한다 ([§Quiver와 경로대수, ⁋정의 11](/ko/math/representation_theory/path_algebras#def11){: data-lid="oebr8" }). 더 나아가 $C$ 위의 공간은 다른 vertex로부터 들어오는 morphism의 image $U$와 direct sum을 이루므로, $V'$는 $V$의 direct summand이다. 곧 $V\cong V''\oplus V'$이고 $V'$는 vertex $k$ 위의 simple representation들의 direct sum, 곧 $S_k^{\oplus\dim C}$이다. $V$가 indecomposable이고 $S_k$와 isomorphic하지 않다고 가정하였으므로 $V'=0$, 곧 $C=0$이어야 한다. 따라서 $U=V_k$이고 $V_{\mathrm{in}}$은 전사이다.

이제 차원을 센다. $V_{\mathrm{in}}$이 전사이므로 short exact sequence

$$0\rightarrow W_k\rightarrow\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\xrightarrow{\ V_{\mathrm{in}}\ }V_k\rightarrow 0$$

을 얻고, $W_k=\ker V_{\mathrm{in}}$이므로 rank–nullity에 의하여

$$\dim_k W_k=\sum_{\alpha:i\rightarrow k}\dim_k V_{s(\alpha)}-\dim_k V_k$$

이다. $i\neq k$에서는 $(S_k^+ V)_i=V_i$이므로 dimension vector는 $k$-좌표에서만 달라지며, 그 새 $k$-좌표가 위 식이다. 한편 $s_k(\underline{\dim} V)$도 $k$-좌표에서만 달라지고, $(\underline{\dim} V,e_k)$가 $k$에 인접한 arrow들로부터 $\sum_{\alpha:i\rightarrow k}\dim_k V_{s(\alpha)}$를, $(e_k,e_k)=2$로부터 $2\dim_k V_k$를 받아

$$s_k(\underline{\dim} V)_k=\dim_k V_k-\Bigl(2\dim_k V_k-\sum_{\alpha:i\rightarrow k}\dim_k V_{s(\alpha)}\Bigr)$$

이 되는데, 정리하면 $\sum_{\alpha:i\rightarrow k}\dim_k V_{s(\alpha)}-\dim_k V_k$로 위에서 구한 $\dim_k W_k$와 같다. 따라서 $\underline{\dim}(S_k^+ V)=s_k(\underline{\dim} V)$이다.
:::

명제 7에서 simple representation $S_k$를 제외해야 하는 이유는 분명하다. $V=S_k$이면 $V_{\mathrm{in}}$은 $0\rightarrow V_k$ (들어오는 arrow 쪽 공간이 모두 $0$) 이므로 전사가 아니고, 실제로 $S_k^+ S_k=0$이 되어 dimension vector가 보존되지 않는다. 반면 $s_k(e_k)=-e_k$는 음의 좌표를 가져 어떤 representation의 dimension vector도 될 수 없다. 이 한 예외를 제외하면 $S_k^+$는 indecomposable을 indecomposable로 보내며 dimension vector 위에서 정확히 $s_k$로 작용한다.

## 두 functor의 quasi-inverse relation

Sink에서의 $S_k^+$와 source에서의 $S_k^-$는 서로 반대 방향의 quiver 사이를 오가므로 합성할 수 있다. $k$가 $Q$의 sink이면 $S_k^+:\Rep(Q)\rightarrow\Rep(\sigma_k Q)$이고, $\sigma_k Q$에서 $k$는 source이므로 $S_k^-:\Rep(\sigma_k Q)\rightarrow\Rep(\sigma_k\sigma_k Q)=\Rep(Q)$이다. 두 functor를 잇따라 적용하면 $S_k$를 제외한 곳에서 원래 representation을 회복한다.

::: 명제 8
$k$가 $Q$의 sink라 하자. $V$가 simple representation $S_k$를 direct summand로 가지지 않는 $Q$의 representation이면

$$S_k^- S_k^+ V\cong V$$

가 자연스럽게 성립한다. Symmetric으로 $k$가 source이고 $V$가 $S_k$를 direct summand로 가지지 않으면 $S_k^+ S_k^- V\cong V$이다. 특히 $S_k^+$와 $S_k^-$는 simple representation $S_k$만 제외한 indecomposable들의 isomorphism class 위에서 서로 역인 전단사를 주며, 두 functor는 이들 사이의 quasi-inverse equivalence로 제한된다.
:::
::: 증명
$k$가 sink인 경우를 보인다. $V$가 $S_k$를 direct summand로 가지지 않으므로, 명제 7의 증명에서 본 것과 같이 morphism $V_{\mathrm{in}}:\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\rightarrow V_k$이 전사이다. (그 논증은 $V$가 indecomposable이라는 것보다 약한, $S_k$를 summand로 가지지 않는다는 조건만 사용한다. $\im V_{\mathrm{in}}$의 보충공간이 vertex $k$ 위의 $S_k$-summand를 주기 때문이다.) 따라서

$$0\rightarrow W_k\xrightarrow{\ j\ }\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\xrightarrow{\ V_{\mathrm{in}}\ }V_k\rightarrow 0$$

은 short exact sequence이며, 여기서 $W=S_k^+ V$이고 $j$는 포함이다. 이제 $\sigma_k Q$에서 $k$는 source이고 $W$에서 $k$로부터 나가는 morphism은 $W_{\bar{\alpha}}=\mathrm{pr}_\alpha\circ j:W_k\rightarrow V_{s(\alpha)}$이다. 이들을 모은 morphism이 정확히 $W_{\mathrm{out}}=j:W_k\rightarrow\bigoplus_\alpha V_{s(\alpha)}$인데, $j$가 단사이므로 그 cokernel은

$$(S_k^- W)_k=\coker(W_{\mathrm{out}})=\coker(j)\cong V_k$$

이고, 이 isomorphism은 $V_{\mathrm{in}}$이 유도하는 것이다. 곧 short exact sequence의 cokernel이 $V_k$와 표준적으로 동일시된다. 나머지 vertex에서는 $S_k^+$도 $S_k^-$도 공간을 바꾸지 않으므로 $(S_k^- S_k^+ V)_i=V_i$이다. 마지막으로 arrow 위의 morphism이 일치함을 본다. 원래 $k$로 들어오던 arrow $\alpha:i\rightarrow k$에 대하여, $S_k^- W$에서 그에 대응하는 (다시 뒤집혀 원래 방향이 된) arrow의 morphism은 $V_{s(\alpha)}\xrightarrow{\iota_\alpha}\bigoplus_\beta V_{s(\beta)}\twoheadrightarrow\coker(j)\cong V_k$인데, $\coker(j)\cong V_k$가 $V_{\mathrm{in}}$으로 주어졌으므로 이 합성은 $V_{\mathrm{in}}\circ\iota_\alpha=V_\alpha$와 같다. 따라서 $k$에 인접하지 않은 arrow의 morphism이 보존됨과 합쳐, representation의 동형 $S_k^- S_k^+ V\cong V$를 얻고, 이 동형은 위 구성에 자연스럽다.

Source의 경우는 $k$가 sink일 때의 논증을 완전히 쌍대화하여, $V_{\mathrm{out}}$의 단사성으로부터 $S_k^+ S_k^- V\cong V$를 얻는다. 끝으로 두 functor가 $S_k$를 제외한 indecomposable 위에서 서로 역임은 다음과 같다. $V$가 $S_k$가 아닌 indecomposable이면 $V$는 $S_k$를 direct summand로 가지지 않으므로 위에서 $S_k^- S_k^+ V\cong V\neq 0$을 얻고, 따라서 $W=S_k^+ V\neq 0$이다. 이때 $W$에서 vertex $k$로부터 나가는 morphism을 모은 것이 단사인 $j$이므로, $W$는 $\sigma_k Q$의 simple $S_k$를 direct summand로 가지지 않는다. 한편 $S_k^-$가 $0$으로 보내는 nonzero representation은 vertex $k$ 위에만 얹힌 것, 곧 $S_k$의 direct sum뿐이므로 $W$의 어떤 nonzero direct summand도 $S_k^-$에 의하여 $0$이 되지 않으며, $S_k^-$가 direct sum을 보존하고 $S_k^- W\cong V$가 indecomposable이므로 $W$ 또한 indecomposable이고 $S_k$ (이번에는 $\sigma_k Q$의 simple) 가 아니다. 따라서 두 대응이 서로 역인 전단사를 이룬다.
:::

명제 8은 반사 functor가 거의 모든 indecomposable을 가역적으로 옮긴다는 것을 말한다. 유일하게 잃는 것은 vertex $k$ 위의 simple $S_k$ 하나뿐이며, $S_k^+ S_k=0$이다. 따라서 한 vertex에서의 반사는 indecomposable의 분류를 $S_k$ 하나만큼 어긋나게 옮긴다. 이 한 칸의 어긋남을 모든 vertex에 걸쳐 한 바퀴 누적시키면, 다음 절의 Coxeter functor가 얻어진다.

## Coxeter functor와 preprojective module

여러 vertex에서 차례로 sink reflection을 적용하되, 매 단계에서 해당 vertex가 그 순간의 quiver에서 sink가 되도록 순서를 잡으면, 결국 모든 arrow가 한 바퀴 뒤집혀 원래 quiver로 돌아온다. 이러한 순서를 admissible이라 부른다.

::: 정의 9
Oriented cycle이 없는 quiver $Q$의 vertex들을 모두 한 번씩 나열한 순서 $(k_1,k_2,\ldots,k_n)$이 *admissible sink sequence<sub>허용 싱크 나열</sub>*라는 것은, $k_1$이 $Q$의 sink이고, 각 $2\leq r\leq n$에 대하여 $k_r$가 $\sigma_{k_{r-1}}\cdots\sigma_{k_1}Q$의 sink인 것이다. 이러한 나열에 대하여 *Coxeter functor<sub>콕세터 함자</sub>*를

$$C^+=S_{k_n}^+\cdots S_{k_2}^+ S_{k_1}^+:\Rep(Q)\rightarrow\Rep(Q)$$

로 정의한다. Symmetric으로 admissible source sequence를 따라 $S^-$들을 합성하여 $C^-:\Rep(Q)\rightarrow\Rep(Q)$를 정의한다.
:::

각 vertex를 정확히 한 번씩 sink로 만들어 모든 인접 arrow를 뒤집으므로, 모든 vertex를 거치고 나면 $\sigma_{k_n}\cdots\sigma_{k_1}Q=Q$가 되어 $C^+$는 $\Rep(Q)$를 자기 자신으로 보낸다. Admissible sink sequence는 $Q$에 oriented cycle이 없으므로 항상 존재한다. 매 단계에서 sink를 하나 골라 제거하는 방식으로 위상정렬을 하면 되기 때문이다.

$C^+$는 admissible sink sequence의 선택에 의존하지 않는다. 인접하지 않은 두 vertex $i,j$가 모두 sink이면 $S_i^+$는 $i$와 그 이웃의 자료만 쓰고 $i$와 그에 인접한 arrow 위의 자료만 바꾸므로 $S_i^+S_j^+=S_j^+S_i^+$이다. 이제 두 admissible sink sequence $(k_1,\ldots,k_n)$과 $(k_1',\ldots,k_n')$이 주어졌다 하고 $k_1=k_m'$이라 하자. $k_1$은 $Q$의 sink이므로, $r<m$인 $k_r'$이 $k_1$과 인접한다면 그러한 첫 $k_r'$의 차례까지 $k_r'$에서 $k_1$로 가는 arrow가 뒤집히지 않아 $k_r'$이 sink라는 것에 모순이다. 따라서 $k_1',\ldots,k_{m-1}'$은 모두 $k_1$과 인접하지 않고, 위의 등식에 의하여 $S_{k_1}^+$를 둘째 합성에서 가장 먼저 적용하도록 옮길 수 있다. 남은 vertex들에 대하여 이를 반복하면 두 합성이 같은 functor임을 안다. $i,j$가 인접하지 않으면 $s_is_j=s_js_i$이므로, 같은 논증에 의하여 dimension vector 위의 변환 $c=s_{k_n}\cdots s_{k_1}$도 나열의 선택에 의존하지 않는다. $s_1,\ldots,s_n$이 생성하는 group을 $Q$의 Weyl group이라 부르고, $c$를 그 *Coxeter element*라 부른다. $Q$가 Dynkin quiver이면 symmetric Euler form의 $e_1,\ldots,e_n$에 대한 Gram 행렬이 그 type의 Cartan matrix이므로 $e_i$들을 simple root로, $s_i$들을 simple reflection으로 볼 수 있다. Root system의 Weyl group은 simple reflection들로 생성되므로 ([\[리 이론\] §Bruhat decomposition, ⁋명제 2](/ko/math/lie_theory/bruhat_decomposition#prop2){: data-lid="c3ty0" }), 이 경우 위의 group은 [\[리 이론\] §근계, ⁋정의 17](/ko/math/lie_theory/root_systems#def17){: data-lid="egf2o" }의 Weyl group과 같다.

::: 명제 10
$(k_1,\ldots,k_n)$이 admissible sink sequence이고 $V$가 $Q$의 indecomposable representation이라 하자. $C^+ V\neq 0$이면

$$\underline{\dim}(C^+ V)=c(\underline{\dim} V),\qquad c=s_{k_n}\cdots s_{k_1}$$

이며 $C^+ V$는 다시 indecomposable이다.
:::
::: 증명
$C^+=S_{k_n}^+\cdots S_{k_1}^+$의 각 단계를 차례로 살핀다. $r$번째 단계에서 $k_r$는 그 시점의 quiver $Q^{(r-1)}=\sigma_{k_{r-1}}\cdots\sigma_{k_1}Q$의 sink이고, 이전 단계까지의 결과 $V^{(r-1)}=S_{k_{r-1}}^+\cdots S_{k_1}^+ V$가 그 위의 representation이다. $C^+ V\neq 0$이라는 가정은 모든 중간 단계 $V^{(r)}$이 $0$이 아님을 함의한다. 어느 한 단계에서 $V^{(r)}=0$이 되면 이후 모든 합성이 $0$이 되기 때문이다. 따라서 각 단계에서 $V^{(r-1)}$은 nonzero이고, 명제 8에 의하여 $S_{k_r}^+$가 indecomposable을 보존하는 한 $V^{(r-1)}$은 해당 quiver의 simple $S_{k_r}$이 아니어야 한다.

$V^{(r-1)}$이 indecomposable이고 $S_{k_r}$이 아니라고 하자. 그럼 명제 7에 의하여

$$\underline{\dim} V^{(r)}=\underline{\dim}(S_{k_r}^+ V^{(r-1)})=s_{k_r}(\underline{\dim} V^{(r-1)})$$

이고, 명제 8에 의하여 $S_{k_r}^+ V^{(r-1)}=V^{(r)}$ 또한 indecomposable이다. 만일 $V^{(r-1)}$이 어떤 단계에서 simple $S_{k_r}$과 같다면 $V^{(r)}=S_{k_r}^+ V^{(r-1)}=0$이 되어 $C^+ V=0$이라는 결론에 이르므로, $C^+ V\neq 0$이라는 가정 아래에서는 그런 단계가 없다. 따라서 모든 단계에서 dimension vector에 $s_{k_r}$가 차례로 작용하고 indecomposability가 보존되어,

$$\underline{\dim}(C^+ V)=s_{k_n}\cdots s_{k_1}(\underline{\dim} V)=c(\underline{\dim} V)$$

이며 $C^+ V$는 indecomposable이다.
:::

Coxeter functor를 거듭 적용하면 어떤 indecomposable은 유한 번 만에 $0$으로 사라지고, 어떤 것은 결코 사라지지 않는다. 사라지는 쪽이 projective의 orbit에서 나오는 것들이며, 이로부터 preprojective와 preinjective module을 정의한다.

::: 정의 11
$Q$의 indecomposable representation $V$가 *preprojective<sub>전사영적</sub>*라는 것은 어떤 $m\geq 0$에 대하여 $(C^+)^m V=0$인 것이다. Symmetric으로 $V$가 *preinjective<sub>전입사적</sub>*라는 것은 어떤 $m\geq 0$에 대하여 $(C^-)^m V=0$인 것이다.
:::

Preprojective indecomposable은 정확히 indecomposable projective들의 $C^-$-orbit에 놓인 것들이다. 이를 보이기 위하여 각 vertex $i$에 대하여 $P_i=kQe_i$, $I_i=\D(e_ikQ)$라 하자 ([§Auslander–Reiten 이론, ⁋정의 6](/ko/math/representation_theory/auslander_reiten#def6){: data-lid="gfcje" }). $(P_i)_j=e_jkQe_i$의 차원은 $i$에서 $j$로 가는 path의 개수이고, $(I_i)_j=\D(e_ikQe_j)$의 차원은 $j$에서 $i$로 가는 path의 개수이다. 임의의 representation $V$에 대하여 $f\mapsto f(e_i)$와 $f\mapsto(v\mapsto f(v)(e_i))$는 isomorphism

$$\Hom(P_i,V)\cong V_i,\qquad \Hom(V,I_i)\cong\D(V_i)$$

를 $V$에 대하여 자연스럽게 준다. $Q$에 oriented cycle이 없으므로 $\End(P_i)\cong e_ikQe_i=k$이고 $\End(I_i)\cong k$이다. 따라서 $P_i$와 $I_i$는 indecomposable이다. $kQ=\bigoplus_iP_i$이므로 indecomposable projective는 isomorphism을 무시하면 $P_i$들뿐이고, $\D$를 적용하면 indecomposable injective는 $I_i$들뿐이다.

다음으로 $k$가 $Q$의 sink일 때 $\sigma_kQ$의 representation $W$와 $Q$의 representation $V$에 대하여

$$\Hom(S_k^-W,V)\cong\Hom(W,S_k^+V)$$

가 자연스럽게 성립한다. $k$에 인접하지 않은 arrow들과 commute하는 $(f_i)_{i\neq k}$가 주어졌다 하자. 이를 morphism $S_k^-W\rightarrow V$로 확장하는 것은 $\coker W_{\mathrm{out}}$에서 $V_k$로 가는 map을, morphism $W\rightarrow S_k^+V$로 확장하는 것은 $W_k$에서 $\ker V_{\mathrm{in}}$으로 가는 map을 정하는 것이다. 두 확장은 모두 합성

$$W_k\xrightarrow{W_{\mathrm{out}}}\bigoplus_{\alpha:i\rightarrow k}W_{s(\alpha)}\xrightarrow{\bigoplus_\alpha f_{s(\alpha)}}\bigoplus_{\alpha:i\rightarrow k}V_{s(\alpha)}\xrightarrow{V_{\mathrm{in}}}V_k$$

가 $0$일 때에만 존재하고, 이 때 유일하기 때문이다.

이제 $(k_1,\ldots,k_n)$을 $Q$의 admissible sink sequence라 하자. $k_r$은 $\sigma_{k_{r-1}}\cdots\sigma_{k_1}Q$의 sink이므로, 이 quiver의 representation $W$에 대하여 $\Hom(S_{k_r},W)\cong W_{k_r}$이다. $S_{k_1}^+,\ldots,S_{k_{r-1}}^+$는 vertex $k_r$ 위의 공간을 바꾸지 않으므로, 위의 isomorphism을 거듭 적용하면

$$\Hom(S_{k_1}^-\cdots S_{k_{r-1}}^-S_{k_r},V)\cong\Hom(S_{k_r},S_{k_{r-1}}^+\cdots S_{k_1}^+V)\cong V_{k_r}\cong\Hom(P_{k_r},V)$$

가 $V$에 대하여 자연스럽게 성립한다. 따라서 [\[범주론\] §표현가능한 함자, ⁋정리 3](/ko/math/category_theory/representable_functors#thm3){: data-lid="xd9h7" }에 의하여

$$P_{k_r}\cong S_{k_1}^-\cdots S_{k_{r-1}}^-S_{k_r}\tag{1}$$

이다.

Indecomposable $V$가 $C^+V=0$을 만족하면, $S_{k_r}^+\cdots S_{k_1}^+V=0$인 가장 작은 $r$에 대하여 명제 8에 의하여 $S_{k_{r-1}}^+\cdots S_{k_1}^+V$는 indecomposable이고 $S_{k_r}$과 isomorphic하다. 여기에 $S_{k_{r-1}}^-,\ldots,S_{k_1}^-$를 차례로 적용하면 명제 8과 (1)에 의하여 $V\cong P_{k_r}$이다. 거꾸로 $C^+P_{k_r}=0$이다. $r>1$이면 $(k_2,\ldots,k_n,k_1)$은 $\sigma_{k_1}Q$의 admissible sink sequence이므로, 여기에 (1)을 적용하면 $S_{k_2}^-\cdots S_{k_{r-1}}^-S_{k_r}$은 $\sigma_{k_1}Q$의 indecomposable projective이고 vertex $k_r$ 위의 공간이 $0$이 아니다. 따라서 이는 $S_{k_1}$이 아니고, 명제 8에 의하여 $S_{k_1}^+P_{k_r}\cong S_{k_2}^-\cdots S_{k_{r-1}}^-S_{k_r}$이다. 이를 반복하면 $S_{k_{r-1}}^+\cdots S_{k_1}^+P_{k_r}\cong S_{k_r}$이고, $S_{k_r}^+S_{k_r}=0$이므로 $C^+P_{k_r}=0$이다. 이 과정의 각 단계에 명제 7을 적용하면 $\underline{\dim}P_{k_r}=s_{k_1}\cdots s_{k_{r-1}}(e_{k_r})$이다.

$(k_n,\ldots,k_1)$은 $Q$의 admissible source sequence이고, arrow의 방향을 모두 뒤집어 같은 논증을 적용하면 $I_{k_r}\cong S_{k_n}^+\cdots S_{k_{r+1}}^+S_{k_r}$이며 $\underline{\dim}I_{k_r}=s_{k_n}\cdots s_{k_{r+1}}(e_{k_r})$이다. 또한 indecomposable $V$에 대하여 $C^-V=0$인 것은 $V$가 어떤 $I_i$와 isomorphic한 것과 동치이다. $s_{k_r}(e_{k_r})=-e_{k_r}$이므로 이로부터 모든 vertex $i$에 대하여

$$c(\underline{\dim}P_i)=-\underline{\dim}I_i\tag{2}$$

임을 안다.

Indecomposable $V$에 대하여 $C^+V\neq 0$이면 각 단계에 명제 8을 적용하여 $C^-C^+V\cong V$이고, 마찬가지로 $C^-V\neq 0$이면 $C^+C^-V\cong V$이다. 이제 $V$가 preprojective indecomposable이라 하고 $(C^+)^{m+1}V=0$인 가장 작은 $m\geq 0$을 택하자. 그럼 명제 10에 의하여 $(C^+)^mV$는 indecomposable이므로 어떤 $P_i$와 isomorphic하고, 따라서 $V\cong(C^-)^mP_i$이다. 거꾸로 $(C^-)^mP_i\neq 0$이면 여기에 $(C^+)^{m+1}$을 적용하여 $C^+P_i=0$을 얻으므로 이는 preprojective이다. 곧 preprojective indecomposable은 $0$이 아닌 $(C^-)^mP_i$들이고, 마찬가지로 preinjective indecomposable은 $0$이 아닌 $(C^+)^mI_i$들이다. 이 orbit들은 명제 10에 의하여 dimension vector 위에서 Coxeter element $c$의 거듭제곱에 의한 orbit으로 나타난다. Dynkin quiver의 경우에는 모든 indecomposable이 preprojective이며 ([§Gabriel 정리, ⁋명제 3](/ko/math/representation_theory/gabriel_theorem#prop3){: data-lid="b6zgj" }), 이것이 다음 절에서 서술할 Gabriel 정리의 증명에 쓰인다.

## Euler form과 Gabriel 정리

명제 7과 명제 10은 indecomposable의 dimension vector가 Weyl group의 action 아래에서 어떻게 움직이는지를 말해 준다. $Q$가 Dynkin quiver일 때 이를 Euler form 및 Tits form과 결합하면, indecomposable의 dimension vector가 정확히 positive root들임을 알 수 있다. 핵심 관찰은 반사 functor가 dimension vector 위에서 reflection으로 작용하고 ([정의 6](#def6){: data-lid="8y2jl" }의 symmetric form에 대한 simple reflection), reflection이 Tits form을 보존한다는 것이다.

::: 명제 12
Reflection $s_k$는 Tits form을 보존한다. 곧 임의의 $d\in\mathbb{Z}^n$에 대하여 $q(s_k(d))=q(d)$이다. 특히 admissible sink sequence가 주는 Coxeter element $c$도 $q$를 보존한다.
:::
::: 증명
Tits form $q(d)=\langle d,d\rangle$은 대칭화 $(d,e)=\langle d,e\rangle+\langle e,d\rangle$에 대하여 $q(d)=(d,d)/2$를 만족하므로, $q$를 보존하는 것과 symmetric form $(-,-)$을 보존하는 것이 동치이다. Reflection $s_k(d)=d-(d,e_k)e_k$는 $(e_k,e_k)=2$인 vector $e_k$에 대한 reflection이므로, 임의의 $d$에 대하여

$$(s_k(d),s_k(d))=(d,d)-2(d,e_k)(e_k,d)+(d,e_k)^2(e_k,e_k)=(d,d)-2(d,e_k)^2+2(d,e_k)^2=(d,d)$$

이다. 따라서 $s_k$가 $(-,-)$을, 곧 $q$를 보존한다. Coxeter element $c=s_{k_n}\cdots s_{k_1}$은 이러한 reflection들의 합성이므로 역시 $q$를 보존한다.
:::

명제 12에 의하여 dimension vector $\underline{\dim} V$가 반사를 통해 움직여도 그 Tits form 값 $q(\underline{\dim} V)$는 변하지 않는다. $Q$가 Dynkin quiver인 경우 Tits form은 positive definite이고, $q(d)=1$인 $d\in\mathbb{Z}^n$들이 정확히 root system의 root들이다 ([§Gabriel 정리, ⁋명제 2](/ko/math/representation_theory/gabriel_theorem#prop2){: data-lid="hsy9q" }). 이 경우 indecomposable을 반사 functor로 옮겨 simple representation에 이르게 하면, 그 dimension vector는 simple root에 reflection들을 적용한 것이므로 root이다. 이 관찰을 정밀하게 하면 다음 정리를 얻는다.

::: 정리 13
(Gabriel) $Q$를 oriented cycle이 없는 connected quiver라 하자. $Q$가 *representation-finite*, 곧 유한개의 indecomposable representation만을 (isomorphism을 무시하여) 가지는 것은 $Q$의 underlying graph가 type $A_n$, $D_n$, $E_6$, $E_7$, $E_8$의 Dynkin diagram인 것과 동치이다. 이 경우 대응

$$V\mapsto\underline{\dim} V$$

은 indecomposable representation의 isomorphism class들과 Tits form의 positive root들 사이의 전단사이다.
:::
::: 증명
증명은 다음 글의 [§Gabriel 정리, ⁋정리 5](/ko/math/representation_theory/gabriel_theorem#thm5){: data-lid="v6o6t" }에서 한다. 여기에서는 이 글의 결과가 그 증명에서 어떻게 쓰이는지만 적는다.

$Q$가 Dynkin이면 [정의 6](#def6){: data-lid="z1tab" }의 symmetric form의 Gram 행렬이 type $A$, $D$, $E$의 Cartan matrix이므로 Tits form은 positive definite이고, $q(d)=1$인 정수 vector는 유한개뿐이다. 이로부터 Coxeter element $c$가 유한위수를 가지며 nonzero vector를 고정하지 않는다는 것이 나오고, 따라서 임의의 indecomposable $V$에 대하여 $(C^+)^mV=0$인 $m$이 존재하여 $V$는 preprojective이다 ([정의 11](#def11){: data-lid="52xe7" }). 곧 $V$에 admissible sink sequence를 되풀이한 열을 따라 $S_{k_1}^+,S_{k_2}^+,\ldots$를 적용하면 언젠가 처음으로 simple representation $S_{k_r}$에 이른다. 그럼 $\underline{\dim}V=s_{k_1}\cdots s_{k_{r-1}}(e_{k_r})$이고, reflection은 Tits form을 보존하므로 ([명제 12](#prop12){: data-lid="6wysr" }) $V$의 dimension vector는 positive root이다. 거꾸로 positive root에 같은 순서로 simple reflection을 적용하면 유한 번 만에 simple root에 이르고, 이 자취를 [명제 8](#prop8){: data-lid="qdsxw" }의 $S_k^-$들로 거슬러 올라가면 해당 root를 dimension vector로 가지는 indecomposable이 유일하게 복원된다. Positive root가 유한개이므로 indecomposable도 유한개이다.

역으로 $Q$가 representation-finite이면 각 $P_i$의 $C^-$-orbit이 유한하므로 그 끝은 $C^-$에 의하여 $0$이 되는 indecomposable, 곧 어떤 $I_j$이다. 이 orbit들에 나타나는 dimension vector를 모두 더하면 (2)에 의하여 $Q$의 Tits form이 positive definite임을 얻고, 이로부터 underlying graph가 type $A$, $D$, $E$의 Dynkin diagram임이 나온다.
:::

정리 13은 반사 functor가 어디에 쓰이는지를 가장 선명하게 보여 준다. 한 vertex에서의 반사가 dimension vector 위에서 simple reflection으로 작용한다는 명제 7의 등식이, indecomposable의 분류를 root system의 조합론으로 옮겨 주는 다리가 된다. Indecomposable마다 하나의 positive root가 대응하고, 그 root는 Weyl group의 action으로 simple root까지 환원되며, 그 환원의 매 단계가 곧 하나의 반사 functor이다. 이렇게 quiver의 representation 이론과 finite root system의 분류가 정확히 포개진다는 것이 Gabriel 정리의 내용이다.

---

**참고문헌**

**[BGP]** I. N. Bernstein, I. M. Gelfand, and V. A. Ponomarev, *Coxeter functors and Gabriel's theorem*, Russian Mathematical Surveys **28** (1973), 17–32.  
**[ASS]** I. Assem, D. Simson, and A. Skowroński, *Elements of the representation theory of associative algebras, Volume 1: Techniques of representation theory*, Cambridge University Press, 2006.  
**[ARS]** M. Auslander, I. Reiten, and S. O. Smalø, *Representation theory of Artin algebras*, Cambridge University Press, 1995.  
**[Br]** M. Brion, *Representations of quivers*, in *Geometric methods in representation theory I*, Société Mathématique de France, 2012.  
**[DW]** H. Derksen and J. Weyman, *An introduction to quiver representations*, American Mathematical Society, 2017.
