---
title: "파라콤팩트 공간과 단위분할"
description: "파라콤팩트 공간을 정의하고 정규성을 증명한 뒤, Shrinking Lemma를 통해 파라콤팩트 하우스도르프 공간에서 임의의 열린 덮개에 종속된 단위분할이 존재함을 보이며 위상다양체에 적용한다."
excerpt: "열린 세분, 정규성, Shrinking lemma, 단위분할과 위상다양체"

categories: [Math / Topology]
permalink: /ko/math/topology/paracompact_spaces
sidebar:
    nav: "topology-ko"

date: 2024-12-15
weight: 17

published: false
---

## 국소성과 대역성의 가교

위상공간 위에서 우리가 다루려는 대상은 흔히 국소적으로 먼저 주어진다. 각 점 근방에서 정의된 연속함수, 국소적으로 얻어진 절단, 좌표조각마다 놓인 구성이 그러하다. 이러한 국소적 자료를 하나의 대역적 대상으로 이어 붙이려면, 각 조각을 자기 정의역 안에서 부드럽게 소멸시키면서 전체에 걸쳐 값이 겹치지 않게 배분하는 장치가 필요하다. 이 역할을 하는 표준적인 도구가 *partition of unity*이며, 그것이 자연스럽게 존재하는 무대가 바로 이 글에서 다루는 paracompact Hausdorff space이다.

