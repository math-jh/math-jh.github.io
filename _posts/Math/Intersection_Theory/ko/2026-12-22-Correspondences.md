---
title: "Correspondence"
description: "Smooth projective variety 사이의 correspondence의 합성과 Chow group에 대한 작용을 정의하고, 합성의 associativity와 graph의 성질을 증명한다. Projective bundle과 blowup의 Chow group의 분해를 correspondence의 등식으로 올리고, Chow motive를 정의하여 이를 motive의 분해로 나타낸다."
excerpt: "Correspondence의 합성과 작용, projective bundle과 blowup의 분해, Chow motive"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/correspondences
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 18

published: false
---

Projective bundle $\mathbb{P}(\mathcal{E})\rightarrow X$의 Chow group은 $X$의 Chow group 몇 개의 direct sum이고, smooth center를 따른 blowup의 Chow group도 비슷하게 분해된다. 이 isomorphism들은 모두 pullback과 pushforward, Chern class와의 곱을 합성한 것으로 주어진다. 이러한 연산들은 두 variety의 곱 위의 하나의 class로 나타낼 수 있고, 그럼 위의 분해는 이러한 class들의 등식으로부터 얻어진다. 이번 글에서는 이러한 class들의 합성을 정의하고, 위의 두 분해를 이 언어로 다시 증명한 뒤 Chow motive를 정의한다. 

이 글에서 $X,Y,Z,W,T$는 모두 smooth projective variety이고, 이들의 Chow ring의 곱은 [§Smooth variety의 Chow ring](/ko/math/intersection_theory/chow_rings){: data-lid="b2qb6" }의 것이다. 이들의 곱에서 일부 factor로의 projection은 $\pr_{XY}:X\times Y\times Z\rightarrow X\times Y$와 같이 factor를 첨자로 적는다. 이들은 proper이고 flat이다. 

## Correspondence의 합성

Morphism $\varphi:X\rightarrow Y$는 그 graph $\Gamma_\varphi\subseteq X\times Y$로 결정된다. Graph 대신 $X\times Y$ 위의 임의의 class를 허용하면 다음 개념을 얻는다. 

::: 정의 1
$X\times Y$ 위의 class $\alpha\in A^\ast(X\times Y)$를 $X$에서 $Y$로의 *correspondence<sub>대응</sub>*라 부르고 $\alpha:X\vdash Y$로 적는다. $\alpha\in A^{\dim X+r}(X\times Y)$이면 $\alpha$의 *degree*를 $r$이라 한다. Correspondence $\alpha:X\vdash Y$, $\beta:Y\vdash Z$의 *합성<sub>composition</sub>*을 

$$\beta\circ\alpha=\pr_{XZ\ast}(\pr_{XY}^\ast\alpha\cdot\pr_{YZ}^\ast\beta):X\vdash Z$$

로 정의하고, $\alpha$의 *transpose* ${}^t\alpha:Y\vdash X$를 두 factor를 바꾸는 isomorphism $X\times Y\rightarrow Y\times X$에 의한 $\alpha$의 pushforward로 정의한다. 
:::

$\pr_{XZ}$를 따른 pushforward는 codimension을 $\dim Y$만큼 줄이므로, $\alpha$와 $\beta$의 degree가 각각 $r,s$이면 $\beta\circ\alpha$의 degree는 $r+s$이다. 가령 $[\Gamma_\varphi]\in A^{\dim Y}(X\times Y)$의 degree는 $\dim Y-\dim X$이고, 그 transpose ${}^t[\Gamma_\varphi]:Y\vdash X$의 degree는 $0$이다. 

::: 명제 2
Correspondence의 합성에 대하여 다음이 성립한다. 

1. $\alpha:X\vdash Y$, $\beta:Y\vdash Z$, $\gamma:Z\vdash W$에 대하여 $\gamma\circ(\beta\circ\alpha)=(\gamma\circ\beta)\circ\alpha$이다. 
2. ${}^t(\beta\circ\alpha)={}^t\alpha\circ{}^t\beta$이다. 
3. Morphism $\varphi:X\rightarrow Y$와 $\xi:T\vdash X$, $\beta:Y\vdash Z$, $\eta:T\vdash Y$에 대하여 다음의 식 

    $$[\Gamma_\varphi]\circ\xi=(\id_T\times\varphi)_\ast\xi,\qquad\beta\circ[\Gamma_\varphi]=(\varphi\times\id_Z)^!\beta,\qquad{}^t[\Gamma_\varphi]\circ\eta=(\id_T\times\varphi)^!\eta$$

    이 성립한다. 특히 $[\Delta_X]=[\Gamma_{\id_X}]$는 합성의 identity이고, $\psi:Y\rightarrow Z$에 대하여 $[\Gamma_\psi]\circ[\Gamma_\varphi]=[\Gamma_{\psi\circ\varphi}]$이다. 
