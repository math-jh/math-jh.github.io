---
title: "고유 받음과 여섯 함자"
description: "compact support를 따른 고유 받음과 오른쪽 수반인 예외 역상을 정의하여 여섯 함자 형식을 완성한다. proper base change와 projection formula도 다룬다."
excerpt: "예외 역상, proper base change와 projection formula"

categories: [Math / Sheaf Theory]
permalink: /ko/math/sheaf_theory/six_functors
sidebar: 
    nav: "sheaf_theory-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 2

published: false

---

[§층의 유도 범주와 유도 functor](/ko/math/sheaf_theory/derived_category_of_sheaves){: data-lid="f6ipp" }에서 우리는 위상공간 $X$ 위의 sheaf가 이루는 abelian category $\Sh(X)$가 충분한 injective를 가짐을 확인하고, 그 유도 범주 $D(\Sh(X))$ 위에서 네 개의 derived functor $Rf_\ast$, $Lf^\ast$, $\otimes^L$, $R\mathcal{H}om$을 정의하였다. 이들은 sheaf 이론의 functoriality를 derived 차원에서 정돈하며, $(Lf^\ast, Rf_\ast)$ adjunction과 합성 동형 $R(gf)_\ast \cong Rg_\ast Rf_\ast$로 Leray spectral sequence를 한 줄로 회복한다.

그러나 이 네 functor만으로는 sheaf 이론에서 가장 강력한 구조적 결과인 duality에 도달하지 못한다. 그 근본적인 이유는 $Rf_\ast$가 compact support를 보지 못한다는 데 있다. 한 점으로의 morphism $a_X: X \rightarrow \{\ast\}$에 대해 $R(a_X)_\ast = R\Gamma(X, -)$는 임의의 단면을 세는 통상적인 cohomology를 주지만, 비콤팩트 공간 위에서 Poincaré duality를 진술하려면 support가 콤팩트한 단면만을 세는 cohomology, 즉 compactly supported cohomology $R\Gamma_c$가 필요하다. 예컨대 실 직선 $\mathbb{R}$ 위의 상수 sheaf $\mathbb{Z}_\mathbb{R}$는 $H^0(\mathbb{R}, \mathbb{Z}) = \mathbb{Z}$로 degree $0$에 집중되지만, 그 compactly supported cohomology는 뒤에서 보듯 degree $1$에 집중되어 $1$차원 manifold의 Poincaré duality를 구현한다.

이 글에서 우리는 compact support를 따르는 *고유 받음<sub>proper direct image</sub>* $Rf_!$와 그 오른쪽 수반인 *예외 역상<sub>exceptional inverse image</sub>* $f^!$를 도입한다. $Rf_\ast$, $Rf_!$, $Lf^\ast$, $f^!$, $\otimes^L$, $R\mathcal{H}om$의 여섯 functor와 그들 사이의 두 adjunction, proper base change, projection formula가 이루는 구조를 *six-functor formalism<sub>여섯 함자 형식</sub>*이라 부르며, 이것이 Verdier duality를 비롯한 sheaf 이론의 핵심 정리들이 작동하는 무대이다. 추상적 derived category와 앞의 네 functor는 [§층의 유도 범주와 유도 functor](/ko/math/sheaf_theory/derived_category_of_sheaves){: data-lid="0uqvw" }에서 세웠으므로 여기서는 인용하고, 새로운 두 functor $Rf_!$와 $f^!$의 구성과 그들이 완성하는 형식에 집중한다.