Compactness는 임의의 열린 덮개에서 유한한 부분덮개를 뽑아낼 것을 요구하지만 ([§옹골공간, ⁋정의 1](/ko/math/topology/compact_spaces#def1){: data-lid="bobvw" }), 우리가 실제로 다루는 공간의 대부분은 compact가 아니다. Paracompactness는 유한성 대신 국소유한성을 요구하여 compactness를 알맞게 약화시킨 조건으로, compact space에서 성립하던 여러 논증을 국소적으로 되살릴 수 있게 해 준다. 우리는 이 개념을 도입하고, paracompact Hausdorff space가 normal임을 보인 뒤, 이를 발판으로 임의의 열린 덮개에 종속된 partition of unity를 언제나 구성할 수 있음을 증명한다.

## Paracompact 공간

열린 덮개를 더 잘게 쪼개어 각 조각이 원래 덮개의 어느 한 조각 안에 온전히 들어가도록 만드는 조작을 먼저 이름 붙인다.

::: 정의 1
위상공간 $X$의 두 덮개 $(U_i)_{i\in I}$와 $(V_j)_{j\in J}$가 주어졌다 하자. 후자가 전자의 *세분<sub>refinement</sub>*이라는 것은 임의의 $j\in J$에 대하여 $V_j\subseteq U_i$를 만족하는 $i\in I$가 존재하는 것이다. 세분 $(V_j)_{j\in J}$의 모든 원소가 열린집합일 때 이를 *open refinement<sub>열린 세분</sub>*라 부른다.
:::

세분은 부분덮개보다 훨씬 유연한 개념이다. 부분덮개가 원래 덮개의 조각들 가운데 일부를 그대로 골라내는 것인 데 반해, 세분은 각 조각을 원래의 어느 한 조각 안에 갇히기만 하면 자유롭게 잘게 나누는 것을 허용한다. 여기에 국소유한성을 결합하면 compactness를 대신할 새로운 유한성 조건을 얻는다. Family $(A_i)_{i\in I}$가 *locally finite*라는 것은 임의의 점이 유한 개의 $A_i$만을 만나는 근방을 갖는 것이었음을 상기한다. ([§집합의 내부, 폐포, 경계, ⁋정의 3](/ko/math/topology/other_concepts#def3){: data-lid="w1plj" })

::: 정의 2
위상공간 $X$가 *paracompact<sub>파라콤팩트</sub>*라는 것은 $X$의 임의의 open covering이 locally finite open refinement를 갖는 것이다.
:::

정의는 임의의 열린 덮개에 대하여 그것을 세분하는 국소유한 열린 덮개가 존재할 것을 요구한다. Compactness가 요구하는 것은 임의의 열린 덮개에서 유한 개만 남겨도 여전히 전체를 덮는다는 것인데, 유한 개의 열린집합으로 이루어진 덮개는 그 자체로 국소유한이므로, paracompactness는 compactness가 요구하는 유한성을 각 점 주위에서의 유한성으로 완화한 것이라 읽을 수 있다.

::: 명제 3
임의의 compact space는 paracompact이다.
:::
::: 증명
$X$가 compact space라 하고 open covering $(U_i)_{i\in I}$가 주어졌다 하자. Compactness에 의하여 유한한 $J\subseteq I$가 존재하여 $(U_j)_{j\in J}$가 여전히 $X$를 덮는다. ([§옹골공간, ⁋정의 1](/ko/math/topology/compact_spaces#def1){: data-lid="f89sl" }) 이 유한한 부분덮개는 원래 덮개의 open refinement이며, 유한한 family는 언제나 locally finite이므로 ([§집합의 내부, 폐포, 경계, ⁋정의 3](/ko/math/topology/other_concepts#def3){: data-lid="lfvtq" }) 이는 $(U_i)_{i\in I}$의 locally finite open refinement이다. 따라서 $X$는 paracompact이다.
:::

Paracompactness가 compactness보다 실질적으로 넓은 조건임은 compact가 아닌 공간에서 확인해야 한다. 다음은 그 대표적인 경우로, 유한성이 전혀 없는 Euclidean space에서도 국소유한 세분을 명시적으로 만들어 낼 수 있음을 보여 준다.

::: 예시 4
Euclidean space $\mathbb{R}^n$은 paracompact이다. $\mathbb{R}^n$은 유계가 아니어서 compact가 아니지만, 원점을 중심으로 반경이 커지는 열린 공들로 공간을 소진시켜 국소유한 세분을 얻을 수 있다.

임의의 open covering $\mathcal{U}=(U_i)_{i\in I}$가 주어졌다 하자. 각 정수 $k\geq 1$에 대하여 반경 $k$인 열린 공 $B_k=\{x:\lVert x\rVert<k\}$을 두고, $B_0=B_{-1}=\emptyset$이라 약속한다. 그럼 껍질

$$A_k=\cl(B_k)\setminus B_{k-1}=\{x: k-1\leq\lVert x\rVert\leq k\}$$

은 $\mathbb{R}^n$의 닫힌 유계 부분집합이므로 Heine–Borel 정리에 의해 compact이고, 이들의 합집합은 $\mathbb{R}^n$ 전체이다. 한편

$$O_k=B_{k+1}\setminus\cl(B_{k-2})$$

은 열린집합으로 $A_k\subseteq O_k$를 만족한다. 여기서 $k\geq 3$이면 $O_k=\{x: k-2<\lVert x\rVert<k+1\}$이고, $k=1,2$일 때는 $B_{k-2}=\emptyset$이라 $\cl(B_{k-2})=\emptyset$이므로 $O_k=B_{k+1}$이다.

이제 각 $k$에 대하여 compact set $A_k$를 다룬다. 각 $x\in A_k$는 어떤 $U_{i}$에 속하므로 $x\in U_i\cap O_k$이며, 이러한 열린집합들이 $A_k$를 덮는다. $A_k$가 compact이므로 유한 개의 $i$, 곧 유한집합 $F_k\subseteq I$를 택하여 $(U_i\cap O_k)_{i\in F_k}$이 $A_k$를 덮도록 할 수 있다. ([§옹골공간, ⁋명제 2](/ko/math/topology/compact_spaces#prop2){: data-lid="qfxl6" }) 모든 $k\geq 1$에 걸쳐 모은 family

$$\mathcal{V}=(U_i\cap O_k)_{k\geq 1,i\in F_k}$$

를 생각하자. 각 원소는 열린집합이며 $U_i$에 포함되므로 $\mathcal{V}$는 $\mathcal{U}$의 open refinement이고, $A_k$들이 $\mathbb{R}^n$을 덮으므로 $\mathcal{V}$도 $\mathbb{R}^n$을 덮는다. 끝으로 $\mathcal{V}$가 locally finite임을 본다. 점 $x$에 대하여 $r=\lVert x\rVert$이라 두면 근방 $B_{r+1}=\{y:\lVert y\rVert<r+1\}$은 $O_k$와 만나는 경우 $k-2<r+1$, 곧 $k<r+3$일 때뿐이므로 유한 개의 $k$에 대해서만 $O_k$와 만난다. 각 $k$마다 $\mathcal{V}$의 원소는 유한 개($\lvert F_k\rvert$개)뿐이므로, $B_{r+1}$은 $\mathcal{V}$의 유한히 많은 원소만을 만난다. 따라서 $\mathcal{V}$는 locally finite open refinement이고 $\mathbb{R}^n$은 paracompact이다.
:::

이 예시의 논증이 $\mathbb{R}^n$에 대하여 사용한 것은 $B_k$들이 열린집합이고, $\cl(B_k)$가 compact이고 $B_{k+1}$에 포함되며, $B_k$들의 합집합이 $\mathbb{R}^n$이라는 것뿐이다. LCH space $X$가 가산 개의 compact subset $K_1,K_2,\ldots$의 합집합이면 이러한 열린집합들을 $X$에서도 얻는다. [§국소 옹골공간과 일점 옹골화, ⁋명제 2](/ko/math/topology/locally_compact_spaces#prop2){: data-lid="vzl37" }에 의하여 $X$의 각 점은 closure가 compact인 열린근방을 가진다. $G_0=\emptyset$이라 하고, $G_{k-1}$이 주어지면 compact set $K_k\cup\cl(G_{k-1})$을 closure가 compact인 유한 개의 열린집합으로 덮어 그 합집합을 $G_k$라 하자. 그럼 $\cl(G_k)$는 유한 개의 compact set의 합집합이므로 compact이고, $\cl(G_{k-1})\subseteq G_k$이며, $K_k\subseteq G_k$이므로 $G_k$들의 합집합은 $X$이다. 이제 [예시 4](#ex4){: data-lid="1vwft" }의 $B_k$를 $G_k$로 바꾸면 $X$가 paracompact임을 얻는다. 이 때 $x\in G_j$이면 $G_j$는 $k\geq j+2$인 $O_k$와 만나지 않으므로 local finiteness도 같은 방식으로 성립한다.

특히 second countable LCH space는 paracompact이다. [§옹골성과 필터의 수렴, ⁋명제 12](/ko/math/topology/filter_convergence#prop12){: data-lid="6ex13" }에 의하여 이러한 공간은 closure가 compact인 열린집합 가산 개로 덮이고, 따라서 가산 개의 compact subset의 합집합이기 때문이다. 이는 뒤에서 다룰 topological manifold의 paracompactness의 바탕이 된다.

## Paracompact Hausdorff 공간의 정규성

Paracompactness의 위력은 Hausdorff 조건과 결합될 때 비로소 드러난다. Compact Hausdorff space가 normal이었던 것과 마찬가지로 ([§옹골공간, ⁋명제 7](/ko/math/topology/compact_spaces#prop7){: data-lid="xjz82" }), paracompact Hausdorff space도 normal임을 보이는 것이 이 절의 목표이다. 정규성이 확보되면 Urysohn 보조정리를 통해 풍부한 연속함수를 얻을 수 있고, 이것이 partition of unity 구성의 핵심 재료가 된다. ([§Urysohn 보조정리와 Tietze 확장정리, ⁋정리 2](/ko/math/topology/urysohn_and_tietze#thm2){: data-lid="ulkfs" })

증명은 국소유한 family의 다음 성질에 반복적으로 의존한다. 국소유한 family에서는 합집합의 closure가 각 원소의 closure의 합집합과 일치하여, closure 연산이 무한 합집합과 자유롭게 교환된다.

::: 보조정리 5
위상공간 $X$의 부분집합들의 family $(A_i)_{i\in I}$가 locally finite라 하자. 그럼

$$\cl\Bigl(\bigcup_{i\in I} A_i\Bigr)=\bigcup_{i\in I}\cl(A_i)$$

가 성립한다.
:::
::: 증명
각 $i$에 대하여 $A_i\subseteq\bigcup_j A_j$이므로 $\cl(A_i)\subseteq\cl(\bigcup_j A_j)$이고, 따라서 $\bigcup_i\cl(A_i)\subseteq\cl(\bigcup_j A_j)$이다.

반대 포함을 위해 $\bigcup_i\cl(A_i)$가 닫힌집합임을 보이면 충분하다. 이 집합이 닫혀 있으면 $\bigcup_i A_i\subseteq\bigcup_i\cl(A_i)$의 closure 역시 $\bigcup_i\cl(A_i)$에 포함되기 때문이다. 먼저 family $(\cl(A_i))_{i\in I}$가 locally finite임을 관찰한다. 점 $x$의 근방 $V$가 $V\cap A_i\neq\emptyset$을 만족하는 $i$를 유한 개만 갖도록 잡을 수 있는데, $V$를 열린집합으로 택하면 $V\cap\cl(A_i)\neq\emptyset$일 때마다 $V$가 $\cl(A_i)$의 점의 근방이므로 $V\cap A_i\neq\emptyset$이다. 따라서 $V$는 유한 개의 $\cl(A_i)$만을 만나며, $(\cl(A_i))_{i\in I}$도 locally finite이다. 이는 닫힌집합들의 locally finite family이므로 그 합집합 $\bigcup_i\cl(A_i)$는 닫힌집합이다. ([§집합의 내부, 폐포, 경계, ⁋명제 4](/ko/math/topology/other_concepts#prop4){: data-lid="8ddoq" })
:::

이제 paracompact Hausdorff space가 regular임을 먼저 보인다. 논증의 골격은 다음과 같다. 점과 닫힌집합을 분리하려 할 때, Hausdorff성으로부터 닫힌집합의 각 점에 대하여 closure가 문제의 점을 포함하지 않는 열린근방을 얻고, 이들과 닫힌집합의 여집합으로 이루어진 열린 덮개를 paracompactness로 국소유한하게 세분한 뒤 [보조정리 5](#lem5){: data-lid="e932f" }로 closure를 통제한다.

::: 명제 6
임의의 paracompact Hausdorff space는 regular space이다. ([§하우스도르프 공간, ⁋정의 3](/ko/math/topology/Hausdorff_spaces#def3){: data-lid="pmsb1" })
:::
::: 증명
$X$가 paracompact Hausdorff space라 하고, 점 $a\in X$와 이를 포함하지 않는 닫힌집합 $B\subseteq X$가 주어졌다 하자. 각 $b\in B$에 대하여 $a\neq b$이므로 $X$의 Hausdorff성에 의해 서로소인 열린집합 $P_b\ni a$와 $U_b\ni b$가 존재한다. $U_b\subseteq X\setminus P_b$이고 $X\setminus P_b$는 닫힌집합이므로 $\cl(U_b)\subseteq X\setminus P_b$이며, 특히 $a\notin\cl(U_b)$이다.

Family $(U_b)_{b\in B}$에 열린집합 $X\setminus B$를 더하면 $X$의 open covering을 이룬다. $X$가 paracompact이므로 이 덮개의 locally finite open refinement $\mathcal{C}$를 택한다. $\mathcal{C}$의 원소 가운데 $B$와 만나는 것들을 모아 $\mathcal{D}=\{C\in\mathcal{C}\mid C\cap B\neq\emptyset\}$이라 두자. $\mathcal{D}$의 각 원소 $C$는 세분의 성질에 의해 $X\setminus B$나 어떤 $U_b$에 포함되는데, $C$가 $B$와 만나므로 $X\setminus B$에는 포함될 수 없고 따라서 어떤 $U_b$에 포함되어 $a\notin\cl(C)$이다. 또한 $B$의 각 점은 자신을 품는 $\mathcal{C}$의 원소에 속하고 그 원소는 $B$와 만나므로 $\mathcal{D}$에 든다. 즉 $\mathcal{D}$는 $B$를 덮는다.

$V=\bigcup\mathcal{D}$라 두면 $V$는 $B$를 포함하는 열린집합이다. $\mathcal{D}$는 locally finite family $\mathcal{C}$의 부분족이므로 locally finite이고, [보조정리 5](#lem5){: data-lid="58u70" }에 의하여 $\cl(V)=\bigcup_{C\in\mathcal{D}}\cl(C)$이다. 각 $\cl(C)$가 $a$를 포함하지 않으므로 $a\notin\cl(V)$이다. 그럼 $W=X\setminus\cl(V)$은 $a$를 품는 열린집합이며 $V\supseteq B$와 서로소이다. 따라서 $a$와 $B$는 근방으로 분리가능하고 $X$는 regular이다.
:::

같은 논증을 점 $a$ 대신 닫힌집합 $A$에 대해 펼치면 정규성을 얻는다. 이때 Hausdorff성 대신 방금 증명한 regularity를 사용하여 $B$의 각 점을 감싸는 열린집합의 closure가 $A$를 피하도록 만든다.

::: 정리 7
임의의 paracompact Hausdorff space는 normal space이다. ([§하우스도르프 공간, ⁋정의 3](/ko/math/topology/Hausdorff_spaces#def3){: data-lid="03po8" })
:::
::: 증명
$X$가 paracompact Hausdorff space라 하고 서로소인 두 닫힌집합 $A,B\subseteq X$가 주어졌다 하자. $X$는 [명제 6](#prop6){: data-lid="jp0bg" }에 의하여 regular이다. 각 $b\in B$에 대하여 $b\notin A$이므로 regularity를 점 $b$와 닫힌집합 $A$에 적용하면 서로소인 열린집합 $U_b\ni b$와 $Q_b\supseteq A$를 얻는다. $U_b\subseteq X\setminus Q_b$이고 $X\setminus Q_b$가 닫힌집합이므로 $\cl(U_b)\subseteq X\setminus Q_b\subseteq X\setminus A$이며, 곧 $\cl(U_b)\cap A=\emptyset$이다.

Family $(U_b)_{b\in B}$에 열린집합 $X\setminus B$를 더한 open covering의 locally finite open refinement $\mathcal{C}$를 paracompactness로 택하고, $\mathcal{D}=\{C\in\mathcal{C}\mid C\cap B\neq\emptyset\}$이라 두자. [명제 6](#prop6){: data-lid="5em6x" }의 증명에서와 같이 $\mathcal{D}$의 각 원소는 어떤 $U_b$에 포함되어 $\cl(C)\cap A=\emptyset$이고, $\mathcal{D}$는 $B$를 덮는다.

$V=\bigcup\mathcal{D}$는 $B$를 포함하는 열린집합이며, $\mathcal{D}$가 locally finite이므로 [보조정리 5](#lem5){: data-lid="qe6og" }에 의하여 $\cl(V)=\bigcup_{C\in\mathcal{D}}\cl(C)$이고 이는 $A$와 서로소이다. 따라서 $W=X\setminus\cl(V)$은 $A$를 품는 열린집합으로 $V\supseteq B$와 서로소이다. 그럼 $V$와 $W$가 각각 $B$와 $A$를 담는 서로소인 열린집합이므로 $X$는 normal이다.
:::

[정리 7](#thm7){: data-lid="jeqiu" }은 compact Hausdorff space가 normal이라는 사실의 진정한 일반화이다. 실제로 [명제 3](#prop3){: data-lid="jlj3w" }에 의하여 compact space는 paracompact이므로, compact Hausdorff space가 normal이라는 결과는 [정리 7](#thm7){: data-lid="c7mdl" }의 특수한 경우로 다시 얻어진다. 정규성이 확보되었으므로 우리는 이제 서로소인 두 닫힌집합을 가르는 연속함수를 언제나 얻을 수 있으며, 이것이 다음 절의 partition of unity 구성을 가능하게 한다.

Paracompact 공간의 가장 풍부한 공급원 가운데 하나는 metric space이다. 모든 metric space가 normal임은 이미 알고 있으나 ([§Urysohn 보조정리와 Tietze 확장정리, ⁋명제 4](/ko/math/topology/urysohn_and_tietze#prop4){: data-lid="14swt" }), 사실 이들은 언제나 paracompact이기도 하다. 이는 A. H. Stone의 정리로 알려져 있다.

::: 정리 8 (Stone)
임의의 metric space는 paracompact이다.
:::
::: 증명
다음은 M. E. Rudin의 증명이다. Metric $d$를 가진 공간 $X$와 open covering $(U_\alpha)_{\alpha\in J}$가 주어졌다 하고, 점 $c$를 중심으로 하고 반경이 $r$인 열린 공을 $B(c,r)$로 적자. 우선 선택공리를 사용하여 index set $J$에 well-ordering을 준다. 이제 정수 $n\geq 1$에 대한 귀납법으로, 각 $\alpha\in J$에 대하여 열린집합 $V_{n,\alpha}$를 다음 세 조건을 만족하는 모든 점 $c$에 대한 $B(c,2^{-n})$들의 합집합으로 정의한다.

1. $\alpha$는 $c\in U_\alpha$를 만족하는 가장 작은 index이다.
2. 임의의 $j<n$과 $\beta\in J$에 대하여 $c\notin V_{j,\beta}$이다.
3. $B(c,3\cdot 2^{-n})\subseteq U_\alpha$이다.

셋째 조건에 의하여 $V_{n,\alpha}\subseteq U_\alpha$이다. 또 임의의 $x\in X$에 대하여 $x\in U_\alpha$인 가장 작은 $\alpha$와 $B(x,3\cdot 2^{-n})\subseteq U_\alpha$인 $n$을 택하면, $x$는 어떤 $j<n$에 대한 $V_{j,\beta}$에 속하거나, 그렇지 않으면 세 조건을 모두 만족하여 $V_{n,\alpha}$에 속한다. 따라서 $(V_{n,\alpha})$는 $(U_\alpha)$의 open refinement이다.

이제 $(V_{n,\alpha})$가 locally finite임을 보이자. 점 $x\in X$가 주어졌다 하고, $x\in V_{n,\alpha}$인 $n,\alpha$와 $B(x,2^{-j})\subseteq V_{n,\alpha}$인 정수 $j\geq 1$을 택하자. 우리는 $x$의 근방 $W=B(x,2^{-n-j})$가 $i\geq n+j$인 $V_{i,\beta}$와는 만나지 않고, 각각의 $i<n+j$마다 많아야 하나의 $V_{i,\beta}$와 만난다는 것을 보인다.

$i\geq n+j$라 하자. $i>n$이므로 $V_{i,\beta}$를 이루는 공의 중심 $c$는 둘째 조건에 의하여 $V_{n,\alpha}$에 속하지 않고, 따라서 $d(x,c)\geq 2^{-j}$이다. 그런데 $n+j$와 $i$는 모두 $j+1$ 이상이므로 $2^{-n-j}+2^{-i}\leq 2^{-j}$이고, 따라서 $W$와 $B(c,2^{-i})$는 서로소이다.

$i<n+j$라 하고, $\beta<\gamma$에 대하여 $p\in V_{i,\beta}$와 $q\in V_{i,\gamma}$가 주어졌다 하자. 이들을 포함하는 공의 중심을 각각 $c,c'$이라 하면, 셋째 조건에 의하여 $B(c,3\cdot 2^{-i})\subseteq U_\beta$이고 첫째 조건에 의하여 $c'\notin U_\beta$이므로 $d(c,c')\geq 3\cdot 2^{-i}$이다. 따라서 $d(p,q)>2^{-i}$이다. 반면 $W$의 두 점 사이의 거리는 $2\cdot 2^{-n-j}\leq 2^{-i}$보다 작으므로, $W$는 $V_{i,\beta}$와 $V_{i,\gamma}$를 동시에 만날 수 없다. 이로부터 $(V_{n,\alpha})$는 locally finite이고, $X$는 paracompact이다.
:::

## 단위분할의 존재

이제 국소적 자료를 대역적으로 이어 붙이는 도구인 partition of unity를 정식화한다. 연속함수 $\phi:X\rightarrow[0,1]$의 *support<sub>지지</sub>*를 $\supp\phi=\cl(\{x\in X\mid\phi(x)\neq 0\})$으로 정의하며, 이는 $\phi$가 $0$이 아닌 값을 갖는 영역을 담는 가장 작은 닫힌집합이다.

::: 정의 9
위상공간 $X$ 위의 연속함수들의 family $(\phi_i)_{i\in I}$가 *partition of unity<sub>단위분할</sub>*이라는 것은 각 $\phi_i:X\rightarrow[0,1]$이 다음 두 조건을 만족하는 것이다.

1. Family $(\supp\phi_i)_{i\in I}$는 locally finite이다.
2. 임의의 $x\in X$에 대하여 $\sum_{i\in I}\phi_i(x)=1$이 성립한다.

나아가 $X$의 open covering $(U_i)_{i\in I}$가 주어졌을 때, 같은 index set으로 놓인 partition of unity $(\phi_i)_{i\in I}$가 모든 $i$에 대하여 $\supp\phi_i\subseteq U_i$를 만족하면 이를 *$(U_i)$에 종속된<sub>subordinate</sub>* partition of unity라 부른다.
:::

첫째 조건의 국소유한성은 둘째 조건의 합 $\sum_i\phi_i(x)$이 각 점의 어떤 근방에서 유한합으로 환원되어 실제로 의미를 가지도록 보장한다. 종속성 조건 $\supp\phi_i\subseteq U_i$은 각 $\phi_i$가 $U_i$ 바깥에서는 물론 $U_i$의 경계 부근에서까지 소멸함을 뜻하므로, $U_i$ 위에서만 정의된 국소적 자료에 $\phi_i$를 곱하면 그 곱을 $X$ 전체로 $0$을 채워 연속적으로 연장할 수 있게 된다. 이것이 partition of unity가 국소 구성을 대역화하는 원리이다.

존재 증명의 관건은 정규성만으로는 부족하고, 덮개를 두 번 <em-ko>수축</em-ko>시켜 닫힌집합이 여전히 전체를 덮게 만드는 데에 있다. 이를 위한 보조정리를 먼저 마련한다. Family $(U_i)_{i\in I}$가 *point-finite<sub>점별유한</sub>*라는 것은 각 점 $x\in X$가 유한 개의 $U_i$에만 속하는 것을 말하며, locally finite family는 언제나 point-finite이다.

::: 보조정리 10 (Shrinking lemma)
Normal space $X$의 point-finite open covering $(U_\alpha)_{\alpha\in J}$가 주어졌다 하자. 그럼 open covering $(V_\alpha)_{\alpha\in J}$가 존재하여 모든 $\alpha$에 대하여 $\cl(V_\alpha)\subseteq U_\alpha$가 성립한다.
:::
::: 증명
선택공리를 사용하여 index set $J$에 well-ordering을 준다. 우리는 초한귀납법으로 각 $\alpha\in J$마다 열린집합 $V_\alpha$를 정의하되, 다음의 불변식이 모든 단계에서 유지되도록 한다.

$$(\ast_\alpha)\qquad \{V_\beta\mid\beta<\alpha\}\cup\{U_\beta\mid\beta\geq\alpha\}\ \text{가}\ X\ \text{를 덮는다.}$$

먼저 $(\ast_\alpha)$가 임의의 $\alpha$에서 성립함을 point-finiteness로부터 확인한다. $\beta<\alpha$인 각 $\beta$에 대해 이미 $V_\beta$가 $\cl(V_\beta)\subseteq U_\beta$를 만족하고 $\{V_\delta\mid\delta\leq\beta\}\cup\{U_\delta\mid\delta>\beta\}$가 $X$를 덮도록 정의되었다고 하자. 점 $x\in X$가 주어지면 $x$는 유한 개의 $U_\gamma$에만 속한다. 만일 이들 가운데 $\gamma\geq\alpha$인 것이 있으면 $x$는 $U_\gamma$로 덮인다. 그렇지 않다면 $x\in U_\gamma$인 모든 $\gamma$는 $\alpha$보다 작으며, 이러한 $\gamma$ 가운데 가장 큰 것을 $\gamma_0$이라 하자. $\gamma_0<\alpha$이므로 귀납 가정에 의하여 $x$는 $\{V_\beta\mid\beta\leq\gamma_0\}\cup\{U_\beta\mid\beta>\gamma_0\}$ 가운데 하나로 덮이는데, $\gamma_0$의 최대성에 의해 $\beta>\gamma_0$이면 $x\notin U_\beta$이므로 $x$는 어떤 $V_\beta$($\beta\leq\gamma_0<\alpha$)로 덮인다. 어느 경우든 $x$는 $(\ast_\alpha)$의 family로 덮이므로 $(\ast_\alpha)$가 성립한다.

이제 $\beta<\alpha$에 대해 $V_\beta$가 정의되었다 할 때 $V_\alpha$를 정의한다. 집합

$$C_\alpha=X\setminus\Bigl(\bigcup_{\beta<\alpha}V_\beta\cup\bigcup_{\beta>\alpha}U_\beta\Bigr)$$

은 닫힌집합이다. $(\ast_\alpha)$에 의하여 이 합집합의 밖에 있는 점, 곧 $C_\alpha$의 점은 어떤 $V_\beta$($\beta<\alpha$)나 $U_\beta$($\beta>\alpha$)에도 속하지 않으므로 반드시 $U_\alpha$에 속한다. 즉 $C_\alpha\subseteq U_\alpha$이다. $X$가 normal이므로 닫힌집합 $C_\alpha$와 이를 포함하는 열린집합 $U_\alpha$에 대하여 열린집합 $V_\alpha$가 존재하여 $C_\alpha\subseteq V_\alpha\subseteq\cl(V_\alpha)\subseteq U_\alpha$이도록 할 수 있다. ([§Urysohn 보조정리와 Tietze 확장정리, ⁋보조정리 1](/ko/math/topology/urysohn_and_tietze#lem1){: data-lid="j2049" }) 그럼 $C_\alpha\subseteq V_\alpha$이므로 $\{V_\beta\mid\beta\leq\alpha\}\cup\{U_\beta\mid\beta>\alpha\}$이 $X$를 덮고, 따라서 귀납 가정이 $\alpha$에서도 성립한다.

끝으로 이렇게 얻은 $(V_\alpha)_{\alpha\in J}$이 $X$를 덮음을 본다. 점 $x$가 속하는 $U_\gamma$는 유한 개뿐이므로 그 지표 가운데 가장 큰 것을 $\gamma_0$이라 하면, $\gamma_0$ 단계를 마친 뒤 성립하는 덮개성과 $\gamma_0$의 최대성에 의해 앞에서와 같이 $x$는 어떤 $V_\beta$($\beta\leq\gamma_0$)로 덮인다. 따라서 $(V_\alpha)_{\alpha\in J}$는 $X$의 open covering이며 각 $\alpha$에 대해 $\cl(V_\alpha)\subseteq U_\alpha$를 만족한다.
:::

Point-finiteness가 초한귀납의 극한 단계와 최종 단계에서 덮개성을 유지하는 데에 결정적으로 쓰였음에 유의한다. Well-ordering만으로는 무한히 많은 $U_\beta$를 한꺼번에 $V_\beta$로 갈아치울 때 어떤 점이 덮이지 않을 위험이 있으나, 각 점이 유한 개의 조각에만 속한다는 사실이 그 점이 덮이는 단계를 유한한 곳에서 붙들어 준다. 이제 주요 정리를 증명할 준비가 되었다.

::: 정리 11
Paracompact Hausdorff space $X$의 임의의 open covering $(U_\alpha)_{\alpha\in J}$에 대하여, $(U_\alpha)$에 종속된 partition of unity가 존재한다.
:::
::: 증명
증명은 네 단계로 이루어진다. 먼저 덮개를 같은 첨수로 놓인 국소유한 세분으로 바꾸고, 이를 두 번 수축시켜 닫힌 덮개를 얻은 뒤, Urysohn 보조정리로 각 조각의 bump function을 만들고, 마지막으로 이들을 정규화한다.

**(1) 정밀 국소유한 세분.** $X$가 paracompact이므로 $(U_\alpha)$의 locally finite open refinement $(W_\beta)_{\beta\in K}$이 존재한다. 세분의 정의에 의해 각 $\beta$마다 $W_\beta\subseteq U_{\alpha(\beta)}$인 $\alpha(\beta)\in J$를 하나 고른다. 이제 각 $\alpha\in J$에 대하여

$$V_\alpha=\bigcup\{W_\beta\mid\alpha(\beta)=\alpha\}$$

이라 두자 (해당하는 $\beta$가 없으면 $V_\alpha=\emptyset$). 그럼 $V_\alpha$는 열린집합이고 $V_\alpha\subseteq U_\alpha$이며, $W_\beta$들이 $X$를 덮으므로 $(V_\alpha)_{\alpha\in J}$도 $X$를 덮는다. 또한 점 $x$의 근방이 유한 개의 $W_\beta$만을 만나면 유한 개의 $V_\alpha$만을 만나므로 ($V_\alpha$와 만나는 근방은 $\alpha(\beta)=\alpha$인 어떤 $W_\beta$와도 만나기 때문이다) $(V_\alpha)_{\alpha\in J}$는 locally finite이다. 이로써 $V_\alpha\subseteq U_\alpha$를 만족하는 국소유한 open covering을 같은 index set $J$ 위에서 얻었다.

**(2) 두 번의 수축.** $X$는 [정리 7](#thm7){: data-lid="662w5" }에 의하여 normal이고, locally finite인 $(V_\alpha)$는 point-finite이다. [보조정리 10](#lem10){: data-lid="0i8as" }을 $(V_\alpha)$에 적용하여 open covering $(P_\alpha)_{\alpha\in J}$을 얻는데, 모든 $\alpha$에 대해 $\cl(P_\alpha)\subseteq V_\alpha$이다. $P_\alpha\subseteq V_\alpha$이므로 $(P_\alpha)$도 point-finite이며, 여기에 [보조정리 10](#lem10){: data-lid="la1kz" }을 다시 적용하여 open covering $(Q_\alpha)_{\alpha\in J}$을 얻는다. 모든 $\alpha$에 대해 $\cl(Q_\alpha)\subseteq P_\alpha$이다. 정리하면 두 덮개 $(P_\alpha)$와 $(Q_\alpha)$가 모두 $X$를 덮으면서

$$\cl(Q_\alpha)\subseteq P_\alpha\subseteq\cl(P_\alpha)\subseteq V_\alpha\subseteq U_\alpha$$

를 만족한다.

**(3) Bump function.** 각 $\alpha$에 대하여 $\cl(Q_\alpha)$와 $X\setminus P_\alpha$는 서로소인 두 닫힌집합이다. $X$가 normal이므로 Urysohn 보조정리에 의하여 연속함수 $\psi_\alpha:X\rightarrow[0,1]$이 존재하여 $\cl(Q_\alpha)$에서 $1$의 값을, $X\setminus P_\alpha$에서 $0$의 값을 갖는다. ([§Urysohn 보조정리와 Tietze 확장정리, ⁋정리 2](/ko/math/topology/urysohn_and_tietze#thm2){: data-lid="gsrmy" }) 그럼 $\{x\mid\psi_\alpha(x)\neq 0\}\subseteq P_\alpha$이므로

$$\supp\psi_\alpha=\cl(\{x\mid\psi_\alpha(x)\neq 0\})\subseteq\cl(P_\alpha)\subseteq V_\alpha\subseteq U_\alpha$$

이다. 특히 $(\supp\psi_\alpha)_{\alpha\in J}$는 $\supp\psi_\alpha\subseteq V_\alpha$이고 $(V_\alpha)$가 locally finite이므로 locally finite이다.

**(4) 정규화.** Family $(\psi_\alpha)$가 locally finite인 support를 가지므로, 각 점 $x$는 유한 개의 $\psi_\alpha$만이 $0$이 아닌 근방을 가진다. 그 근방 위에서 합 $\psi=\sum_{\alpha\in J}\psi_\alpha$은 유한합이고, 연속함수의 유한합은 연속이므로 $\psi$는 그 근방에서 연속이다. 연속성은 국소적 성질이므로 $\psi:X\rightarrow\mathbb{R}$은 연속함수이다. 또한 $(Q_\alpha)$가 $X$를 덮으므로 임의의 $x$는 어떤 $Q_\alpha$에 속하고, 그럼 $x\in\cl(Q_\alpha)$에서 $\psi_\alpha(x)=1$이므로 $\psi(x)\geq 1>0$이다. 따라서

$$\phi_\alpha=\frac{\psi_\alpha}{\psi}$$

로 정의하면 각 $\phi_\alpha:X\rightarrow[0,1]$은 연속함수이다 ($\psi$가 어디에서도 $0$이 아니기 때문이다). $\psi>0$이므로 $\{x\mid\phi_\alpha(x)\neq 0\}=\{x\mid\psi_\alpha(x)\neq 0\}$이고, 따라서 $\supp\phi_\alpha=\supp\psi_\alpha\subseteq U_\alpha$이며 $(\supp\phi_\alpha)$는 locally finite이다. 끝으로 각 $x$에서

$$\sum_{\alpha\in J}\phi_\alpha(x)=\frac{1}{\psi(x)}\sum_{\alpha\in J}\psi_\alpha(x)=\frac{\psi(x)}{\psi(x)}=1$$

이다. 그러므로 $(\phi_\alpha)_{\alpha\in J}$은 $(U_\alpha)$에 종속된 partition of unity이다.
:::

가령 $X=[0,6]$이고 open covering이 세 구간 $U_1,U_2,U_3$으로 이루어진 경우 $\psi_\alpha$와 $\phi_\alpha$를 그리면

{% diagram Math/Topology/Paracompact_Spaces-1.svg width="22.63em" alt="bump function ψ_α와 partition of unity φ_α" %}

과 같다.

::: 참고 12
[정리 11](#thm11){: data-lid="xr18y" }의 역도 성립한다. 임의의 open covering $(U_i)_{i\in I}$에 대하여 이에 종속된 partition of unity $(\phi_i)_{i\in I}$이 존재하는 공간 $X$가 주어졌다 하자. 그럼 열린집합 $G_i=\{x\mid\phi_i(x)>0\}$은 $G_i\subseteq\supp\phi_i\subseteq U_i$를 만족하여 $(U_i)$의 open refinement를 이루고, $(\supp\phi_i)$가 locally finite이므로 $(G_i)$도 locally finite이며, $\sum_i\phi_i(x)=1$로부터 각 $x$에서 $\phi_i(x)>0$인 $i$가 존재하여 $(G_i)$가 $X$를 덮는다. 따라서 $X$는 paracompact이다. 곧 Hausdorff space $X$에 대하여, $X$가 paracompact인 것과 $X$의 임의의 open covering에 종속된 partition of unity가 존재하는 것이 동치이다.
:::

## 국소 구성의 대역화

Partition of unity가 마련되면 국소적으로 정의된 자료를 대역적 대상으로 묶는 표준적인 절차가 열린다. 이 절에서는 그 원리를 연속함수의 경우로 예시한다.

::: 예시 13
Paracompact Hausdorff space $X$의 open covering $(U_\alpha)_{\alpha\in J}$이 주어지고, 각 $U_\alpha$ 위에서만 정의된 연속함수 $f_\alpha:U_\alpha\rightarrow\mathbb{R}$이 주어졌다 하자. [정리 11](#thm11){: data-lid="cfonq" }에 의하여 $(U_\alpha)$에 종속된 partition of unity $(\phi_\alpha)_{\alpha\in J}$을 택한다. 각 $\alpha$에 대하여 곱 $\phi_\alpha f_\alpha$은 $U_\alpha$ 위에서 연속이며, $\supp\phi_\alpha\subseteq U_\alpha$이 $X$의 닫힌집합이므로 이 곱을 $U_\alpha$ 바깥에서 $0$으로 두어 $X$ 전체에서 연속인 함수로 연장할 수 있다. 이 연장을 다시 $\phi_\alpha f_\alpha$로 적으면, family $(\supp\phi_\alpha)$가 locally finite이므로

$$f=\sum_{\alpha\in J}\phi_\alpha f_\alpha$$

은 각 점의 근방에서 유한합으로 환원되어 $X$ 전체에서 정의된 연속함수를 이룬다. 여기에서 $f$는 국소적 자료 $(f_\alpha)$를 partition of unity의 무게로 평균 낸 대역적 함수이다. 반대로 $X$ 위의 임의의 연속함수 $g$가 주어지면 $g=\sum_\alpha\phi_\alpha g$이 성립하여, $g$가 $U_\alpha$ 위의 조각 $\phi_\alpha g$들로 분해된다.
:::

이 구성이 가장 본질적으로 쓰이는 무대가 topological manifold이다. 우리는 이 절에서 topological manifold를 정의하고, 그것이 언제나 앞 절의 partition of unity를 허락하는 공간임을 확인한다. Topological manifold의 model은 우리가 잘 아는 Euclidean space $\mathbb{R}^m$이며, topological manifold란 국소적으로 이 model을 닮은 공간이다.

## 위상다양체

::: 정의 14
위상공간 $M$이 *locally Euclidean of dimension $m$<sub>$m$차원 국소 유클리드</sub>*이라는 것은 임의의 $x\in M$마다 $x$의 열린근방 $U$가 존재하여 $U$가 $\mathbb{R}^m$의 열린집합과 homeomorphic한 것이다.
:::

Locally Euclidean 조건은 topological manifold의 국소적 본질이지만 그것만으로는 지나치게 약하여, 여기에 두 가지 대역적 조건을 더한다.

::: 정의 15
Second countable이고 Hausdorff이며 locally Euclidean of dimension $m$인 공간을 *topological manifold of dimension $m$<sub>$m$차원 위상다양체</sub>*이라 부른다.
:::

Hausdorff와 second countability를 요구하는 까닭은 다음 정리에서 드러난다. 이 정리는 locally Euclidean 공간에서 second countability가 사실상 paracompactness와 같은 조건임을 말해 주며, 이로써 topological manifold가 앞 절에서 마련한 partition of unity의 무대에 정확히 놓임을 확인해 준다.

::: 정리 16
Hausdorff이고 locally Euclidean인 위상공간 $M$에 대하여, $M$이 second countable인 것은 $M$이 paracompact이고 가산 개의 connected component를 갖는 것과 동치이다. ([§연결공간, ⁋정의 7](/ko/math/topology/connected_spaces#def7){: data-lid="do7nz" })
:::
::: 증명
$M$의 각 점은 $\mathbb{R}^m$의 열린집합과 homeomorphic한 열린근방을 가지므로 compact neighborhood를 가지고, 따라서 $M$은 LCH space이다. 또 $\mathbb{R}^m$의 열린 공은 connected이므로 $M$은 locally connected이다.

우선 $M$이 second countable이라 하자. 그럼 [예시 4](#ex4){: data-lid="32pol" } 다음에서 본 것과 같이 $M$은 paracompact이다. 한편 [§연결공간, ⁋명제 10](/ko/math/topology/connected_spaces#prop10){: data-lid="a2zus" }에 의하여 $M$의 component들은 열린집합이므로 $M$의 open covering을 이룬다. [§옹골성과 필터의 수렴, ⁋명제 12](/ko/math/topology/filter_convergence#prop12){: data-lid="iwk9w" }에 의하여 이 가운데 가산 개만으로 $M$을 덮을 수 있는데, component들은 공집합이 아니고 서로소이므로 이는 $M$의 모든 component이다.

거꾸로 $M$이 paracompact이고 component가 가산 개라 하자. 각 점 $x\in M$에 대하여 $\mathbb{R}^m$의 열린집합과 homeomorphic한 $x$의 열린근방 $U$를 택하면, [§국소 옹골공간과 일점 옹골화, ⁋명제 2](/ko/math/topology/locally_compact_spaces#prop2){: data-lid="i0yx3" }에 의하여 $\cl(W)$가 compact이고 $U$에 포함되는 $x$의 열린근방 $W$가 존재한다. 이러한 $W$들로 이루어진 open covering의 locally finite open refinement를 $\mathcal{W}$라 하고, $\mathcal{W}$에서 공집합을 제외하자. $\mathcal{W}$의 각 원소는 $\mathbb{R}^m$의 열린집합과 homeomorphic하므로 second countable이고, 그 closure는 compact이다.

$\mathcal{W}$의 각 원소 $V$는 $\mathcal{W}$의 유한히 많은 원소와만 만난다. $\cl(V)$의 각 점은 $\mathcal{W}$의 유한히 많은 원소와만 만나는 열린근방을 가지고, $\cl(V)$가 compact이므로 이러한 열린근방 유한 개가 $\cl(V)$를 덮기 때문이다. 이제 $M$의 component $C$를 고정하고 $C$와 만나는 $V_0\in\mathcal{W}$를 택하자. $\mathcal{W}_0=\{V_0\}$이라 하고, $\mathcal{W}_n$의 어떤 원소와 만나는 $\mathcal{W}$의 원소들의 모임을 $\mathcal{W}_{n+1}$이라 하면, 귀납적으로 각 $\mathcal{W}_n$은 유한집합이고 따라서 $\mathcal{W}'=\bigcup_{n\geq 0}\mathcal{W}_n$은 가산집합이다. $\mathcal{W}'$에 속하지 않는 $\mathcal{W}$의 원소는 $\mathcal{W}'$의 어떤 원소와도 만나지 않으므로, $\bigcup\mathcal{W}'$과 $\bigcup(\mathcal{W}\setminus\mathcal{W}')$은 서로소인 열린집합이고 이들의 합집합은 $M$이다. $C$는 connected이고 $\bigcup\mathcal{W}'$과 만나므로 $C\subseteq\bigcup\mathcal{W}'$이다.

곧 $M$의 각 component는 $\mathcal{W}$의 가산 개의 원소로 덮인다. Component가 가산 개이므로 $M$은 second countable인 열린집합 가산 개로 덮이고, 이들 각각의 countable base를 모두 모은 것은 $M$의 countable base이다. 따라서 $M$은 second countable이다.
:::

이 정리의 직접적인 귀결로 임의의 topological manifold $M$은 paracompact Hausdorff space이며, 따라서 [정리 11](#thm11){: data-lid="fmw1e" }에 의하여 $M$의 임의의 좌표 덮개에 종속된 partition of unity가 존재한다. 이 사실 덕분에 각 좌표조각에서 Euclidean space의 언어로 정의한 대상을 다양체 전체로 이어 붙이는 일이 가능해지며, 이것이 partition of unity가 다양체론과 다발 이론에서 필수적인 도구로 쓰이는 이유이다.

---

**참고문헌**

**[Mun]** J. R. Munkres, *Topology*, 2nd ed., Prentice Hall, 2000.

**[Wil]** S. Willard, *General Topology*, Addison-Wesley, 1970.

**[Lee]** J. M. Lee, *Introduction to Topological Manifolds*, 2nd ed., Springer, 2011.