4. $c\in A^\ast(X)$를 diagonal을 따라 pushforward하여 얻은 correspondence $\Delta_{X\ast}c:X\vdash X$와 $\xi:T\vdash X$에 대하여 $\Delta_{X\ast}c\circ\xi=\xi\cdot\pr_X^\ast c$이다. 
:::
::: 증명
1. $X\times Y\times Z\times W$에서 $X\times Z$로의 projection은 $X\times Y\times Z$와 $X\times Z\times W$를 지나고, 이 네 곱은 flat이고 proper인 projection들로 이루어진 cartesian diagram을 이룬다. 따라서 [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="jk5uw" }에 의하여 $X\times Z\times W$ 위에서 $\pr_{XZ}^\ast\pr_{XZ\ast}=\pr_{XZW\ast}\pr_{XYZ}^\ast$이고, projection formula에 의하여 

    $$\begin{aligned}\gamma\circ(\beta\circ\alpha)&=\pr_{XW\ast}\bigl(\pr_{XZW\ast}(\pr_{XY}^\ast\alpha\cdot\pr_{YZ}^\ast\beta)\cdot\pr_{ZW}^\ast\gamma\bigr)\\&=\pr_{XW\ast}(\pr_{XY}^\ast\alpha\cdot\pr_{YZ}^\ast\beta\cdot\pr_{ZW}^\ast\gamma)\end{aligned}$$

    이다. 마지막 식의 class들은 모두 $X\times Y\times Z\times W$ 위의 것이다. 같은 방법으로 $(\gamma\circ\beta)\circ\alpha$도 마지막 식과 같다. 
2. $X\times Y\times Z\rightarrow Z\times Y\times X$는 isomorphism이므로 pushforward가 곱을 보존하고, 곱은 commutative이다. 
3. 첫째 식을 보이자. $\gamma=\id_T\times(\id_X,\varphi):T\times X\rightarrow T\times X\times Y$라 하면 $\pr_{XY}^\ast[\Gamma_\varphi]=[T\times\Gamma_\varphi]=\gamma_\ast[T\times X]$이다. $\pr_{TX}\circ\gamma=\id$이고 $\pr_{TY}\circ\gamma=\id_T\times\varphi$이므로, $\gamma$에 대한 projection formula에 의하여 

    $$[\Gamma_\varphi]\circ\xi=\pr_{TY\ast}(\pr_{TX}^\ast\xi\cdot\gamma_\ast[T\times X])=\pr_{TY\ast}\gamma_\ast(\gamma^!\pr_{TX}^\ast\xi)=(\id_T\times\varphi)_\ast\xi$$

    이다. 둘째 식에서는 $\delta=(\id_X,\varphi)\times\id_Z:X\times Z\rightarrow X\times Y\times Z$라 하자. $\pr_{XY}^\ast[\Gamma_\varphi]=\delta_\ast[X\times Z]$이고 $\pr_{XZ}\circ\delta=\id$, $\pr_{YZ}\circ\delta=\varphi\times\id_Z$이므로 

    $$\beta\circ[\Gamma_\varphi]=\pr_{XZ\ast}(\delta_\ast[X\times Z]\cdot\pr_{YZ}^\ast\beta)=\pr_{XZ\ast}\delta_\ast(\delta^!\pr_{YZ}^\ast\beta)=(\varphi\times\id_Z)^!\beta$$

    이다. 셋째 식은 둘째 식을 ${}^t\eta:Y\vdash T$에 적용하고 둘째 결과에 따라 transpose를 취한 것이다. 나머지 주장은 첫째 식과 둘째 식에서 $\varphi=\id_X$인 경우와, 첫째 식을 $\xi=[\Gamma_\varphi]=(\id_X,\varphi)_\ast[X]$에 적용한 경우이다. 