이 글 전체에서 위상공간은 locally compact Hausdorff이고 가산 무한대를 가지며 유한한 cohomological dimension을 갖는 것으로 한정하고, morphism은 모두 continuous separated map으로 한정한다. 가산 무한대를 가진다는 것은 compact subset들의 countable union이라는 뜻이고, $X$가 유한한 cohomological dimension을 갖는다는 것은 어떤 $n$이 존재하여 $X$ 위의 모든 sheaf $\mathcal{F}$와 모든 $k>n$에 대해 뒤에서 정의할 compactly supported cohomology $H^k_c(X,\mathcal{F})$가 $0$이라는 뜻이다. Map이 separated라는 조건은 $X$가 Hausdorff이면 자동으로 성립한다. 이 조건들은 $Rf_!$가 유한한 cohomological amplitude를 가지도록, 즉 어떤 $n$에 대해 sheaf $\mathcal{F}$의 고유 받음 $Rf_!\mathcal{F}$의 cohomology가 $0$과 $n$ 사이의 degree에만 있도록 하는 표준적인 가설이다. 계수로는 별도의 언급이 없으면 abelian group의 sheaf, 즉 $\mathcal{O}_X = \mathbb{Z}_X$인 경우를 다루며, 이 경우 [§층의 유도 범주와 유도 functor, ⁋명제 5](/ko/math/sheaf_theory/derived_category_of_sheaves#prop5){: data-lid="b45km" }에 의해 $Lf^\ast = f^{-1}$이 derivation 없이 정의된다.

앞 글에서 $Rf_\ast$는 $D^+(\Sh(X))$ 위에서 정의되었으나, 이 글에서는 bounded가 아닌 complex도 다룬다. 앞 글에서 받아들인 Spaltenstein의 정리에 의해 $\Sh(X)$의 임의의 complex는 각 항이 injective인 $K$-injective resolution을 가지므로 $Rf_\ast$는 $D(\Sh(X))$ 전체에서 정의된다. 또 $f_\ast$는 exact functor $f^{-1}$의 오른쪽 수반이어서 $K$-injective complex를 $K$-injective complex로 보내므로, $(f^{-1}, Rf_\ast)$ 수반과 ([§층의 유도 범주와 유도 functor, ⁋정리 9](/ko/math/sheaf_theory/derived_category_of_sheaves#thm9){: data-lid="cejvf" }) 합성 동형 $R(gf)_\ast\cong Rg_\ast Rf_\ast$도 ([§층의 유도 범주와 유도 functor, ⁋정리 10](/ko/math/sheaf_theory/derived_category_of_sheaves#thm10){: data-lid="zb2rf" }) boundedness 가정 없이 성립한다. 앞으로 이 결과들은 이러한 형태로 인용한다.

## 고유 받음의 정의

직접상 $f_\ast \mathcal{F}$의 열린집합 $V \subseteq Y$ 위의 단면은 $\mathcal{F}(f^{-1}(V))$의 단면, 즉 $f^{-1}(V)$ 전체에서 정의된 단면이다. 고유 받음은 이 가운데 support가 $f$에 대해 proper한 것만을 추려 내는 subfunctor로 정의되며, support의 proper성은 [\[위상수학\] §고유사상](/ko/math/topology/proper_maps){: data-lid="tqhfm" }에서 다룬 universally closed morphism의 언어로 표현된다. 그러나 derived 차원에서 이 functor를 직접 다루기보다는, Deligne을 따라 morphism을 compactify하여 이미 가진 두 functor $j_!$과 $Rp_\ast$의 합성으로 정의하는 편이 깔끔하다.

Open embedding $j: U \hookrightarrow X$에 대한 extension by zero $j_!: \Sh(U) \rightarrow \Sh(X)$를 떠올리자. 이는 $U$ 위의 sheaf $\mathcal{F}$를 $X \setminus U$ 위에서 stalk $0$이 되도록 연장하는 functor로, $j^{-1}$의 왼쪽 수반이다. ([\[위상수학\] §층, ⁋예시 14](/ko/math/topology/sheaves#ex14){: data-lid="jq9hz" }) $j_!$은 stalk를 보존하는 exact functor이므로 $D(\Sh(U)) \rightarrow D(\Sh(X))$로 곧바로 내려간다. 한편 proper map $p$, 즉 closed이며 모든 fiber가 compact인 morphism에 대해서는 ([\[위상수학\] §고유사상, ⁋정리 6](/ko/math/topology/proper_maps#thm6){: data-lid="m4d2s" }) $Rp_\ast$가 이미 정의되어 있다.

::: 정의 1
Separated map $f: X \rightarrow Y$가 *compactifiable<sub>옹골화 가능</sub>*하다는 것은 open embedding $j: X \hookrightarrow \overline{X}$와 proper map $p: \overline{X} \rightarrow Y$가 존재하여 $f = p \circ j$로 분해되는 것이다. 이러한 분해 $(j, p)$를 $f$의 *compactification<sub>콤팩트화</sub>*이라 부른다. $f$의 compactification $(j, p)$가 주어졌을 때 *고유 받음<sub>proper direct image</sub>* $Rf_!: D(\Sh(X)) \rightarrow D(\Sh(Y))$를

$$Rf_! := Rp_\ast \circ j_!$$

로 정의한다.
:::

여기서 $j_!$은 exact이므로 derived할 필요가 없고 $Rp_\ast$만 $p$의 properness를 통해 통제되므로, $Rf_!$은 잘 정의된 functor이다. 우리가 다루는 locally compact Hausdorff space 사이의 separated map은 항상 compactifiable한데, 가장 기본적인 예로 $f = a_X: X \rightarrow \{\ast\}$의 경우 $X$의 one-point compactification $\overline{X} = X \cup \{\infty\}$을 택하면 $j: X \hookrightarrow \overline{X}$는 open embedding이고 $\overline{X}$가 compact이므로 $p: \overline{X} \rightarrow \{\ast\}$는 proper이다. 이 경우의 고유 받음을 $R\Gamma_c(X,-):=R(a_X)_!$로, 그 cohomology를 $H^k_c(X,-)$로 적는다. 즉 $R\Gamma_c(X,\mathcal{F})=R\Gamma(\overline{X},j_!\mathcal{F})$이다. 일반적인 $f$에 대해서는 $X$의 one-point compactification $\hat{X} = X \cup \{\infty\}$을 써서, $x \mapsto (x, f(x))$로 주어지는 embedding $X \hookrightarrow \hat{X} \times Y$의 image의 closure를 $\overline{X}$로 택하면 된다. $\overline{X}$는 $\hat{X} \times Y$의 닫힌집합이고 $\hat{X}$가 compact이므로 사영 $p: \overline{X} \rightarrow Y$는 proper이며, $X$의 image는 locally compact이고 $\hat{X} \times Y$는 Hausdorff이므로 자신의 closure 안에서 열려 있어 $j: X \hookrightarrow \overline{X}$는 open embedding이다. 이 $\overline{X}$도 서두의 가정을 만족한다. 닫힌 부분공간의 cohomological dimension은 전체의 것 이하이고, 유한한 cohomological dimension을 가진 두 공간의 곱의 cohomological dimension은 아래의 [정리 2](#thm2){: data-lid="zxo7q" }와 [명제 5](#prop5){: data-lid="97g3z" }에 의해 둘의 합 이하이기 때문이다. 정의가 의미를 가지려면 $Rp_\ast \circ j_!$이 compactification의 선택에 의존하지 않음을 보여야 하는데, 이는 proper map에 대한 base change 정리로부터 따라 나온다. 따라서 먼저 그 정리를 진술한다.

Proper base change는 $Rp_\ast$를 fiber별로 계산할 수 있게 해 주는 정리로, 그 핵심은 proper map의 higher direct image의 stalk가 fiber 위의 cohomology로 주어진다는 사실이다. 이는 compact subset의 cohomology가 그 열린근방들의 cohomology로 결정된다는 다음 사실에서 나온다. $K$가 $X$의 compact subset이면, $K$를 포함하는 열린집합 $W$들에 대한 colimit에 대해

$$\varinjlim_{W\supseteq K}H^q(W,\mathcal{F})\cong H^q(K,\mathcal{F}\vert_K)\tag{1}$$

이 모든 sheaf $\mathcal{F}$와 $q\geq0$에 대해 성립한다.

먼저 $q=0$인 경우를 보자. $W$ 위의 section이 $K$ 위에서 $0$이면 $K$의 각 점에서의 germ이 $0$이므로 $K$의 어떤 열린근방 위에서 $0$이고, 따라서 (1)의 왼쪽에서 오른쪽으로 가는 morphism은 단사이다. 전사임을 보이기 위해 $s\in\Gamma(K,\mathcal{F}\vert_K)$라 하자. $\mathcal{F}\vert_K$의 section은 국소적으로 $X$의 열린집합 위의 section의 restriction이므로, $K$를 유한히 많은 compact subset $K_1,\ldots,K_m$으로 덮고 $K_i$의 열린근방 $U_i$와 $K_i$ 위에서 $s$와 일치하는 $s_i\in\mathcal{F}(U_i)$를 택할 수 있다. 그럼 $m$에 대한 귀납법에 의해 $m=2$인 경우만 보면 된다. $s_1$과 $s_2$는 $K_1\cap K_2$ 위에서 일치하므로 $K_1\cap K_2$의 어떤 열린근방 $N\subseteq U_1\cap U_2$ 위에서 일치한다. $K_1\setminus N$과 $K_2\setminus N$은 서로소인 compact subset이므로 이들을 각각 포함하는 서로소인 열린집합 $V_1\subseteq U_1$, $V_2\subseteq U_2$가 있고, $(V_1\cup N)\cap(V_2\cup N)=N$이므로 $s_1\vert_{V_1\cup N}$과 $s_2\vert_{V_2\cup N}$은 $K$의 열린근방 $V_1\cup V_2\cup N$ 위의 section으로 이어 붙는다.

일반적인 $q$를 위해 compact Hausdorff space $K$ 위의 sheaf $\mathcal{S}$가 *soft*하다는 것을 임의의 닫힌집합 $K'\subseteq K$에 대해 $\Gamma(K,\mathcal{S})\rightarrow\Gamma(K',\mathcal{S}\vert_{K'})$이 전사인 것으로 정의하자. $\mathcal{I}$가 $X$ 위의 flasque sheaf이면 $\mathcal{I}\vert_K$는 soft하다. $K'$ 위의 section은 방금 본 것에 의해 $K'$의 열린근방으로, 다시 flasque하므로 $X$ 전체로 확장되기 때문이다. 같은 이유로 $K$ 위의 flasque sheaf도 soft하다. 이제 $\mathcal{S}$가 soft하면 모든 $q>0$에 대해 $H^q(K,\mathcal{S})=0$임을 보이자. $\mathcal{J}$가 injective인 exact sequence $0\rightarrow\mathcal{S}\rightarrow\mathcal{J}\rightarrow\mathcal{Q}\rightarrow0$과 $s\in\Gamma(K,\mathcal{Q})$가 주어지면, $K$를 유한히 많은 닫힌집합 $K_1,\ldots,K_m$으로 덮어 각 $K_i$ 위에서 $s$의 lift $t_i\in\Gamma(K_i,\mathcal{J})$를 택할 수 있다. $K_1\cup\cdots\cup K_i$ 위의 lift $t$가 주어지면 $t-t_{i+1}$은 $(K_1\cup\cdots\cup K_i)\cap K_{i+1}$ 위에서 $\mathcal{S}$의 section이므로 $K$ 전체로 확장되고, 이를 $t_{i+1}$에 더하면 $t$와 이어 붙어 $K_1\cup\cdots\cup K_{i+1}$ 위의 lift를 얻는다. 따라서 $\Gamma(K,\mathcal{J})\rightarrow\Gamma(K,\mathcal{Q})$는 전사이고 $H^1(K,\mathcal{S})=0$이다. 같은 논증을 닫힌집합 $K'\subseteq K$에 적용하면 $K'$ 위의 $\mathcal{Q}$의 section은 $\mathcal{J}$의 section으로 lift되고, 이는 $K$ 전체로 확장되므로 $\mathcal{Q}$도 soft하다. $q\geq2$에서는 $H^q(K,\mathcal{S})\cong H^{q-1}(K,\mathcal{Q})$이므로 귀납법을 쓰면 된다.

$\mathcal{F}$의 injective resolution을 $\mathcal{I}^\bullet$이라 하자. $\mathcal{I}^\bullet\vert_K$는 $\mathcal{F}\vert_K$의 resolution이고 각 항이 soft하므로 $H^q(K,\mathcal{F}\vert_K)=H^q(\Gamma(K,\mathcal{I}^\bullet\vert_K))$이다. ([§층의 유도 범주와 유도 functor, ⁋명제 4](/ko/math/sheaf_theory/derived_category_of_sheaves#prop4){: data-lid="4fl3o" }) $q=0$인 경우와 filtered colimit의 exactness에 의해 이는 $\varinjlim_WH^q(\Gamma(W,\mathcal{I}^\bullet))=\varinjlim_WH^q(W,\mathcal{F})$와 같고, 이로써 (1)을 얻는다. 같은 논증은 $\mathcal{F}$ 대신 bounded below complex에 대해서도 성립한다.

이제 다음 형태의 cartesian square를 생각하자. $g: Y' \rightarrow Y$가 임의의 연속함수이고 $f: X \rightarrow Y$가 주어졌을 때, fiber product $X' = X \times_Y Y'$와 사영 $g': X' \rightarrow X$, $f': X' \rightarrow Y'$를 둔다.

{% diagram Math/Sheaf_Theory/Six_Functors-1.svg width="6.70em" alt="고유 받음의 base change를 정의하는 cartesian square" %}

::: 정리 2 (proper base change)
위의 cartesian square에서 $f$가 proper라 하자. 그럼 $\mathcal{F}^\bullet \in D^+(\Sh(X))$에 대해 자연스러운 동형

$$g^{-1} Rf_\ast \mathcal{F}^\bullet \cong Rf'_\ast (g')^{-1} \mathcal{F}^\bullet$$

이 성립한다. 특히 $Y' = \{y\}$를 한 점으로 두면 각 $y \in Y$에서 stalk 차원의 동형

$$(R^q f_\ast \mathcal{F})_y \cong H^q(f^{-1}(y), \mathcal{F}\vert_{f^{-1}(y)})$$

를 얻는다.
:::
::: 증명
먼저 stalk 공식을 보인다. Higher direct image $R^q f_\ast \mathcal{F}$는 presheaf $V \mapsto H^q(f^{-1}(V), \mathcal{F})$의 sheafification이므로, 그 stalk는 $y$를 포함하는 열린집합 $V$들에 대한 colimit $\varinjlim_V H^q(f^{-1}(V), \mathcal{F})$이다. $f$가 proper이면 $y$의 fiber $f^{-1}(y)$가 compact이고 ([\[위상수학\] §고유사상, ⁋정리 6](/ko/math/topology/proper_maps#thm6){: data-lid="3ka7g" }), $f$가 closed이므로 $f^{-1}(y)$의 임의의 열린근방 $W$에 대해 $V = Y \setminus f(X \setminus W)$가 $y$의 열린근방이 되어 $f^{-1}(V) \subseteq W$이다. 즉 $f^{-1}(V)$ 꼴의 열린집합들은 $f^{-1}(y)$의 열린근방들 가운데 cofinal하므로, (1)을 $K=f^{-1}(y)$에 적용하여

$$\varinjlim_V H^q(f^{-1}(V), \mathcal{F}) \cong H^q(f^{-1}(y), \mathcal{F}\vert_{f^{-1}(y)})$$

를 얻는다. Bounded below complex $\mathcal{F}^\bullet$에 대해서도 같은 논증이 $(Rf_\ast\mathcal{F}^\bullet)_y\cong R\Gamma(f^{-1}(y),\mathcal{F}^\bullet\vert_{f^{-1}(y)})$를 준다.

일반적인 cartesian square에 대해서는, 수반 $((g')^{-1}, Rg'_\ast)$의 unit과 $fg'=gf'$으로부터 얻는

$$Rf_\ast\mathcal{F}^\bullet\rightarrow Rf_\ast Rg'_\ast(g')^{-1}\mathcal{F}^\bullet\cong Rg_\ast Rf'_\ast(g')^{-1}\mathcal{F}^\bullet$$

이 수반 $(g^{-1},Rg_\ast)$에 의해 morphism $g^{-1}Rf_\ast\mathcal{F}^\bullet\rightarrow Rf'_\ast(g')^{-1}\mathcal{F}^\bullet$에 대응하므로, $y' \in Y'$에서 이 morphism의 stalk를 본다. $y=g(y')$이라 하자. $V$가 $y$의 열린근방이고 $V'\subseteq g^{-1}(V)$가 $y'$의 열린근방일 때, 이 morphism은 구성에 의해 $H^q(f^{-1}(V),\mathcal{F}^\bullet)$의 원소를 $g'$으로 pullback하여 $H^q(f'^{-1}(V'),(g')^{-1}\mathcal{F}^\bullet)$의 원소로 보낸다. 이를 다시 fiber $f'^{-1}(y')$으로 제한한 것은, 처음 원소를 $f^{-1}(y)$로 제한한 뒤 $g'$이 주는 함수 $f'^{-1}(y')\rightarrow f^{-1}(y)$로 pullback한 것과 같다. 따라서 stalk 공식으로 양변의 stalk를 $f^{-1}(y)$와 $f'^{-1}(y')$ 위의 cohomology로 보면, 위의 morphism은 함수 $f'^{-1}(y')\rightarrow f^{-1}(y)$에 의한 pullback이다. Fiber product의 정의에 의해 이 함수는 homeomorphism이므로 stalk의 morphism은 동형이다.
:::

[정리 2](#thm2){: data-lid="w6o8e" }는 bounded가 아닌 complex에 대해서도 성립한다. $X$의 compact subset $K$는 $H^k(K,\mathcal{G})\cong H^k_c(X,(i_K)_\ast\mathcal{G})$를 만족하므로 ($i_K:K\hookrightarrow X$는 inclusion) 서두의 가정에 의해 어떤 $n$이 존재하여 $X$의 모든 compact subset의 cohomology가 $n$보다 큰 degree에서 $0$이다. 따라서 stalk 공식에 의해 proper map $f$와 $X$ 위의 임의의 sheaf에 대해 $k>n$이면 $R^kf_\ast=0$이다. 이 때 $f_\ast$-acyclic sheaf들로 이루어진 임의의 acyclic complex $\mathcal{C}^\bullet$에 대해 $f_\ast\mathcal{C}^\bullet$도 acyclic이다. $\mathcal{Z}^k=\ker(\mathcal{C}^k\rightarrow\mathcal{C}^{k+1})$에 대한 exact sequence $0\rightarrow\mathcal{Z}^k\rightarrow\mathcal{C}^k\rightarrow\mathcal{Z}^{k+1}\rightarrow0$에서 $q\geq1$이면

$$R^qf_\ast\mathcal{Z}^{k}\cong R^{q+1}f_\ast\mathcal{Z}^{k-1}\cong\cdots\cong R^{q+n}f_\ast\mathcal{Z}^{k-n}=0$$

이므로, 이 sequence들이 $f_\ast$를 취해도 exact하기 때문이다. 이를 quasi-isomorphism의 mapping cone에 적용하면 [§층의 유도 범주와 유도 functor, ⁋명제 4](/ko/math/sheaf_theory/derived_category_of_sheaves#prop4){: data-lid="e4llv" }의 증명과 같이, 각 항이 $f_\ast$-acyclic인 임의의 complex $\mathcal{A}^\bullet$에 대해 $Rf_\ast\mathcal{A}^\bullet\cong f_\ast\mathcal{A}^\bullet$이다. Compact space $K$의 $\Gamma(K,-)$에 대해서도 마찬가지이다. 이제 $\mathcal{F}^\bullet\in D(\Sh(X))$의 각 항이 injective인 $K$-injective resolution $\mathcal{I}^\bullet$을 택하면 $\mathcal{I}^\bullet\vert_{f^{-1}(y)}$의 각 항은 soft하고, 따라서 stalk 공식

$$(Rf_\ast\mathcal{F}^\bullet)_y=(f_\ast\mathcal{I}^\bullet)_y\cong\Gamma(f^{-1}(y),\mathcal{I}^\bullet\vert_{f^{-1}(y)})\cong R\Gamma(f^{-1}(y),\mathcal{F}^\bullet\vert_{f^{-1}(y)})$$

가 boundedness 가정 없이 성립한다. 일반적인 base change 동형은 위의 증명에서와 같이 stalk 공식에서 나온다.

같은 방법으로 proper map $f$에 대한 $Rf_\ast$가 임의의 direct sum과 교환함을 본다. Compact Hausdorff space $K$ 위에서 (1)의 증명의 $q=0$인 경우와 같이 section을 유한히 많은 닫힌집합 위의 section으로 나누어 보면, $\bigoplus_\alpha\mathcal{S}_\alpha$의 section은 유한히 많은 $\mathcal{S}_\alpha$의 section의 합이다. 따라서 $\Gamma(K,-)$는 direct sum과 교환하고, soft sheaf들의 direct sum은 soft하다. $\mathcal{I}^\bullet_\alpha$가 각 항이 injective인 $K$-injective complex들이면 $\bigoplus_\alpha\mathcal{I}^\bullet_\alpha$의 각 항은 fiber로 제한했을 때 soft하므로 $f_\ast$-acyclic이고, $Rf_\ast(\bigoplus_\alpha\mathcal{I}^\bullet_\alpha)\cong f_\ast(\bigoplus_\alpha\mathcal{I}^\bullet_\alpha)$이다. 그 stalk는 $\Gamma(f^{-1}(y),\bigoplus_\alpha\mathcal{I}^\bullet_\alpha)=\bigoplus_\alpha\Gamma(f^{-1}(y),\mathcal{I}^\bullet_\alpha)$이므로 자연스러운 morphism $\bigoplus_\alpha Rf_\ast\mathcal{I}^\bullet_\alpha\rightarrow Rf_\ast(\bigoplus_\alpha\mathcal{I}^\bullet_\alpha)$는 동형이다.

Stalk 공식은 proper map에 대해서는 $Rf_\ast$를 fiber 위의 통상적 cohomology로 점별로 읽을 수 있음을 말한다. 이는 비proper map에서는 성립하지 않으며, 바로 이 fiber별 읽기 가능성이 고유 받음을 base change에 대해 잘 행동하게 만드는 근원이다. 이제 이 정리를 이용해 [정의 1](#def1){: data-lid="b2erx" }이 compactification의 선택에 무관함을 본다.

::: 명제 3
Compactifiable map $f: X \rightarrow Y$의 고유 받음 $Rf_!$은 compactification $(j, p)$의 선택에 의존하지 않는다.
:::
::: 증명
두 compactification $f = p_1 j_1 = p_2 j_2$가 주어졌다 하자. $\overline{X}_1 \times_Y \overline{X}_2$ 안에서 $x\mapsto(j_1(x),j_2(x))$의 image의 closure를 $\overline{X}_3$이라 하면, [정의 1](#def1){: data-lid="t50wk" } 직후와 같은 이유로 $j_3:X\hookrightarrow\overline{X}_3$은 open embedding이고 $X$는 $\overline{X}_3$에서 dense이다. 또 사영 $\overline{X}_3\rightarrow\overline{X}_i$는 proper이다. 따라서 $\pi:\overline{X}_3\rightarrow\overline{X}_1$에 대해 $Rp_1{}_\ast j_1{}_!\cong R(p_1\pi)_\ast j_3{}_!$임을 보이면, 같은 논증을 $\overline{X}_2$에 적용하여 결론을 얻는다.

우선 $\pi^{-1}(j_1(X))=j_3(X)$이다. $\pi j_3=j_1$이므로 $j_3(X)$는 $\pi$의 restriction $\pi^{-1}(j_1(X))\rightarrow j_1(X)$의 section의 image이고, $\pi^{-1}(j_1(X))$가 Hausdorff이므로 그 안에서 닫혀 있다. 한편 $X$가 $\overline{X}_3$에서 dense이므로 $j_3(X)$는 열린집합 $\pi^{-1}(j_1(X))$에서도 dense이고, 따라서 둘은 같다. 그러므로 $\pi$는 $j_1(X)$ 위에서 homeomorphism이고, 이로부터 $j_1^{-1}R\pi_\ast j_3{}_!\mathcal{F}^\bullet\cong\mathcal{F}^\bullet$이다. 수반 $(j_1{}_!,j_1^{-1})$에 의해 이 동형은 morphism

$$j_1{}_!\mathcal{F}^\bullet\rightarrow R\pi_\ast j_3{}_!\mathcal{F}^\bullet$$

에 대응한다. 이는 $j_1(X)$ 위에서 동형이고, $z\in\overline{X}_1\setminus j_1(X)$이면 $\pi^{-1}(z)$가 $j_3(X)$와 만나지 않으므로 [정리 2](#thm2){: data-lid="lxymy" }의 stalk 공식에 의해 양변의 stalk가 $0$이다. 따라서 위의 morphism은 동형이고, $Rp_1{}_\ast$를 적용하면

$$Rp_1{}_\ast j_1{}_! \cong Rp_1{}_\ast R\pi_\ast j_3{}_! \cong R(p_1 \pi)_\ast j_3{}_!$$

을 얻는다. 두 번째 동형은 [§층의 유도 범주와 유도 functor, ⁋정리 10](/ko/math/sheaf_theory/derived_category_of_sheaves#thm10){: data-lid="e07se" }의 합성 정리이다.
:::

이 명제로 $Rf_!$이 functor로서 잘 정의된다. 정의의 즉각적인 귀결로 proper map에 대해서는 고유 받음이 통상적인 받음과 일치한다.

::: 따름정리 4
$f: X \rightarrow Y$가 proper map이면 $Rf_! \cong Rf_\ast$이다.
:::
::: 증명
$f$ 자신이 proper이므로 항등 open embedding $j = \id_X$와 $p = f$로 이루어진 자명한 compactification $f = f \circ \id_X$을 택할 수 있다. $\id_X{}_! = \id$이므로 [명제 3](#prop3){: data-lid="b2pnx" }에 의해 $Rf_! = R f_\ast \circ \id = Rf_\ast$이다.
:::

특히 $X$가 compact이면 $a_X: X \rightarrow \{\ast\}$가 proper이므로 $R\Gamma_c(X, -) = R(a_X)_! = R(a_X)_\ast = R\Gamma(X, -)$이 되어, compact space에서는 compactly supported cohomology와 통상적 cohomology가 일치한다. 두 cohomology의 차이는 오직 비콤팩트 공간에서 나타난다. 또한 고유 받음은 통상적 받음과 마찬가지로 합성에 대해 함자적으로 행동한다.

::: 명제 5
Compactifiable map $f: X \rightarrow Y$, $g: Y \rightarrow Z$에 대해 합성 $gf$도 compactifiable하며 자연스러운 동형

$$R(gf)_! \cong Rg_! \circ Rf_!$$

이 성립한다.
:::
::: 증명
$f = p \circ j$, $g = q \circ k$를 compactification이라 하고, 그 가운데의 공간을 각각 $\overline{X}$, $\overline{Y}$라 하자. 합성 $k\circ p:\overline{X}\rightarrow\overline{Y}$의 compactification $k\circ p=p'\circ k'$을 택한다. 여기서 $k':\overline{X}\hookrightarrow\overline{X}'$은 open embedding이고 $p':\overline{X}'\rightarrow\overline{Y}$은 proper이며, $\overline{X}'$을 $\overline{X}$의 closure로 바꾸어 $\overline{X}$가 $\overline{X}'$에서 dense라 할 수 있다. 그럼 $gf=q k p j=(qp')(k'j)$이고 이는 $gf$의 compactification이다. 따라서 $k_!Rp_\ast\cong Rp'_\ast k'_!$임을 보이면

$$R(gf)_!=R(qp')_\ast(k'j)_!\cong Rq_\ast Rp'_\ast k'_!j_!\cong Rq_\ast k_!Rp_\ast j_!=Rg_!Rf_!$$

을 얻는다. 첫 번째 동형은 [§층의 유도 범주와 유도 functor, ⁋정리 10](/ko/math/sheaf_theory/derived_category_of_sheaves#thm10){: data-lid="4xd7f" }의 합성 정리이다.

$O=p'^{-1}(k(Y))$로 두자. $k'$은 $\overline{X}$를 $O$ 안으로 보내고, $p'$이 유도하는 $O\rightarrow Y$와 $k':\overline{X}\rightarrow O$의 합성은 proper map $p$이다. $O$가 Hausdorff이므로 $k':\overline{X}\rightarrow O$도 closed이고 ([\[위상수학\] §고유사상, ⁋명제 4](/ko/math/topology/proper_maps#prop4){: data-lid="lj4ep" }), $k'(\overline{X})$가 $O$에서 dense이므로 $k'(\overline{X})=O$이다. 즉 $p'$은 $k(Y)$ 위에서 $p$와 같으므로 $\overline{X}$ 위의 $\mathcal{A}^\bullet$에 대해 $k^{-1}Rp'_\ast k'_!\mathcal{A}^\bullet\cong Rp_\ast\mathcal{A}^\bullet$이고, 수반 $(k_!,k^{-1})$에 의해 morphism $k_!Rp_\ast\mathcal{A}^\bullet\rightarrow Rp'_\ast k'_!\mathcal{A}^\bullet$을 얻는다. 이는 $k(Y)$ 위에서 동형이고, $z\in\overline{Y}\setminus k(Y)$이면 $p'^{-1}(z)$가 $k'(\overline{X})$와 만나지 않으므로 [정리 2](#thm2){: data-lid="mnn4n" }의 stalk 공식에 의해 양변의 stalk가 $0$이다. 따라서 이 morphism은 동형이다.
:::

## 예외 역상 함자 $f^!$

고유 받음 $Rf_!$이 정의되었으니, 그 수반을 찾는 것이 다음 과제이다. $Lf^\ast$가 $Rf_\ast$의 왼쪽 수반이었던 것과 symmetric으로, $Rf_!$의 오른쪽 수반을 구하면 새로운 functor가 얻어진다. 통상적인 functor처럼 어떤 명시적 left exact functor의 right derived functor로 구성되는 것이 아니라, 오직 수반 관계로만 특징지어진다는 점이 이 functor의 특이한 점이다.

::: 정의 6
Compactifiable map $f: X \rightarrow Y$에 대해 $Rf_!: D(\Sh(X)) \rightarrow D(\Sh(Y))$의 오른쪽 수반을 *예외 역상<sub>exceptional inverse image</sub>* 또는 *twisted inverse image<sub>비틀린 역상</sub>*라 부르고 $f^!: D(\Sh(Y)) \rightarrow D(\Sh(X))$로 적는다. 즉 $\mathcal{F}^\bullet \in D(\Sh(X))$, $\mathcal{G}^\bullet \in D(\Sh(Y))$에 대해 자연스러운 동형

$$\Hom_{D(\Sh(Y))}(Rf_! \mathcal{F}^\bullet, \mathcal{G}^\bullet) \cong \Hom_{D(\Sh(X))}(\mathcal{F}^\bullet, f^! \mathcal{G}^\bullet)$$

이 성립한다.
:::

$f^!$의 존재는 자명하지 않다. 우리는 다음 사실을 증명 없이 받아들인다. $D(\Sh(X))$에서 임의의 direct sum을 가지는 triangulated category로 가는 triangulated functor가 임의의 direct sum을 보존하면 오른쪽 수반을 가진다. 이는 Brown representability라 불리는 정리의 한 형태이다. $Rf_!=Rp_\ast j_!$에서 $j_!$은 왼쪽 수반이므로 direct sum을 보존하고, $Rp_\ast$도 [정리 2](#thm2){: data-lid="8avl7" } 직후에서 본 것과 같이 direct sum을 보존하므로 $f^!$이 존재한다. 유계 derived category에 한정할 때에는 Kashiwara와 Schapira가 $Rf_!$의 유한 cohomological amplitude를 이용해 명시적 kernel로 $f^!$을 구성하였으며 ([KS], §3.1), 추상적 형식의 차원에서는 Scholze의 정리가 같은 결과를 준다 ([Sch]). 어느 구성에서나 $f^!$은 [정의 6](#def6){: data-lid="nd7bp" }의 adjunction으로 유일하게 결정된다.

$f^!$은 일반적으로 $f^{-1}$과 전혀 다른 functor이다. 그러나 $f$가 적당히 smooth한 경우, 두 functor는 fiber 차원만큼의 shift와 orientation에 의한 torsion을 빼면 일치한다. 이것이 Poincaré–Verdier duality의 국소적 형태이다. 여기서 $f:X\rightarrow Y$가 fiber가 $d$차원인 *topological submersion*이라는 것은, $X$의 각 점이 어떤 열린집합 $V\subseteq Y$에 대해 $\mathbb{R}^d\times V$와 homeomorphic한 열린근방을 가지고 그 위에서 $f$가 사영 $\mathbb{R}^d\times V\rightarrow V\hookrightarrow Y$로 주어지는 것이다.

::: 정리 7 (smooth 경우)
$f: X \rightarrow Y$가 fiber가 $d$차원 topological manifold인 topological submersion이라 하자. 그럼 rank $1$인 $\mathbb{Z}$-local system $\operatorname{or}_{X/Y}$ (상대 orientation sheaf)가 존재하여 임의의 $\mathcal{G}^\bullet \in D(\Sh(Y))$에 대해 자연스러운 동형

$$f^! \mathcal{G}^\bullet \cong f^{-1}\mathcal{G}^\bullet \otimes \operatorname{or}_{X/Y}[d]$$

이 성립한다. 특히 $f$의 fiber가 orientable하게 일관되게 방향지어지면 $\operatorname{or}_{X/Y} \cong \mathbb{Z}_X$이고 $f^! \mathcal{G}^\bullet \cong f^{-1}\mathcal{G}^\bullet[d]$이다.
:::
::: 증명
이 증명은 뒤의 [정리 8](#thm8){: data-lid="q1ltd" }, [정리 9](#thm9){: data-lid="vdr3j" }, [예시 12](#ex12){: data-lid="738h2" }를 쓴다. 이들의 증명과 계산은 [정리 2](#thm2){: data-lid="mmbfv" }, [정의 6](#def6){: data-lid="s5b3m" } 직후에 본 direct sum과의 교환, [정리 10](#thm10){: data-lid="ipzyv" }의 첫째 triangle만을 쓰고 이 정리를 쓰지 않으므로 순환은 없다. 먼저 비교할 morphism을 잡는다. [정리 9](#thm9){: data-lid="vkdel" }와 수반의 counit $Rf_!f^!\mathbb{Z}_Y\rightarrow\mathbb{Z}_Y$를 합성하면

$$Rf_!(f^{-1}\mathcal{G}^\bullet\otimes^L f^!\mathbb{Z}_Y)\cong\mathcal{G}^\bullet\otimes^L Rf_!f^!\mathbb{Z}_Y\rightarrow\mathcal{G}^\bullet$$

이고, 이는 [정의 6](#def6){: data-lid="2kkn1" }에 의해 $X$ 위의 morphism $f^{-1}\mathcal{G}^\bullet\otimes^L f^!\mathbb{Z}_Y\rightarrow f^!\mathcal{G}^\bullet$에 대응한다. 이를 $\theta_\mathcal{G}$로 적자. $\theta_\mathcal{G}$는 $\mathcal{G}^\bullet$에 대해 자연스럽다. 이제 $\theta_\mathcal{G}$가 동형이라는 것과, $f^!\mathbb{Z}_Y$의 cohomology sheaf가 degree $-d$에만 있고 그것이 rank $1$ local system이라는 것을 보이면 된다. 둘 다 $X$ 위에서 국소적인 문제이다. Open embedding $j$에 대해서는 $Rj_!=j_!$이 $j^{-1}$의 왼쪽 수반이므로 $j^!\cong j^{-1}$이고, 따라서 $f^!$은 열린집합으로의 restriction과 교환한다. 그러므로 $f$가 사영 $\mathbb{R}^d \times Y \rightarrow Y$라 해도 된다.

열린 공 $B\subseteq\mathbb{R}^d$와 열린집합 $V\subseteq Y$에 대해 $j:B\times V\hookrightarrow X$와 $k:V\hookrightarrow Y$를 open embedding이라 하자. $R\Gamma_c(B, \mathbb{Z})\cong\mathbb{Z}[-d]$이므로 ([예시 12](#ex12){: data-lid="3p2iv" }에서 직접 계산한다) [정리 8](#thm8){: data-lid="rrt8w" }에 의해 $Rf_!j_!\mathbb{Z}_{B\times V}\cong k_!\mathbb{Z}_V[-d]$이고, $B$의 방향을 하나 고정하면 이 동형이 정해진다. 수반에 의해

$$R\Gamma(B\times V,f^!\mathcal{G}^\bullet)\cong R\Hom(j_!\mathbb{Z}_{B\times V},f^!\mathcal{G}^\bullet)\cong R\Hom(k_!\mathbb{Z}_V[-d],\mathcal{G}^\bullet)\cong R\Gamma(V,\mathcal{G}^\bullet)[d]$$

이다. 중심이 같은 더 작은 공 $B'\subseteq B$에 대해 $B\setminus B'\cong S^{d-1}\times[0,1)$의 compactly supported cohomology는 $0$이므로 $R\Gamma_c(B',\mathbb{Z})\rightarrow R\Gamma_c(B,\mathbb{Z})$는 동형이고, 따라서 위의 동형들은 $B$와 $V$를 줄이는 restriction과 호환된다. 이제 $B$와 $V$에 대한 colimit을 취하면 점 $(t,y)$에서의 stalk는 $(f^!\mathcal{G}^\bullet)_{(t,y)}\cong\mathcal{G}^\bullet_y[d]$이다. 특히 $\mathcal{G}^\bullet=\mathbb{Z}_Y$로 두면 $1\in H^0(Y,\mathbb{Z})$에 대응하는 morphism $u:\mathbb{Z}_X[d]\rightarrow f^!\mathbb{Z}_Y$이 모든 stalk에서 동형이므로 $f^!\mathbb{Z}_Y\cong\mathbb{Z}_X[d]$이다.

이 동일시 아래에서 $\theta_\mathcal{G}$의 stalk를 계산하자. $H^m(V,\mathcal{G}^\bullet)$의 원소를 morphism $s:k_!\mathbb{Z}_V\rightarrow\mathcal{G}^\bullet[m]$으로 보고, $P=j_!\mathbb{Z}_{B\times V}$라 하자. $P\cong f^{-1}k_!\mathbb{Z}_V\otimes P$이고, $u$의 $B\times V$로의 restriction은 morphism $P[d]\rightarrow f^!\mathbb{Z}_Y$를 준다. 이를 다시 $u$로 적으면 section $f^{-1}s\otimes u$의 $\theta_\mathcal{G}$에 의한 image는

$$P[d]\cong f^{-1}k_!\mathbb{Z}_V\otimes P[d]\xrightarrow{f^{-1}s\otimes u}f^{-1}\mathcal{G}^\bullet[m]\otimes^Lf^!\mathbb{Z}_Y\xrightarrow{\theta_\mathcal{G}}f^!\mathcal{G}^\bullet[m]$$

이다. $\theta_\mathcal{G}$의 정의와 [정리 9](#thm9){: data-lid="uaqte" }의 naturality에 의해, 수반에서 이 합성에 대응하는 morphism은

$$Rf_!P[d]\cong k_!\mathbb{Z}_V\otimes Rf_!P[d]\xrightarrow{s\otimes u'}\mathcal{G}^\bullet[m]\otimes\mathbb{Z}_Y=\mathcal{G}^\bullet[m]$$

이다. 여기서 $u'$은 $u$에 대응하는 morphism, 즉 $Rf_!P[d]\cong k_!\mathbb{Z}_V\rightarrow\mathbb{Z}_Y$이다. 따라서 이 합성은 동형 $Rf_!P[d]\cong k_!\mathbb{Z}_V$와 $s$의 합성이고, 이는 바로 위의 동형 $R\Gamma(V,\mathcal{G}^\bullet)[d]\cong R\Gamma(B\times V,f^!\mathcal{G}^\bullet)$에서 $s$에 대응하는 원소이다. $B$와 $V$에 대한 colimit을 취하면, $\theta_\mathcal{G}$의 점 $(t,y)$에서의 stalk는 위에서 구한 동형 $\mathcal{G}^\bullet_y[d]\cong(f^!\mathcal{G}^\bullet)_{(t,y)}$이다.

이제 일반적인 $f$에 대해 $\operatorname{or}_{X/Y}:=\mathcal{H}^{-d}(f^!\mathbb{Z}_Y)$로 두면 이는 rank $1$ local system이고 $f^!\mathbb{Z}_Y\cong\operatorname{or}_{X/Y}[d]$이므로 원하는 동형을 얻는다. $\operatorname{or}_{X/Y}$의 stalk $\mathbb{Z}$의 두 generator는 fiber의 국소적인 두 방향에 대응하며, 국소 chart를 이어 붙일 때 생기는 방향의 부호가 그 monodromy로 나타난다.
:::

$Y = \{\ast\}$이고 $X$가 $d$차원 manifold인 특수한 경우, $\omega_X := a_X^! \mathbb{Z} \cong \operatorname{or}_X[d]$를 $X$의 *dualizing complex*라 부른다. $X$가 orientable하면 $\omega_X \cong \mathbb{Z}_X[d]$이며, 이 동형이 곧 manifold의 Poincaré duality를 sheaf 차원에서 진술하는 형태이다. 일반적인 (manifold가 아닐 수 있는) 공간에 대해서도 $\omega_X = a_X^! \mathbb{Z}$가 정의되어 dualizing complex의 역할을 하며, 이를 이용한 $R\mathcal{H}om(-, \omega_X)$ 형태의 duality가 Verdier duality이다.

Complex manifold의 경우를 별도로 언급할 필요가 있다. $f$가 복소 상대 차원 $m$인 regular submersion이면 실 차원으로는 $d = 2m$이고, complex manifold는 표준적으로 방향지어지므로 $\operatorname{or}_{X/Y} \cong \mathbb{Z}_X$이며 $f^! \mathcal{G}^\bullet \cong f^{-1}\mathcal{G}^\bullet[2m]$이 된다. Degree 이동이 복소 차원의 두 배인 것은 이 글에서 다루는 cohomology가 실 위상 cohomology이기 때문이다.

## 여섯 함자 형식

이제 여섯 functor가 모두 갖추어졌다. Continuous map $f: X \rightarrow Y$에 대한 네 개의 functor $Lf^\ast = f^{-1}$, $Rf_\ast$, $Rf_!$, $f^!$과, 각 공간 $X$ 위에서 내부적으로 정의되는 두 개의 functor $\otimes^L$, $R\mathcal{H}om$이 그것이다. 이들 사이의 가장 기본적인 관계는 두 쌍의 adjunction이다. 첫째 쌍 $(Lf^\ast, Rf_\ast)$은 [§층의 유도 범주와 유도 functor, ⁋정리 9](/ko/math/sheaf_theory/derived_category_of_sheaves#thm9){: data-lid="st5us" }에서 이미 확립하였고, 둘째 쌍 $(Rf_!, f^!)$은 [정의 6](#def6){: data-lid="o7kvw" }에서 정의에 의해 성립한다. 각 공간 위의 내부 adjunction $(- \otimes^L \mathcal{G}, R\mathcal{H}om(\mathcal{G}, -))$은 [§층의 유도 범주와 유도 functor, ⁋명제 8](/ko/math/sheaf_theory/derived_category_of_sheaves#prop8){: data-lid="q0vyj" }의 derived tensor-hom adjunction이다.

Six-functor formalism의 위력은 이 functor들이 서로 다른 공간 사이를 오갈 때 호환되는 방식, 즉 base change와 projection formula에서 드러난다. 먼저 고유 받음이 임의의 base change와 교환한다는 것을 본다. 이것이 [정리 2](#thm2){: data-lid="swmsf" }를 비proper map까지 확장한 형태이며, $Rf_!$을 도입한 가장 큰 보상이다.

::: 정리 8 (고유 받음의 base change)
[정리 2](#thm2){: data-lid="m41f8" }와 같은 cartesian square $X' = X \times_Y Y'$가 사영 $g': X' \rightarrow X$, $f': X' \rightarrow Y'$와 함께 주어졌다 하자. $f$가 compactifiable이면 $f'$도 그러하며, 임의의 연속함수 $g$에 대해 자연스러운 동형

$$g^{-1} Rf_! \cong Rf'_! (g')^{-1}$$

이 성립한다. 동치로, $\mathcal{F}^\bullet \in D(\Sh(X))$의 고유 받음의 stalk는 각 $y \in Y$에서 fiber 위의 compactly supported cohomology

$$(Rf_! \mathcal{F}^\bullet)_y \cong R\Gamma_c(f^{-1}(y), \mathcal{F}^\bullet\vert_{f^{-1}(y)})$$

로 주어진다.
:::
::: 증명
$f = p \circ j$를 compactification이라 하자. Base change로 얻은 $f' = p' \circ j'$도 compactification이 되며, 여기서 $j': X' \hookrightarrow \overline{X}'= \overline{X} \times_Y Y'$, $p': \overline{X}' \rightarrow Y'$이다. 두 단계로 나누어 본다. Open embedding의 extension by zero는 base change와 교환한다. 즉 $\overline{X}' \rightarrow \overline{X}$를 $g''$이라 적으면 $(g'')^{-1} j_! \cong j'_! (g')^{-1}$이다. $j'^{-1}(g'')^{-1}j_!=(g')^{-1}j^{-1}j_!=(g')^{-1}$이므로 수반 $(j'_!,j'^{-1})$이 morphism $j'_!(g')^{-1}\rightarrow(g'')^{-1}j_!$을 주고, 이는 $X'$ 위에서 항등이며 그 보충집합 위에서는 양변의 stalk가 $0$이므로 동형이다. 한편 proper $p$에 대한 base change는 [정리 2](#thm2){: data-lid="pul49" }이며, 그 증명 직후에 보았듯이 이는 $D(\Sh(\overline{X}))$ 전체에서 성립한다. 두 교환을 합성하면

$$g^{-1} Rf_! = g^{-1} Rp_\ast j_! \cong Rp'_\ast (g'')^{-1} j_! \cong Rp'_\ast j'_! (g')^{-1} = Rf'_! (g')^{-1}$$

을 얻는다. Stalk 공식은 $Y' = \{y\}$로 둔 특수한 경우이며, 이때 $Rf'_!$은 fiber $f^{-1}(y)$의 구조 morphism $a: f^{-1}(y) \rightarrow \{y\}$에 대한 $Ra_! = R\Gamma_c(f^{-1}(y), -)$이다.
:::

Stalk 공식 $(Rf_! \mathcal{F})_y \cong R\Gamma_c(f^{-1}(y), \mathcal{F}\vert)$은 고유 받음의 본질을 가장 직접적으로 드러낸다. 통상적 받음의 stalk가 작은 근방 위의 cohomology의 colimit이었던 데 반해, 고유 받음의 stalk는 fiber 위의 compactly supported cohomology 그 자체이며 근방으로 새어 나가는 정보가 없다. Base change 동형은 이 fiber별 묘사가 fiber product 아래에서 fiber가 보존된다는 위상적 사실의 직접적 귀결일 뿐이다. 이 점에서 $Rf_!$은 $Rf_\ast$보다 기하학적으로 다루기 쉽다.

다음으로 고유 받음과 tensor product 사이의 호환을 진술하는 projection formula를 본다. 이는 $Rf_!$이 $Y$ 위의 대상에 의한 tensor를 <em-ko>통과시킨다</em-ko>는 것으로, $Rf_!$이 $D(\Sh(Y))$-module functor임을 표현한다.

::: 정리 9 (projection formula)
Compactifiable map $f: X \rightarrow Y$와 $\mathcal{F}^\bullet \in D(\Sh(X))$, $\mathcal{G}^\bullet \in D(\Sh(Y))$에 대해 자연스러운 동형

$$Rf_!(\mathcal{F}^\bullet \otimes^L f^{-1}\mathcal{G}^\bullet) \cong Rf_! \mathcal{F}^\bullet \otimes^L \mathcal{G}^\bullet$$

이 성립한다.
:::
::: 증명
먼저 우변에서 좌변으로 가는 morphism을 만든다. $f = p \circ j$를 compactification이라 하자. $\overline{X}$ 위의 임의의 $\mathcal{A}^\bullet$에 대해 수반 $(p^{-1},Rp_\ast)$의 counit이 주는

$$p^{-1}(Rp_\ast\mathcal{A}^\bullet\otimes^L\mathcal{G}^\bullet)\cong p^{-1}Rp_\ast\mathcal{A}^\bullet\otimes^L p^{-1}\mathcal{G}^\bullet\rightarrow\mathcal{A}^\bullet\otimes^L p^{-1}\mathcal{G}^\bullet$$

은 morphism $Rp_\ast\mathcal{A}^\bullet\otimes^L\mathcal{G}^\bullet\rightarrow Rp_\ast(\mathcal{A}^\bullet\otimes^L p^{-1}\mathcal{G}^\bullet)$에 대응한다. 한편 $\overline{X}$ 위의 $\mathcal{K}^\bullet$에 대해 수반 $(j_!,j^{-1})$이 주는 morphism $j_!(\mathcal{F}^\bullet\otimes^L j^{-1}\mathcal{K}^\bullet)\rightarrow j_!\mathcal{F}^\bullet\otimes^L\mathcal{K}^\bullet$은 $X$ 위에서 항등이고 그 보충집합에서 양변의 stalk가 $0$이므로 동형이다. $\mathcal{A}^\bullet=j_!\mathcal{F}^\bullet$, $\mathcal{K}^\bullet=p^{-1}\mathcal{G}^\bullet$으로 두고 둘을 합성하면

$$Rf_!\mathcal{F}^\bullet\otimes^L\mathcal{G}^\bullet\rightarrow Rp_\ast(j_!\mathcal{F}^\bullet\otimes^L p^{-1}\mathcal{G}^\bullet)\cong Rp_\ast j_!(\mathcal{F}^\bullet\otimes^L f^{-1}\mathcal{G}^\bullet)=Rf_!(\mathcal{F}^\bullet\otimes^L f^{-1}\mathcal{G}^\bullet)$$

을 얻는다.

이 morphism이 동형임은 [§층의 유도 범주와 유도 functor, ⁋명제 1](/ko/math/sheaf_theory/derived_category_of_sheaves#prop1){: data-lid="3qs5d" }에 의해 stalk에서 확인하면 된다. $y \in Y$에서 [정리 8](#thm8){: data-lid="537ba" }의 stalk 공식을 쓰면, $f^{-1}\mathcal{G}^\bullet$을 fiber로 제한한 것은 $M=\mathcal{G}^\bullet_y$로 만들어진 상수 sheaf의 complex이므로 stalk 사이의 morphism은

$$R\Gamma_c(f^{-1}(y), \mathcal{F}^\bullet\vert_{f^{-1}(y)}) \otimes^L M\rightarrow R\Gamma_c\big(f^{-1}(y), \mathcal{F}^\bullet\vert_{f^{-1}(y)}\otimes^L M\big)$$

이다. $R\Gamma_c$가 direct sum과 교환하므로 ([정의 6](#def6){: data-lid="xa9hb" } 직후) 이것이 동형이 되는 $M\in D(\Ab)$들은 shift와 mapping cone, direct sum에 대해 닫혀 있고 $M=\mathbb{Z}$를 포함한다. 임의의 $M$은 $\mathbb{Z}$로부터 이 조작들로 얻어진다. 각 $H^i(M)$은 free abelian group들의 exact sequence $0\rightarrow F_1\rightarrow F_0\rightarrow H^i(M)\rightarrow0$을 가지므로 free abelian group 사이의 morphism의 mapping cone이고, $F_0\rightarrow H^i(M)$을 $F_0\rightarrow\ker d^i$로 lift한 뒤 그 $F_1$로의 restriction을 $M^{i-1}$로 lift하면 $H^i(M)[-i]\rightarrow M$을 얻어 $M\cong\bigoplus_iH^i(M)[-i]$이기 때문이다. 따라서 위의 morphism은 항상 동형이다.
:::

Projection formula는 $f^!$에 대한 형태로도 옮겨 쓸 수 있다. 두 adjunction $(Rf_!, f^!)$과 tensor-hom adjunction을 결합하면 $R\mathcal{H}om(Rf_! \mathcal{F}, \mathcal{G}) \cong Rf_\ast R\mathcal{H}om(\mathcal{F}, f^! \mathcal{G})$이라는 국소적 Verdier duality가 나오는데, 이는 projection formula와 base change, 그리고 두 adjunction이 함께 작동하는 형식의 정점이다. 다음 글에서 이를 증명한다.

## 열린-닫힌 분해와 recollement

Six-functor formalism이 가장 구체적으로 드러나는 상황은 공간을 열린 부분과 닫힌 부분으로 쪼갤 때이다. $X$의 닫힌 부분공간 $i: Z \hookrightarrow X$와 그 보충집합인 열린 부분공간 $j: U = X \setminus Z \hookrightarrow X$를 생각하자. Closed embedding $i$는 proper이므로 [따름정리 4](#cor4){: data-lid="nv8kq" }에 의해 $i_! = i_\ast$이고, open embedding $j$에 대해서는 extension by zero $j_!$과 통상적 받음 $Rj_\ast$이 모두 있다. 이 morphism들이 만들어 내는 functor들은 두 개의 distinguished triangle로 엮인다.

::: 정리 10 (recollement triangle)
위의 열린-닫힌 분해에서 임의의 $\mathcal{F}^\bullet \in D(\Sh(X))$에 대해 다음 두 distinguished triangle이 $D(\Sh(X))$ 안에서 자연스럽게 존재한다.

$$j_! j^{-1} \mathcal{F}^\bullet \rightarrow \mathcal{F}^\bullet \rightarrow i_\ast i^{-1} \mathcal{F}^\bullet \xrightarrow{+1}$$

$$i_\ast i^! \mathcal{F}^\bullet \rightarrow \mathcal{F}^\bullet \rightarrow Rj_\ast j^{-1} \mathcal{F}^\bullet \xrightarrow{+1}$$
:::
::: 증명
첫째 triangle은 sheaf의 short exact sequence

$$0 \rightarrow j_! j^{-1} \mathcal{F} \rightarrow \mathcal{F} \rightarrow i_\ast i^{-1} \mathcal{F} \rightarrow 0$$

에서 온다. 이 sequence의 exactness는 stalk에서 확인한다 ([§층의 유도 범주와 유도 functor, ⁋명제 1](/ko/math/sheaf_theory/derived_category_of_sheaves#prop1){: data-lid="z8gnr" }). 점 $x \in U$에서는 $(j_! j^{-1}\mathcal{F})_x = \mathcal{F}_x$이고 $(i_\ast i^{-1}\mathcal{F})_x = 0$이므로 sequence가 $0 \rightarrow \mathcal{F}_x \rightarrow \mathcal{F}_x \rightarrow 0 \rightarrow 0$이 되어 exact이고, 점 $x \in Z$에서는 extension by zero의 정의에 의해 $(j_! j^{-1}\mathcal{F})_x = 0$이고 $(i_\ast i^{-1}\mathcal{F})_x = \mathcal{F}_x$이므로 $0 \rightarrow 0 \rightarrow \mathcal{F}_x \rightarrow \mathcal{F}_x \rightarrow 0$이 되어 exact이다. Abelian category의 short exact sequence는 derived category에서 distinguished triangle을 낳으므로 첫째 triangle이 성립한다.

둘째 triangle은 첫째 것과 쌍대이다. Sheaf $\mathcal{F}$에 대해 support가 $Z$ 안에 놓인 section들의 subsheaf를 $\Gamma_Z\mathcal{F}$로 적자. 즉 $\Gamma_Z\mathcal{F}(V)=\ker(\mathcal{F}(V)\rightarrow\mathcal{F}(V\cap U))$이다. $i_\ast\mathcal{G}$에서 $\mathcal{F}$로의 morphism의 image는 support가 $Z$에 있으므로 $\Gamma_Z\mathcal{F}$에 들어가고, $\Gamma_Z\mathcal{F}\cong i_\ast i^{-1}\Gamma_Z\mathcal{F}$이므로

$$\Hom(i_\ast\mathcal{G},\mathcal{F})\cong\Hom(i_\ast\mathcal{G},i_\ast i^{-1}\Gamma_Z\mathcal{F})\cong\Hom(\mathcal{G},i^{-1}\Gamma_Z\mathcal{F})$$

이다. 즉 $i^{-1}\Gamma_Z$는 exact functor $i_\ast$의 오른쪽 수반이다. 따라서 $i^{-1}\Gamma_Z$는 $K$-injective complex를 $K$-injective complex로 보내고, $\mathcal{F}^\bullet$의 $K$-injective resolution $\mathcal{I}^\bullet$에 대해 $i^{-1}\Gamma_Z\mathcal{I}^\bullet$이 $D(\Sh(X))$에서 $i_\ast=Ri_!$의 오른쪽 수반을 준다. 오른쪽 수반의 유일성에 의해 $i^!\mathcal{F}^\bullet\cong i^{-1}\Gamma_Z\mathcal{I}^\bullet$이고 $i_\ast i^!\mathcal{F}^\bullet\cong\Gamma_Z\mathcal{I}^\bullet$이다.

이제 $\mathcal{I}^\bullet$의 각 항이 injective라 하자. Injective sheaf $\mathcal{I}$는 flasque이므로 ([\[대수다양체\] §층 코호몰로지, ⁋보조정리 9](/ko/math/algebraic_varieties/sheaf_cohomology#lem9){: data-lid="8mxjo" }) $\mathcal{I}(V)\rightarrow\mathcal{I}(V\cap U)=j_\ast j^{-1}\mathcal{I}(V)$가 모든 열린집합 $V$에 대해 전사이고, 따라서 complex의 short exact sequence

$$0 \rightarrow \Gamma_Z \mathcal{I}^\bullet \rightarrow \mathcal{I}^\bullet \rightarrow j_\ast j^{-1}\mathcal{I}^\bullet\rightarrow0$$

을 얻는다. $j^{-1}$은 exact functor $j_!$의 오른쪽 수반이므로 $j^{-1}\mathcal{I}^\bullet$은 $K$-injective이고, 따라서 마지막 항은 $Rj_\ast j^{-1}\mathcal{F}^\bullet$이다. 이 short exact sequence가 둘째 triangle을 준다.
:::

두 triangle은 같은 분해를 서로 다른 방향에서 본 것이다. 첫째 triangle은 $\mathcal{F}$를 열린 쪽에서 $0$으로 연장한 부분과 닫힌 쪽으로 제한한 부분으로 쪼개고, 둘째 triangle은 닫힌 쪽에 support를 가진 부분과 열린 쪽으로 제한한 뒤 밀어낸 부분으로 쪼갠다. $X$가 compact인 경우 첫째 triangle에 $R\Gamma(X, -)$를 적용하면 열린 부분 $U$의 compactly supported cohomology가 들어가는 long exact sequence가 나온다. 여기에 쓰이는 compactly supported cohomology를 독립된 정의로 적어 둔다.

::: 정의 11
위상공간 $X$의 구조 morphism $a_X: X \rightarrow \{\ast\}$에 대해, $\mathcal{F}^\bullet \in D(\Sh(X))$의 *compactly supported cohomology<sub>콤팩트 지지 코호몰로지</sub>*를

$$R\Gamma_c(X, \mathcal{F}^\bullet) := R(a_X)_! \mathcal{F}^\bullet$$

로 정의하고, 그 cohomology를 $H^k_c(X, \mathcal{F}^\bullet) := H^k(R\Gamma_c(X, \mathcal{F}^\bullet))$로 적는다.
:::

[정의 1](#def1){: data-lid="pf23o" } 직후에 보았듯이 $a_X$의 compactification은 one-point compactification $j: X \hookrightarrow \overline{X} = X \cup \{\infty\}$으로 주어지므로, compactly supported cohomology는

$$R\Gamma_c(X, \mathcal{F}) = R\Gamma(\overline{X}, j_! \mathcal{F})$$

로 계산된다. 즉 $\mathcal{F}$를 무한대 점에서 $0$이 되도록 연장한 뒤 compact space $\overline{X}$ 위의 통상적 cohomology를 취하는 것이다. $X$가 이미 compact이면 [따름정리 4](#cor4){: data-lid="kbsp2" }에 의해 $R\Gamma_c = R\Gamma$이고, 비콤팩트 공간에서 무한대 점의 추가가 두 cohomology의 차이를 만든다. $\mathcal{F}$가 $\overline{X}$ 위의 sheaf $\overline{\mathcal{F}}$의 restriction $\mathcal{F} = j^{-1}\overline{\mathcal{F}}$으로 주어진 경우, 첫째 recollement triangle에서 $Z = \{\infty\}$, $U = X$로 두고 $\overline{\mathcal{F}}$에 $R\Gamma(\overline{X}, -)$를 적용하면

$$\cdots \rightarrow H^k_c(X, \mathcal{F}) \rightarrow H^k(\overline{X}, \overline{\mathcal{F}}) \rightarrow H^k(\{\infty\}, \overline{\mathcal{F}}_\infty) \rightarrow H^{k+1}_c(X, \mathcal{F}) \rightarrow \cdots$$

형태의 long exact sequence를 얻는데, 다음 절에서 이를 직접 활용한다.

## Compactly supported cohomology의 계산

지금까지의 형식을 구체적 계산으로 점검한다. 비콤팩트 공간 위의 상수 sheaf에 대해 $R\Gamma$와 $R\Gamma_c$가 어떻게 갈라지는지, 그리고 compactification을 통해 $R\Gamma_c$가 어떻게 계산되는지를 보인다. 모든 계수는 $\mathbb{Z}$로 한다.

::: 예시 12
열린 구간 $U = (0, 1)$, affine line $\mathbb{A}^1 = \mathbb{C}$, 사영 직선 $\mathbb{P}^1$ 위의 상수 sheaf의 compactly supported cohomology를 계산하고, 통상적 cohomology와 대조한다. 일반화로 $\mathbb{R}^n$에 대한 $R\Gamma_c(\mathbb{R}^n, \mathbb{Z}) \cong \mathbb{Z}[-n]$을 얻는다.
:::

먼저 열린 구간 $U = (0, 1)$을 다룬다. 통상적 cohomology는 $U$가 가축이므로 $H^0(U, \mathbb{Z}) = \mathbb{Z}$, $H^k(U, \mathbb{Z}) = 0$ ($k \geq 1$)으로 degree $0$에 집중된다. Compactly supported cohomology를 계산하기 위해 compactification $j: (0,1) \hookrightarrow [0,1]$을 택하자. 이는 open embedding이고 닫힌 보충집합은 두 끝점 $\partial = \{0, 1\}$, 곧 closed embedding $i: \{0,1\} \hookrightarrow [0,1]$이다. 상수 sheaf $\mathbb{Z}_{[0,1]}$에 대한 첫째 recollement triangle ([정리 10](#thm10){: data-lid="u3p3l" })

$$j_! \mathbb{Z}_U \rightarrow \mathbb{Z}_{[0,1]} \rightarrow i_\ast \mathbb{Z}_\partial \xrightarrow{+1}$$

에 $R\Gamma([0,1], -)$을 적용한다. $[0,1]$이 가축이므로 $R\Gamma([0,1], \mathbb{Z}) = \mathbb{Z}$ (degree $0$)이고, $R\Gamma([0,1], i_\ast \mathbb{Z}_\partial) = R\Gamma(\partial, \mathbb{Z}) = \mathbb{Z}^2$ (degree $0$)이다. 또 $R\Gamma([0,1], j_! \mathbb{Z}_U) = R\Gamma_c(U, \mathbb{Z})$이다. 따라서 long exact sequence는

$$0 \rightarrow H^0_c(U) \rightarrow H^0([0,1]) = \mathbb{Z} \xrightarrow{\rho} H^0(\partial) = \mathbb{Z}^2 \rightarrow H^1_c(U) \rightarrow H^1([0,1]) = 0$$

이 된다. Restriction map $\rho$는 대역적 상수 $a$를 두 끝점에서의 값 $(a, a)$로 보내는 diagonal embedding이므로 단사이고, 그 cokernel은 $\mathbb{Z}^2 / \{(a,a)\} \cong \mathbb{Z}$이다. 그러므로

$$H^0_c(U, \mathbb{Z}) = \ker \rho = 0, \qquad H^1_c(U, \mathbb{Z}) = \coker \rho \cong \mathbb{Z}$$

이고, $R\Gamma_c((0,1), \mathbb{Z}) \cong \mathbb{Z}[-1]$이 degree $1$에 집중된다. 이는 통상적 cohomology가 degree $0$에 있던 것과 정반대이며, $1$차원 (방향지어진) manifold $U$에 대한 Poincaré duality $H^k_c(U) \cong H^{1-k}(U)^\vee$를 그대로 구현한다.

이 계산은 곧바로 일반화된다. 공간 $X$와 $Y$, 사영 $\pi:X\times Y\rightarrow Y$에 대해 [정리 8](#thm8){: data-lid="96y8a" }에 의하여 $R\pi_!\mathbb{Z}_{X\times Y}\cong a_Y^{-1}R\Gamma_c(X,\mathbb{Z})$이므로, [명제 5](#prop5){: data-lid="nhne0" }와 [정리 9](#thm9){: data-lid="9poca" }로부터 Künneth 공식

$$R\Gamma_c(X\times Y,\mathbb{Z})\cong R\Gamma_c(Y,\mathbb{Z}_Y\otimes^La_Y^{-1}R\Gamma_c(X,\mathbb{Z}))\cong R\Gamma_c(X,\mathbb{Z})\otimes^LR\Gamma_c(Y,\mathbb{Z})$$

을 얻는다. $\mathbb{R} \cong (0,1)$이므로 $R\Gamma_c(\mathbb{R}, \mathbb{Z}) \cong \mathbb{Z}[-1]$이고, 따라서

$$R\Gamma_c(\mathbb{R}^n, \mathbb{Z}) \cong R\Gamma_c(\mathbb{R}, \mathbb{Z})^{\otimes n} \cong \mathbb{Z}[-n]$$

이 degree $n$에 집중된다. 이 사실이 바로 [정리 7](#thm7){: data-lid="bbed8" }의 증명에서 $a^! \mathbb{Z} \cong \mathbb{Z}[d]$를 이끌어 낸 국소 계산이며, manifold의 dualizing complex가 $\mathbb{Z}_X[d]$인 근원이다.

이제 복소 직선들을 다룬다. Affine line $\mathbb{A}^1 = \mathbb{C} \cong \mathbb{R}^2$에 대해서는 위의 결과로부터 곧바로

$$R\Gamma_c(\mathbb{A}^1, \mathbb{Z}) \cong \mathbb{Z}[-2], \qquad H^0_c = H^1_c = 0, \quad H^2_c \cong \mathbb{Z}$$

이다. 한편 사영 직선 $\mathbb{P}^1 \cong S^2$는 compact이므로 [따름정리 4](#cor4){: data-lid="hzen5" }에 의해 $R\Gamma_c(\mathbb{P}^1, \mathbb{Z}) = R\Gamma(\mathbb{P}^1, \mathbb{Z})$이고, 이는 $2$차원 구면의 cohomology

$$H^0(\mathbb{P}^1, \mathbb{Z}) = \mathbb{Z}, \qquad H^1(\mathbb{P}^1, \mathbb{Z}) = 0, \qquad H^2(\mathbb{P}^1, \mathbb{Z}) = \mathbb{Z}$$

이다. 두 결과는 compactification $\mathbb{P}^1 = \mathbb{A}^1 \cup \{\infty\}$을 통한 recollement triangle로 일관되게 연결된다. Open embedding $j: \mathbb{A}^1 \hookrightarrow \mathbb{P}^1$과 closed embedding $i: \{\infty\} \hookrightarrow \mathbb{P}^1$에 대한 triangle $j_! \mathbb{Z}_{\mathbb{A}^1} \rightarrow \mathbb{Z}_{\mathbb{P}^1} \rightarrow i_\ast \mathbb{Z}_\infty \xrightarrow{+1}$에 $R\Gamma(\mathbb{P}^1, -)$을 적용하면 long exact sequence

$$0 \rightarrow H^0_c(\mathbb{A}^1) \rightarrow H^0(\mathbb{P}^1) = \mathbb{Z} \xrightarrow{\rho} H^0(\{\infty\}) = \mathbb{Z} \rightarrow H^1_c(\mathbb{A}^1) \rightarrow H^1(\mathbb{P}^1) = 0$$

$$0 \rightarrow H^2_c(\mathbb{A}^1) \rightarrow H^2(\mathbb{P}^1) = \mathbb{Z} \rightarrow H^2(\{\infty\}) = 0$$

을 얻는다. 첫 줄의 restriction map $\rho: \mathbb{Z} \rightarrow \mathbb{Z}$는 대역적 상수를 한 점 $\infty$에서의 값으로 보내는 동형이므로 $H^0_c(\mathbb{A}^1) = \ker \rho = 0$, $H^1_c(\mathbb{A}^1) = \coker \rho = 0$이고, 둘째 줄에서 $H^2_c(\mathbb{A}^1) \cong H^2(\mathbb{P}^1) = \mathbb{Z}$이다. 이는 앞서 $\mathbb{R}^2$로부터 얻은 $R\Gamma_c(\mathbb{A}^1, \mathbb{Z}) \cong \mathbb{Z}[-2]$와 정확히 일치한다.

이 대조가 고유 받음의 역할을 선명하게 보여 준다. Compact한 $\mathbb{P}^1$에서는 $Rf_! = Rf_\ast$이어서 두 cohomology가 같지만, 비콤팩트한 $\mathbb{A}^1$에서는 $H^0$이 통상적 cohomology에서는 $\mathbb{Z}$였다가 compactly supported cohomology에서는 $0$으로 사라지고 대신 최고 degree $H^2_c$가 $\mathbb{Z}$로 살아난다. 무한대 점을 추가하는 compactification이 정확히 degree $0$의 대역적 단면을 제거하고 최고 degree의 class를 생성하며, 이 메커니즘이 $Rf_!$과 그 수반 $f^!$을 통해 비콤팩트 공간의 Poincaré–Verdier duality를 떠받친다.

---

**참고문헌**

**[KS]** M. Kashiwara, P. Schapira, *Sheaves on manifolds*, Springer, 1990.  
**[Dim]** A. Dimca, *Sheaves in topology*, Springer, 2004.  
**[SGA4]** M. Artin, A. Grothendieck, J.-L. Verdier, *Théorie des topos et cohomologie étale des schémas (SGA 4)*, Springer, 1972–1973.  
**[Sch]** P. Scholze, *Six-functor formalisms*, lecture notes.
