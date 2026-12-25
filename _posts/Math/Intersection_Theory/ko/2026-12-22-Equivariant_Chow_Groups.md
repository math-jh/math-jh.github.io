---
title: "Equivariant Chow group"
description: "Linear algebraic group의 action을 갖는 scheme에 대하여, classifying space의 유한차원 approximation을 이용한 Edidin–Graham의 equivariant Chow group을 정의하고 approximation의 선택에 의존하지 않음을 증명한다. Torus의 경우를 계산하고 equivariant Chern class의 부호 규약을 정한다."
excerpt: "Edidin–Graham의 구성, torus의 equivariant Chow group, equivariant Chern class"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/equivariant_chow_groups
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 32

published: false
---

Topological group $G$가 작용하는 공간 $X$의 equivariant cohomology는 $EG\times X$를 $G$로 나눈 공간의 cohomology였다. ([\[토릭 기하학\] §동변 코호몰로지, ⁋정의 1](/ko/math/toric_geometry/equivariant_cohomology#def1){: data-lid="dk4i8" }) 같은 정의를 Chow group에 대하여 쓰려면 $EG$가 무한차원이라는 문제가 있다. 그러나 $A_i$를 정의하는 데에는 $i$차원과 $(i+1)$차원의 subvariety만 쓰이므로, $EG$를 codimension이 충분히 큰 closed subset만을 뺀 representation으로 바꾸어도 된다. 이는 $BG$에 대하여 Totaro가, 일반적인 $X$에 대하여 Edidin과 Graham이 사용한 방법이다. 이번 글에서는 이를 통해 equivariant Chow group을 정의하고, torus의 경우를 계산한다. 

이 글에서 $G$는 $g$차원 linear algebraic group이고, action은 모두 left action이다. Scheme에 $G$의 action이 주어진 것을 $G$-scheme이라 부르자. $G$-torsor의 정의는 [\[스킴\] §군 스킴, ⁋정의 12](/ko/math/scheme_theory/group_schemes#def12){: data-lid="1abs4" }를 따른다. $G$가 smooth이므로 $G$-torsor $P\rightarrow B$는 relative dimension $g$의 smooth morphism이다. 

## Approximation과 quotient

::: 정의 1
$G$의 *approximation*은 $l$차원 representation $V$와 $G$-invariant open subset $U\subseteq V$의 순서쌍 $(V,U)$로, scheme $U/G$로의 $G$-torsor $U\rightarrow U/G$가 존재하는 것이다. $V\setminus U$의 $V$에서의 codimension을 $(V,U)$의 codimension이라 부른다. 
:::

$U=V$이면 codimension은 $\infty$로 둔다. 

::: 보조정리 2
임의의 정수 $c$에 대하여 codimension이 $c$보다 큰 $G$의 approximation이 존재한다. 
:::
::: 증명
[\[대수다양체\] §대수적 군, ⁋정리 16](/ko/math/algebraic_varieties/algebraic_groups#thm16){: data-lid="t5er9" }에 의하여 $G$를 $\GL(n;\mathbb{K})$의 closed subgroup으로 볼 수 있다. $N\geq n$에 대하여 $V$를 $n\times N$ matrix들의 공간이라 하고, $\GL(n;\mathbb{K})$가 왼쪽에서 곱하는 것으로 작용한다고 하자. $U\subseteq V$를 rank가 $n$인 matrix들의 open subset이라 하면 $V\setminus U$의 codimension은 $N-n+1$이다. 

$n$개의 column을 고르면 해당하는 $n\times n$ minor가 $0$이 아닌 open subset $U_I\subseteq U$는 $\GL(n;\mathbb{K})\times W_I$와 isomorphic하고, 여기서 $W_I$는 고른 column들이 identity matrix를 이루는 matrix들의 affine space이다. 따라서 $U\rightarrow U/\GL(n;\mathbb{K})$는 $W_I$들을 붙여 얻은 scheme 위의 $\GL(n;\mathbb{K})$-torsor이고, 이 scheme은 $\mathbb{K}^N$의 rank $n$ quotient들의 Grassmannian이다. 

$G$에 대해서는 $U_I$ 위에서 quotient가 $(G\backslash\GL(n;\mathbb{K}))\times W_I$이다. $B=G\backslash\GL(n;\mathbb{K})$는 [\[대수다양체\] §대수적 군, ⁋정리 24](/ko/math/algebraic_varieties/algebraic_groups#thm24){: data-lid="uwpqm" }의 homogeneous space이다. 이 정리의 구성에서 $\GL(n;\mathbb{K})\rightarrow B$는 separable이고 $\GL(n;\mathbb{K})$가 양변에 transitive하게 작용하므로, 이는 임의의 표수에서 smooth이고 scheme으로서의 fiber는 $G$의 coset이다. 따라서 $(h,x)\mapsto(hx,x)$로 주어지는 $G\times\GL(n;\mathbb{K})\rightarrow\GL(n;\mathbb{K})\times_B\GL(n;\mathbb{K})$는 $\GL(n;\mathbb{K})$ 위에서 smooth인 두 scheme 사이의 morphism으로서 각 fiber에서 isomorphism이므로 isomorphism이고, $\GL(n;\mathbb{K})$는 $B$ 위의 $G$-torsor이다. $U_I\cap U_J$ 위에서 이들은 $\GL(n;\mathbb{K})$의 right multiplication으로 붙으므로 $U/G$는 scheme이다. 
:::

$X$를 $G$-scheme이라 하고 $X\times U$ 위에 $g\cdot(x,u)=(gx,gu)$로 $G$가 작용한다고 하자. 이 action은 free이지만, 그 quotient가 scheme으로 존재하는지는 $X$와 $G$에 의존한다. 모든 $G$-torsor가 base의 Zariski open cover 위에서 trivial이 되는 group을 *special*이라 부른다. $\GL(n;\mathbb{K})$와 torus는 special이다. 

::: 명제 3
$(V,U)$를 $G$의 approximation이라 하고, $G$-scheme $X$가 다음 가운데 하나를 만족한다 하자. 

1. $G$는 special이다. 
2. $G$의 어떤 representation $W$에 대하여 $X$는 $\mathbb{P}(W)$의 $G$-invariant locally closed subscheme이다. 

그럼 $G$-torsor $X\times U\rightarrow X_G$가 존재하는 scheme $X_G=(X\times U)/G$가 존재한다. 
:::
::: 증명
1. $U/G$의 open subset $B$ 위에서 $U\vert_B\cong G\times B$라 하자. $(x,g,b)\mapsto(g,(g^{-1}x,b))$는 $X\times G\times B$에서 $G\times(X\times B)$로의 $G$-equivariant isomorphism이고, 여기서 $G$는 우변의 첫째 factor에만 작용한다. 따라서 $B$ 위에서 quotient는 $X\times B$이다. 이러한 $B$들이 $U/G$를 덮으므로 이들을 붙이면 $X_G$를 얻는다. 
2. $W\times U$는 $U$ 위의 $G$-equivariant vector bundle이다. $U\rightarrow U/G$가 torsor이므로 equivariant 구조는 descent datum과 같고, [\[스킴\] §충실평탄하강, ⁋정리 11](/ko/math/scheme_theory/faithfully_flat_descent#thm11){: data-lid="c4nvt" }과 [\[스킴\] §충실평탄하강, ⁋명제 7](/ko/math/scheme_theory/faithfully_flat_descent#prop7){: data-lid="8x0yh" }에 의하여 이는 $U/G$ 위의 vector bundle $W_G$의 pullback이다. $\mathbb{P}(W)\times U$는 $U\rightarrow U/G$를 따른 $\mathbb{P}(W_G)$의 base change이므로 $\mathbb{P}(W)\times U\rightarrow\mathbb{P}(W_G)$는 $G$-torsor이다. $G$-invariant closed subscheme의 ideal sheaf도 같은 이유로 $\mathbb{P}(W_G)$의 ideal sheaf로 내려가고, open subset은 그 여집합을 보면 된다. 따라서 $X\times U$는 $\mathbb{P}(W_G)$의 locally closed subscheme $X_G$의 preimage이다. 
:::

둘째 조건은 $X$가 quasi-projective이고 action이 어떤 ample line bundle 위로 linearize된다는 것과 같다. 두 조건 가운데 어느 것도 만족하지 않으면 $X_G$는 일반적으로 algebraic space로만 존재한다. ([\[스택\] §대수적 스택, ⁋정의 3](/ko/math/stacks/algebraic_stacks#def3){: data-lid="bxe3p" }) 이 과목에서는 scheme의 Chow group만을 정의하였으므로, 앞으로 $G$-scheme은 위의 두 조건 가운데 하나를 만족한다고 가정한다. $G$가 torus이면 이는 아무 제한도 아니다. 

$X$가 pure dimensional이면 $X_G$는 pure dimension $\dim X+l-g$이다. $X_G\rightarrow U/G$는 $X$를 fiber로 갖고, 이는 Borel construction의 $X_G\rightarrow BG$에 대응한다. 

## 정의와 선택 무관성

$X_G$의 차원은 $V$에 의존하므로, $X_G$ 위의 $k$차원 class에는 $k$ 대신 $i=k-(l-g)$를 index로 준다. 

::: 정의 4
$G$-scheme $X$와 정수 $i$에 대하여, codimension이 $\dim X-i$보다 큰 $G$의 approximation $(V,U)$를 택하고 

$$A_i^G(X)=A_{i+l-g}(X_G),\qquad X_G=(X\times U)/G$$

로 정의한다. 여기서 $l=\dim V$이다. 이를 $X$의 *equivariant Chow group*이라 부르고, $A_\ast^G(X)=\bigoplus_{i\in\mathbb{Z}}A_i^G(X)$로 적는다. 
:::

각각의 $i$마다 필요한 codimension이 다르므로, 하나의 $X_G$로 모든 $A_i^G(X)$를 동시에 계산할 수는 없다. 위의 정의가 의미를 가지려면 그 결과가 $(V,U)$에 의존하지 않아야 한다. 

::: 정리 5
$(V_1,U_1)$, $(V_2,U_2)$를 codimension이 $\dim X-i$보다 큰 approximation이라 하고 $l_1=\dim V_1$, $l_2=\dim V_2$라 하자. 다음의 diagram 

{% diagram Math/Intersection_Theory/Equivariant_Chow_Groups-1.svg width="24.71em" alt="두 approximation을 비교하는 double fibration" %}

에서 flat pullback 

$$A_{i+l_1-g}\bigl((X\times U_1)/G\bigr)\overset{q_1^\ast}{\rightarrow}A_{i+l_1+l_2-g}\bigl((X\times U_1\times U_2)/G\bigr)\overset{q_2^\ast}{\leftarrow}A_{i+l_2-g}\bigl((X\times U_2)/G\bigr)$$

은 모두 isomorphism이다. 이들이 정의하는 isomorphism $(q_2^\ast)^{-1}\circ q_1^\ast$는 세 approximation에 대하여 합성과 호환된다. 
:::
::: 증명
$X_1=(X\times U_1)/G$라 하자. $X\times U_1\times V_2$는 $X\times U_1$ 위의 $G$-equivariant vector bundle이므로 [명제 3](#prop3){: data-lid="xxozp" }의 증명에서와 같이 $X_1$ 위의 rank $l_2$ vector bundle $E=(X\times U_1\times V_2)/G$로 내려간다. $X_{12}=(X\times U_1\times U_2)/G$는 $E$의 open subset이고 그 여집합은 $(X\times U_1\times(V_2\setminus U_2))/G$이다. 이 여집합의 차원은 

$$\dim X+l_1+\dim(V_2\setminus U_2)-g<\dim X+l_1+(l_2-\dim X+i)-g=i+l_1+l_2-g$$

를 만족하므로, 여집합의 $A_{i+l_1+l_2-g}$는 $0$이다. 따라서 localization sequence에 의하여 $A_{i+l_1+l_2-g}(E)\rightarrow A_{i+l_1+l_2-g}(X_{12})$는 isomorphism이다. ([§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="an2kl" }) $A_{i+l_1-g}(X_1)\rightarrow A_{i+l_1+l_2-g}(E)$는 [§사영다발과 벡터다발의 Chow group, ⁋정리 6](/ko/math/intersection_theory/projective_bundles#thm6){: data-lid="9qddp" }에 의하여 isomorphism이고, 두 homomorphism의 합성이 $q_1^\ast$이다. $q_2^\ast$에 대해서도 두 approximation의 역할을 바꾸면 된다. 

세 approximation이 주어지면 같은 논증에 의하여 $(X\times U_1\times U_2\times U_3)/G$에서 세 $X_{ab}$로의 projection을 따른 pullback도 모두 isomorphism이다. $A_{i+l_a-g}(X_a)$들을 이 공통의 group 안에서 비교하면 호환성이 성립한다. 
:::

Codimension의 조건은 $q_1$이 vector bundle의 projection에서 빼낸 부분의 차원이 $i+l_1+l_2-g$보다 작다는 것에만 쓰였다. 이 과정은 $X$와 $U_1$에 대한 vector bundle의 homotopy invariance와 차원의 비교뿐이므로, $X$는 singular여도 된다. 

$A_i^G(X)$는 $i>\dim X$이면 $0$이지만, 보통의 Chow group과 달리 $i<0$일 때에도 $0$이 아닐 수 있다. $X\times V$의 $G$-invariant $(i+l)$차원 subvariety $S$는 $(S\cap(X\times U))/G$의 class를 통해 $A_i^G(X)$의 원소를 정의하고, $l$이 크면 $i$가 음수일 때에도 이러한 $S$가 있기 때문이다. $S=Y\times V$인 경우, 즉 $m$차원 $G$-invariant subvariety $Y\subseteq X$에 대하여 $(Y\times U)/G$가 정의하는 class를 $[Y]_G\in A_m^G(X)$로 적는다. 일반적으로 $A_m^G(X)$는 이들만으로는 생성되지 않는다. 

## 기본 성질

$G$-equivariant morphism $\varphi:X\rightarrow Y$는 $\varphi_G:X_G\rightarrow Y_G$를 유도하고, $X\times U\rightarrow X_G$는 $\varphi_G$를 따른 $Y\times U\rightarrow Y_G$의 base change이다. $\varphi$가 proper, relative dimension $n$의 flat, smooth, codimension $d$의 regular embedding, closed 혹은 open embedding이면 $\varphi_G$도 그러하다. $G$가 special이면 $\varphi_G$는 국소적으로 $\varphi\times\id_B$이므로 이는 분명하고, 일반적으로는 이 성질들이 모두 smooth surjection $Y\times U\rightarrow Y_G$ 위에서 확인할 수 있는 것이기 때문이다. 따라서 $\varphi_G$의 pushforward와 pullback으로부터 

$$\varphi_\ast:A_i^G(X)\rightarrow A_i^G(Y),\qquad\varphi^\ast:A_i^G(Y)\rightarrow A_{i+n}^G(X),\qquad\varphi^!:A_i^G(Y)\rightarrow A_{i-d}^G(X)$$

를 얻는다. 이들은 flat pullback $q_1^\ast$, $q_2^\ast$와 교환하므로 approximation의 선택에 의존하지 않는다. $X$와 $Y$가 smooth variety이면 $X_G$와 $Y_G$도 그러하므로 임의의 equivariant morphism $\varphi$에 대하여 $\varphi^!$이 정의된다. 또 $G$-equivariant morphism $Y'\rightarrow Y$에 대하여 $(X\times_YY')_G=X_G\times_{Y_G}Y'_G$이므로, refined Gysin homomorphism $\varphi^!:A_i^G(Y')\rightarrow A_{i-d}^G(X\times_YY')$도 같은 방식으로 정의된다. 

::: 정의 6
$G$-scheme $X$ 위의 $G$-equivariant vector bundle $\mathcal{E}$에 대하여 $E\times U$는 $X_G$ 위의 vector bundle $\mathcal{E}_G$로 내려간다. $\alpha\in A_i^G(X)$에 대하여 

$$c_m^G(\mathcal{E})\cap\alpha=c_m(\mathcal{E}_G)\cap\alpha\in A_{i-m}^G(X)$$

로 정의하고, $c_m^G(\mathcal{E})$를 $\mathcal{E}$의 *equivariant Chern class*라 부른다. 
:::

$\mathcal{E}\mapsto\mathcal{E}_G$는 exact이고 tensor product, dual, pullback과 교환하므로, 앞에서 증명한 Chern class의 성질들은 그대로 $c_m^G$에 대하여 성립한다. $G$-invariant closed subscheme $j:Z\rightarrow X$에 대한 localization sequence 

$$A_i^G(Z)\overset{j_\ast}{\rightarrow}A_i^G(X)\rightarrow A_i^G(X\setminus Z)\rightarrow0$$

와 projection formula, excess intersection formula도 마찬가지이다. $X_G$에 적용하여 의미가 있는 명제는 모두 equivariant version을 갖는다. 

$X$가 $n$차원 smooth variety이면 $A_G^k(X)=A_{n-k}^G(X)$로 적는다. $\dim X_G=n+l-g$이므로 codimension이 $k$보다 큰 approximation에 대하여 이는 $A^k(X_G)$이고, $A_G^\ast(X)=\bigoplus_{k\geq0}A_G^k(X)$는 $X_G$의 intersection product에 의하여 commutative graded ring이 된다. $q_1^\ast$와 $q_2^\ast$는 smooth variety 사이의 morphism을 따른 pullback이므로 ring 구조는 approximation의 선택에 의존하지 않는다. 특히 $A_G^k(\pt)=A^k(U/G)$이고, projection $X_G\rightarrow U/G$를 따라 $A^k(U/G)$를 operational Chow group $A^k(X_G)$로 pullback하면 ([§Bivariant class, ⁋따름정리 10](/ko/math/intersection_theory/bivariant_intersection_theory#cor10){: data-lid="zr5rl" }) 임의의 $G$-scheme $X$에 대하여 $A_\ast^G(X)$는 $A_G^\ast(\pt)$-module이다. $\varphi_\ast$, $\varphi^\ast$, $\varphi^!$은 모두 $A_G^\ast(\pt)$-linear이다. 

다음은 $X_G$의 정의에 $U$ 대신 $V$를 쓸 수 있는 경우이다. 

::: 명제 7
$G$-torsor $X\rightarrow X/G$가 존재하고 $X/G$가 scheme이라 하자. 그럼 $A_i^G(X)\cong A_{i-g}(X/G)$이다. 
:::
::: 증명
$X\times V$는 $X/G$ 위의 rank $l$ vector bundle $(X\times V)/G$로 내려가고, $X_G$는 그 open subset이다. 여집합의 차원은 $\dim X+\dim(V\setminus U)-g<i+l-g$이므로 [정리 5](#thm5){: data-lid="77sf8" }의 증명에서와 같이 $A_{i-g}(X/G)\cong A_{i+l-g}((X\times V)/G)\cong A_{i+l-g}(X_G)$이다. 
:::

이는 [\[토릭 기하학\] §동변 코호몰로지, ⁋명제 3](/ko/math/toric_geometry/equivariant_cohomology#prop3){: data-lid="s8k0f" }에 대응한다. $X$가 smooth variety이면 위의 isomorphism은 $A_G^k(X)\cong A^k(X/G)$이다. 

Action을 잊는 homomorphism $A_i^G(X)\rightarrow A_i(X)$도 정의할 수 있다. $q:X\times U\rightarrow X_G$를 torsor의 projection이라 하자. $X\times V\setminus X\times U$의 차원은 $i+l$보다 작으므로 [정리 5](#thm5){: data-lid="n7vs8" }의 증명에서와 같이 $\pr_1^\ast:A_i(X)\rightarrow A_{i+l}(X\times U)$는 isomorphism이고, 다음의 합성 

$$\varrho:A_i^G(X)=A_{i+l-g}(X_G)\overset{q^\ast}{\rightarrow}A_{i+l}(X\times U)\overset{(\pr_1^\ast)^{-1}}{\rightarrow}A_i(X)$$

이 정의된다. $q^\ast$와 $\pr_1^\ast$는 모두 flat pullback이므로, 두 approximation에 대한 이들을 $X\times U_1\times U_2$ 위로 pullback하여 비교하면 $\varrho$는 approximation의 선택에 의존하지 않는다. 

::: 명제 8
다음이 성립한다. 

1. $\varrho$는 $\varphi_\ast$, $\varphi^\ast$, $\varphi^!$과 교환하고, $\varrho(c_m^G(\mathcal{E})\cap\alpha)=c_m(\mathcal{E})\cap\varrho(\alpha)$이다. 또 $\varrho([Y]_G)=[Y]$이고, $X$가 smooth variety이면 $\varrho$는 graded ring homomorphism이다. 
2. Closed point $u\in U$의 image를 $b\in U/G$라 하자. $j_b:X\rightarrow X_G$, $x\mapsto[x,u]$는 $b$ 위의 fiber의 embedding으로, codimension $l-g$의 regular embedding이고 $\varrho=j_b^!$이다. 
:::
::: 증명
1. $q^\ast$와 $\pr_1^\ast$가 이 성질들을 만족하고, $q^\ast\mathcal{E}_G$와 $\pr_1^\ast\mathcal{E}$는 모두 $E\times U$이다. 
2. $U/G$는 $b$에서 smooth이므로 $\{b\}\rightarrow U/G$는 codimension $l-g$의 regular embedding이다. $X_G\rightarrow U/G$는 flat이므로 그 base change $j_b$도 그러하다. $j_b$는 $i_u:X\rightarrow X\times U$, $x\mapsto(x,u)$와 $q$의 합성이므로 [§Local complete intersection morphism, ⁋보조정리 1](/ko/math/intersection_theory/local_complete_intersection_morphisms#lem1){: data-lid="p9uzg" }의 셋째 결과에 의하여 $j_b^!=i_u^!q^\ast$이다. 한편 $i_u$는 smooth morphism $\pr_1$의 section이므로 같은 결과에 의하여 $i_u^!\pr_1^\ast=\id$이고, 따라서 $i_u^!=(\pr_1^\ast)^{-1}$이다. 
:::

특히 $X$가 proper이고 $\pi:X\rightarrow\pt$라 하면 $\alpha\in A_0^G(X)$에 대하여 $\deg\varrho(\alpha)=\varrho(\pi_\ast\alpha)$이고, $A_G^0(\pt)=\mathbb{Z}$ 위에서 $\varrho$는 identity이다. 즉 보통의 degree를 equivariant pushforward로 계산할 수 있다. 

## Torus의 경우

$T=(\mathbb{G}_m)^r$이라 하고 $i$번째 projection이 정의하는 character를 $t_i\in X^\ast(T)$라 하자. Character group은 additive하게 적는다. 즉 $a_1t_1+\cdots+a_rt_r$은 character $(\lambda_1,\ldots,\lambda_r)\mapsto\lambda_1^{a_1}\cdots\lambda_r^{a_r}$이다. ([\[대수다양체\] §대수적 군, ⁋명제 19](/ko/math/algebraic_varieties/algebraic_groups#prop19){: data-lid="ehn3s" }) Character $\rchi$로 $T$가 작용하는 $1$차원 representation을 $\mathbb{K}_\rchi$라 하자. 이를 한 점 위의 equivariant line bundle로 보면 $c_1^T(\mathbb{K}_\rchi)\in A_T^1(\pt)$가 정의된다. 

::: 명제 9
$\rchi\mapsto c_1^T(\mathbb{K}_\rchi)$는 graded ring의 isomorphism 

$$\Sym_\mathbb{Z}(X^\ast(T))=\mathbb{Z}[t_1,\ldots,t_r]\cong A_T^\ast(\pt)$$

를 유도한다. 또 $T$가 $X$ 위에 trivial하게 작용하면 exterior product는 isomorphism $A_\ast(X)\otimes A_T^\ast(\pt)\cong A_\ast^T(X)$를 정의하고, 이를 통해 $A_i^T(X)\cong\bigoplus_{k\geq0}A_{i+k}(X)\otimes A_T^k(\pt)$이다. 
:::
::: 증명
$V=(\mathbb{K}^N)^r$ 위에 $T$가 $i$번째 factor의 vector에 $\lambda_i$를 곱하는 것으로 작용한다고 하고 $U=(\mathbb{K}^N\setminus0)^r$이라 하자. 그럼 $(V,U)$는 codimension $N$의 approximation이고 $U/T=(\mathbb{P}^{N-1})^r$이다. $(U\times\mathbb{K}_{t_i})/T$의 section은 $f(\lambda u)=\lambda_if(u)$를 만족하는 $U$ 위의 함수 $f$이고, $i$번째 factor의 coordinate들이 이 조건을 만족한다. 따라서 $(\mathbb{K}_{t_i})_T$는 $i$번째 $\mathbb{P}^{N-1}$의 $\mathcal{O}(1)$의 pullback이고, $c_1^T(\mathbb{K}_{t_i})$는 그 hyperplane class $h_i$이다. $\mathbb{K}_{\rchi+\rchi'}=\mathbb{K}_\rchi\otimes\mathbb{K}_{\rchi'}$이므로 $\rchi\mapsto c_1^T(\mathbb{K}_\rchi)$는 additive이다. [§Smooth variety의 Chow ring, ⁋명제 9](/ko/math/intersection_theory/chow_rings#prop9){: data-lid="nejxf" }에 의하여 

$$A^\ast\bigl((\mathbb{P}^{N-1})^r\bigr)=\mathbb{Z}[h_1,\ldots,h_r]/(h_1^N,\ldots,h_r^N)$$

이고, degree $N-1$ 이하에서 이는 polynomial ring이다. $T$가 $X$ 위에 trivial하게 작용하면 $X_T=X\times(\mathbb{P}^{N-1})^r$이므로 나머지 주장은 [§사영다발과 벡터다발의 Chow group, ⁋정리 2](/ko/math/intersection_theory/projective_bundles#thm2){: data-lid="cjwie" }를 $r$번 적용한 것이다. 
:::

앞으로 이 isomorphism을 통해 character $\rchi$와 $c_1^T(\mathbb{K}_\rchi)$를 같은 기호로 적고 $R_T=A_T^\ast(\pt)$라 한다. $t_i\in R_T$의 degree는 $1$이다. 이는 [\[토릭 기하학\] §동변 코호몰로지, ⁋명제 4](/ko/math/toric_geometry/equivariant_cohomology#prop4){: data-lid="fn2pl" }에서 character $\rchi$에 $ET\times_T\mathbb{C}_\rchi$의 first Chern class를 대응시킨 것과 같은 규약이다. 그 글에서는 $T$가 $ET$의 오른쪽에서 작용하고 $(e,x)\cdot g=(eg,g^{-1}x)$로 나누었는데, $e\cdot g^{-1}$을 left action으로 보면 이는 위의 diagonal action으로 나눈 것이다. 그 글의 $BT$ 위에서 $t_i$가 $\mathcal{O}(1)$이 아닌 tautological bundle로 나타나는 것은 $ET=(\mathbb{C}^\infty\setminus0)^r$ 위의 left action이 $\lambda_i^{-1}$을 곱하는 것이 되기 때문이고, [정리 5](#thm5){: data-lid="uotlz" }에 의하여 class $c_1^T(\mathbb{K}_\rchi)$는 이러한 model의 선택에 의존하지 않는다. 

$\mathbb{K}=\mathbb{C}$일 때 $V\setminus U$의 codimension이 $c$이면 $U$는 $(2c-2)$-connected이므로, $U/T$는 $BT$의 유한차원 approximation이고, smooth variety $X$에 대하여 cycle class map은 $A_T^k(X)\rightarrow H_T^{2k}(X;\mathbb{Z})$를 준다. 위의 규약에서 이는 $t_i$를 $t_i$로 보낸다. 

Representation의 projective space에서 equivariant Chern class의 부호를 확인하자. 

::: 예시 10
$V=\mathbb{K}_{\rchi_0}\oplus\cdots\oplus\mathbb{K}_{\rchi_n}$이라 하고 $\mathbb{P}(V)=\mathbb{P}^n$을 생각하자. 직선들의 공간이므로 $T$는 $[a_0:\cdots:a_n]$을 $[\rchi_0(\lambda)a_0:\cdots:\rchi_n(\lambda)a_n]$으로 옮긴다. $\mathbb{P}(V)_T$는 $U/T$ 위의 vector bundle $V_T=\bigoplus_j(\mathbb{K}_{\rchi_j})_T$의 projective bundle이고, $\zeta=c_1^T(\mathcal{O}(1))$이라 하면 [§Smooth variety의 Chow ring, ⁋명제 7](/ko/math/intersection_theory/chow_rings#prop7){: data-lid="xe4df" }에 의하여 

$$A_T^\ast(\mathbb{P}^n)=R_T[\zeta]\Big/\prod_{j=0}^n(\zeta+\rchi_j)$$

이다. $i$번째 coordinate만 $0$이 아닌 점 $p_i$에서 $\mathcal{O}(-1)$의 fiber는 직선 $\mathbb{K}_{\rchi_i}$ 자신이므로 $\zeta\vert_{p_i}=-\rchi_i$이고, 관계식의 $j=i$인 인수가 $p_i$에서 $0$이 된다. $h=-\zeta=c_1^T(\mathcal{O}(-1))$로 바꾸어 적으면 관계식은 $\prod_j(h-\rchi_j)=0$이고 $h\vert_{p_i}=\rchi_i$이다. 이는 [\[토릭 기하학\] §동변 코호몰로지, ⁋정리 7](/ko/math/toric_geometry/equivariant_cohomology#thm7){: data-lid="x46fv" }과 같은 꼴이다. 또 $T_{p_i}\mathbb{P}^n=\Hom(\mathbb{K}_{\rchi_i},V/\mathbb{K}_{\rchi_i})$의 weight는 $j\neq i$에 대한 $\rchi_j-\rchi_i$들이다. 
:::

Action이 free가 아니지만 stabilizer가 모두 finite인 경우에는, 임의로 큰 degree에서 $A_T^\ast$에 torsion이 나타날 수 있다. 

::: 예시 11
$\mathbb{G}_m$이 $V=\mathbb{K}^n$ 위에 $0$이 아닌 weight $a_1,\ldots,a_n$으로 작용한다고 하고 $V^\circ=V\setminus0$이라 하자. $V_{\mathbb{G}_m}$은 $U/\mathbb{G}_m$ 위의 vector bundle이고 그 top Chern class는 $a_1\cdots a_nt^n$이므로, [§사영다발과 벡터다발의 Chow group, ⁋따름정리 9](/ko/math/intersection_theory/projective_bundles#cor9){: data-lid="bdwgp" }에 의하여 

$$A_{\mathbb{G}_m}^\ast(V^\circ)=\mathbb{Z}[t]/(a_1\cdots a_nt^n)$$

이다. $a_1=\cdots=a_n=1$이면 action은 free이고, 이는 [명제 7](#prop7){: data-lid="4iyog" }에서 얻는 $A^\ast(\mathbb{P}^{n-1})$과 같다. 반면 weight가 $1,2,2$이면 $A_{\mathbb{G}_m}^\ast(V^\circ)=\mathbb{Z}[t]/(4t^3)$이고, $3$ 이상의 모든 degree에서 $\mathbb{Z}/4$를 얻는다. 이 경우 첫째 coordinate가 $0$인 점의 stabilizer는 $\mu_2=\{\lambda^2=1\}$이고, orbit들의 공간은 $2$차원이다. 즉 $3$ 이상의 degree에 있는 torsion class는 orbit들의 공간의 cycle이 아니라 stabilizer로부터 온다. $\mathbb{Q}$계수에서는 이들이 사라지고 $\mathbb{Q}[t]/(t^3)$이 남는다. 
:::

마지막으로 $\GL(n;\mathbb{K})$의 경우를 보자. 

::: 예시 12
$G=\GL(n;\mathbb{K})$에 대하여 [보조정리 2](#lem2){: data-lid="micna" }의 approximation을 쓰면 $U/G$는 $\mathbb{K}^N$의 rank $n$ quotient들의 Grassmannian $\Gr(N-n,N)$이다. Standard representation $\mathbb{K}^n$이 $U/G$ 위에 정의하는 vector bundle은 rank $n$이고, $n\times N$ matrix의 $N$개의 column은 $f(gA)=gf(A)$를 만족하므로 이 bundle을 생성하는 section들이다. 즉 이는 universal quotient $\mathcal{Q}$이고, $c_m^G(\mathbb{K}^n)=c_m(\mathcal{Q})$이다. 

[§Grassmann bundle과 flag bundle, ⁋정리 7](/ko/math/intersection_theory/grassmann_bundles#thm7){: data-lid="r9aji" }에 의하여 $A^k(\Gr(N-n,N))$은 $\lvert\lambda\rvert=k$이고 $\lambda\subseteq(n^{N-n})$인 $\Delta_\lambda(c(\mathcal{Q}))$들을 basis로 갖는다. $k\leq N-n$이면 이러한 $\lambda$의 개수는 모든 성분이 $n$ 이하인 $k$의 partition의 개수이고, 이는 $c_1,\ldots,c_n$의 degree $k$ monomial의 개수와 같다. $\Delta_\lambda(c(\mathcal{Q}))$는 $c_m(\mathcal{Q})$들의 정수계수 polynomial이므로 이 monomial들은 같은 rank의 free abelian group을 생성하고, 따라서 이들도 basis이다. $N$은 임의로 크게 잡을 수 있으므로 

$$A_G^\ast(\pt)=\mathbb{Z}[c_1,\ldots,c_n],\qquad c_m=c_m^G(\mathbb{K}^n)$$

이다. 대각행렬들의 torus $T\subseteq G$의 action만을 생각하면 $\mathbb{K}^n=\bigoplus_i\mathbb{K}_{t_i}$이므로 $c_m$은 $t_1,\ldots,t_n$의 $m$번째 elementary symmetric polynomial로 옮겨지고, $A_G^\ast(\pt)$는 $R_T$의 symmetric polynomial들의 ring과 같다. 
:::

---

**참고문헌**

**[EG]** D. Edidin and W. Graham, *Equivariant intersection theory*, Inventiones Mathematicae 131 (1998), 595–634.  
**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.