4. $T\times X\times X$에서 뒤의 두 factor로의 projection을 $q$, 첫째와 둘째, 첫째와 셋째 factor로의 projection을 각각 $p_1,p_2$라 하고 $\delta=\id_T\times\Delta_X:T\times X\rightarrow T\times X\times X$라 하자. [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="0e49x" }에 의하여 $q^\ast\Delta_{X\ast}c=\delta_\ast\pr_X^\ast c$이고 $p_1\circ\delta=p_2\circ\delta=\id$이므로 

    $$\Delta_{X\ast}c\circ\xi=p_{2\ast}(p_1^\ast\xi\cdot\delta_\ast\pr_X^\ast c)=p_{2\ast}\delta_\ast(\delta^!p_1^\ast\xi\cdot\pr_X^\ast c)=\xi\cdot\pr_X^\ast c$$

    이다. 
:::

특히 $A^\ast(X\times X)$는 intersection product와는 별개로 합성에 의하여 $[\Delta_X]$를 unit으로 갖는 associative ring이 되고, degree $0$인 correspondence들은 그 subring $A^{\dim X}(X\times X)$를 이룬다. 이 ring은 일반적으로 commutative가 아니다. 

두 graph를 반대 방향으로 합성하면 새로운 정보를 얻는다. $\varphi:X\rightarrow Y$가 같은 차원의 variety 사이의 전사 morphism이고 $m=[K(X):K(Y)]$라 하자. ${}^t[\Gamma_\varphi]$는 $(\varphi,\id_X)_\ast[X]$이므로 [명제 2](#prop2){: data-lid="j1xta" }의 셋째 결과에 의하여 

$$[\Gamma_\varphi]\circ{}^t[\Gamma_\varphi]=(\id_Y\times\varphi)_\ast(\varphi,\id_X)_\ast[X]=(\varphi,\varphi)_\ast[X]=\Delta_{Y\ast}\varphi_\ast[X]=m[\Delta_Y]\tag{1}$$

이다. 반면 ${}^t[\Gamma_\varphi]\circ[\Gamma_\varphi]=(\varphi\times\varphi)^![\Delta_Y]$는 $X\times_YX$ 위의 class이고 일반적으로 $[\Delta_X]$의 배수가 아니다. 

## Chow group에 대한 작용

한 점 $\pt=\Spec\mathbb{K}$에 대하여 $A^\ast(X)=A^\ast(\pt\times X)$이므로, $X$ 위의 class는 correspondence $\pt\vdash X$이다. 여기에 $\alpha:X\vdash Y$를 합성하면 $Y$ 위의 class를 얻는다. 

::: 정의 3
Correspondence $\alpha:X\vdash Y$가 정의하는 homomorphism을 

$$\alpha_\ast:A^\ast(X)\rightarrow A^\ast(Y);\qquad\alpha_\ast x=\alpha\circ x=\pr_{Y\ast}(\pr_X^\ast x\cdot\alpha)$$

로 적는다. 또 $\alpha^\ast=({}^t\alpha)_\ast:A^\ast(Y)\rightarrow A^\ast(X)$로 적는다. 
:::

$\alpha$의 degree가 $r$이면 $\alpha_\ast$는 $A^k(X)$를 $A^{k+r}(Y)$로 옮긴다. [명제 2](#prop2){: data-lid="28rs7" }를 $T=\pt$에 적용하면 다음을 얻는다. 

::: 명제 4
Correspondence의 작용에 대하여 다음이 성립한다. 

1. $\alpha:X\vdash Y$와 $\beta:Y\vdash Z$에 대하여 $(\beta\circ\alpha)_\ast=\beta_\ast\circ\alpha_\ast$이고 $(\beta\circ\alpha)^\ast=\alpha^\ast\circ\beta^\ast$이다. 
2. Morphism $\varphi:X\rightarrow Y$에 대하여 $[\Gamma_\varphi]_\ast=\varphi_\ast$이고 $[\Gamma_\varphi]^\ast=\varphi^!$이다. 또 $c\in A^\ast(X)$에 대하여 $(\Delta_{X\ast}c)_\ast$는 곱하기 $c$이다. 
3. $\alpha:X\vdash Y$와 $x\in A^\ast(X)$, $y\in A^\ast(Y)$에 대하여 $\deg(\alpha_\ast x\cdot y)=\deg(x\cdot\alpha^\ast y)$이다. 
4. $\alpha,\alpha':X\vdash Y$가 모든 $T$와 모든 $\xi:T\vdash X$에 대하여 $\alpha\circ\xi=\alpha'\circ\xi$를 만족하면 $\alpha=\alpha'$이다. 
:::
::: 증명
첫째와 둘째 결과는 [명제 2](#prop2){: data-lid="1rz5i" }로부터 자명하다. 셋째 결과는 projection formula에 의하여 양변이 모두 $\deg(\alpha\cdot\pr_X^\ast x\cdot\pr_Y^\ast y)$와 같기 때문이다. 넷째 결과는 $T=X$, $\xi=[\Delta_X]$로 두면 된다. 
:::

$\alpha_\ast$만으로는 $\alpha$가 결정되지 않는다. 가령 elliptic curve $X$의 서로 다른 두 점 $P,Q$에 대하여 $\alpha=([P]-[Q])\times[X]:X\vdash X$라 하면 $\alpha_\ast x=\deg\bigl(x\cdot([P]-[Q])\bigr)[X]$이고, $[P]-[Q]$의 degree는 $0$이므로 $\alpha_\ast=0$이다. 그러나 점 $y\in X$에 대하여 $\alpha^\ast[y]=[P]-[Q]\neq0$이므로 $\alpha\neq0$이다. 넷째 결과는 $X$ 하나가 아니라 모든 $T\times X$를 함께 보면 $\alpha$를 알아낼 수 있다는 것이고, 이를 통해 임의의 $T$에 대하여 성립하는 Chow group의 등식을 correspondence의 등식으로 옮길 수 있다. 

작용의 응용으로, smooth projective variety의 $A_0$는 birational invariant이다. 

::: 보조정리 5
Smooth projective variety $X$의 공집합이 아닌 open subset $U$에 대하여, $A_0(X)$는 $U$의 closed point들의 class로 생성된다. 
:::
::: 증명
$\dim X=0$이면 자명하므로 $\dim X\geq1$이라 하자. Closed point $x\in X\setminus U$에 대하여 $[x]$가 $U$에 support를 갖는 cycle과 rationally equivalent함을 보이면 된다. 

먼저 $x$를 지나고 $U$와 만나는 $1$차원 subvariety $C\subseteq X$를 잡자. $A=\mathcal{O}_{X,x}$라 하고 $X\setminus U$의 ideal에 속하는 $0\neq f\in A$를 고르면 $f$는 unit이 아니다. $f$를 포함하지 않는 prime ideal들 가운데 maximal인 $\mathfrak{p}$를 잡으면 $D=A/\mathfrak{p}$는 field가 아닌 Noetherian local domain이고, $f$의 image는 $D$의 $0$이 아닌 모든 prime ideal에 속한다. $\dim D\geq2$라 하자. $f$를 포함하는 codimension $1$ prime ideal은 $(f)$를 포함하는 minimal prime이므로 유한개이고, 따라서 $D$의 codimension $1$ prime ideal은 유한개이다. 그런데 $D$의 unit이 아닌 원소는 모두 어떤 codimension $1$ prime ideal에 속하므로, prime avoidance에 의하여 $D$의 maximal ideal이 codimension $1$이 되어 모순이다. ([\[가환대수학\] §동반소아이디얼, ⁋보조정리 2](/ko/math/commutative_algebra/associated_primes#lem2){: data-lid="axh91" }) 따라서 $\dim D=1$이고, $\mathfrak{p}$에 대응되는 subvariety를 $C$로 잡으면 된다. 

$C$의 normalization을 $\nu:\widetilde{C}\rightarrow C$라 하면 $\widetilde{C}$는 smooth projective curve이고, $\nu(P)=x$인 점 $P$가 존재한다. $\nu^{-1}(X\setminus U)$는 유한집합이므로 이를 포함하는 affine open subset $\Spec R\subseteq\widetilde{C}$를 잡을 수 있다. Chinese remainder theorem에 의하여 $P$에서 order가 $1$이고 $\nu^{-1}(X\setminus U)$의 나머지 점에서 $0$이 아닌 $f\in R$이 존재한다. 그럼 $\divisor(f)-[P]$는 $\nu^{-1}(U)$에 support를 가지므로, $\nu$를 따른 pushforward를 취하면 $[x]$는 $U$에 support를 갖는 cycle과 rationally equivalent하다. 
:::

::: 명제 6
Birational인 두 smooth projective variety $X,Y$에 대하여 $A_0(X)\cong A_0(Y)$이다. 
:::
::: 증명
Open subset $U\subseteq X$, $V\subseteq Y$ 사이의 isomorphism $\varphi:U\rightarrow V$를 잡고, 그 graph의 $X\times Y$에서의 closure를 $\Gamma$라 하자. $\alpha=[\Gamma]:X\vdash Y$는 degree $0$이다. Closed point $x\in U$에 대하여 $\pr_X^\ast[x]=[\{x\}\times Y]$이고, $\Gamma\cap(U\times Y)$는 $\varphi$가 정의하는 morphism $U\rightarrow Y$의 graph이므로 $\Gamma\cap(\{x\}\times Y)$는 reduced point $(x,\varphi(x))$이다. 따라서 이 점에서의 intersection multiplicity는 $1$이고 ([§Intersection multiplicity, ⁋명제 2](/ko/math/intersection_theory/intersection_multiplicities#prop2){: data-lid="xyqjb" }), [§Smooth variety의 Chow ring, ⁋정리 3](/ko/math/intersection_theory/chow_rings#thm3){: data-lid="blph5" }에 의하여 $\pr_X^\ast[x]\cdot\alpha=[(x,\varphi(x))]$이므로 $\alpha_\ast[x]=[\varphi(x)]$이다. 마찬가지로 $y\in V$에 대하여 $\alpha^\ast[y]=[\varphi^{-1}(y)]$이므로, $\alpha^\ast\alpha_\ast$와 $\alpha_\ast\alpha^\ast$는 각각 $U$와 $V$의 점의 class를 고정한다. [보조정리 5](#lem5){: data-lid="vn7w2" }에 의하여 이들은 $A_0(X)$와 $A_0(Y)$의 identity이다. 
:::

## Projective bundle과 blowup의 분해

$X$ 위의 rank $e\geq1$ vector bundle $\mathcal{E}$에 대하여 $\pi:P=\mathbb{P}(\mathcal{E})\rightarrow X$라 하고, $\zeta=c_1(\mathcal{O}(1))$과 universal quotient bundle $\mathcal{Q}$를 생각하자. $0\leq l\leq e-1$에 대하여 

$$a_l=\Delta_{P\ast}(\zeta^l)\circ{}^t[\Gamma_\pi]:X\vdash P,\qquad b_l=[\Gamma_\pi]\circ\Delta_{P\ast}\bigl(c_{e-1-l}(\mathcal{Q})\bigr):P\vdash X$$

라 하자. $a_l$은 $\alpha\mapsto\zeta^l\cdot\pi^\ast\alpha$로, $b_l$은 $\beta\mapsto\pi_\ast(c_{e-1-l}(\mathcal{Q})\cdot\beta)$로 작용하고, 이들의 degree는 각각 $l$과 $-l$이다. 

::: 정리 7
위의 상황에서 다음의 식 

$$b_l\circ a_m=\begin{cases}[\Delta_X]&\text{if $l=m$}\\0&\text{if $l\neq m$}\end{cases},\qquad\sum_{l=0}^{e-1}a_l\circ b_l=[\Delta_P]$$

이 성립한다. 
:::
::: 증명
[명제 4](#prop4){: data-lid="sso73" }의 넷째 결과에 의하여 임의의 $T$에 대하여 $T\vdash X$와 $T\vdash P$에 양변을 합성한 결과를 비교하면 된다. $\pi_T=\id_T\times\pi:T\times P\rightarrow T\times X$는 $\pr_X^\ast\mathcal{E}$의 projective bundle이고, 그 hyperplane class와 universal quotient bundle은 $\pr_P^\ast\zeta$와 $\pr_P^\ast\mathcal{Q}$이다. 이들을 다시 $\zeta$와 $\mathcal{Q}$로 적으면 [명제 2](#prop2){: data-lid="dbtk2" }에 의하여 $\alpha\in A^\ast(T\times X)$와 $\beta\in A^\ast(T\times P)$에 대하여 

$$a_l\circ\alpha=\zeta^l\cdot\pi_T^\ast\alpha,\qquad b_l\circ\beta=\pi_{T\ast}\bigl(c_{e-1-l}(\mathcal{Q})\cdot\beta\bigr)$$

이다. 따라서 첫째 식은 [§사영다발과 벡터다발의 Chow group, ⁋명제 3](/ko/math/intersection_theory/projective_bundles#prop3){: data-lid="hc4lh" }의 둘째 결과이다. 또 [§사영다발과 벡터다발의 Chow group, ⁋정리 2](/ko/math/intersection_theory/projective_bundles#thm2){: data-lid="irnmr" }에 의하여 $\beta=\sum_m\zeta^m\cdot\pi_T^\ast\alpha_m=\sum_ma_m\circ\alpha_m$으로 쓸 수 있고, 첫째 식에 의하여 $b_l\circ\beta=\alpha_l$이므로 $\sum_la_l\circ b_l\circ\beta=\beta$이다. 
:::

$X=\pt$이면 $P=\mathbb{P}^n$ ($n=e-1$)이고 $c_{n-l}(\mathcal{Q})=h^{n-l}$이므로 $a_l\circ b_l=h^{n-l}\times h^l$이다. 즉 이 경우 [정리 7](#thm7){: data-lid="jxoc9" }의 둘째 식은 [§Smooth variety의 Chow ring, ⁋예시 10](/ko/math/intersection_theory/chow_rings#ex10){: data-lid="xs7z9" }의 $[\Delta]=\sum_lh^{n-l}\times h^l$이다. 

이제 $i:W\rightarrow X$를 codimension $d\geq2$의 smooth closed subvariety라 하고 $\pi:\widetilde{X}=\Bl_WX\rightarrow X$라 하자. $N=N_{W/X}$에 대하여 exceptional divisor $E=\mathbb{P}(N)$의 embedding과 projection을 $j:E\rightarrow\widetilde{X}$, $g:E\rightarrow W$, 그 hyperplane class와 universal quotient bundle을 $\zeta$, $\mathcal{Q}$라 하자. $a_0={}^t[\Gamma_\pi]:X\vdash\widetilde{X}$, $b_0=[\Gamma_\pi]:\widetilde{X}\vdash X$라 하고, $1\leq l\leq d-1$에 대하여 

$$\begin{aligned}a_l&=[\Gamma_j]\circ\Delta_{E\ast}(\zeta^{l-1})\circ{}^t[\Gamma_g]:W\vdash\widetilde{X},\\b_l&=-[\Gamma_g]\circ\Delta_{E\ast}\bigl(c_{d-1-l}(\mathcal{Q})\bigr)\circ{}^t[\Gamma_j]:\widetilde{X}\vdash W\end{aligned}$$

라 하자. $a_l$은 $\beta\mapsto j_\ast(\zeta^{l-1}\cdot g^\ast\beta)$로, $b_l$은 $\gamma\mapsto-g_\ast(c_{d-1-l}(\mathcal{Q})\cdot j^!\gamma)$로 작용한다. 앞에서와 같이 $a_l$과 $b_l$의 degree는 각각 $l$과 $-l$이다. 

::: 정리 8
위의 상황에서 $0\leq l,m\leq d-1$에 대하여 $b_l\circ a_l$은 $l=0$이면 $[\Delta_X]$, $l\geq1$이면 $[\Delta_W]$이고, $l\neq m$이면 $b_l\circ a_m=0$이다. 또 

$$\sum_{l=0}^{d-1}a_l\circ b_l=[\Delta_{\widetilde{X}}]$$

이다. 
:::
::: 증명
[정리 7](#thm7){: data-lid="uqttb" }과 마찬가지로 임의의 $T$에 대하여 $T\times-$ 위의 class에 대한 작용을 비교하면 된다. $T\times X\rightarrow X$는 flat이므로 $T\times\widetilde{X}$는 smooth projective variety $T\times X$의 $T\times W$를 따른 blowup이고, 그 exceptional divisor는 $T\times E$이며 여기에 나타나는 bundle들은 모두 $N$, $\mathcal{O}(1)$, $\mathcal{Q}$의 pullback이다. 따라서 $X$와 $W$를 $T\times X$와 $T\times W$로 바꾸면, $T$를 적지 않고 $A^\ast(X)$, $A^\ast(W)$, $A^\ast(\widetilde{X})$ 위의 homomorphism으로서의 등식을 보여도 된다. 

$\alpha\in A^\ast(X)$와 $\beta_1,\ldots,\beta_{d-1}\in A^\ast(W)$에 대하여 

$$\gamma=a_{0\ast}\alpha+\sum_{m=1}^{d-1}a_{m\ast}\beta_m=\pi^!\alpha+\sum_{m=1}^{d-1}j_\ast(\zeta^{m-1}\cdot g^\ast\beta_m)$$

이라 하자. $m-1<d-1$이므로 [§사영다발과 벡터다발의 Chow group, ⁋명제 3](/ko/math/intersection_theory/projective_bundles#prop3){: data-lid="7roc1" }의 둘째 결과에 의하여 $g_\ast(\zeta^{m-1}\cdot g^\ast\beta_m)=0$이고, 따라서 $\pi_\ast\gamma=\pi_\ast\pi^!\alpha=\alpha$이다. ([§Blowup의 Chow group, ⁋명제 3](/ko/math/intersection_theory/blowups#prop3){: data-lid="z79mr" }) 또 같은 명제에 의하여 $j^!\pi^!\alpha=g^\ast i^!\alpha$이고 $j^!j_\ast$는 곱하기 $-\zeta$이므로 

$$j^!\gamma=g^\ast i^!\alpha-\sum_{m=1}^{d-1}\zeta^m\cdot g^\ast\beta_m$$

이다. $1\leq l\leq d-1$에 대하여 여기에 $c_{d-1-l}(\mathcal{Q})$를 곱하고 $g_\ast$를 취하면, 다시 [§사영다발과 벡터다발의 Chow group, ⁋명제 3](/ko/math/intersection_theory/projective_bundles#prop3){: data-lid="7ty73" }의 둘째 결과에 의하여 $m=l$인 항만 남아 $-\beta_l$이 된다. 즉 $b_{0\ast}\gamma=\alpha$이고 $b_{l\ast}\gamma=\beta_l$이다. $\alpha$와 $\beta_m$은 임의이므로 첫째 주장이 성립한다. [§Blowup의 Chow group, ⁋따름정리 5](/ko/math/intersection_theory/blowups#cor5){: data-lid="19qp4" }에 의하여 $A^\ast(\widetilde{X})$의 모든 원소는 위의 $\gamma$의 꼴이고, $\sum_la_{l\ast}b_{l\ast}\gamma=\gamma$이므로 둘째 주장이 성립한다. 
:::

## Chow motive

[정리 7](#thm7){: data-lid="5iyf2" }에서 $p_l=a_l\circ b_l$은 $p_l\circ p_l=p_l$, $p_l\circ p_m=0$ ($l\neq m$)을 만족하고 그 합은 $[\Delta_P]$이다. 따라서 $P$는 $p_l$들의 image로 나누어진다고 볼 수 있지만, 이러한 image는 variety가 아니다. 이들을 object로 포함하도록 category를 확장하면 다음을 얻는다. 

::: 정의 9
*Chow motive*는 smooth projective variety $X$와 $p\circ p=p$를 만족하는 $p\in A^{\dim X}(X\times X)$, 정수 $m$으로 이루어진 triple $(X,p,m)$이다. 두 Chow motive 사이의 morphism들의 집합은 

$$\Hom\bigl((X,p,m),(Y,q,n)\bigr)=q\circ A^{\dim X+n-m}(X\times Y)\circ p$$

이고, morphism의 합성은 correspondence의 합성이다. 
:::

위의 식의 우변은 $q\circ\alpha\circ p$ 꼴의 correspondence들이 이루는 $A^{\dim X+n-m}(X\times Y)$의 subgroup이고, $(X,p,m)$의 identity는 $p$이다. Degree가 더해지므로 합성은 다시 정해진 degree를 갖는다. 우리는 

$$h(X)=(X,[\Delta_X],0),\qquad\mathbf{1}=h(\pt),\qquad(X,p,m)(n)=(X,p,m+n)$$

으로 적고, 마지막 것을 *Tate twist*라 부른다. $\varphi:X\rightarrow Y$를 degree $0$인 ${}^t[\Gamma_\varphi]:h(Y)\rightarrow h(X)$로 옮기면 $h$는 smooth projective variety의 category에서의 contravariant functor가 된다. Chow group은 이 category의 morphism으로 나타난다. 즉 $M=(X,p,m)$에 대하여 

$$A^k(M)=\Hom(\mathbf{1}(-k),M)=p_\ast A^{k+m}(X)$$

이고, 특히 $A^k(h(X))=A^k(X)$, $A^k(M(n))=A^{k+n}(M)$이다. 

이 category에서 morphism들의 집합은 abelian group이고 합성은 bilinear이다. 따라서 morphism $a_l:M_l\rightarrow M$과 $b_l:M\rightarrow M_l$이 $b_l\circ a_l=\id$, $b_l\circ a_m=0$ ($l\neq m$), $\sum_la_l\circ b_l=\id$를 만족하면 $M$은 $M_l$들의 direct sum이고, 이를 $M\cong\bigoplus_lM_l$로 적는다. 가령 $p\circ p=p$이면 $h(X)\cong(X,p,0)\oplus(X,[\Delta_X]-p,0)$이다. 앞 절의 두 정리를 이 언어로 적으면 다음과 같다. 

::: 정리 10
다음이 성립한다. 

1. $X$ 위의 rank $e\geq1$ vector bundle $\mathcal{E}$에 대하여 $h(\mathbb{P}(\mathcal{E}))\cong\bigoplus_{l=0}^{e-1}h(X)(-l)$이다. 
2. Codimension $d\geq2$의 smooth closed subvariety $W\subseteq X$에 대하여 $h(\Bl_WX)\cong h(X)\oplus\bigoplus_{l=1}^{d-1}h(W)(-l)$이다. 
:::
::: 증명
Degree가 $l$인 correspondence $X\vdash P$는 $h(X)(-l)\rightarrow h(P)$의 morphism이고 degree가 $-l$인 correspondence $P\vdash X$는 $h(P)\rightarrow h(X)(-l)$의 morphism이다. 따라서 두 결과는 각각 [정리 7](#thm7){: data-lid="9qalo" }과 [정리 8](#thm8){: data-lid="ve9d9" }이다. 
:::

가령 $h(\mathbb{P}^n)\cong\bigoplus_{l=0}^n\mathbf{1}(-l)$이다. $\mathbb{P}(\mathcal{E})$와 $\Bl_WX$의 Chow group의 분해는 위의 식에 $A^k$를 취한 것이지만, 위의 식은 그보다 많은 것을 말해준다. 합성과 양립하는 correspondence의 작용을 갖는 cohomology theory가 있다면, 그 cohomology에 대해서도 같은 분해가 성립하기 때문이다. 또 $X$와 $Y$의 차원이 같고 $\varphi:X\rightarrow Y$가 전사 birational morphism이면 식 (1)에 의하여 $h(Y)$는 $h(X)$의 direct summand이다. 

마지막으로 projective bundle이나 blowup에서 오지 않는 분해를 살펴보자. 

::: 예시 11
$C$를 genus $g$의 smooth projective curve라 하고 closed point $x\in C$를 고정하자. $C\times C$ 위의 두 class 

$$p_0=[x]\times[C],\qquad p_2=[C]\times[x]$$

와 $p_1=[\Delta_C]-p_0-p_2$를 생각하자. $a_0=[C]\in A^0(\pt\times C)$와 $b_0=[x]\in A^1(C\times\pt)$는 morphism $\mathbf{1}\rightarrow h(C)$, $h(C)\rightarrow\mathbf{1}$이고, $b_0\circ a_0=\deg([C]\cdot[x])=1$, $a_0\circ b_0=[x]\times[C]=p_0$이다. 마찬가지로 $a_2=[x]\in A^1(\pt\times C)$와 $b_2=[C]\in A^0(C\times\pt)$는 $\mathbf{1}(-1)\rightarrow h(C)$, $h(C)\rightarrow\mathbf{1}(-1)$이고 $b_2\circ a_2=1$, $a_2\circ b_2=p_2$이다. 또 $b_0\circ a_2$와 $b_2\circ a_0$은 각각 $A^1(\pt)$와 $A^{-1}(\pt)$의 원소이므로 $0$이다. 따라서 $p_0,p_1,p_2$는 서로의 합성이 $0$인 idempotent이고, $h^1(C)=(C,p_1,0)$이라 하면 

$$h(C)\cong\mathbf{1}\oplus h^1(C)\oplus\mathbf{1}(-1)$$

이다. 

$h^1(C)$의 Chow group을 계산하자. $y\in A^1(C)$에 대하여 $p_{0\ast}y=0$이고 $p_{2\ast}y=\deg(y)[x]$이므로 $p_{1\ast}y=y-\deg(y)[x]$이다. 또 $p_{1\ast}[C]=[C]-[C]=0$이다. 따라서 $A^0(h^1(C))=0$이고 

$$A^1(h^1(C))=\ker\bigl(\deg:A^1(C)\rightarrow\mathbb{Z}\bigr)\cong\Pic^0(C)$$

이다. $g=0$이면 $[\Delta_C]=p_0+p_2$이므로 $h^1(C)=0$이다. $g\geq1$이면 $\Pic^0(C)\neq0$이므로 $h^1(C)\neq0$이고, $h(C)$는 $\mathbf{1}(-l)$들의 direct sum이 아니다. 만일 그렇다면 $A^1(C)$는 finitely generated일 것이지만, $\Pic^0(C)$는 그렇지 않기 때문이다. 한편 $\deg([\Delta_C]\cdot[\Delta_C])=2-2g$이므로 

$$\deg(p_1\cdot[\Delta_C])=(2-2g)-1-1=-2g$$

이다. $\mathbb{K}=\mathbb{C}$일 때 이 값은 $H^1(C,\mathbb{Q})$의 차원 $2g$에 부호 $-1$을 곱한 것이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Man]** Yu. I. Manin, Correspondences, motifs and monoidal transformations, *Mathematics of the USSR-Sbornik* 6 (1968), 439–470.  
