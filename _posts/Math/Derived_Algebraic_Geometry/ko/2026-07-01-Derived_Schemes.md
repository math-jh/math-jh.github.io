---
title: "Derived scheme과 derived stack"
description: "Derived scheme과 derived stack을 정의한다. 여접 복합체, quasi-smooth 사상과 유도 올곱의 virtual 구조를 살피고 유도 교차를 계산한다."
excerpt: "여접 복합체, quasi-smooth 사상과 유도 올곱의 virtual 구조"

categories: [Math / Derived Algebraic Geometry]
permalink: /ko/math/derived_algebraic_geometry/derived_schemes
sidebar: 
    nav: "derived_algebraic_geometry-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 3

published: false

---

고전적 대수기하는 commutative ring을 국소적 재료로 삼아 affine scheme을 만들고, 이들을 이어붙여 scheme을 세운다. ([\[스킴\] §스킴, ⁋정의 1](/ko/math/scheme_theory/schemes#def1){: data-lid="glri2" }) 이 이어붙이기가 낳는 가장 중요한 구성 가운데 하나가 올곱, 곧 두 부분다양체의 교차이다. 그러나 $\Spec A$ 안에서 $\Spec B$와 $\Spec C$의 고전적 교차 $\Spec(B\otimes_AC)$는 $\Tor_n^A(B,C)=0$ ($n\geq1$)일 때에만, 가령 두 variety가 횡단적(transverse)으로 만날 때 올바른 답을 준다. 그렇지 않으면, 가령 두 variety가 예상보다 큰 차원에서 겹치면, 고전적 교차는 excess intersection을 놓치고 중복도나 초과 차원을 뭉갠다. 이 결함의 뿌리는 tensor product $\otimes$이 non-exact하다는 데 있으며, 우리는 이미 이를 derived tensor product $\otimes^{\mathbb{L}}$으로 교정하는 법을 보았다. ([§Simplicial 가환환과 animation, ⁋명제 8](/ko/math/derived_algebraic_geometry/animated_rings#prop8){: data-lid="3fm6m" })

이 글의 목표는 그 국소적 교정을 대역적 기하로 승격하는 것이다. 곧 우리는 animated commutative ring을 국소 재료로 삼아 *derived scheme*을 이어붙이고, 그 위에서 올곱이 자동으로 유도 올곱 $X\times_Z^hY$이 되도록 한다. 이렇게 하면 고전적으로 비횡단적이거나 초과 차원인 교차조차 올바른 virtual 차원과 virtual 중복도를 나른다. 이어서 우리는 animated ring 위의 functor로서 derived stack을 정의하고, 여접 복합체 $\LL_X$와 접복합체 $T_X$를 대역화하며, quasi-smooth morphism과 그것이 주는 virtual 구조를 확립한다. 이하에서 $k$는 field이고, 별다른 언급이 없으면 모든 것은 $k$ 위에서 생각한다. Animated commutative ring들의 $\infty$-범주를 $\operatorname{Ani}=\operatorname{Ani}(\mathrm{CRing}_k)$로 ([§Simplicial 가환환과 animation, ⁋정의 4](/ko/math/derived_algebraic_geometry/animated_rings#def4){: data-lid="r6kdv" }), space들의 $\infty$-범주를 $\mathcal{S}$로 적는다. $\infty$-범주와 mapping space, homotopy limit과 homotopy colimit에 대한 말은 [§Simplicial 가환환과 animation, §§Mapping space와 homotopy colimit](/ko/math/derived_algebraic_geometry/animated_rings#mapping-space와-homotopy-colimit){: data-lid="kkjzi" }에서 정한 뜻으로 쓴다.

## Affine derived scheme과 derived Spec

고전적 affine scheme은 commutative ring $A$에 반변적으로 대응하는 $\Spec A$였고, 그 본질은 점functor $h_{\Spec A}=\Hom_{\Sch}(-,\Spec A)$가 test scheme 위에서 어떻게 보이는가에 있었다. ([\[스킴\] §스킴 사이의 사상, ⁋정의 9](/ko/math/scheme_theory/morphism_of_schemes#def9){: data-lid="1zubz" }) Derived 세계에서 우리는 이 그림을 그대로 옮기되, commutative ring을 animated commutative ring으로, 집합값 functor를 space값 functor로 바꾼다.

::: 정의 1
Animated commutative ring $R\in \operatorname{Ani}$에 대하여, 그 *affine derived scheme* $\Spec R$은 $\operatorname{Ani}^\op$의 대상으로서의 $R$이며, 그 *점functor*는

$$h_{\Spec R}=\operatorname{Map}_{\operatorname{Ani}}(R,-):\operatorname{Ani}\rightarrow \mathcal{S}$$

로 주어지는, animated ring 위의 space값 functor이다. 여기서 $\operatorname{Map}_{\operatorname{Ani}}(R,S)$은 $\operatorname{Ani}$의 mapping space이다. Affine derived scheme들의 $\infty$-범주를 $\mathrm{dAff}=\operatorname{Ani}^\op$로 적는다.
:::

곧 $\Spec$은 정의상 반변 동치 $\operatorname{Ani}\overset{\sim}{\rightarrow}\mathrm{dAff}^\op$이며, 이는 commutative ring과 affine scheme 사이의 고전적 반변 동치의 유도 판본이다. 이 대상에 위상공간과 structure sheaf를 입히는 방식은 고전적인 경우와 평행하다. Animated ring $R$의 밑에 깔린 고전적 ring은 $\pi_0(R)$이므로 ([§Simplicial 가환환과 animation, ⁋명제 6](/ko/math/derived_algebraic_geometry/animated_rings#prop6){: data-lid="d8ww3" }), $\Spec R$의 밑공간은 고전적 spectrum $\lvert\Spec R\rvert=\Spec \pi_0(R)$의 위상공간으로 두고, 그 위에 각 basic open $D(f)$ ($f\in \pi_0(R)$)에서 localization $R[1/f]$를 값으로 갖는 animated ring의 sheaf $\mathcal{O}_{\Spec R}$을 얹는다.

위상공간 $X$ 위의 *animated ring의 sheaf*는 $X$의 open set들이 이루는 category에서 $\operatorname{Ani}$로의 contravariant functor $\mathcal{F}$로서, 임의의 open set $U$와 그 open covering $\{U_i\}$에 대하여 자연스러운 morphism

$$\mathcal{F}(U)\rightarrow\lim_{[n]\in\Delta}\prod_{i_0,\ldots,i_n}\mathcal{F}(U_{i_0}\cap\cdots\cap U_{i_n})$$

이 동치인 것이다. 특히 빈 covering에 대한 조건은 $\mathcal{F}(\emptyset)\simeq0$이다. 집합 값을 갖는 sheaf에서는 두 겹의 교집합까지만 보면 충분했지만, 여기서는 모든 겹의 교집합이 필요하다. $U\mapsto\pi_i(\mathcal{F}(U))$의 sheafification을 $\pi_i\mathcal{F}$로 적고, 점 $x$에서의 stalk $\mathcal{F}_x$는 $x$의 열린근방들에 대한 colimit으로 정의한다.

::: 명제 2
Animated ring $R$에 대하여, 위상공간 $\lvert\Spec R\rvert=\Spec \pi_0(R)$ 위에 animated ring의 sheaf $\mathcal{O}_{\Spec R}$이 존재하여 다음을 만족한다.

1. 각 $f\in \pi_0(R)$에 대하여 $\mathcal{O}_{\Spec R}(D(f))\simeq R[1/f]$이다.
2. 각 $i\geq0$에 대하여 sheaf $\pi_i\mathcal{O}_{\Spec R}$은 고전적 scheme $\Spec \pi_0(R)$ 위의 quasi-coherent sheaf이며, $D(f)$ 위에서 $\pi_i(R)[1/f]=\pi_i(R)\otimes_{\pi_0(R)}\pi_0(R)[1/f]$과 일치한다.

특히 $\pi_0\mathcal{O}_{\Spec R}$은 고전적 structure sheaf $\mathcal{O}_{\Spec \pi_0(R)}$과 같다.
:::
::: 증명
Animated ring $R$의 점은 morphism $k[\x]\rightarrow R$과 같은 자료이므로, $f$를 나타내는 $k[\x]\rightarrow R$을 택하여 $R[1/f]=R\otimes_{k[\x]}^{\mathbb{L}}k[\x,\x^{-1}]$로 정의한다. $k[\x,\x^{-1}]$이 $k[\x]$ 위에서 flat하므로 $R$의 실현 $R_\bullet$에 대하여 $R[1/f]$는 $R_\bullet\otimes_{k[\x]}k[\x,\x^{-1}]$로 실현되고, exact functor $-\otimes_{k[\x]}k[\x,\x^{-1}]$이 $N(R_\bullet)$의 homology와 교환하므로 $\pi_i(R[1/f])=\pi_i(R)\otimes_{k[\x]}k[\x,\x^{-1}]=\pi_i(R)[1/f]$이다. 특히 $f$가 $\pi_0(S)$에서 invertible이면 $S\simeq S[1/f]$이므로 $R\rightarrow S$는 $R[1/f]$를 지나고, $R[1/f]\otimes_R^{\mathbb{L}}R[1/f]\simeq R[1/f]$이므로 지나는 방법은 유일하다. 곧 $\operatorname{Map}(R[1/f],S)\rightarrow\operatorname{Map}(R,S)$는 $f$를 invertible하게 하는 component들의 포함이다. 따라서 $R[1/f]$는 $D(f)$에만 의존하고, $D(f)\mapsto R[1/f]$는 basic open들 위의 functor이다. 

이 functor가 basic open으로 이루어진 covering에 대하여 sheaf 조건을 만족하는지 보자. $D(f)$는 quasi-compact이므로 유한한 covering $D(f)=\bigcup_jD(f_j)$만 보면 된다. $f_j$를 $ff_j$로 바꾸면 교집합 위의 값은 $R[1/(f_{j_0}\cdots f_{j_n})]$이다. 각 항이 simplicial abelian group인 $\Delta$ 모양의 diagram $E^\bullet$의 homotopy limit이, coface들의 교대합과 $N(E^n)$의 미분이 이루는 double complex의 total complex로 계산된다는 사실을 받아들이자. 여기서 total complex의 각 degree는 곱으로 취한다. Coface 방향으로 먼저 homology를 취하면 $\pi_i(R)$로부터 얻는 Čech complex

$$0\rightarrow\pi_i(R)[1/f]\rightarrow\prod_{j_0}\pi_i(R)[1/f_{j_0}]\rightarrow\prod_{j_0,j_1}\pi_i(R)[1/(f_{j_0}f_{j_1})]\rightarrow\cdots$$

이 나타나고, $\pi_i(R)$는 $\pi_0(R)$-module이므로 ([§Simplicial 가환환과 animation, ⁋명제 6](/ko/math/derived_algebraic_geometry/animated_rings#prop6){: data-lid="m5b53" }) 이는 affine scheme $\Spec\pi_0(R)[1/f]$ 위의 quasi-coherent sheaf의 Čech complex로서 exact이다. 따라서 homotopy limit의 $i$번째 homotopy group은 $\pi_i(R)[1/f]$이고, 원하는 동치를 얻는다. Basic open들은 유한한 교집합에 대하여 닫혀 있으므로, 이로부터 $\mathcal{O}_{\Spec R}(U)=\lim_{D(f)\subseteq U}R[1/f]$로 정의한 것이 sheaf이고 $D(f)$에서의 값은 $R[1/f]$이다. 이는 고전적 structure sheaf를 basis 위의 자료로부터 얻던 것과 같다. ([\[스킴\] §아핀스킴, ⁋보조정리 6](/ko/math/scheme_theory/affine_schemes#lem6){: data-lid="q3609" }) 

이제 $\pi_i\mathcal{O}_{\Spec R}$은 $D(f)\mapsto\pi_i(R)[1/f]$의 sheafification이므로 $\pi_i(R)$에 대응되는 $\Spec \pi_0(R)$ 위의 quasi-coherent sheaf이고, $i=0$일 때 이는 고전적 structure sheaf이다.
:::

[명제 2](#prop2){: data-lid="ry4jr" }는 affine derived scheme을 국소적으로 ring이 얹힌 공간으로 실현한다. 밑공간과 $\pi_0$-sheaf는 고전적 scheme $\Spec \pi_0(R)$의 그것과 정확히 같고, 새로운 정보는 오직 higher homotopy sheaf $\pi_i\mathcal{O}_{\Spec R}$ ($i\geq1$)에 담긴다. 이 sheaf들은 모두 $\Spec \pi_0(R)$ 위의 quasi-coherent sheaf이다. 앞으로 이들이 $0$이 아닌 것을 유도 두께가 있다고 말한다. 이제 이 국소 모형을 이어붙인다.

## Derived scheme과 truncation

고전적 scheme이 affine scheme으로 국소적으로 덮인 locally ringed space였듯, derived scheme은 affine derived scheme으로 국소적으로 덮인, animated ring의 sheaf를 가진 공간이다.

::: 정의 3
*derived scheme<sub>유도 스킴</sub>*이란, 위상공간 $X$와 그 위의 animated commutative ring의 sheaf $\mathcal{O}_X$의 쌍 $(X,\mathcal{O}_X)$으로서, 임의의 점 $x\in X$가 열린근방 $U$를 가져 $(U,\mathcal{O}_X\vert_U)$이 어떤 animated ring $R$의 affine derived scheme $\Spec R$과 동치가 되는 것을 뜻한다. Derived scheme 사이의 morphism은 국소적으로 ring이 얹힌 공간으로서의 morphism, 곧 연속사상 $f:X\rightarrow Y$과 sheaf의 morphism $f^\sharp:\mathcal{O}_Y\rightarrow f_\ast\mathcal{O}_X$의 쌍으로서, 각 점 $x\in X$에서 유도되는 $\pi_0(\mathcal{O}_{Y,f(x)})\rightarrow\pi_0(\mathcal{O}_{X,x})$가 local homomorphism인 것으로 정의한다. Derived scheme들의 $\infty$-범주를 $\mathrm{dSch}$로 적는다.
:::

정의는 고전적 scheme의 정의와 글자 그대로 평행하며, 유일한 차이는 structure sheaf의 값이 commutative ring이 아니라 animated commutative ring이라는 것이다. ([\[스킴\] §스킴, ⁋정의 1](/ko/math/scheme_theory/schemes#def1){: data-lid="n2084" }) 국소 모형이 $\Spec R$이므로, derived scheme의 밑공간은 국소적으로 $\Spec \pi_0(R)$의 위상을 가지며, 이들을 이어붙인 고전적 scheme이 자연스럽게 딸려 나온다. 이것을 truncation이라 부른다.

::: 명제 4
Derived scheme $X=(X,\mathcal{O}_X)$에 대하여, 쌍

$$t_0(X)=(X,\pi_0\mathcal{O}_X)$$

은 고전적 scheme이며, 이를 $X$의 *classical truncation<sub>고전적 절단</sub>*이라 부른다. 각 $i\geq1$에 대하여 $\pi_i\mathcal{O}_X$은 $t_0(X)$ 위의 quasi-coherent sheaf이다. 나아가 truncation functor $t_0:\mathrm{dSch}\rightarrow \Sch$은 오른쪽 수반을 가지는 포함

$$\iota:\Sch\hookrightarrow \mathrm{dSch}$$

의 왼쪽 역, 곧 $t_0\circ \iota\simeq \id_{\Sch}$이며, 이 포함은 완전 충실하다. 곧 고전적 scheme은 정확히 $\pi_i\mathcal{O}_X=0$ ($i\geq1$)인 discrete한 derived scheme이다.
:::
::: 증명
국소적으로 $X=\Spec R$이면 [명제 2](#prop2){: data-lid="czuaf" }에 의하여 $(X,\pi_0\mathcal{O}_X)=\Spec \pi_0(R)$이 고전적 affine scheme이고 $\pi_i\mathcal{O}_X$이 그 위의 quasi-coherent sheaf이다. 이 국소 기술이 접착과 호환되므로 $t_0(X)$이 고전적 scheme이 되고 $\pi_i\mathcal{O}_X$이 대역적으로 quasi-coherent sheaf가 된다. 포함 $\iota$은 고전적 ring $A$를 discrete animated ring으로 보아 $\Spec A$을 만드는 것으로, discrete 대상이 $\operatorname{Ani}$에 완전 충실하게 들어가므로 ([§Simplicial 가환환과 animation, ⁋명제 6](/ko/math/derived_algebraic_geometry/animated_rings#prop6){: data-lid="xj7jo" }) $\iota$도 완전 충실하다. $t_0(\iota(A))=\pi_0(A)=A$이므로 $t_0\circ \iota\simeq \id$이다. 마지막으로 수반 $\operatorname{Map}_{\mathrm{dSch}}(\iota Y,X)\simeq \operatorname{Map}_{\Sch}(Y,t_0X)$을 보이자. 양변 모두 $X$와 $Y$의 affine open들 위에서의 자료를 접착한 것이므로 affine인 경우를 보면 된다. $X=\Spec R$, $Y=\Spec A$이고 $P_\bullet$이 $R$의 free simplicial resolution이면, 앞서 인용한 명제의 증명과 같이 $\operatorname{Map}(R,A)$는 집합 $\Hom(P_\bullet,A)=\Hom(\pi_0(R),A)$이다.
:::

[명제 4](#prop4){: data-lid="23kdt" }는 derived scheme이 고전적 scheme의 진정한 확장임을 확립한다. $t_0(X)$은 옛 scheme을 그대로 복원하고, $\pi_{\geq1}\mathcal{O}_X$은 그 위에 얹힌 유도 정보이며, 이 유도 정보가 소멸하는 경우가 정확히 고전적 scheme이다. 앞으로 우리는 discrete derived scheme과 고전적 scheme을 같은 것으로 취급하고, 포함 $\iota$을 표기에서 생략한다. 유도 정보가 실제로 비지 않는 가장 단순한 예가 한 점의 유도 자기교차이다.

::: 예시 5 (유도 점)
$\mathbb{A}^1=\Spec k[\x]$ 안에서 원점 $\{0\}=\Spec k$ ($k=k[\x]/(\x)$)을 자기 자신과 유도적으로 겹친 affine derived scheme

$$Z=\Spec\bigl(k\otimes_{k[\x]}^{\mathbb{L}}k\bigr)$$

을 생각한다. [§Simplicial 가환환과 animation, ⁋예시 9](/ko/math/derived_algebraic_geometry/animated_rings#ex9){: data-lid="3uasq" }의 Koszul 계산에 의하여

$$\pi_n\bigl(k\otimes_{k[\x]}^{\mathbb{L}}k\bigr)=\Tor_n^{k[\x]}(k,k)=\begin{cases}k&n=0,1\\0&n\geq2\end{cases}$$

이다. 따라서 $Z$의 밑공간은 한 점이고, 그 truncation은 고전적 교차 $t_0(Z)=\Spec(k\otimes_{k[\x]}k)=\Spec k$, 곧 원점 한 점이다. 그러나 $\pi_1\mathcal{O}_Z=k\neq0$이라, $Z$은 고전적으로 한 점으로 보이는 자리에 degree $1$의 유도 두께를 하나 얹은, discrete하지 않은 derived scheme이다. 이 $\pi_1$이 affine 직선 안에서 원점을 자기 자신과 겹칠 때의 excess를 기록하며, 뒤에서 이것이 virtual dimension $-1$의 유도 올곱임을 본다. ([예시 18](#ex18){: data-lid="achrs" }에서 같은 현상을 곡선 차원에서 다시 만난다.)
:::

## Derived stack

Scheme을 점functor로 바라보면 그것은 $\Sch^\op\rightarrow \Set$의 representable functor였고, stack은 그 집합값을 groupoid값으로 넓히고 하강 조건을 부과하여 얻어졌다. Derived stack은 여기에서 다시 affine scheme을 animated ring으로, groupoid를 space로 바꾸어 얻는다. 

이를 위해 animated ring들 사이의 covering을 정해야 한다. Animated ring morphism $R\rightarrow R'$이 *flat*하다는 것은 $\pi_0(R)\rightarrow\pi_0(R')$이 flat하고 모든 $i$에 대하여 자연스러운 map 

$$\pi_i(R)\otimes_{\pi_0(R)}\pi_0(R')\rightarrow\pi_i(R')$$

이 isomorphism인 것이다. $R\rightarrow R'$이 flat하고 $\pi_0(R)\rightarrow\pi_0(R')$이 smooth (resp. étale)이면 $R\rightarrow R'$을 *smooth* (resp. *étale*)라 하고, étale morphism $R\rightarrow R'$이 surjective한 $\Spec\pi_0(R')\rightarrow\Spec\pi_0(R)$을 주면 이를 *étale covering*이라 부른다. $R\rightarrow R'$이 flat이면 임의의 $R\rightarrow S$에 대하여 $\pi_i(S\otimes_R^{\mathbb{L}}R')\cong\pi_i(S)\otimes_{\pi_0(R)}\pi_0(R')$이라는 사실을 받아들인다. 그럼 이 성질들은 모두 base change에 대하여 보존된다. Étale covering $R\rightarrow R'$에 대하여, $R$ 위에서의 $R'$의 $n+1$번의 derived tensor product 

$$R'_n=R'\otimes_R^{\mathbb{L}}\cdots\otimes_R^{\mathbb{L}}R'$$

들이 이루는 $\Delta$ 모양의 diagram $R'_\bullet$을 그 *Čech nerve*라 부른다. 유한히 많은 morphism $R\rightarrow R_i$들의 모임은 $R'=\prod_iR_i$로 두어 하나의 morphism으로 본다. 

::: 정의 6
*derived prestack*이란 functor $F:\operatorname{Ani}\rightarrow \mathcal{S}$이다. Derived prestack $F$이 *derived stack<sub>유도 스택</sub>*이라는 것은, $F$가 유한곱을 보존하고, animated ring $R$의 임의의 étale covering $R\rightarrow R'$과 그 Čech nerve $R'_\bullet$에 대하여 자연스러운 morphism

$$F(R)\overset{\sim}{\rightarrow}\lim_{[n]\in \Delta}F(R'_n)$$

이 동치인 것, 곧 $F$이 étale descent를 만족하는 것을 뜻한다. 유한곱을 보존한다는 것은 $F(\prod_iR_i)\simeq\prod_iF(R_i)$라는 뜻이며, 빈 곱에 대해서는 $F(0)$이 contractible하다는 뜻이다. Derived stack들의 $\infty$-범주를 $\mathrm{dSt}$로 적는다.
:::

유한곱에 대한 조건은 뒤의 조건에서 따라오지 않는다. 가령 $F$가 두 점 집합을 값으로 갖는 constant functor이면 limit은 항상 두 점 집합이므로 뒤의 조건이 성립하지만, $F(R_1\times R_2)$는 $F(R_1)\times F(R_2)$가 아니다. 

[정의 6](#def6){: data-lid="yoafk" }은 site 위의 sheaf 조건을 space 값으로 옮긴 것으로 ([\[스택\] §그로텐디크 위상, ⁋예시 8](/ko/math/stacks/grothendieck_topology#ex8){: data-lid="g4rf3" }, [\[스택\] §그로텐디크 위상, ⁋정의 9](/ko/math/stacks/grothendieck_topology#def9){: data-lid="0y1wd" }), 우변의 점은 $F(R'_0)$의 점과 $F(R'_1)$에서 그 두 image를 잇는 path, 그리고 $F(R'_2)$ 이후에서 이들의 호환을 주는 simplex들로 이루어진다. 모든 점에서 $\pi_i=0$ ($i\geq n+1$)인 space를 *$n$-truncated*라 부르자. $1$-truncated space는 groupoid와 같은 자료이고, $F$의 값이 $1$-truncated이면 위의 자료는 두 겹 겹침에서의 isomorphism과 세 겹 겹침에서의 cocycle 조건으로 줄어든다. 곧 $F$를 discrete ring으로 제한한 것은 고전적 stack이다. ([\[스택\] §스택, ⁋정의 12](/ko/math/stacks/fibered_categories_and_stacks#def12){: data-lid="uiuq2" }) 

Affine derived scheme의 점functor $h_{\Spec S}$는 derived stack이다. $\operatorname{Map}(S,-)$는 limit을 보존하므로, étale covering $R\rightarrow R'$에 대하여 $R\simeq\lim_nR'_n$임을 보이면 충분하다. $\pi_i(R'_n)=\pi_i(R)\otimes_{\pi_0(R)}\pi_0(R')^{\otimes(n+1)}$이므로, [명제 2](#prop2){: data-lid="f7hrk" }의 증명과 같이 $B=\pi_0(R')$, $A=\pi_0(R)$, $M=\pi_i(R)$에 대하여 complex 

$$0\rightarrow M\rightarrow M\otimes_AB\rightarrow M\otimes_AB\otimes_AB\rightarrow\cdots$$

이 exact임을 보이면 된다. $B$는 $A$ 위에서 faithfully flat이므로 $-\otimes_AB$를 취한 뒤에 확인하면 되고, 이 때에는 마지막 두 $B$를 곱하는 map이 identity와 $0$ 사이의 chain homotopy를 준다. 이는 fpqc 위상에서 representable functor가 sheaf라는 고전적 결과에 ([\[스택\] §그로텐디크 위상, ⁋정리 14](/ko/math/stacks/grothendieck_topology#thm14){: data-lid="bc1tb" }) 대응한다. 

::: 명제 7
Yoneda embedding $X\mapsto h_X=\operatorname{Map}_{\mathrm{dSch}}(-,X)\vert_{\mathrm{dAff}}$은 완전 충실한 포함 $\mathrm{dSch}\hookrightarrow \mathrm{dSt}$을 준다. Derived stack $F$에 대하여 $t_0(F)$를 $F$의 discrete ring으로의 restriction이라 하면, derived scheme $X$에 대하여 $t_0(h_X)$는 고전적 scheme $t_0(X)$의 점functor이다. 또, 고전적 algebraic stack들의 category는 $\mathrm{dSt}$에 완전 충실하게 들어가고, 그 위에서 $t_0$은 identity이다.
:::
::: 증명
Derived scheme $X$의 점functor가 유한곱을 보존하는 것은 $\Spec(R_1\times R_2)$가 $\Spec R_1$과 $\Spec R_2$의 disjoint union이기 때문이다. Étale covering $R\rightarrow R'$에 대하여 $\lim_nh_X(R'_n)$의 점이 주어졌다 하자. $\lvert\Spec R'\otimes_R^{\mathbb{L}}R'\rvert$은 $\lvert\Spec R'\rvert$의 $\lvert\Spec R\rvert$ 위에서의 fiber product로 surjective하게 가므로, 밑에 깔린 연속함수 $\lvert\Spec R'\rvert\rightarrow\lvert X\rvert$은 $\lvert\Spec R\rvert$을 지난다. Étale morphism이 주는 $\lvert\Spec R'\rvert\rightarrow\lvert\Spec R\rvert$은 open surjection이므로 이렇게 얻은 $\varphi:\lvert\Spec R\rvert\rightarrow\lvert X\rvert$은 연속이다. $\varphi$를 고정하면, [명제 2](#prop2){: data-lid="gu2l6" }의 sheaf 조건에 의하여 $\varphi$ 위의 morphism의 자료는 $\varphi(D(f))$가 $X$의 affine open $V$에 들어가는 $D(f)$들 위에서 확인하면 되고, 이는 $V$가 affine인 경우이므로 이미 보았다. 따라서 $h_X$는 derived stack이다. 이는 [\[스택\] §그로텐디크 위상, ⁋정리 14](/ko/math/stacks/grothendieck_topology#thm14){: data-lid="mh44f" }에 대응하는 결과이다. 

완전 충실성을 보자. $X$가 affine이면 이는 Yoneda 보조정리의 $\infty$-범주 판본으로, [\[범주론\] §표현가능한 함자, ⁋정리 4](/ko/math/category_theory/representable_functors#thm4){: data-lid="2wk82" }와 같은 논증으로 얻어진다. 일반적인 $X$는 그 affine open들과 이들의 교집합에 포함되는 affine open들의 colimit이고, $Y$의 점functor가 Zariski descent를 만족하므로 $\mathrm{dSch}$에서도 $\mathrm{dSt}$에서도 $X$에서 $Y$로의 mapping space는 이 affine open $U$들에 대한 $\lim_U\operatorname{Map}(U,Y)$로 계산된다. 따라서 affine인 경우로부터 완전 충실성이 나온다. Discrete ring $A$에 대하여 $h_X(A)=\operatorname{Map}(\Spec A,X)\simeq\Hom(\Spec A,t_0(X))$인 것은 [명제 4](#prop4){: data-lid="liv6x" }의 수반이다. 

고전적 algebraic stack $\mathcal{X}$은 ([\[스택\] §대수적 스택, ⁋정의 6](/ko/math/stacks/algebraic_stacks#def6){: data-lid="57bqo" }) discrete ring 위에서 $1$-truncated space를 값으로 갖는 functor이다. 포함 $\cRing_k\rightarrow\operatorname{Ani}$를 따른 restriction의 왼쪽 수반을 *left Kan extension*이라 부르며, 그 $R$에서의 값은 discrete ring $A$와 morphism $A\rightarrow R$의 쌍들 위에서의 $\mathcal{X}(A)$의 colimit이다. 이를 취한 뒤 다시 derived stack이 되도록 stackification한 것을 $i_!\mathcal{X}$라 하자. Stackification은 derived stack들의 포함 $\mathrm{dSt}\subseteq\operatorname{Fun}(\operatorname{Ani},\mathcal{S})$의 왼쪽 수반이며, 고전적인 경우와 ([\[스택\] §스택, ⁋정리 16](/ko/math/stacks/fibered_categories_and_stacks#thm16){: data-lid="3t526" }) 같이 존재한다는 것을 받아들인다. 그럼 $i_!$은 restriction $t_0$의 왼쪽 수반이다. $\cRing_k$가 $\operatorname{Ani}$의 full subcategory이므로 left Kan extension을 다시 $\cRing_k$로 제한하면 $\mathcal{X}$를 얻고, discrete ring의 étale algebra는 다시 discrete이므로 stackification은 이 restriction을 $\mathcal{X}$의 고전적 stackification, 곧 $\mathcal{X}$ 자신으로 유지한다. 따라서 unit $\mathcal{X}\rightarrow t_0(i_!\mathcal{X})$가 동치이고, 

$$\operatorname{Map}(i_!\mathcal{X},i_!\mathcal{Y})\simeq\operatorname{Map}(\mathcal{X},t_0(i_!\mathcal{Y}))\simeq\operatorname{Map}(\mathcal{X},\mathcal{Y})$$

이므로 $i_!$은 완전 충실하다.
:::

Derived stack 가운데 기하를 논할 수 있는 부류는 고전적 경우와 마찬가지로 atlas로 가려낸다. 이를 위해 다음과 같이 약속한다. Derived scheme의 morphism이 *smooth* (resp. *étale*)하다는 것은 source와 target의 affine open들 사이에서 animated ring의 smooth (resp. étale) morphism으로 주어지는 것이다. Discrete ring 위에서 집합 값을 갖고 derived scheme으로부터의 étale surjection을 갖는 derived stack을 *derived algebraic space*라 하자. Derived stack의 morphism $\mathcal{Y}\rightarrow\mathcal{X}$가 *representable*하다는 것은 임의의 $\Spec R\rightarrow\mathcal{X}$에 대하여 homotopy pullback $\mathcal{Y}\times^h_{\mathcal{X}}\Spec R$이 derived algebraic space인 것이고, 이것이 언제나 $\Spec R$ 위에서 smooth (resp. étale, surjective)이면 $\mathcal{Y}\rightarrow\mathcal{X}$를 smooth (resp. étale, surjective)라 한다.

::: 정의 8
Derived stack $\mathcal{X}$이 *geometric* (또는 *derived Artin stack<sub>유도 아틴 스택</sub>*)이라는 것은, 그 대각선이 representable하고, derived scheme $U$으로부터의 smooth surjective morphism $u:U\rightarrow \mathcal{X}$, 곧 *atlas*가 존재하는 것을 뜻한다. Atlas를 étale 전사로 잡을 수 있으면 $\mathcal{X}$을 *derived Deligne–Mumford stack*이라 부른다.
:::

이는 고전적 algebraic stack의 정의에서 scheme을 derived scheme으로 바꾼 것이다. ([\[스택\] §대수적 스택, ⁋정의 6](/ko/math/stacks/algebraic_stacks#def6){: data-lid="bkg5t" }) Animated ring morphism $R\rightarrow R'$에 대하여 $\pi_0(R')$이 유한표현 $\pi_0(R)$-algebra이고 $\LL_{R'/R}$이 perfect이면 $R\rightarrow R'$을 *유한표현*이라 하자. 그럼 $R\rightarrow R'$이 smooth인 것은 유한표현이고 $\LL_{R'/R}$이 finitely generated projective module, 곧 유한 rank의 free module의 direct summand인 것과 동치이다. Ordinary ring에 대해서는 이는 [§Simplicial 가환환과 animation, ⁋명제 14](/ko/math/derived_algebraic_geometry/animated_rings#prop14){: data-lid="vcis5" }이고, 일반적인 경우는 받아들인다. 유한표현이라는 가정은 뺄 수 없다. 가령 $k[\x]\rightarrow k(\x)$는 localization이므로 여접 복합체가 $0$이지만 smooth가 아니다. 

Atlas가 있으면 $\mathcal{X}$의 truncation $t_0(\mathcal{X})$은 atlas의 truncation $t_0(U)$을 atlas로 갖는 고전적 algebraic stack이다. 가장 기본적인 예는 고전적 stack 자체이다.

::: 예시 9 (분류 stack $\mathbf{B}G$)
$G$을 $k$ 위의 smooth affine group scheme이라 하자. Derived stack $\mathbf{B}G$을, animated ring $R$에 $\Spec R$ 위의 $G$-torsor들의 $\infty$-groupoid를 대응시키는 functor, 곧 $R\mapsto B(G(R))$의 étale stackification으로 정의한다. $G$이 smooth하므로 $\Spec k\rightarrow \mathbf{B}G$의 임의의 $\Spec R\rightarrow\mathbf{B}G$로의 base change는 $G$-torsor이므로 smooth surjection이고, 따라서 $\mathbf{B}G$은 geometric derived stack이다. 이 functor는 $\mathrm{dSt}$에서 고전적 scheme $G^n$들로 이루어진 simplicial diagram의 colimit이고, 고전적 algebraic stack $\mathbf{B}G$ 또한 고전적 stack들 가운데에서 같은 diagram의 colimit이다. [명제 7](#prop7){: data-lid="yb5kx" }의 증명에서 본 $i_!$은 왼쪽 수반이므로 colimit을 보존하고 affine scheme $G^n$을 그 점functor로 보내므로, $\mathbf{B}G$은 고전적 algebraic stack $\mathbf{B}G$을 derived stack으로 본 것과 같고 ([\[스택\] §대수적 스택, ⁋정의 7](/ko/math/stacks/algebraic_stacks#def7){: data-lid="gaoi4" }에서 $U=S=\Spec k$인 quotient stack), $t_0(\mathbf{B}G)=\mathbf{B}G$은 자기 자신이다. 곧 순전히 stack 방향의 대칭(automorphism $G$)만으로는 유도 두께가 생기지 않는다. 유도 정보는 대신 $G$이 작용하는 대상 쪽에서, 가령 $G$-action을 받는 derived scheme의 유도 올곱을 quotient한 $[Z/G]$에서 나타난다. 이러한 유도 올곱을 다음 두 절에서 다룬다.
:::

## 여접 복합체와 접복합체

Derived scheme과 derived stack 위에서 미분기하를 하려면, 각 affine 조각에서 이미 정의한 여접 복합체 $\LL_{R/k}$을 대역적 대상으로 이어붙여야 한다. ([§Simplicial 가환환과 animation, ⁋정의 10](/ko/math/derived_algebraic_geometry/animated_rings#def10){: data-lid="vw8bf" }) 이를 위해 먼저 이러한 대상이 놓일 곳을 정하자. 

Affine derived scheme에 대해서는 $\QCoh(\Spec R)=D(R)$이라 하고, derived stack $\mathcal{X}$에 대해서는 

$$\QCoh(\mathcal{X})=\lim_{\Spec R\rightarrow\mathcal{X}}D(R)$$

이라 하자. 곧 그 대상 $M$은 각각의 $x:\Spec R\rightarrow\mathcal{X}$에 $x^\ast M\in D(R)$을, 그리고 $R\rightarrow R'$과 이를 따라 얻은 $x':\Spec R'\rightarrow\mathcal{X}$에 동치 $x^\ast M\otimes_R^{\mathbb{L}}R'\simeq x'^\ast M$을 호환되도록 준 것이다. Structure sheaf $\mathcal{O}_{\mathcal{X}}$는 각각의 $x$에 $R$을 준 것이고, morphism $f:\mathcal{Y}\rightarrow\mathcal{X}$를 따른 pullback은 $x^\ast(f^\ast M)=(f\circ x)^\ast M$으로 주어진다. 모든 $x^\ast M$이 perfect complex이면 $M$을 perfect complex라 부른다. $R\mapsto D(R)$이 smooth surjective한 morphism에 대하여 descent를 만족한다는 사실을 받아들이면, derived scheme $X$ 위의 $\QCoh(X)$의 대상은 $X$의 affine open들 위에서만 주면 되고, geometric derived stack 위의 대상은 atlas와 그 Čech nerve 위에서만 주면 된다. Quasi-coherent sheaf $M$의 cohomology는 $R\Gamma(\mathcal{X},M)=\lim_xx^\ast M$으로 계산한다.

::: 정의 10
Derived scheme의 morphism $f:X\rightarrow Y$에 대하여, 각 affine slice $\Spec R\subseteq X$이 $\Spec S\subseteq Y$ 위로 갈 때의 여접 복합체 $\LL_{R/S}$을 이어붙여 얻는 $\QCoh(X)$의 대상을 $f$의 *상대 여접 복합체<sub>relative cotangent complex</sub>* $\LL_f=\LL_{X/Y}\in \QCoh(X)$이라 한다. $Y=\Spec k$일 때 이를 $X$의 *절대 여접 복합체* $\LL_X=\LL_{X/k}$이라 적는다. $\LL_X$의 $\mathcal{O}_X$-쌍대

$$T_X=\LL_X^\vee=\mathcal{R}\mathcal{H}om_{\mathcal{O}_X}(\LL_X,\mathcal{O}_X)$$

을 $X$의 *접복합체<sub>tangent complex</sub>*라 부른다. Geometric derived stack $\mathcal{X}$와 그 atlas $u:U\rightarrow \mathcal{X}$에 대해서는, 상대 여접 복합체 $\LL_{U/\mathcal{X}}\in\QCoh(U)$를 첫째 projection $\pr_1:U\times_{\mathcal{X}}^hU\rightarrow U$을 따른 pullback이 둘째 projection의 상대 여접 복합체 $\LL_{\pr_2}$가 되는 대상으로 정의하고, $\LL_{\mathcal{X}}$는 $u^\ast \LL_{\mathcal{X}}$이 다음 morphism의 homotopy fiber가 되는 $\QCoh(\mathcal{X})$의 대상으로 정의한다.

$$\LL_U\rightarrow \LL_{U/\mathcal{X}}$$
:::

접착이 잘 정의됨은 étale morphism $R\rightarrow R'$에 대하여 $\LL_{R'/R}\simeq0$이라는 데서 나온다. $R,R'$이 discrete이면 이는 [§Simplicial 가환환과 animation, ⁋명제 14](/ko/math/derived_algebraic_geometry/animated_rings#prop14){: data-lid="vs7rw" }에서 $\Omega_{R'/R}=0$인 경우이다. 일반적으로는 $R\rightarrow R'$이 flat하여 $R'\otimes_R^{\mathbb{L}}\pi_0(R)\simeq\pi_0(R')$이므로 base change에 의하여 $\LL_{R'/R}\otimes_{R'}^{\mathbb{L}}\pi_0(R')\simeq\LL_{\pi_0(R')/\pi_0(R)}\simeq0$이고, connective인 $\LL_{R'/R}$이 $0$이 아니라면 그 가장 낮은 homology가 이 tensor product에 그대로 남으므로 $\LL_{R'/R}\simeq0$이다. 그럼 추이 삼각형에 의하여 $\LL_{R/k}\otimes_R^{\mathbb{L}} R'\simeq \LL_{R'/k}$이고, 특히 여접 복합체는 localization과 교환한다. Affine 경우 $X=\Spec R$이면 $\LL_X$은 단순히 $\LL_{R/k}\in D(R)$이고, $X$이 smooth한 고전적 scheme이면 $\LL_X\simeq \Omega_X$이 degree $0$에 집중된 locally free sheaf이다. 

Stack의 경우, base change에 의하여 $\pr_1^\ast\LL_{U/\mathcal{X}}\simeq\LL_{\pr_2}$는 $U$의 두 morphism $u,u$의 homotopy pullback에서 기대되는 식이고, $\LL_{\pr_2}$는 smooth surjective한 $\pr_1$의 Čech nerve 위로의 pullback들과 호환되므로 $U$ 위의 대상 $\LL_{U/\mathcal{X}}$를 준다. $\LL_U$의 pullback $\pr_1^\ast\LL_U$에서 $\LL_{\pr_2}$로의 morphism은 합성 $\pr_1^\ast\LL_U\rightarrow\LL_{U\times_{\mathcal{X}}^hU}\rightarrow\LL_{\pr_2}$이고, 이로부터 정의의 $\LL_U\rightarrow\LL_{U/\mathcal{X}}$을 얻는다. 그 homotopy fiber도 같은 방법으로 $\mathcal{X}$ 위의 대상을 주며, 이것이 atlas의 선택에 의존하지 않는다는 것은 받아들인다. $\LL_{U/\mathcal{X}}$는 degree $0$에 있으므로, $\mathcal{X}$이 smooth할 때에도 $\LL_{\mathcal{X}}$은 homological degree $-1$의 항을 가질 수 있다. 가령 $\mathcal{X}=\mathbf{B}G$와 $U=\Spec k$에 대해서는 $\LL_U=0$이고, $U\times_{\mathcal{X}}^hU=G$이므로 $\LL_{U/\mathcal{X}}=\mathfrak{g}^\vee$, 곧 $G$의 identity에서의 cotangent space이다. 따라서 $u^\ast\LL_{\mathbf{B}G}\simeq\mathfrak{g}^\vee[-1]$이다. 같은 방법으로 geometric derived stack들의 morphism $f:\mathcal{X}\rightarrow\mathcal{Y}$에 대하여 $\LL_{\mathcal{X}/\mathcal{Y}}$를 morphism $f^\ast\LL_{\mathcal{Y}}\rightarrow\LL_{\mathcal{X}}$의 cone으로 정의한다. 

::: 명제 11
여접 복합체는 다음을 만족한다.

1. (추이 삼각형) Derived scheme의 morphism의 합성 $X\xrightarrow{f}Y\xrightarrow{g}Z$에 대하여 $\QCoh(X)$ 안의 삼각형

    $$f^\ast \LL_{Y/Z}\rightarrow \LL_{X/Z}\rightarrow \LL_{X/Y}\rightarrow f^\ast \LL_{Y/Z}[1]$$

    이 존재한다.

2. (base change) derived scheme의 유도 올곱 $X'=X\times_Y^hY'$과 그 projection $g:X'\rightarrow X$에 대하여 $\LL_{X'/Y'}\simeq g^\ast \LL_{X/Y}$이다.
:::
::: 증명
두 결과의 morphism은 대역적으로 정의되므로 동치라는 것은 affine open 위에서 확인하면 된다. Affine open $\Spec C\subseteq X$, $\Spec B\subseteq Y$, $\Spec A\subseteq Z$가 $\Spec C\rightarrow\Spec B\rightarrow\Spec A$를 이루면 첫째 결과는 [§Simplicial 가환환과 animation, ⁋정리 12](/ko/math/derived_algebraic_geometry/animated_rings#thm12){: data-lid="lznt8" }이다. Localization의 상대 여접 복합체는 $0$이므로, 이 삼각형은 affine open을 더 작은 것으로 바꾸는 것과 호환된다. 둘째 결과에서 $X=\Spec B$, $Y=\Spec A$, $Y'=\Spec A'$이면 $X'=\Spec(B\otimes_A^{\mathbb{L}}A')$이고, $B$의 $A$ 위에서의 free simplicial resolution $P_\bullet$에 대하여 $P_\bullet\otimes_AA'$이 $X'$의 coordinate ring을 실현하는 free simplicial $A'$-algebra이므로 $\LL_{(B\otimes_A^{\mathbb{L}}A')/A'}\simeq \LL_{B/A}\otimes_B^{\mathbb{L}}(B\otimes_A^{\mathbb{L}}A')$이다. 이 동치 또한 [정의 10](#def10){: data-lid="1bwzi" }의 접착과 호환된다.
:::

추이 삼각형과 base change는 여접 복합체를 계산 가능한 대상으로 만들며, 특히 base change invariance는 유도 올곱 위의 여접 복합체가 원래 morphism의 여접 복합체를 그대로 물려받음을 말한다. 이 두 성질이 다음 절에서 quasi-smooth morphism이 유도 올곱에 대하여 닫혀 있음을 보장한다.

## Quasi-smooth 사상과 virtual dimension

Smooth morphism은 유한표현이면서 여접 복합체가 degree $0$에 집중된 유한 rank의 locally free sheaf인 경우였다. ([§Simplicial 가환환과 animation, ⁋명제 14](/ko/math/derived_algebraic_geometry/animated_rings#prop14){: data-lid="6sbjw" }) 이를 degree $1$까지 허용하여 한 단계 넓힌 것이 quasi-smooth morphism이며, 뒤에서 볼 virtual class는 이러한 morphism에 대하여 정의된다.

::: 정의 12
Derived scheme(또는 derived Deligne–Mumford stack)의 morphism $f:X\rightarrow Y$이 *quasi-smooth<sub>유사매끄러움</sub>*하다는 것은, $f$이 국소적으로 유한표현이고 상대 여접 복합체 $\LL_f$의 Tor-amplitude가 cohomological 규약으로 $[-1,0]$에 놓이는 것, 곧 $\LL_f$이 국소적으로

$$\LL_f\simeq\bigl[E_1\rightarrow E_0\bigr],\qquad E_0\text{ (degree }0),\quad E_1\text{ (degree }1)$$

의 꼴로 유한 rank의 두 locally free sheaf의 complex로 표현되는 것을 뜻한다. 여기서 $E_i$의 degree는 homological degree이며, 우변은 어떤 morphism $E_1\rightarrow E_0$의 cone을 뜻한다. 이때 $f$의 *virtual relative dimension<sub>가상 상대차원</sub>*을 $\LL_f$의 rank의 교대합

$$\operatorname{vdim}(f)=\rank E_0-\rank E_1$$

으로 정의하고, $X$이 $\Spec k$ 위에서 quasi-smooth할 때 $\operatorname{vdim}(X)=\operatorname{vdim}(X/k)$을 $X$의 *virtual dimension*이라 부른다. Derived Artin stack의 morphism에 대해서는 stack 방향의 항을 허용하여 Tor-amplitude가 $[-1,1]$에 놓이는 것, 곧 $\LL_f$이 국소적으로 $[E_1\rightarrow E_0\rightarrow E_{-1}]$의 꼴인 것으로 정의하고, $\operatorname{vdim}(f)=\rank E_0-\rank E_1-\rank E_{-1}$로 둔다.
:::

Tor-amplitude $[-1,0]$은 cohomological 규약의 표현이며, 우리가 쓰는 connective(homological) 규약에서는 $\LL_f$이 degree $0,1$의 두 항에 집중됨을 뜻한다. Degree $0$의 $E_0$은 smooth 접방향, 곧 Kähler differential에 해당하고, degree $1$의 $E_1$은 conormal 방향, 곧 방정식의 수에 해당한다. $E_1$은 또한 $X$의 점을 들어올리는 것의 obstruction을 담는다. $R\rightarrow R_0$이 kernel $\mathfrak{b}$를 갖는 $Y$ 위의 square-zero extension일 때, 점 $\Spec R_0\rightarrow X$를 $\Spec R\rightarrow X$로 확장하는 것의 obstruction은 $\Hom(E_0,\mathfrak{b})\rightarrow\Hom(E_1,\mathfrak{b})$의 cokernel에 있기 때문이다. 고전적인 경우 이는 [\[스킴\] §변형이론과 여접 복합체, ⁋정의 1](/ko/math/scheme_theory/deformation_theory#def1){: data-lid="8lbd3" }의 $T^1$이다. 그러므로 $\operatorname{vdim}(f)$은 <em-ko>접방향의 수에서 방정식의 수를 뺀 것</em-ko>으로, 고전적 codimension 계산의 유도 판본이다. Derived Artin stack에서는 여기서 automorphism 방향 $E_{-1}$의 수도 빼며, 가령 smooth morphism $\mathbf{B}G\rightarrow\Spec k$은 $E_{-1}=\mathfrak{g}^\vee$ 하나만 가지는 quasi-smooth morphism이고 $\operatorname{vdim}(\mathbf{B}G)=-\dim G$이다. 이 정의가 실제로 무엇을 재는지는 고전적 lci 및 regular embedding과의 관계에서 분명해진다.

::: 명제 13
$f:X\rightarrow Y$을 derived scheme의 morphism이라 하자.

1. $f$이 quasi-smooth한 것은, 국소적으로 $f$이 smooth morphism과 quasi-smooth closed embedding의 합성으로 인수분해되는 것, 곧 $Y$ 위의 smooth $Y$-scheme $P$의 vector bundle $E$의 절단 $s$의 *유도 영점자리*

    $$X\simeq Z(s)=P\times_{E}^hP$$

    로 국소적으로 표현되는 것과 동치이다. 여기서 두 morphism $P\rightrightarrows E$은 각각 영절단과 $s$이고, $P$는 $Y$ 위에서 smooth한 derived scheme이다.

2. $f$이 quasi-smooth이고 $Y$이 locally Noetherian인 고전적 scheme이라 하자. 그럼 $t_0(X)$은 국소적으로 smooth $Y$-scheme $P$를 $r$개의 방정식으로 자른 것이다. 이 방정식들이 $t_0(X)$의 각 점에서 $P$의 local ring의 regular sequence를 이루는 것, $\pi_1(\mathcal{O}_X)=0$인 것, 그리고 $X$이 고전적 scheme인 것은 서로 동치이며, 이 때 $f$은 고전적 lci morphism이다.

3. Quasi-smooth morphism은 임의의 base change에 대하여 닫혀 있고, virtual relative dimension을 보존한다. 곧 $f$이 quasi-smooth이고 $Y'\rightarrow Y$이 임의의 morphism이면 $f':X\times_Y^hY'\rightarrow Y'$도 quasi-smooth이며 $\operatorname{vdim}(f')=\operatorname{vdim}(f)$이다.
:::
::: 증명
**(1)** 절단 $s:P\rightarrow E$의 유도 영점자리 $Z(s)=P\times_E^hP$은 국소적으로 $E$을 rank $r$의 자명 다발로 놓아 $s=(s_1,\ldots,s_r)$으로 쓰면 

$$\mathcal{O}_{Z(s)}=\mathcal{O}_P\otimes^{\mathbb{L}}_{k[\t_1,\ldots,\t_r]}k,\qquad \t_i\mapsto s_i$$

이다. $P$가 고전적 scheme이면 $k=k[\t_1,\ldots,\t_r]/(\t_1,\ldots,\t_r)$의 Koszul resolution에 의하여 이는 $s_1,\ldots,s_r$에 대한 Koszul complex $\operatorname{Kos}(\mathcal{O}_P;s_1,\ldots,s_r)$로 계산된다. Embedding $Z(s)\hookrightarrow P$의 여접 복합체는 [명제 11](#prop11){: data-lid="dgavj" }의 base change와 [§Simplicial 가환환과 animation, ⁋정리 12](/ko/math/derived_algebraic_geometry/animated_rings#thm12){: data-lid="ekobk" }로 계산되어 $\LL_{Z(s)/P}\simeq(E^\vee\vert_{Z(s)})[1]$, 곧 degree $1$에 집중된 locally free sheaf이다. $P$이 $Y$ 위에서 smooth하므로 $\LL_{P/Y}$은 degree $0$의 locally free sheaf이고, [명제 11](#prop11){: data-lid="wj194" }의 추이 삼각형이 $\LL_{X/Y}$을 degree $0,1$의 두 항으로 준다. $\pi_0(\mathcal{O}_{Z(s)})=\pi_0(\mathcal{O}_P)/(s_1,\ldots,s_r)$이므로 $Z(s)$은 $Y$ 위에서 국소적으로 유한표현이고, 따라서 quasi-smooth이다. 

역으로 $f$이 quasi-smooth라 하자. 국소적인 주장이므로 $Y=\Spec A$, $X=\Spec B$라 하고 한 점 $p\in\Spec\pi_0(B)$의 근방을 본다. $\pi_0(B)$의 $\pi_0(A)$-algebra로서의 generator $n$개를 택하면 $\pi_0$에서 surjective인 $P=A\otimes_k k[\x_1,\ldots,\x_n]\rightarrow B$를 얻는다. $H_0(\LL_{B/P})=\Omega_{\pi_0(B)/\pi_0(P)}=0$이고, 추이 삼각형에 의하여 $\LL_{B/P}$는 $B^n\rightarrow\LL_{B/A}$의 cone이므로 국소적으로 유한 rank의 free module 두 개의 complex $[F_1\rightarrow F_0]$으로 표현된다. $H_0=0$이므로 $F_1\rightarrow F_0$은 $\pi_0$에서 surjective이고, 따라서 split한다. 곧 $B$를 $p$ 근방으로 localize하면 $\LL_{B/P}\simeq B^r[1]$이다. $\Spec \pi_0(B)$의 basic open은 $\Spec\pi_0(P)$의 basic open을 제한한 것이므로 이 때 $P$도 함께 localize한다. 

$P$를 simplicial ring으로 실현하자. $B$를 실현하는 free simplicial $P$-algebra $Q$를 degree $1$ 이상의 변수만을 더하여 만들 수 있다. 우선 degree $1$의 변수 $y$들로 $\pi_0(P)\rightarrow\pi_0(B)$의 kernel을 없애고 $\pi_1$에서 surjective이도록 한 뒤, degree $2$ 이상의 변수를 차례로 더하면 되기 때문이다. 그럼 $\Omega_{Q/P}\otimes_QB$의 normalized chain complex는 degree $0$에서 $0$이므로, $H_1(\LL_{B/P})\cong\pi_0(B)^r$은 degree $1$의 변수들의 class $\dd{y}$로 생성된다. Nakayama 보조정리에 의하여 이들 가운데 $r$개 $\dd{y_1},\ldots,\dd{y_r}$이 $p$의 근방에서 $H_1(\LL_{B/P})$의 basis를 이룬다. 각각의 $y_i$는 $d_1y_i=0$과 $s_i=d_0y_i\in P_0$을 만족하므로, $s_i$의 $B$에서의 image와 $0$을 잇는 path이다. 이는 morphism 

$$B'=P\otimes^{\mathbb{L}}_{k[\t_1,\ldots,\t_r]}k\rightarrow B,\qquad \t_i\mapsto s_i$$

을 정의하고, $\LL_{B'/P}\simeq B'^r[1]$의 generator $\dd{\t_i}$는 $\dd{y_i}$로 옮겨진다. 따라서 $\LL_{B'/P}\otimes_{B'}^{\mathbb{L}}B\rightarrow\LL_{B/P}$는 동치이고, 추이 삼각형에 의하여 $\LL_{B/B'}\simeq0$이다. 

이제 $p$의 근방에서 $B'\rightarrow B$가 동치임을 보이자. $\pi_0(B')\rightarrow\pi_0(B)$는 surjective이고, $\pi_0(B)$가 유한표현 $\pi_0(A)$-algebra이므로 그 kernel $J$는 finitely generated이다. $D=\pi_0(B')$, $C=B\otimes_{B'}^{\mathbb{L}}D$라 하면 $\LL_{C/D}\simeq0$이고 $\pi_0(C)=D/J$이다. $\pi_0(C)$는 $C$에 degree $2$ 이상의 변수만을 더하여 얻으므로 $H_1(\LL_{\pi_0(C)/C})=0$이고, 사슬 $D\rightarrow C\rightarrow \pi_0(C)$의 추이 삼각형에 의하여 $J/J^2\cong H_1(\LL_{\pi_0(C)/D})\cong H_1(\LL_{\pi_0(C)/C})=0$이다. $J$가 finitely generated이므로 $J$는 idempotent로 생성되고, 다시 localize하면 $J=0$이다. 끝으로 $\pi_0$에서 isomorphism을 유도하고 상대 여접 복합체가 $0$인 animated ring morphism은 동치라는 사실을 받아들이면 $B'\simeq B$이다. 곧 $X$는 국소적으로 $\Spec P$ 위의 절단 $s=(s_1,\ldots,s_r)$의 유도 영점자리 $Z(s)$이다.

**(2)** (1)에 의하여 국소적으로 $X=Z(s)$이고, $Y$이 locally Noetherian인 고전적 scheme이므로 그 위에서 smooth한 $P$도 그러하다. 따라서 $t_0(X)=\{s=0\}$은 $P$의 고전적 영점자리이고 $\pi_i(\mathcal{O}_X)$은 Koszul homology $H_i(s_1,\ldots,s_r;\mathcal{O}_P)$이다. $t_0(X)$의 점 $p$에서 $s_1,\ldots,s_r$은 Noetherian local ring $\mathcal{O}_{P,p}$의 maximal ideal에 속하므로, [\[가환대수학\] §코쥴 복합체, ⁋정리 9](/ko/math/commutative_algebra/koszul_complex#thm9){: data-lid="epjti" }에 의하여 이들이 regular sequence를 이루는 것, $H_1$이 $p$에서 소멸하는 것, 모든 $H_i$ ($i\geq1$)가 $p$에서 소멸하는 것이 동치이다. Koszul homology는 $t_0(X)$ 바깥에서 소멸하므로 이로부터 원하는 동치를 얻는다.

**(3)** Base change 안정성은 유도 올곱이 여접 복합체를 pullback으로 보존하고 ([명제 11](#prop11){: data-lid="mpph0" }의 base change), pullback이 perfect complex의 Tor-amplitude를 넓히지 않으며 locally free sheaf의 rank를 보존하는 데서 따른다. 따라서 $\LL_{f'}\simeq g^\ast \LL_f$이 다시 Tor-amplitude $[-1,0]$이고 $\operatorname{vdim}$이 rank로 정해지므로 보존된다.
:::

[명제 13](#prop13){: data-lid="m8zye" }은 quasi-smooth morphism이 고전적 lci를 유도 세계로 정확히 확장한 것임을 밝힌다. 고전적 lci morphism은 regular sequence로 잘린 것이었고, quasi-smooth morphism은 그 regularity 조건을 떼어 낸 것, 곧 아무 절단의 유도 영점자리이다. Regular sequence이면 유도 영점자리가 discrete하여 고전적 영점자리와 일치하고, regular sequence가 아니면 Koszul homology가 $\pi_{\geq1}$로 살아남아 초과분을 기록한다. 이 초과분이야말로 유도 기하가 붙드는 정보이며, 이는 유도 올곱에서 자연스럽게 나타난다.

## Derived 올곱과 virtual 구조

고전적 scheme의 올곱은 두 morphism이 base 위에서 같아지는 점들을 모으는 limit이었고, affine에서는 tensor product $B\otimes_AC$으로 주어졌다. ([\[스킴\] §올곱, ⁋보조정리 2](/ko/math/scheme_theory/fiber_products#lem2){: data-lid="pvau9" }) Derived 올곱은 이 limit을 homotopy limit으로, tensor product를 derived tensor product로 바꾼 것이다.

::: 정의 14
Derived scheme(또는 derived stack)의 morphism $X\xrightarrow{f}Z\xleftarrow{g}Y$에 대하여, 그 *유도 올곱<sub>derived fiber product</sub>* $X\times_Z^hY$은 $\mathrm{dSch}$(또는 $\mathrm{dSt}$)에서의 homotopy pullback, 곧 functor

$$R\mapsto h_X(R)\times_{h_Z(R)}^hh_Y(R)$$

을 표현하는 derived scheme이다. Affine에서 $X=\Spec B$, $Y=\Spec C$, $Z=\Spec A$이면

$$X\times_Z^hY=\Spec\bigl(B\otimes_A^{\mathbb{L}}C\bigr)$$

으로 실현된다.
:::

Affine인 경우의 식은 [§Simplicial 가환환과 animation, ⁋정의 7](/ko/math/derived_algebraic_geometry/animated_rings#def7){: data-lid="q8i5q" }의 homotopy pushout을 $\operatorname{Ani}^\op$에서 읽은 것이다. 일반적인 derived scheme에 대해서는 고전적인 경우와 같이 affine open들 위의 유도 올곱을 이어붙이며, derived tensor product가 localization과 교환하므로 이것이 가능하다. 고전적 올곱과의 관계, 그리고 그것이 주는 virtual 구조는 다음과 같다.

::: 명제 15
$X\xrightarrow{f}Z\xleftarrow{g}Y$을 derived scheme의 morphism이라 하고 $W=X\times_Z^hY$이라 하자.

1. Truncation은 고전적 올곱을 준다.

    $$t_0(W)\cong t_0(X)\times_{t_0(Z)}t_0(Y)$$

    $X,Y,Z$이 고전적 scheme인 affine 경우 $\pi_0\mathcal{O}_W=B\otimes_AC$이고, higher homotopy는 $\pi_n\mathcal{O}_W=\Tor_n^A(B,C)$이다.

2. $f$이 quasi-smooth이면 그 base change인 projection $W\rightarrow Y$도 quasi-smooth이고 $\operatorname{vdim}(W/Y)=\operatorname{vdim}(f)$이다. 특히 $X,Y,Z$이 각각 차원 $d_X,d_Y,d_Z$의 smooth 고전적 variety이고 $f,g$이 closed embedding이면 $W$은 quasi-smooth이며

    $$\operatorname{vdim}(W)=d_X+d_Y-d_Z$$

    이다. 이 virtual 차원이 고전적으로 기대되는 교차 차원과 정확히 일치한다.

3. $k$가 algebraically closed이고 $X,Y,Z,f,g$가 2의 후반부와 같다고 하자. 그럼 $\LL_W\vert_{t_0(W)}\rightarrow\tau_{\leq1}\LL_{t_0(W)}$은 $t_0(W)=X\cap Y$ 위의 perfect obstruction theory이고, 그 virtual fundamental class는 $X$와 $Y$의 intersection product이다.

    $$[W]^{\mathrm{vir}}=0^!_{N_{X/Z}\vert_{t_0(W)}}[C_{t_0(W)/Y}]=X\cdot Y\in A_{\operatorname{vdim}(W)}(t_0(W))$$

    특히 $\operatorname{vdim}(W)=0$이고 $p$가 $t_0(W)$의 isolated point이면, $[W]^{\mathrm{vir}}$에서 $[p]$의 계수는 Serre의 Tor 공식

    $$i_p(X,Y)=\sum_{n\geq0}(-1)^n\length\pi_n(\mathcal{O}_{W,p})=\sum_{n\geq0}(-1)^n\length\Tor_n^{\mathcal{O}_{Z,p}}(\mathcal{O}_{X,p},\mathcal{O}_{Y,p})$$

    으로 주어진다.
:::
::: 증명
**(1)** Affine에서 $X=\Spec B$, $Y=\Spec C$, $Z=\Spec A$라 하자. $\pi_0:\operatorname{Ani}\rightarrow\cRing_k$은 포함 $\cRing_k\rightarrow\operatorname{Ani}$의 왼쪽 수반이어서 pushout을 보존하므로 $\pi_0(B\otimes_A^{\mathbb{L}}C)=\pi_0(B)\otimes_{\pi_0(A)}\pi_0(C)$이다. $t_0$이 $\pi_0$-sheaf만 보므로 $t_0(W)$은 고전적 올곱이다. $A,B,C$가 ordinary ring이면 $\pi_n\mathcal{O}_W=\Tor_n^A(B,C)$이다. ([§Simplicial 가환환과 animation, ⁋명제 8](/ko/math/derived_algebraic_geometry/animated_rings#prop8){: data-lid="lmsjf" })

**(2)** Quasi-smooth의 base change 안정성과 virtual relative dimension 보존은 [명제 13](#prop13){: data-lid="w8o8z" }의 셋째 항이다. $X,Y,Z$이 $k$ 위에서 smooth이고 $f$이 closed embedding이면, smooth variety의 smooth closed subvariety의 ideal은 국소적으로 regular sequence로 생성되므로 [§Simplicial 가환환과 animation, ⁋정리 12](/ko/math/derived_algebraic_geometry/animated_rings#thm12){: data-lid="63rek" }에 의하여 $\LL_f\simeq N_{X/Z}^\vee[1]$이다. 따라서 $f$는 quasi-smooth이고 $N_{X/Z}$의 rank가 $d_Z-d_X$이므로 $\operatorname{vdim}(f)=d_X-d_Z$이고, base change로 $\operatorname{vdim}(W/Y)=d_X-d_Z$, 따라서 $\operatorname{vdim}(W)=d_Y+(d_X-d_Z)$이다.

**(3)** 우선 임의의 derived scheme $W$에 대하여 $H_i(\LL_{t_0(W)/W})=0$ ($i\leq1$)이다. 국소적으로 $W=\Spec B$이면 $\pi_0(B)$는 $B$에 degree $2$ 이상의 변수만을 더하여 얻기 때문이다. 따라서 추이 삼각형에 의하여 $\LL_W\vert_{t_0(W)}\rightarrow\LL_{t_0(W)}$은 $H_0$에서 isomorphism이고 $H_1$에서 surjection이다. $W$이 quasi-smooth이면 $\LL_W\vert_{t_0(W)}$은 국소적으로 두 locally free sheaf의 complex이므로, 이는 [\[그로모프-위튼 이론\] §Perfect obstruction theory, ⁋정의 7](/ko/math/gromov-witten_theory/perfect_obstruction_theory#def7){: data-lid="xmdaa" }의 두 조건을 만족한다. 

우리의 경우 추이 삼각형 $\LL_Y\vert_W\rightarrow\LL_W\rightarrow\LL_{W/Y}\simeq N_{X/Z}^\vee\vert_W[1]$에 의하여 $\LL_W\vert_{t_0(W)}$은 global한 두 항의 complex 

$$\bigl[N_{X/Z}^\vee\vert_{t_0(W)}\rightarrow\Omega_Y\vert_{t_0(W)}\bigr]$$

이다. 이제 이 resolution과 closed embedding $t_0(W)\subseteq Y$를 사용하여 [\[그로모프-위튼 이론\] §Perfect obstruction theory, ⁋정의 10](/ko/math/gromov-witten_theory/perfect_obstruction_theory#def10){: data-lid="fj0eb" }의 virtual fundamental class를 계산하자. $t_0(W)$의 intrinsic normal cone은 quotient stack $[C_{t_0(W)/Y}/T_Y\vert_{t_0(W)}]$이고, obstruction theory가 주는 vector bundle stack은 $[N_{X/Z}\vert_{t_0(W)}/T_Y\vert_{t_0(W)}]$이므로, 그 정의의 cone은 $C_{t_0(W)/Y}\subseteq N_{X/Z}\vert_{t_0(W)}$이다. 이 포함은 $X$의 ideal을 $Y$로 제한한 것이 $t_0(W)$의 ideal $\mathcal{I}$를 생성하여 얻는 surjection $N_{X/Z}^\vee\vert_{t_0(W)}\rightarrow\mathcal{I}/\mathcal{I}^2$에서 나온다. 따라서 $[W]^{\mathrm{vir}}=0^![C_{t_0(W)/Y}]$이고, 이는 [\[교차이론\] §Regular embedding의 intersection product, ⁋정의 1](/ko/math/intersection_theory/intersection_products#def1){: data-lid="swn54" }의 $X\cdot Y$이다. $X$와 $Y$가 properly intersect하면 $X\cdot Y=\sum_Ti_T(X,Y)[T]$이고, 이는 [\[대수다양체\] §교차곱, ⁋명제 6](/ko/math/algebraic_varieties/intersection_product#prop6){: data-lid="4n0zm" }의 교차곱이다. 

마지막으로 $\operatorname{vdim}(W)=0$이고 $p$가 isolated point이면 $[p]$의 계수는 정의에 의하여 $i_p(X,Y)$이고, [\[교차이론\] §Intersection multiplicity, ⁋따름정리 4](/ko/math/intersection_theory/intersection_multiplicities#cor4){: data-lid="b5yvy" }에 의하여 이는 $\Tor_n^{\mathcal{O}_{Z,p}}(\mathcal{O}_{X,p},\mathcal{O}_{Y,p})$의 length의 교대합이다. 1에 의하여 이 $\Tor$는 $\pi_n(\mathcal{O}_{W,p})$이다.
:::

[명제 15](#prop15){: data-lid="yozg8" }가 이 글의 핵심이다. 고전적 올곱은 $\pi_0$만 기록하지만, 유도 올곱은 $\Tor$를 함께 기록하며 이로부터 virtual 차원과 virtual class가 정해진다. Serre의 Tor 공식에 나타나는 교대합은 유도 올곱의 structure sheaf $\mathcal{O}_W$의 Euler characteristic이다. $X$와 $Y$가 모두 smooth이고 $p$가 isolated point이면 [\[교차이론\] §Intersection multiplicity, ⁋명제 8](/ko/math/intersection_theory/intersection_multiplicities#prop8){: data-lid="bfb47" }에 의하여 $n\geq1$인 항은 $0$이고 중복도는 고전적 올곱의 length와 같다. 그러나 셋째 결과의 증명은 $X\hookrightarrow Z$가 regular embedding이고 $Y$가 $Z$의 pure dimensional closed subscheme이기만 하면 $W\rightarrow Y$에 대하여 그대로 적용되고, 이 때에는 높은 $\Tor$가 실제로 필요하다. 가령 $\Spec k[\x^4,\x^3\y,\x\y^3,\y^4]\subseteq\mathbb{A}^4$와 $\x^4$, $\y^4$에 대응되는 두 coordinate로 정의되는 평면은 원점에서만 만나고 그 교차의 length는 $5$이지만, 중복도는 $4$이다. ([\[교차이론\] §Cone과 Segre class, ⁋예시 14](/ko/math/intersection_theory/cones_and_segre_classes#ex14){: data-lid="v7t1p" }) 이 차이는 $\pi_{\geq1}(\mathcal{O}_W)$의 length의 교대합이다. 

Virtual class의 이러한 구성은 Gromov–Witten 이론에서 stable map들의 moduli space의 차원이 기대차원보다 클 때 불변량을 정의하는 데 쓰이는 것과 같은 것이다. 이러한 moduli space를 quasi-smooth derived stack의 truncation으로 나타내면, [명제 15](#prop15){: data-lid="d89p7" }의 셋째 결과의 증명과 같이 그 여접 복합체가 perfect obstruction theory를 준다.

::: 참고 16 (유도 loop space)
Derived scheme $X$의 diagonal $\Delta:X\rightarrow X\times X$을 자기 자신과 유도적으로 교차시킨

$$\mathcal{L}X=X\times_{X\times X}^hX$$

을 $X$의 *유도 loop space*라 부른다. $X$이 $d$차원 smooth variety이면 $\Delta$은 regular embedding이고, [명제 11](#prop11){: data-lid="7y1j6" }의 base change로 $\LL_{\mathcal{L}X/X}\simeq\Omega_X[1]$이 되어 $\mathcal{L}X\rightarrow X$은 quasi-smooth이다. $\Delta$의 ideal $\mathcal{I}$가 국소적으로 regular sequence $f_1,\ldots,f_d$로 생성된다 하자. $\mathcal{O}_{\mathcal{L}X}=\mathcal{O}_X\otimes_{\mathcal{O}_{X\times X}}^{\mathbb{L}}\mathcal{O}_X$이므로 그 homotopy group은 Koszul complex $\operatorname{Kos}(\mathcal{O}_{X\times X};f_1,\ldots,f_d)\otimes\mathcal{O}_X$의 homology이고, $f_i$들은 $\mathcal{O}_X$에서 $0$이므로 이 complex의 미분은 $0$이다. 따라서 $\pi_1=\mathcal{I}/\mathcal{I}^2=\Omega_X$이고, graded ring $\pi_\ast$는 $\pi_1$이 생성하는 exterior algebra이다. 곧

$$\pi_n\mathcal{O}_{\mathcal{L}X}\cong\Omega_X^n$$

이다. 고전적으로 $t_0(\mathcal{L}X)=X$은 diagonal의 image 그대로이지만, $\pi_{\geq1}$은 $X$의 모든 differential form을 준다.
:::

## 예시: 유도 교차의 계산

이제 세 가지 구체적 교차로 위 이론을 검증한다. 첫째는 이미 [예시 5](#ex5){: data-lid="a3jn5" }에서 만난 한 점의 유도 자기교차로, 이번에는 그것을 유도 올곱으로 다시 읽는다. Affine 직선 $\mathbb{A}^1$ 안에서 원점 $\{0\}$은 차원 $0$의 smooth 부분다양체이고, 그 유도 자기교차

$$Z=\{0\}\times_{\mathbb{A}^1}^h\{0\}=\Spec\bigl(k\otimes_{k[\x]}^{\mathbb{L}}k\bigr)$$

은 [명제 15](#prop15){: data-lid="0p4re" }에 의하여 virtual dimension

$$\operatorname{vdim}(Z)=0+0-1=-1$$

의 quasi-smooth derived scheme이다. $t_0(Z)$은 한 점이지만, $\pi_1\mathcal{O}_Z=k\neq0$이 이 음의 virtual 차원을 실현한다. 곧 두 점이 직선 위에서 일반적으로 만나지 않아 기대 intersection number가 $0$이라는 사실이, Serre 공식 $\operatorname{length}\pi_0-\operatorname{length}\pi_1=1-1=0$으로 정확히 나온다. 고전적 올곱에서 이는 한 점일 뿐이지만, 유도 올곱의 virtual dimension은 $-1$이다.

::: 예시 17 (derived critical locus)
Smooth variety $U=\mathbb{A}^n=\Spec k[\x_1,\ldots,\x_n]$ 위의 함수 $f\in \mathcal{O}(U)$에 대하여, 그 미분 $\dd{f}$은 cotangent bundle $\Omega_U\cong \mathcal{O}_U^n$의 절단 $(\partial f/\partial \x_1,\ldots,\partial f/\partial \x_n)$이다. $f$의 *derived critical locus<sub>유도 임계점 자리</sub>* $\operatorname{Crit}(f)$을 $\dd{f}$의 유도 영점자리로 정의한다.

$$\operatorname{Crit}(f)=Z(\dd{f})=U\times_{\Omega_U}^hU$$

[명제 13](#prop13){: data-lid="3bwtt" }에 의하여 이는 rank $n$ 다발의 절단의 유도 영점자리이므로 quasi-smooth이고 $\operatorname{vdim}=n-n=0$이며, 그 structure sheaf는 편미분들에 대한 Koszul complex

$$\mathcal{O}_{\operatorname{Crit}(f)}=\operatorname{Kos}\bigl(k[\x_1,\ldots,\x_n];\partial_1f,\ldots,\partial_nf\bigr)$$

이다. $t_0(\operatorname{Crit}(f))=\Spec k[\x]/(\partial_1f,\ldots,\partial_nf)$은 고전적 critical point scheme, 곧 Jacobian ring의 spectrum이다. 편미분들이 regular sequence를 이루면 (가령 isolated 비축퇴 critical point) Koszul complex가 $\pi_0$에 집중되어 유도 구조가 고전적 구조와 같지만, regular sequence가 아니면 higher homotopy가 살아난다. 가령 $n=2$, $f=\x_1^2\x_2$이면 $\partial_1f=2\x_1\x_2$, $\partial_2f=\x_1^2$이 공통 인수 $\x_1$을 가져 regular sequence가 아니므로, Koszul homology $\pi_1\mathcal{O}_{\operatorname{Crit}(f)}\neq0$이다. 이는 critical locus가 virtual dimension $0$을 넘는 차원 $1$의 성분 $\x_1=0$을 가진다는 것을 유도적으로 검출한다. 한편 [명제 11](#prop11){: data-lid="kxkyw" }의 추이 삼각형에서 $Z=\operatorname{Crit}(f)$의 여접 복합체는 

$$\LL_Z\simeq\bigl[T_U\vert_Z\overset{\Hess(f)}{\rightarrow}\Omega_U\vert_Z\bigr]$$

이다. $\Omega_U^\vee=T_U$의 basis에 대응하는 방정식 $\partial_if$가 conormal morphism에 의하여 $\dd{(\partial_if)}=\sum_j(\partial_i\partial_jf)\dd{\x_j}$로 옮겨지기 때문이다. Hessian은 대칭이므로 이 complex의 dual $T_Z$는 $\LL_Z[-1]$과 동치이다.

{% interactive Math/Derived_Algebraic_Geometry/Derived_Schemes-1 width="18em" alt="f=x_1^2 x_2를 f_t=x_1^2 x_2+t(x_1^2+x_2^2)로 섭동하면, t가 0이 아닐 때 두 편미분의 영점 곡선이 세 점에서 횡단적으로 만나고, t=0이면 직선 x_1=0을 공통 성분으로 가진다" %}
:::

::: 예시 18 (평면 위 두 곡선의 비횡단적 교차)
$\mathbb{A}^2=\Spec k[\x,\y]$ 안에서 두 곡선 $V=\{\y=0\}$과 $W=\{\y=\x^2\}$을 생각하자. 이들은 원점에서 접하며, 고전적 intersection multiplicity는 $i_0(V,W)=2$이다. ([\[대수다양체\] §교차곱, ⁋정의 1](/ko/math/algebraic_varieties/intersection_product#def1){: data-lid="4lk3x" }) 유도 올곱

$$V\times_{\mathbb{A}^2}^hW=\Spec\bigl(k[\x,\y]/(\y)\otimes_{k[\x,\y]}^{\mathbb{L}}k[\x,\y]/(\y-\x^2)\bigr)$$

을 계산한다. $V\cong \Spec k[\x]$ 위에서 $W$을 자르는 방정식 $\y-\x^2$은 $-\x^2$으로 내려오는데, 이는 $k[\x]$의 nonzerodivisor이므로 derived tensor product가 discrete하여 ([§Simplicial 가환환과 animation, ⁋명제 8](/ko/math/derived_algebraic_geometry/animated_rings#prop8){: data-lid="thr10" })

$$\pi_0=k[\x]/(\x^2)\quad(\text{length }2),\qquad \pi_n=0\quad(n\geq1)$$

이다. 곧 [명제 15](#prop15){: data-lid="01b9k" }에 따라 $V\times_{\mathbb{A}^2}^hW$은 virtual dimension $1+1-2=0$의 quasi-smooth derived scheme이고, higher homotopy가 없어 유도 교차가 고전적 교차 $\Spec k[\x]/(\x^2)$과 일치하며, 그 virtual class의 길이 $2$가 접촉 중복도 $2$를 정확히 준다. 비횡단적이지만 두 곡선이 공통 성분을 갖지 않아 proper하게 만나는 이 상황에서는, 초과 정보가 higher homotopy가 아니라 $\pi_0$의 nilpotent 두께로 나타난다.

반면 두 곡선이 아예 겹치는 자기교차 $V\times_{\mathbb{A}^2}^hV$에서는 초과분이 higher homotopy로 옮겨간다. $V$을 자르는 방정식 $\y$이 $k[\x]$ 위에서 $0$으로 내려오므로, $I=(\y)$에 대한 Koszul 계산이

$$\pi_0=k[\x]=\mathcal{O}_V,\qquad \pi_1=I/I^2=N_{V/\mathbb{A}^2}^\vee\cong k[\x],\qquad \pi_{\geq2}=0$$

을 준다. 이제 $t_0=V$은 차원 $1$이라 virtual dimension $1+1-2=0$을 초과하며, 그 초과 차원 $1$이 $\pi_1=\mathcal{O}_V$으로 정확히 기록된다. [명제 15](#prop15){: data-lid="g24u5" }의 셋째 결과에서 교차는 $V$ 전체이고 $C_{V/V}=V$는 $N_{V/\mathbb{A}^2}$의 zero section이므로, [\[교차이론\] §Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="phixl" }의 셋째 결과에 의하여 virtual class는 $[V\times_{\mathbb{A}^2}^hV]^{\mathrm{vir}}=c_1(N_{V/\mathbb{A}^2})\cap[V]$이다. $\mathbb{A}^2$ 안에서 $V$의 normal bundle은 자명하므로 $V\cdot V=0$이다. 이는 곡선이 affine 평면 안에서 자기 자신으로부터 자유롭게 이동할 수 있어 self-intersection number가 $0$이라는 고전적 사실의 유도적 실현이며, [예시 5](#ex5){: data-lid="fjorx" }의 점 차원 현상이 곡선 차원에서 반복된 것이다.

{% diagram Math/Derived_Algebraic_Geometry/Derived_Schemes-2.svg width="31.47em" alt="평면 위 두 곡선의 유도 교차: 접하는 V={y=0}와 W={y=x^2}는 π_0의 길이 2 nilpotent 두께로, 자기교차 V×V는 π_1 = N^∨_{V/A^2}의 초과 차원으로 나타난다" %}
:::

이 세 예시는 유도 올곱이 세 가지 초과 현상을 하나의 언어로 붙듦을 보여준다. [예시 5](#ex5){: data-lid="xfqo2" }의 낮은 차원에서의 음의 virtual dimension, [예시 17](#ex17){: data-lid="88iuh" }의 regular sequence 실패가 낳는 higher homotopy, 그리고 [예시 18](#ex18){: data-lid="o6njd" }의 자기교차의 초과 차원이 그것이다. 고전적 올곱은 $\pi_0$만 보아 이 정보들을 잃지만, animated ring을 이어붙여 세운 derived scheme과 그 위의 유도 올곱은 virtual 차원과 virtual class를 통해 교차의 참된 기하를 복원한다. 이것이 derived algebraic geometry가 고전 intersection theory에 주는 가장 직접적인 기여이다.

---

**참고문헌**

**[TV]** B. Toën, G. Vezzosi, *Homotopical algebraic geometry II: geometric stacks and applications*, Memoirs of the American Mathematical Society 193, 2008.  
**[Toë]** B. Toën, *Derived algebraic geometry*, EMS Surveys in Mathematical Sciences 1 (2014), 153–240.  
**[Lur, SAG]** J. Lurie, *Spectral algebraic geometry*, [www.math.ias.edu/~lurie](https://www.math.ias.edu/~lurie).  
**[Kha]** A. A. Khan, *Lectures on derived algebraic geometry*, [www.preschema.com](https://www.preschema.com).  
**[Ill]** L. Illusie, *Complexe cotangent et déformations I, II*, Lecture Notes in Mathematics 239, 283, Springer, 1971–1972.  
**[Stacks]** The Stacks project authors, *The Stacks project*, [stacks.math.columbia.edu](https://stacks.math.columbia.edu).
