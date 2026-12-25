---
title: "천 특성류"
description: "복소 벡터다발의 뒤틀림을 재는 천 특성류를 공리적으로 정의하고, 직선다발과 splitting principle, 천 지표를 거쳐 접다발과 Euler 지표의 관계를 다룬다."
excerpt: "벡터다발의 Chern classes와 splitting principle"

categories: [Math / Algebraic Varieties]
permalink: /ko/math/algebraic_varieties/chern_classes
sidebar: 
    nav: "algebraic_varieties-ko"

date: 2026-05-12
weight: 22
published: false

---

Vector bundle은 algebraic geometry에서 기하적 대상을 다루는 핵심 도구이며, 이번 글에서는 주어진 vector bundle이 얼마나 뒤틀려 있는지를 재는 *Chern class*를 정의한다. 이는 complex vector bundle에 대해 정의되는 위상적·기하학적 불변량으로, 우리는 대수위상에서는 이를 Gysin sequence를 타고 내려오는 방식을 취했지만 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 6](/ko/math/algebraic_topology/characteristic_classes#def6){: data-lid="q1f64" }) 이번 글에서는 공리적인 접근으로 시작한다. 모든 논의는 적당한 base space $X$ 위의 complex vector bundle에 대해 이루어지며, cohomology는 $H^\bullet(X, \mathbb{Z})$를 사용한다. Cohomology convention상 $k$차 Chern class가 $2k$차 cohomology에 들어감을 기억하자.

## 천 특성류의 공리

::: 정의 1
Complex vector bundle $\mathcal{E} \rightarrow X$마다 cohomology class $c_i(\mathcal{E}) \in H^{2i}(X, \mathbb{Z})$가 주어지며, 이들을 *Chern class<sub>천 특성류</sub>*라 부른다. 이들은 다음 공리를 만족한다.

1. (*Naturality<sub>자연성</sub>*) 연속사상 $f: Y \rightarrow X$에 대하여 $c_i(f^{\ast}\mathcal{E}) = f^{\ast}c_i(\mathcal{E})$이다. 여기서 $f^{\ast}$은 cohomology에서의 pullback이다.
2. (*Whitney sum formula<sub>휘트니 합 공식</sub>*) 두 vector bundle $\mathcal{E}, \mathcal{F}$에 대하여 $c(\mathcal{E} \oplus \mathcal{F}) = c(\mathcal{E}) \smile c(\mathcal{F})$이다. 여기서 $c(\mathcal{E}) = \sum_{i \geq 0} c_i(\mathcal{E})$는 *total Chern class*이고 우변은 cup product이다.
3. (*Normalization*) $c_0(\mathcal{E})=1$이며, line bundle $\mathcal{L} \rightarrow X$에 대하여 $c(\mathcal{L}) = 1 + c_1(\mathcal{L})$이고, $\mathbb{P}^n$ 위의 hyperplane bundle $\mathcal{O}(1)$에 대하여 $c_1(\mathcal{O}(1))$은 hyperplane의 cycle class로 주어지는 $H^2(\mathbb{P}^n, \mathbb{Z}) \cong \mathbb{Z}$의 generator이다.
:::

공리는 Chern class를 직접 구성하지 않고 그것이 따라야 할 규칙만 못박는다. Naturality는 Chern class가 다발의 위상적 정보만에 의존함을, Whitney 공식은 direct sum을 곱으로 옮김을, normalization은 가장 단순한 다발인 line bundle에서의 값을 고정한다. 놀랍게도 이 세 규칙만으로 Chern class가 유일하게 결정되고 또 실제로 존재하는데, 이는 splitting principle을 확립한 뒤 [명제 6](#prop6){: data-lid="fp35m" }에서 증명한다. 한편 rank $r$ 다발에서는 $c_i(\mathcal{E}) = 0$ ($i > r$)이므로 total Chern class는 $c(\mathcal{E}) = 1 + c_1(\mathcal{E}) + \cdots + c_r(\mathcal{E})$로 끝난다.

Vector bundle들의 short exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow0$은 $\mathcal{E}$에 metric을 주면 complex vector bundle로서 split한다. 따라서 Whitney 공식은 $c(\mathcal{E})=c(\mathcal{E}')\smile c(\mathcal{E}'')$의 꼴로 short exact sequence에 대해서도 성립한다. 한편 algebraically closed field 위의 smooth variety $X$에 대해서는 cohomology 대신 Chow ring에 값을 갖는 Chern class $c_i(\mathcal{E})\in A^i(X)$가 정의되고 같은 공식들을 만족한다. ([\[교차이론\] §Segre class와 Chern class, ⁋정의 4](/ko/math/intersection_theory/chern_classes#def4){: data-lid="s8hvu" }, [\[교차이론\] §Segre class와 Chern class, ⁋정리 9](/ko/math/intersection_theory/chern_classes#thm9){: data-lid="ux4kr" }) $\mathbb{K}=\mathbb{C}$이면 cycle class map이 이를 위의 Chern class로 보낸다.

## Line bundle의 천 특성류

Chern class는 일반적으로 직접 계산하기 어렵지만, line bundle에 대해서는 완전히 기하학적으로 이해되며, 이 경우가 이후 모든 계산의 토대가 된다.

::: 명제 2
$X$가 smooth variety이고 $\mathcal{L} \rightarrow X$가 line bundle이라 하자. $\mathcal{L}$의 영이 아닌 rational section $s$의 divisor $D = \divisor(s)$에 대하여

$$c_1(\mathcal{L}) = [D] \in H^2(X, \mathbb{Z})$$

이며, 이 class는 $s$의 선택에 의존하지 않는다. 여기서 $[D]$는 divisor $D$의 cycle class이다. 특히 $\mathcal{L} = \mathcal{O}_X(D)$이면 $c_1(\mathcal{O}_X(D)) = [D]$이다.
:::

::: 증명
$X$를 analytic topology를 갖는 complex manifold로, $\mathcal{L}$을 그 위의 holomorphic line bundle로 보고, 이 증명에서 $\mathcal{O}_X$는 holomorphic function들의 sheaf를 뜻한다 하자. Exponential exact sequence

$$0 \rightarrow \mathbb{Z} \rightarrow \mathcal{O}_X \xrightarrow{f\mapsto e^{2\pi if}} \mathcal{O}_X^{\ast} \rightarrow 0$$

의 long exact sequence는 connecting homomorphism $\delta: H^1(X, \mathcal{O}_X^{\ast}) \rightarrow H^2(X, \mathbb{Z})$를 준다. Line bundle은 transition cocycle $\{g_{\alpha\beta}\} \in H^1(X, \mathcal{O}_X^{\ast})$로 분류되며 ([§선다발과 벡터다발](/ko/math/algebraic_varieties/line_bundles){: data-lid="3wquc" }), $\mathcal{O}_X$를 complex-valued continuous function들의 sheaf $\mathcal{C}_X$로 바꾸면 임의의 complex line bundle에 대해서도 같은 방식으로 $\delta:H^1(X,\mathcal{C}_X^\ast)\rightarrow H^2(X,\mathbb{Z})$가 정의된다. $\mathcal{C}_X$의 higher cohomology가 $0$이므로 이 $\delta$는 isomorphism이다. 모든 line bundle은 $\mathbb{P}^\infty$ 위의 $\mathcal{O}(1)$의 pullback이고 ([\[대수적 위상수학\] §분류공간, ⁋정리 8](/ko/math/algebraic_topology/classifying_spaces#thm8){: data-lid="y88ia" }) $\delta$는 pullback과 교환되므로, $H^2(\mathbb{P}^\infty,\mathbb{Z})\cong\mathbb{Z}$의 모든 원소는 $\delta([\mathcal{O}(1)])$의 정수배이다. 즉 $\delta([\mathcal{O}(1)])$은 generator이고, $\delta$의 부호를 이것이 hyperplane class가 되도록 정하면 naturality에 의하여 모든 line bundle에 대하여 $c_1(\mathcal{L})=\delta([\mathcal{L}])$이다.

이제 $D=\divisor(s)=\sum_in_iD_i$를 prime divisor들의 일차결합으로 쓰면 $\mathcal{L}\cong\mathcal{O}_X(D)\cong\bigotimes_i\mathcal{O}_X(D_i)^{\otimes n_i}$이다. $c_1=\delta$는 group homomorphism이고 $[D]=\sum_in_i[D_i]$이므로, prime divisor $D$에 대하여 $c_1(\mathcal{O}_X(D))=[D]$임을 보이면 충분하다.

$D$의 singular locus를 $S$라 하고 $X^\circ=X\setminus S$, $D^\circ=D\setminus S$라 하자. $S$는 $X$에서 complex codimension이 $2$ 이상인 closed algebraic subset이므로, $S\supseteq\operatorname{Sing}(S)\supseteq\cdots$를 작은 것부터 차례로 제거하면 각 단계에서 제거하는 것은 real codimension이 $4$ 이상인 closed submanifold이고, Thom isomorphism ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 2](/ko/math/algebraic_topology/characteristic_classes#thm2){: data-lid="htxf5" }) 에 의하여 degree $3$ 이하의 relative cohomology가 $0$이다. 따라서 restriction $H^2(X,\mathbb{Z})\rightarrow H^2(X^\circ,\mathbb{Z})$은 isomorphism이다. 한편 $D$가 irreducible이므로 $D^\circ$는 $X^\circ$의 connected closed complex submanifold이고, 그 tubular neighborhood에 excision과 Thom isomorphism을 적용하면 $H^2(X^\circ,X^\circ\setminus D^\circ;\mathbb{Z})\cong H^0(D^\circ;\mathbb{Z})\cong\mathbb{Z}$이다. 이 group의 원소는 $D^\circ$의 한 점을 transversal하게 지나는 작은 complex disk $\Delta$로의 restriction으로 결정되며, $H^2(\Delta,\Delta\setminus 0;\mathbb{Z})$의 양의 generator로 제한되는 원소를 $\eta$라 하면 cycle class $[D]$는 그 $X^\circ$로의 restriction이 $\eta$의 image인 class이다.

$\sigma$를 $\divisor(\sigma)=D$인 $\mathcal{O}_X(D)$의 표준 section이라 하고 $L=\mathcal{O}_X(D)\vert_{X^\circ}$, $L_0=L\setminus 0(X^\circ)$이라 하자. $\sigma$는 morphism of pairs $(X^\circ,X^\circ\setminus D^\circ)\rightarrow(L,L_0)$을 정의하므로, $L$의 Thom class $u\in H^2(L,L_0;\mathbb{Z})$로부터 $\sigma^\ast u\in H^2(X^\circ,X^\circ\setminus D^\circ;\mathbb{Z})$를 얻는다. 국소 frame에 대하여 $\sigma$는 $D^\circ$의 국소방정식이고 $D^\circ$는 smooth하므로, $\sigma$를 위의 disk $\Delta$로 제한한 것은 원점에서 simple zero를 갖는 holomorphic function이다. 이는 원점 근방에서 방향을 보존하는 homeomorphism이므로 $\sigma^\ast u$의 $\Delta$로의 restriction은 양의 generator이고, 따라서 $\sigma^\ast u=\eta$이다. 그런데 $\sigma$는 $(x,t)\mapsto t\sigma(x)$를 통해 zero section과 homotopic하므로, $\sigma^\ast u$의 $H^2(X^\circ,\mathbb{Z})$에서의 image는 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 3](/ko/math/algebraic_topology/characteristic_classes#def3){: data-lid="akzlc" }의 Euler class $e(L)$이다. 즉 $e(L)$은 $[D]$의 $X^\circ$로의 restriction과 같다.

남은 것은 line bundle의 Euler class가 $c_1$과 같다는 것이다. $\mathbb{P}^n$의 hyperplane은 smooth하므로, 위의 결과를 이에 적용하면 $e(\mathcal{O}(1))$은 hyperplane class이고 이는 $c_1(\mathcal{O}(1))$과 같다. Euler class와 $c_1$은 모두 pullback과 교환되고 모든 line bundle은 $\mathbb{P}^\infty$ 위의 $\mathcal{O}(1)$의 pullback이므로, 임의의 line bundle에 대하여 둘은 같다. 따라서 $c_1(\mathcal{O}_X(D))$와 $[D]$는 $X^\circ$ 위에서 같고, $H^2(X,\mathbb{Z})\rightarrow H^2(X^\circ,\mathbb{Z})$이 isomorphism이므로 $X$ 위에서도 같다. 좌변 $c_1(\mathcal{L})$은 $s$와 무관하므로 $[\divisor(s)]$ 또한 $s$의 선택에 의존하지 않는다.
:::

즉 line bundle의 $c_1$은 임의의 section의 영점 자리이며 그 class는 section 선택에 무관한데, 이것이 Chern class의 기하학적 원형이다. 대수적으로는 이 등식이 $A^1(X) = \mathrm{Pic}(X)$에서 성립하고, cycle class map을 거쳐 $H^2(X, \mathbb{Z})$로 보내진 것이 위의 명제이다. 같은 그림이 높은 rank로도 이어진다. Globally generated rank $r$ 다발 $\mathcal{E}$의 generic section $s$는 codimension $r$의 영점자리 $Z(s)$를 가지며 그 class가 top Chern class $c_r(\mathcal{E})$이다. 더 일반적으로 generic section $s_1, \ldots, s_{r-p+1}$을 택하면, 이들이 fiber에서 일차종속이 되는 점들의 자리인 *degeneracy locus*는 codimension $p$의 cycle이고 그 class가 $c_p(\mathcal{E})$이다 ([Ful]). 요컨대 $c_p(\mathcal{E})$는 $\mathcal{E}$가 $r-p+1$개의 독립 section을 갖지 못하게 하는 obstruction을 재는 cycle이다.

Line bundle의 tensor product·쌍대는 $c_1$과 다음과 같이 잘 맞물린다.

::: 명제 3
같은 base $X$ 위의 line bundle $\mathcal{L}, \mathcal{M}$에 대하여 다음이 성립한다.

1. $c_1(\mathcal{L} \otimes \mathcal{M}) = c_1(\mathcal{L}) + c_1(\mathcal{M})$,
2. $c_1(\mathcal{L}^{\vee}) = -c_1(\mathcal{L})$.
:::

::: 증명
Complex-valued continuous function들의 sheaf를 $\mathcal{C}_X$라 하자. Line bundle은 transition cocycle로 $H^1(X, \mathcal{C}_X^{\ast})$의 원소를 주며, tensor product는 cocycle의 곱(즉 $H^1$에서의 덧셈)에, dual은 역원에 대응한다. [명제 2](#prop2){: data-lid="5aogd" }의 증명에서 본 $c_1 = \delta$는 group homomorphism $H^1(X, \mathcal{C}_X^{\ast}) \rightarrow H^2(X, \mathbb{Z})$이므로 곱을 합으로, 역원을 음수로 보낸다. 따라서 1과 2가 성립한다. $X$가 smooth variety이면 divisor의 언어로도 같은 결론을 얻는다. $\mathcal{L} = \mathcal{O}_X(D)$, $\mathcal{M} = \mathcal{O}_X(E)$이면 $\mathcal{L} \otimes \mathcal{M} = \mathcal{O}_X(D+E)$, $\mathcal{L}^{\vee} = \mathcal{O}_X(-D)$이므로 [명제 2](#prop2){: data-lid="p63be" }로부터 $c_1$이 더해지고 부호가 뒤집힌다.
:::

이처럼 line bundle에서는 $c_1$이 $\mathrm{Pic}(X) \rightarrow H^2(X, \mathbb{Z})$의 group homomorphism으로 완전히 이해된다. 일반적인 vector bundle은 line bundle들의 direct sum으로 분해되지 않지만, 이는 실계수 다항식이 실수 위에서는 인수분해되지 않아도 복소수로 올라가면 일차식들로 쪼개지는 것과 같다. 다음의 splitting principle은 이 *extension*의 기하학적 버전으로, 임의의 다발의 Chern class 계산을 line bundle의 경우로 환원해 준다.

## Projective bundle 공식과 splitting principle

임의의 다발을 line bundle로 쪼개는 출발점은 그 projectivization 위의 cohomology 구조이다.

::: 명제 4 (Projective bundle 공식)
$\pi: \mathbb{P}(\mathcal{E}) \rightarrow X$를 rank $r$ vector bundle $\mathcal{E}$의 projectivization이라 하고 $\xi = c_1(\mathcal{O}_\mathcal{E}(1)) \in H^2(\mathbb{P}(\mathcal{E}))$라 하자. 그러면 $H^{\ast}(\mathbb{P}(\mathcal{E}))$는 $\{1, \xi, \ldots, \xi^{r-1}\}$을 free basis로 갖는 $H^{\ast}(X)$-module이며, $H^{\ast}(X)$-algebra로서

$$H^{\ast}(\mathbb{P}(\mathcal{E})) \cong H^{\ast}(X)[\xi] / \bigl(\xi^r + \pi^{\ast}c_1(\mathcal{E})\xi^{r-1} + \cdots + \pi^{\ast}c_r(\mathcal{E})\bigr)$$

이다. 특히 $\pi^{\ast}$은 단사이다.
:::

::: 증명
각 fiber $\pi^{-1}(x) \cong \mathbb{P}^{r-1}$ 위에서 $\xi$는 hyperplane class로 제한되므로, $1, \xi, \ldots, \xi^{r-1}$은 fiber cohomology $H^{\ast}(\mathbb{P}^{r-1})$의 basis로 제한된다. [\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정리 1](/ko/math/algebraic_topology/projective_bundles#thm1){: data-lid="p56qh" }에 의해 $H^{\ast}(\mathbb{P}(\mathcal{E}))$는 이들을 free basis로 하는 $H^{\ast}(X)$-module이고, 따라서 $\pi^{\ast}$은 단사이다. 한편 tautological line bundle $\mathcal{O}_\mathcal{E}(-1)\subseteq\pi^\ast\mathcal{E}$의 quotient를 $\mathcal{Q}$라 하면 Whitney 공식에 의하여

$$c(\mathcal{Q})=\pi^\ast c(\mathcal{E})(1-\xi)^{-1}=\pi^\ast c(\mathcal{E})(1+\xi+\xi^2+\cdots)$$

이고, $\mathcal{Q}$의 rank는 $r-1$이므로 이 식의 degree $2r$ 성분 $\sum_{i=0}^r\pi^\ast c_i(\mathcal{E})\xi^{r-i}$은 $0$이다. 이것이 위의 관계식이고, $1,\xi,\ldots,\xi^{r-1}$이 free basis이므로 다른 관계식은 없다.
:::

::: 명제 5 (Splitting principle)
Rank $r$ vector bundle $\mathcal{E} \rightarrow X$에 대하여, 연속사상 $f: Y \rightarrow X$가 존재하여 다음 두 조건을 만족한다.

1. $f^{\ast}: H^{\ast}(X, \mathbb{Z}) \rightarrow H^{\ast}(Y, \mathbb{Z})$는 단사이다.
2. $f^{\ast}\mathcal{E}$는 line bundle들의 direct sum $\mathcal{L}_1 \oplus \cdots \oplus \mathcal{L}_r$로 분해된다.
:::

::: 증명
$\pi: \mathbb{P}(\mathcal{E}) \rightarrow X$를 택하면 [명제 4](#prop4){: data-lid="anfay" }에 의해 $\pi^{\ast}$은 단사이다. $\mathbb{P}(\mathcal{E})$ 위에는 tautological line subbundle $\mathcal{O}_\mathcal{E}(-1) \subseteq \pi^{\ast}\mathcal{E}$가 있어 $\pi^{\ast}\mathcal{E}$가 이 line bundle과 rank $r-1$인 quotient $\mathcal{Q}$로의 short exact sequence를 이루며, metric을 주면 direct sum $\pi^{\ast}\mathcal{E} \cong \mathcal{O}_\mathcal{E}(-1) \oplus \mathcal{Q}$로 분리된다. 이제 $\mathcal{Q}$에 같은 과정을 반복하면 rank가 한 단계마다 하나씩 줄어들어, 유한 번 뒤 얻어지는 합성 $f: Y \rightarrow X$ 위에서 $f^{\ast}\mathcal{E}$가 line bundle들의 direct sum으로 분해된다. 각 단계의 pullback이 단사이므로 합성 $f^{\ast}$ 또한 단사이다.
:::

Splitting principle의 핵심은 $f^{\ast}$이 단사라는 점이다. $Y$는 $X$보다 복잡한 공간이 아니라 $X$의 cohomology 정보를 잃지 않으면서 다발의 twist만 풀어 주는 공간이며, 따라서 $Y$ 위에서 성립하는 cohomology 등식은 그대로 $X$로 내려온다. 덕분에 임의의 다발에 대한 Chern class의 계산을 line bundle의 경우로 환원할 수 있다. 이제 공리의 정당성을 확인할 수 있다.

::: 명제 6
[정의 1](#def1){: data-lid="lmo6f" }의 공리를 만족하는 Chern class는 유일하게 존재한다.
:::

::: 증명
**존재성.** [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 6](/ko/math/algebraic_topology/characteristic_classes#def6){: data-lid="3u16z" }에서 Euler class를 이용하여 $c_i(\mathcal{E})$를 구성하였고, 이들은 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋명제 7](/ko/math/algebraic_topology/characteristic_classes#prop7){: data-lid="hbtw7" }과 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 9](/ko/math/algebraic_topology/characteristic_classes#thm9){: data-lid="3alrz" }에 의하여 naturality와 Whitney 공식을 만족한다. 또 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 11](/ko/math/algebraic_topology/characteristic_classes#ex11){: data-lid="y88hl" }에 의하여 $c_1(\mathcal{O}(1))$은 hyperplane class이므로 normalization도 성립한다. Grothendieck의 방식으로는 $\xi^r$을 $1,\xi,\ldots,\xi^{r-1}$로 전개하여 얻는 관계식 $\xi^r + \pi^{\ast}c_1\xi^{r-1} + \cdots + \pi^{\ast}c_r = 0$의 계수를 $c_i(\mathcal{E})$의 정의로 삼으며, [명제 4](#prop4){: data-lid="c45d8" }에 의하여 이는 같은 class를 준다.

**유일성.** 공리를 만족하는 두 이론 $c, c'$가 있다 하자. 먼저 line bundle에서는 둘이 일치한다. 임의의 line bundle $\mathcal{L}$은 classifying space $\mathbb{P}^{\infty}$로의 연속함수 $g: X \rightarrow \mathbb{P}^{\infty}$에 대해 $\mathcal{L} = g^{\ast}\mathcal{O}(1)$의 꼴이고 ([\[대수적 위상수학\] §분류공간, ⁋정리 8](/ko/math/algebraic_topology/classifying_spaces#thm8){: data-lid="s0gtr" }), naturality와 normalization에 의해 $c_1(\mathcal{L}) = g^{\ast}c_1(\mathcal{O}(1)) = c_1'(\mathcal{L})$이기 때문이다. 일반 $\mathcal{E}$에 대해서는 [명제 5](#prop5){: data-lid="m8ml4" }로 $f^{\ast}\mathcal{E} = \bigoplus_i \mathcal{L}_i$이고 $f^{\ast}$이 단사인 $f: Y \rightarrow X$를 택하면, Whitney 공식과 normalization으로

$$f^{\ast}c(\mathcal{E}) = \prod_i \bigl(1 + c_1(\mathcal{L}_i)\bigr) = f^{\ast}c'(\mathcal{E})$$

이고, $f^{\ast}$이 단사이므로 $c(\mathcal{E}) = c'(\mathcal{E})$이다.
:::

## 천 근과 천 지표

Splitting principle 덕분에 우리는 임의의 다발을 마치 line bundle들의 direct sum인 것처럼 다룰 수 있다. 이를 형식화하자.

::: 정의 7
Rank $r$ vector bundle $\mathcal{E}$를 splitting principle로 $f^{\ast}\mathcal{E} = \mathcal{L}_1 \oplus \cdots \oplus \mathcal{L}_r$로 분해하고 $x_i = c_1(\mathcal{L}_i) \in H^2(Y)$로 둔다. 이 $x_1, \ldots, x_r$을 $\mathcal{E}$의 *Chern root<sub>천 근</sub>*이라 부른다. Whitney 공식에 의해 형식변수 $\t$에 대한 *Chern polynomial<sub>천 다항식</sub>*은

$$c_\t(\mathcal{E}) = \prod_{i=1}^r (1 + x_i\t)$$

이며, 따라서 $c_k(\mathcal{E})$는 $x_1, \ldots, x_r$의 $k$차 elementary symmetric polynomial이다.
:::

Chern root $x_i$ 자체는 $Y$ 위에서만 정의되지만, $c_k(\mathcal{E})$는 이들의 대칭함수이므로 $x_i$의 선택과 순서에 무관하게 $H^{\ast}(X)$로 내려온다. 즉 Chern class를 *root*로 분해해 다항식처럼 다루되, 대칭함수만 취해 $X$로 되돌아오는 것이다. 한편 Whitney 공식에서 direct sum은 total Chern class의 곱으로 나타난다. Chern root들의 곱 대신 합 $\sum_i e^{x_i}$를 취하면 direct sum은 덧셈으로 옮겨지고, $e^{x+y}=e^xe^y$이므로 tensor product는 곱으로 옮겨진다.

::: 정의 8
Chern root $x_1, \ldots, x_r$를 갖는 vector bundle $\mathcal{E}$의 *Chern character<sub>천 지표</sub>*를

$$\chern(\mathcal{E}) = \sum_{i=1}^r e^{x_i} = r + c_1(\mathcal{E}) + \frac{c_1(\mathcal{E})^2 - 2c_2(\mathcal{E})}{2} + \cdots \in H^\bullet(X, \mathbb{Q})$$

로 정의한다. 각 degree의 항은 power sum $\sum_i x_i^k$를 elementary symmetric polynomial, 즉 Chern class로 다시 적은 것이다.
:::

::: 명제 9
Chern character는 다음 성질을 만족한다.

1. $\chern(\mathcal{E} \oplus \mathcal{F}) = \chern(\mathcal{E}) + \chern(\mathcal{F})$,
2. $\chern(\mathcal{E} \otimes \mathcal{F}) = \chern(\mathcal{E}) \smile \chern(\mathcal{F})$.

즉 Chern character는 direct sum을 덧셈으로, tensor product를 cup product로 보낸다.
:::

::: 증명
Splitting principle로 $\mathcal{E} = \bigoplus_i \mathcal{L}_i$ (Chern root $x_i$), $\mathcal{F} = \bigoplus_j \mathcal{M}_j$ (Chern root $y_j$)로 가정한다. Direct sum의 Chern root는 $\{x_i\} \cup \{y_j\}$이므로

$$\chern(\mathcal{E} \oplus \mathcal{F}) = \sum_i e^{x_i} + \sum_j e^{y_j} = \chern(\mathcal{E}) + \chern(\mathcal{F})$$

이다. 한편 $\mathcal{E} \otimes \mathcal{F} = \bigoplus_{i,j} \mathcal{L}_i \otimes \mathcal{M}_j$의 Chern root는 [명제 3](#prop3){: data-lid="bz2lb" }에 의하여 $c_1(\mathcal{L}_i \otimes \mathcal{M}_j) = x_i + y_j$이므로

$$\chern(\mathcal{E} \otimes \mathcal{F}) = \sum_{i,j} e^{x_i + y_j} = \Bigl(\sum_i e^{x_i}\Bigr)\Bigl(\sum_j e^{y_j}\Bigr) = \chern(\mathcal{E}) \smile \chern(\mathcal{F})$$

이다. 두 등식 모두 $f^{\ast}$이 단사이므로 원래 공간 $X$에서 성립한다.
:::

Vector bundle들의 isomorphism class로 생성되는 free abelian group을, short exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow0$마다 $[\mathcal{E}]=[\mathcal{E}']+[\mathcal{E}'']$로 두어 얻은 group을 *Grothendieck group*이라 하며, 여기에 tensor product가 ring 구조를 준다. 위의 성질에 의하여 Chern character는 이 ring에서 $H^\bullet(X,\mathbb{Q})$로의 ring homomorphism을 주며, 이것이 Riemann–Roch 류의 정리에서 Chern character가 자연스러운 언어가 되는 이유이다.

## 접다발의 천 특성류와 Euler characteristic

Chern class의 대표적 응용은 variety 자신의 tangent bundle에 적용하여 위상 불변량을 얻는 것이다.

::: 명제 10 (Poincaré–Hopf)
$X$가 $n$차원 compact complex manifold이면

$$\rchi_{\mathrm{top}}(X) = \int_X c_n(T_X)$$

이 성립한다. 여기서 $\rchi_{\mathrm{top}}(X) = \sum_{i=0}^{2n} (-1)^i \dim_{\mathbb{Q}} H^i(X, \mathbb{Q})$는 topological Euler characteristic이다.
:::

::: 증명
Top Chern class $c_n(T_X)$는 complex rank $n$ vector bundle $T_X$를 rank $2n$ oriented real vector bundle로 보았을 때의 Euler class $e(T_X)$와 일치한다. Euler class의 적분은 generic section의 영점 수를 부호와 함께 센 것이고, $T_X$의 generic section은 generic vector field이므로 그 영점 수는 Poincaré–Hopf 정리에 의해 $\rchi_{\mathrm{top}}(X)$와 같다. 따라서 $\int_X c_n(T_X) = \int_X e(T_X) = \rchi_{\mathrm{top}}(X)$이다.
:::

::: 예시 11
$\mathbb{P}^n$의 tangent bundle은 [§표준선다발, ⁋명제 7](/ko/math/algebraic_varieties/canonical_bundle#prop7){: data-lid="xjngk" }을 dual하여 얻어지는

$$0 \rightarrow \mathcal{O} \rightarrow \mathcal{O}(1)^{\oplus(n+1)} \rightarrow T_{\mathbb{P}^n} \rightarrow 0$$

을 만족한다. Whitney 공식과 $c(\mathcal{O}) = 1$로부터

$$c(T_{\mathbb{P}^n}) = c(\mathcal{O}(1))^{n+1} = (1+H)^{n+1}$$

이고, 여기서 $H = c_1(\mathcal{O}(1))$은 $H^{\ast}(\mathbb{P}^n, \mathbb{Z}) = \mathbb{Z}[H]/(H^{n+1})$의 generator이다 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 11](/ko/math/algebraic_topology/characteristic_classes#ex11){: data-lid="detxn" }). 따라서 $c_k(T_{\mathbb{P}^n}) = \binom{n+1}{k}H^k$이며, 특히 $c_n(T_{\mathbb{P}^n}) = (n+1)H^n$이다. $\int_{\mathbb{P}^n} H^n = 1$이므로 [명제 10](#prop10){: data-lid="jwe1v" }에 의해

$$\rchi_{\mathrm{top}}(\mathbb{P}^n) = \int_{\mathbb{P}^n} c_n(T_{\mathbb{P}^n}) = n+1$$

이고, 이는 $\mathbb{P}^n$의 cohomology가 $0, 2, \ldots, 2n$차에 $\mathbb{Z}$를 하나씩 가져 모두 $n+1$개임과 일치한다.
:::

::: 예시 12
$X \subseteq \mathbb{P}^3$를 degree $d$의 smooth surface라 하자. $X$의 normal bundle은 $\mathcal{O}_X(d)$이므로 ([§표준선다발](/ko/math/algebraic_varieties/canonical_bundle){: data-lid="yb2j9" }) short exact sequence

$$0 \rightarrow T_X \rightarrow T_{\mathbb{P}^3}\vert_X \rightarrow \mathcal{O}_X(d) \rightarrow 0$$

에 Whitney 공식을 적용하면 $H = c_1(\mathcal{O}_X(1))$에 대하여

$$c(T_X) = \frac{c(T_{\mathbb{P}^3})\vert_X}{1 + dH} = \frac{(1+H)^4}{1 + dH}$$

이다. $X$가 surface라 $H^3 = 0$이므로 $H^2$까지 전개하면

$$c(T_X) = (1 + 4H + 6H^2)(1 - dH + d^2H^2) = 1 + (4-d)H + (d^2 - 4d + 6)H^2$$

이고, 따라서 $c_2(T_X) = (d^2 - 4d + 6)H^2$이다. $\int_X H^2 = d$이므로 [명제 10](#prop10){: data-lid="7txa5" }에 의해

$$\rchi_{\mathrm{top}}(X) = \int_X c_2(T_X) = d(d^2 - 4d + 6)$$

이다. $d=1$ (평면 $\mathbb{P}^2$)이면 $3$, $d=2$ (이차곡면 $\mathbb{P}^1 \times \mathbb{P}^1$)이면 $4$, $d=3$ (cubic surface)이면 $9$, $d=4$ (K3 surface)이면 $24$로, 모두 알려진 값과 일치한다.
:::

---

**참고문헌**

**[Hart]** R. Hartshorne, *Algebraic geometry*, Springer, 1977.  
**[Ful]** W. Fulton, *Intersection theory*, Springer, 1998.  
**[BT]** R. Bott and L. Tu, *Differential forms in algebraic topology*, Springer, 1982.
