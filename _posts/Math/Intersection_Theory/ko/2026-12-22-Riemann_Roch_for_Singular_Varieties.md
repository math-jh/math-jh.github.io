---
title: "Singular variety의 Riemann–Roch"
description: "Vector bundle의 complex가 exact하지 않은 closed subscheme 위에 localized Chern character를 정의하고, 이를 통해 singular scheme의 coherent sheaf에 대한 Riemann–Roch map을 구성한다. Baum–Fulton–MacPherson 정리를 진술하고 node와 cusp를 갖는 곡선, 곡면의 cone에서 Todd class를 계산한다."
excerpt: "Localized Chern character, Baum–Fulton–MacPherson의 정리, node와 cusp에서의 Todd class"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/riemann_roch_for_singular_varieties
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 30

published: false
---

Smooth variety $X$에서는 coherent sheaf가 vector bundle들의 유한 길이의 resolution을 가지므로 $\operatorname{ch}$를 $G_0(X)$ 위에서 정의할 수 있었고, 이것이 $\varphi_\ast$와 얼마나 어긋나는지를 $\operatorname{td}(T_X)$가 설명하였다. ([§Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 8](/ko/math/intersection_theory/grothendieck_riemann_roch#thm8){: data-lid="3iwiq" }) $X$가 singular이면 resolution도, tangent bundle도 없다. 이러한 $X$에 대하여 Baum, Fulton, MacPherson은 $\operatorname{ch}(-)\operatorname{td}(T_X)\cap[X]$를 하나의 homomorphism $\tau_X:G_0(X)\rightarrow A_\ast(X)_\mathbb{Q}$로 대신하였다. 이번 글에서는 이 homomorphism을 구성하고, 그 성질을 진술한 뒤 간단한 singularity에서 계산해 본다. 

이 글에서 모든 scheme은 quasi-projective이다. $X$를 smooth variety $M$의 closed subscheme으로 보면 $X$ 위의 coherent sheaf $\mathcal{F}$는 $M$ 위의 vector bundle들의 resolution $\mathcal{E}_\bullet$을 갖는다. 그런데 $\sum_i(-1)^i\operatorname{ch}(\mathcal{E}_i)\cap[M]$은 $A_\ast(M)_\mathbb{Q}$의 원소이고, 우리가 원하는 것은 $A_\ast(X)_\mathbb{Q}$의 원소이다. $\mathcal{E}_\bullet$이 $M\setminus X$에서 exact라는 것을 사용하면 이 원소를 $X$ 위로 옮길 수 있고, 이것이 다음 두 절의 내용이다. 

## Complex의 graph

$Y$를 scheme, $X$를 그 closed subscheme이라 하고 $U=Y\setminus X$라 하자. $Y$ 위의 vector bundle들의 complex 

$$0\rightarrow\mathcal{E}_n\overset{d_n}{\rightarrow}\mathcal{E}_{n-1}\rightarrow\cdots\overset{d_1}{\rightarrow}\mathcal{E}_0\rightarrow0$$

이 $U$에서 exact라 하고 $e_i=\rank\mathcal{E}_i$, $\mathcal{E}_{-1}=0$이라 하자. $\mathcal{E}_i\oplus\mathcal{E}_{i-1}$의 rank $e_i$ subbundle들의 Grassmann bundle들의 fiber product 

$$\eta:G=\Gr(e_n,\mathcal{E}_n\oplus\mathcal{E}_{n-1})\times_Y\cdots\times_Y\Gr(e_0,\mathcal{E}_0\oplus\mathcal{E}_{-1})\rightarrow Y$$

을 생각하고, $i$번째 factor의 universal subbundle의 pullback을 $\mathcal{S}_i$라 하자. $K_0(G)$의 원소 

$$\xi=\sum_{i=0}^n(-1)^i[\mathcal{S}_i]$$

를 정의한다. $\lambda\in\mathbb{A}^1$에 대하여 $\lambda d_i:\mathcal{E}_i\rightarrow\mathcal{E}_{i-1}$의 graph는 $\mathcal{E}_i\oplus\mathcal{E}_{i-1}$의 rank $e_i$ subbundle이므로, 이들은 $\eta$의 section $\varphi_\lambda:Y\rightarrow G$와 closed embedding 

$$\varphi:Y\times\mathbb{A}^1\rightarrow G\times\mathbb{A}^1;\qquad(y,\lambda)\mapsto(\varphi_\lambda(y),\lambda)$$

을 정의한다. $\varphi_\lambda^\ast\mathcal{S}_i\cong\mathcal{E}_i$이므로 $\varphi_\lambda^\ast\xi=\sum_i(-1)^i[\mathcal{E}_i]$이다. 이제 $\mathbb{A}^1\subseteq\mathbb{P}^1$로 보고 $\lambda\rightarrow\infty$일 때의 극한을 생각하자. $d_i$의 kernel에 속하지 않는 vector에서는 $\lambda d_iv$가 $v$보다 커지므로, exact한 곳에서 graph의 극한은 $d_i$의 kernel과 image의 direct sum이다. 

$U$가 공집합이 아니라 하자. $U$에서 $\mathcal{K}_i=\ker d_i$는 $\mathcal{E}_i$의 subbundle이고 $\mathcal{K}_{i-1}=\im d_i$이므로, 그 rank $k_i$는 $k_0=e_0$, $k_i=e_i-k_{i-1}$로 정해지는 상수이며 $k_n=0$이다. $Y$ 위의 scheme 

$$H=\Gr(k_n,\mathcal{E}_n)\times_Y\cdots\times_Y\Gr(k_0,\mathcal{E}_0)$$

의 $i$번째 universal subbundle을 $\mathcal{A}_i$라 하고, $(\mathcal{A}_i)_i\mapsto(\mathcal{A}_i\oplus\mathcal{A}_{i-1})_i$로 정의되는 morphism을 $h:H\rightarrow G$라 하자. $\mathcal{K}_i$들은 section $s_\infty:U\rightarrow H_U$를 정의한다. $U$가 공집합이면 $H$도 공집합으로 둔다. 앞으로 $Y$ 위의 scheme의 subset 위로의 restriction을 $H_U$, $G_X$와 같이 아래첨자로 적는다. 

::: 보조정리 1
위의 상황에서 다음이 성립한다. 

1. $h$는 closed embedding이고 $K_0(H)$에서 $h^\ast\xi=0$이다. 
2. $\varphi$의 $U\times\mathbb{A}^1$로의 restriction은 closed embedding $U\times\mathbb{P}^1\rightarrow G_U\times\mathbb{P}^1$로 확장되고, 이를 $\infty$로 restrict한 것은 $h\circ s_\infty$이다. 
:::
::: 증명
1. $\mathcal{A}_i\oplus\mathcal{A}_{i-1}\subseteq\mathcal{E}_i\oplus\mathcal{E}_{i-1}$은 $\mathcal{A}_i$를 결정하므로 $h$는 monomorphism이고, $H$는 $Y$ 위에서 proper이므로 $h$는 proper이다. 따라서 $h$는 closed embedding이다. $h^\ast\mathcal{S}_i=\mathcal{A}_i\oplus\mathcal{A}_{i-1}$이고 $\mathcal{A}_{-1}=0$이므로 $h^\ast\xi=\sum_i(-1)^i([\mathcal{A}_i]+[\mathcal{A}_{i-1}])=(-1)^n[\mathcal{A}_n]$이고, $\mathcal{A}_n$의 rank는 $k_n=0$이다. 
2. $U$ 위에서 국소적으로 $\mathcal{E}_i=\mathcal{K}_i\oplus\mathcal{C}_i$로 쓰면 $d_i$는 $\mathcal{C}_i$에서 $\mathcal{K}_{i-1}$로의 isomorphism이다. $\lambda d_i$의 graph는 $\mathcal{K}_i$와 $\{(v,\lambda d_iv)\mid v\in\mathcal{C}_i\}$의 direct sum이고, $\lambda\neq0$이면 뒤의 것은 $\{(\lambda^{-1}v,d_iv)\mid v\in\mathcal{C}_i\}$와 같다. 이 표현은 $\lambda^{-1}=0$에서도 rank $e_i-k_i$ subbundle을 정의하고, 그 값은 $0\oplus\mathcal{K}_{i-1}$이다. 따라서 $U\times\mathbb{P}^1$ 위에서 $\mathcal{E}_i\oplus\mathcal{E}_{i-1}$의 rank $e_i$ subbundle이 정의되고, 이는 $\infty$에서 $\mathcal{K}_i\oplus\mathcal{K}_{i-1}$이다. 이들이 정의하는 $U\times\mathbb{P}^1\rightarrow G_U\times\mathbb{P}^1$은 projection $G_U\times\mathbb{P}^1\rightarrow U\times\mathbb{P}^1$의 section이므로 closed embedding이다. 
:::

$k$차원 subvariety $V\subseteq Y$에 대하여 $\varphi(V\times\mathbb{A}^1)$의 $G\times\mathbb{P}^1$에서의 closure를 $W_V$라 하자. $W_V$는 $\mathbb{P}^1$로 dominant한 $(k+1)$차원 variety이므로 그 $\infty$ 위의 fiber는 $k$-cycle $[W_V(\infty)]\in Z_k(G)$를 정의한다. $V\not\subseteq X$이면 [보조정리 1](#lem1){: data-lid="hdhnn" }에 의하여 $U$ 위에서 $W_V(\infty)$는 variety $h(s_\infty(V\cap U))$이다. 따라서 $s_\infty(V\cap U)$의 $H$에서의 closure를 $V'$이라 하면 

$$[W_V(\infty)]=h_\ast[V']+\Gamma_V,\qquad\Gamma_V\in Z_k(G_X)\tag{1}$$

이다. $V\subseteq X$이면 $[V']=0$, $\Gamma_V=[W_V(\infty)]$로 두면 같은 식이 성립한다. 즉 $\Gamma_V$는 극한에서 exact한 부분이 설명하지 못하는 나머지이고, $X$ 위에 놓여 있다. 

$\Gamma_V$는 $[W_V(\infty)]$의 component 가운데 $G_X$에 포함되는 것들의 합이므로 $H$에 의존하지 않는다. 이제 morphism $Y'\rightarrow Y$에 대하여 $U$의 preimage를 $U'$이라 하고, $\mathcal{E}_\bullet$의 $Y'$으로의 pullback을 생각하자. 이에 대응되는 $G$는 $G\times_YY'$이고, $U'$이 공집합이 아니면 대응되는 $H$는 $H\times_YY'$이다. $U'$이 공집합이면 (1)의 $[V']$은 모두 $0$이므로, 이 경우에도 공집합 대신 $H\times_YY'$을 사용하여도 (1)과 [보조정리 1](#lem1){: data-lid="xhdae" }의 첫째 결과는 그대로 성립한다. 앞으로 pullback에 대해서는 항상 $H\times_YY'$을 사용한다. 

## Localized Chern character

$\eta$의 $G_X\rightarrow X$로의 restriction을 $\eta_X$라 하자. 

::: 정의 2
위의 상황에서 $k$-cycle $\alpha=\sum_Vn_V[V]\in Z_k(Y)$에 대하여 

$$\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap\alpha=\sum_Vn_V\eta_{X\ast}\bigl(\operatorname{ch}(\xi)\cap\Gamma_V\bigr)\in A_\ast(X)_\mathbb{Q}$$

으로 정의하고, 이를 $\mathcal{E}_\bullet$의 *localized Chern character*라 부른다. 
:::

$h^\ast\xi=0$이므로 $\Gamma_V$에 $h_\ast A_k(H_X)$의 원소를 더하여도 이 값은 변하지 않는다. 이 관찰을 반복하여 사용한다. 정의가 $\alpha$의 rational equivalence class에만 의존한다는 것은 divisor와의 교차와 비교하여 얻어진다. 

::: 보조정리 3
$D$를 $Y$의 effective Cartier divisor, $V\not\subseteq D$를 $k$차원 subvariety라 하고 $X_D=X\cap D$라 하자. 그럼 $A_\ast(X_D)_\mathbb{Q}$에서 

$$\operatorname{ch}^D_{X_D}(\mathcal{E}_\bullet\vert_D)\cap[V\cap D]=D\cdot\bigl(\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap[V]\bigr)$$

이다. 
:::
::: 증명
$\mathcal{E}_\bullet\vert_D$에 대해서는 $G_D$와 $H_D$를 사용한다. $G\times\mathbb{P}^1$의 두 divisor $\widetilde{D}=\eta^{-1}(D)\times\mathbb{P}^1$과 $G\times\infty$를 $W_V$와 교차시키자. $[V\cap D]=\sum_jm_j[V_j]$라 하면 $\widetilde{D}\cdot[W_V]$의 $G\times\mathbb{A}^1$로의 restriction은 $\varphi_\ast([V\cap D]\times[\mathbb{A}^1])$이므로 

$$\widetilde{D}\cdot[W_V]=\sum_jm_j[W_{V_j}]+T$$

이고, 여기서 $T$는 support가 $G\times\infty$에 포함되는 cycle이다. $\mathcal{O}(G\times\infty)$는 $\lvert T\rvert$ 위에서 trivial이므로 $(G\times\infty)\cdot T=0$이다. ([§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="cqaxd" }) 따라서 [§Divisor와의 교차, ⁋따름정리 6](/ko/math/intersection_theory/intersecting_with_divisors#cor6){: data-lid="zv010" }의 둘째 결과와 (1)에 의하여, $\widetilde{D}\cap W_V(\infty)$의 Chow group에서 

$$\sum_jm_j\bigl(h_\ast[V_j']+\Gamma_{V_j}\bigr)=\widetilde{D}\cdot[W_V(\infty)]=\widetilde{D}\cdot h_\ast[V']+\widetilde{D}\cdot\Gamma_V\tag{2}$$

이다. $U$ 위에서 $W_V(\infty)$는 $h(H)$에 포함되므로 (2)는 $h(H_D)\cup G_{X_D}$의 Chow group에서 성립한다. $V'$은 $V$ 위에서 birational이거나 공집합이므로 $D$의 preimage에 포함되지 않고, $\widetilde{D}\cdot h_\ast[V']$은 $H_D$ 위의 cycle이다. $U$ 위에서 $V'$과 $V_j'$은 각각 $s_\infty$를 따른 $V$와 $V_j$의 image이므로, cycle $\sum_jm_j[V_j']$과 $\widetilde{D}\cdot[V']$의 차는 $H_{X_D}$ 위의 cycle $\kappa$이다. 이제 

$$z=h_\ast\kappa+\sum_jm_j\Gamma_{V_j}-\widetilde{D}\cdot\Gamma_V\in A_{k-1}(G_{X_D})$$

의 $h(H_D)\cup G_{X_D}$로의 pushforward는 (2)에 의하여 $0$이다. $h(H_D)\cap G_{X_D}=h(H_{X_D})$이므로 [§Flat pullback과 localization, ⁋명제 9](/ko/math/intersection_theory/flat_pullback#prop9){: data-lid="jppr3" }에 의하여 $z$는 $h_\ast A_{k-1}(H_{X_D})$에 속한다. 즉 $\sum_jm_j\Gamma_{V_j}$와 $\widetilde{D}\cdot\Gamma_V$는 $h_\ast A_{k-1}(H_{X_D})$의 원소만큼 다르고, $\operatorname{ch}(\xi)$는 이러한 원소를 $0$으로 보낸다. $\operatorname{ch}(\xi)$는 divisor와의 교차와 교환하므로 projection formula에 의하여 

$$\operatorname{ch}^D_{X_D}(\mathcal{E}_\bullet\vert_D)\cap[V\cap D]=\eta_\ast\bigl(\operatorname{ch}(\xi)\cap(\widetilde{D}\cdot\Gamma_V)\bigr)=D\cdot\eta_{X\ast}\bigl(\operatorname{ch}(\xi)\cap\Gamma_V\bigr)$$

이다. 
:::

::: 정리 4
위의 상황에서 다음이 성립한다. 

1. $\alpha\in Z_k(Y)$가 rationally equivalent to $0$이면 $\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap\alpha=0$이다. 따라서 homomorphism $\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap-:A_k(Y)\rightarrow A_\ast(X)_\mathbb{Q}$가 정의된다. 
2. $j:X\rightarrow Y$를 closed embedding이라 하면 $A_\ast(Y)_\mathbb{Q}$에서 

    $$j_\ast\bigl(\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap\alpha\bigr)=\sum_{i=0}^n(-1)^i\operatorname{ch}(\mathcal{E}_i)\cap\alpha$$

    이다. 
3. Proper morphism $\psi:Y'\rightarrow Y$에 대하여 $X'=\psi^{-1}(X)$라 하면, $\alpha\in A_k(Y')$에 대하여 $\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap\psi_\ast\alpha=\psi_\ast(\operatorname{ch}^{Y'}_{X'}(\psi^\ast\mathcal{E}_\bullet)\cap\alpha)$이다. 
4. Relative dimension $r$의 flat morphism $\psi:Y'\rightarrow Y$에 대하여 $X'=\psi^{-1}(X)$라 하면, $\alpha\in A_k(Y)$에 대하여 $\operatorname{ch}^{Y'}_{X'}(\psi^\ast\mathcal{E}_\bullet)\cap\psi^\ast\alpha=\psi^\ast(\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap\alpha)$이다. 
:::
::: 증명
1. [§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="rin8b" }에 의하여, $\mathbb{P}^1$로 dominant한 $(k+1)$차원 subvariety $V\subseteq Y\times\mathbb{P}^1$에 대하여 $\alpha=[V(0)]-[V(\infty)]$라 해도 된다. $\pr_1^\ast\mathcal{E}_\bullet$은 $X\times\mathbb{P}^1$ 밖에서 exact이므로 $\gamma=\operatorname{ch}^{Y\times\mathbb{P}^1}_{X\times\mathbb{P}^1}(\pr_1^\ast\mathcal{E}_\bullet)\cap[V]$라 하자. $a\in\mathbb{P}^1$에 대하여 $\iota_a:X\times a\rightarrow X\times\mathbb{P}^1$라 하면, [보조정리 3](#lem3){: data-lid="xn991" }을 $D=Y\times a$에 적용하여 $\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap[V(a)]=\iota_a^!\gamma$를 얻는다. 그런데 $\pr_1\circ\iota_a=\id_X$이므로 [§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="knltd" }에 의하여 

    $$\iota_a^!\gamma=\pr_{1\ast}\iota_{a\ast}\iota_a^!\gamma=\pr_{1\ast}\bigl(c_1(\pr_2^\ast\mathcal{O}(1))\cap\gamma\bigr)$$

    이고 이는 $a$에 의존하지 않는다. 
2. $\alpha=[V]$라 하자. 위의 식을 $G\times\mathbb{P}^1$에 적용하면 $A_k(G)$에서 $[W_V(0)]=[W_V(\infty)]$이다. $W_V(0)=\varphi_0(V)$이고 $\eta\circ\varphi_0=\id_Y$이므로 

    $$\eta_\ast\bigl(\operatorname{ch}(\xi)\cap[W_V(0)]\bigr)=\eta_\ast\varphi_{0\ast}\bigl(\operatorname{ch}(\varphi_0^\ast\xi)\cap[V]\bigr)=\sum_{i=0}^n(-1)^i\operatorname{ch}(\mathcal{E}_i)\cap[V]$$

    이다. 한편 (1)과 $h^\ast\xi=0$에 의하여 $\eta_\ast(\operatorname{ch}(\xi)\cap[W_V(\infty)])=\eta_\ast(\operatorname{ch}(\xi)\cap\Gamma_V)$이고, 이것이 좌변이다. 
3. $G'=G\times_YY'$과 $H'=H\times_YY'$을 $\psi^\ast\mathcal{E}_\bullet$에 사용하고, projection을 $\Psi:G'\rightarrow G$라 하자. $\alpha=[V_1]$, $V=\psi(V_1)$이라 하고 $\psi_\ast[V_1]=m[V]$라 하자. $\Psi\times\id$는 $W_{V_1}$을 $W_V$로 보내고 $(\Psi\times\id)_\ast[W_{V_1}]=m[W_V]$이다. $W_V(\infty)$의 차원은 $\dim V\leq k$이므로 $A_k(W_V(\infty))=Z_k(W_V(\infty))$이고, 따라서 $\infty$ 위의 fiber를 취하면 $\Psi_\ast[W_{V_1}(\infty)]=m[W_V(\infty)]$가 cycle로서 성립한다. $V_1\subseteq X'$인 것과 $V\subseteq X$인 것은 동치이므로, (1)에 의하여 $\Psi_\ast\Gamma_{V_1}-m\Gamma_V$는 $G_X$ 위의 cycle이면서 $h(H)$ 위의 cycle이므로 $h_\ast Z_k(H_X)$에 속하고, $\operatorname{ch}(\xi)$는 이를 $0$으로 보낸다. 이제 $\Psi_\ast(\operatorname{ch}(\Psi^\ast\xi)\cap\Gamma_{V_1})=\operatorname{ch}(\xi)\cap\Psi_\ast\Gamma_{V_1}$에 $\eta_{X\ast}$를 적용하면 된다. 
4. $\Psi:G'\rightarrow G$를 위와 같다 하고 $\alpha=[V]$, $\psi^\ast[V]=\sum_jm_j[V_j]$라 하자. $\Psi\times\id$는 flat이므로 $(\Psi\times\id)^{-1}(W_V)$의 모든 component는 $W_V$로 dominant하고, 따라서 $\infty$ 위의 fiber에 포함되지 않는다. $G'\times\mathbb{A}^1$로의 restriction을 비교하면 $(\Psi\times\id)^\ast[W_V]=\sum_jm_j[W_{V_j}]$이고, $\infty$ 위의 fiber를 취하면 $\Psi^\ast[W_V(\infty)]=\sum_jm_j[W_{V_j}(\infty)]$이다. 셋째 결과의 증명에서와 같이 $\Psi^\ast\Gamma_V-\sum_jm_j\Gamma_{V_j}$는 $H'_{X'}$ 위의 cycle이므로, $\operatorname{ch}$가 flat pullback과 교환한다는 것과 [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="v7ejb" }으로부터 주장을 얻는다. 
:::

둘째 결과에 의하여 $\operatorname{ch}^Y_X(\mathcal{E}_\bullet)\cap\alpha$는 원하던 대로 $\sum_i(-1)^i\operatorname{ch}(\mathcal{E}_i)\cap\alpha$를 $X$ 위로 옮긴 것이다. $X$가 effective Cartier divisor인 경우에 이를 정의대로 계산해 보자. 

::: 예시 5
$Y$를 variety, $D$를 $s\in\Gamma(Y,\mathcal{O}(D))$로 정의되는 effective Cartier divisor라 하고 $x=c_1(\mathcal{O}(D)\vert_D)$라 하자. $\mathcal{E}_\bullet$을 $\mathcal{O}(-D)\overset{s}{\rightarrow}\mathcal{O}$라 하면 이는 $D$ 밖에서 exact이고, $G=\mathbb{P}(\mathcal{O}(-D)\oplus\mathcal{O})$, $\mathcal{S}_1=\mathcal{O}(-1)$이므로 $\zeta=c_1(\mathcal{O}(1))$에 대하여 $\operatorname{ch}(\xi)=1-e^{-\zeta}$이다. $G$의 homogeneous coordinate을 $(a,b)$, $\mathbb{P}^1$의 homogeneous coordinate을 $\lambda=\lambda_0/\lambda_1$이도록 잡으면 $W_Y$는 

$$\lambda_1b=\lambda_0sa$$

로 정의된다. 실제로 이 식은 $\lambda_1\neq0$에서 $\lambda s$의 graph를 정의하고, $sa$가 non-zerodivisor이므로 $\infty$ 위의 fiber에 포함되는 component를 갖지 않는다. $\lambda_1=0$으로 두면 fiber는 $sa=0$으로 정의되고, 따라서 

$$[W_Y(\infty)]=[\{a=0\}]+[\eta^{-1}(D)]$$

이다. $k_1=0$, $k_0=1$이므로 $\{a=0\}$은 $h(H)$이고, $\Gamma_Y=\eta_D^\ast[D]$이다. Total Segre class의 정의에 의하여 $\eta_{D\ast}(\zeta^{m+1}\cap\eta_D^\ast[D])$는 $s(\mathcal{O}(-D)\vert_D\oplus\mathcal{O})=(1-x)^{-1}$의 degree $m$ 성분 $x^m$을 $[D]$에 작용한 것이므로 ([§Segre class와 Chern class, ⁋정의 1](/ko/math/intersection_theory/chern_classes#def1){: data-lid="1tiea" }) 

$$\operatorname{ch}^Y_D(\mathcal{E}_\bullet)\cap[Y]=\sum_{m\geq1}\frac{(-1)^{m-1}}{m!}x^{m-1}\cap[D]=\frac{1-e^{-x}}{x}\cap[D]=\operatorname{td}(N_{D/Y})^{-1}\cap[D]$$

이다. 
:::

이를 $Y$로 pushforward하면 [§Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 4](/ko/math/intersection_theory/grothendieck_riemann_roch#thm4){: data-lid="11rw2" }의 $i_\ast(\operatorname{td}(N)^{-1}\cap[D])$를 얻는다. Localized Chern character는 이 식을 pushforward하기 전의 class로 준다. 

## Riemann–Roch map

이제 scheme $X$를 smooth variety $M$의 closed subscheme으로 보자. $X$는 quasi-projective이므로 $M$으로 projective space의 open subscheme을 택할 수 있다. $X$ 위의 coherent sheaf $\mathcal{F}$의 $M$으로의 pushforward는 유한 길이의 resolution $\mathcal{E}_\bullet$을 갖고 ([\[K-이론\] §대수적 K-이론, ⁋정리 4](/ko/math/k-theory/algebraic_k_theory#thm4){: data-lid="1fm15" }), 이는 $M\setminus X$에서 exact이다. 

::: 정의 6
위의 상황에서 

$$\tau_X(\mathcal{F})=\operatorname{td}(T_M\vert_X)\cap\bigl(\operatorname{ch}^M_X(\mathcal{E}_\bullet)\cap[M]\bigr)\in A_\ast(X)_\mathbb{Q}$$

으로 정의한다. 또 $\operatorname{Td}(X)=\tau_X(\mathcal{O}_X)$를 $X$의 *Todd class*라 부른다. 
:::

$X$가 smooth variety이면 $M=X$로 택할 수 있고, 이 때 [정리 4](#thm4){: data-lid="6ayr4" }의 둘째 결과에 의하여 $\tau_X(\mathcal{F})=\operatorname{ch}(\mathcal{F})\operatorname{td}(T_X)\cap[X]$이다. 특히 $\operatorname{Td}(X)=\operatorname{td}(T_X)\cap[X]$이고, $X=\Spec\mathbb{K}$에서 $\tau_X$는 $\mathbb{Z}$에서 $\mathbb{Q}$로의 inclusion이다. 일반적인 경우의 기본 정리는 다음과 같다. 

::: 정리 7 (Baum–Fulton–MacPherson)
$\tau_X(\mathcal{F})$는 $M$과 $\mathcal{E}_\bullet$의 선택에 의존하지 않고, homomorphism $\tau_X:G_0(X)\rightarrow A_\ast(X)_\mathbb{Q}$를 정의한다. 또 다음이 성립한다. 

1. Proper morphism $\varphi:X\rightarrow Y$에 대하여 다음의 diagram 

    {% diagram Math/Intersection_Theory/Riemann_Roch_for_Singular_Varieties-1.svg width="11.97em" alt="proper morphism에 대한 Riemann–Roch map의 covariance" %}

    은 commute한다. 
2. $\alpha\in K_0(X)$와 $\beta\in G_0(X)$에 대하여 $\tau_X(\alpha\cdot\beta)=\operatorname{ch}(\alpha)\cap\tau_X(\beta)$이다. 
3. Flat인 lci morphism $\varphi:X\rightarrow Y$와 그 virtual tangent bundle $T_\varphi$, $\beta\in G_0(Y)$에 대하여 $\tau_X(\varphi^\ast\beta)=\operatorname{td}(T_\varphi)\cap\varphi^\ast\tau_Y(\beta)$이다. 
4. $k$차원 subvariety $V\subseteq X$에 대하여 $\tau_X(\mathcal{O}_V)$는 $[V]$와 $\bigoplus_{j<k}A_j(X)_\mathbb{Q}$의 원소의 합이다. 
:::

첫째 결과가 Grothendieck–Riemann–Roch 정리이다. $X$와 $Y$가 smooth이면 이는 [§Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 8](/ko/math/intersection_theory/grothendieck_riemann_roch#thm8){: data-lid="pjxcb" }과 같은 식이고, 일반적인 경우에는 $\operatorname{ch}$와 $\operatorname{td}$로 나누어지지 않는 하나의 homomorphism에 대한 식이다. 셋째 결과에서 $\varphi$가 open embedding이면 $T_\varphi=0$이므로 $\tau$는 open subscheme으로의 restriction과 교환한다. 또 structure morphism $X\rightarrow\Spec\mathbb{K}$가 lci morphism이면 그 virtual tangent bundle을 $T_X$로 적을 때 

$$\operatorname{Td}(X)=\operatorname{td}(T_X)\cap[X]\tag{3}$$

이다. 가령 $X$가 smooth variety $M$에 regular embedding을 가지면 $T_X=[T_M\vert_X]-[N_{X/M}]$이다. ([§Local complete intersection morphism, ⁋정의 8](/ko/math/intersection_theory/local_complete_intersection_morphisms#def8){: data-lid="twnxg" }) 

::: 따름정리 8
$X$를 scheme이라 하자. 

1. $X$가 projective이면 임의의 coherent sheaf $\mathcal{F}$에 대하여 $\rchi(X,\mathcal{F})=\deg\tau_X(\mathcal{F})$이고, 임의의 vector bundle $\mathcal{E}$에 대하여 

    $$\rchi(X,\mathcal{E})=\deg\bigl(\operatorname{ch}(\mathcal{E})\cap\operatorname{Td}(X)\bigr)$$

    이다. 
2. $\tau_X\otimes\mathbb{Q}:G_0(X)\otimes\mathbb{Q}\rightarrow A_\ast(X)_\mathbb{Q}$는 isomorphism이다. 
:::
::: 증명
1. 첫째 식은 [정리 7](#thm7){: data-lid="mvjtl" }의 첫째 결과를 $X\rightarrow\Spec\mathbb{K}$에 적용한 것이고, 둘째 식은 여기에 [정리 7](#thm7){: data-lid="jrg5e" }의 둘째 결과를 $\alpha=[\mathcal{E}]$, $\beta=[\mathcal{O}_X]$에 적용한 것이다. 
2. [§Grothendieck–Riemann–Roch 정리의 증명, ⁋명제 10](/ko/math/intersection_theory/grothendieck_riemann_roch#prop10){: data-lid="0qwj9" }의 전사인 homomorphism $\psi_k:A_k(X)\rightarrow F_kG_0(X)/F_{k-1}G_0(X)$를 생각하자. [정리 7](#thm7){: data-lid="6pax6" }의 넷째 결과에 의하여 $\tau_X$는 $F_kG_0(X)$를 $\bigoplus_{j\leq k}A_j(X)_\mathbb{Q}$로 보내고, 이것이 유도하는 $F_kG_0(X)/F_{k-1}G_0(X)\rightarrow A_k(X)_\mathbb{Q}$와 $\psi_k$의 합성은 $[V]$를 $[V]$로 옮긴다. 따라서 [§Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 11](/ko/math/intersection_theory/grothendieck_riemann_roch#thm11){: data-lid="0ucj4" }의 증명이 그대로 적용된다. 
:::

$X$가 singular일 때 유리수계수의 Chow group과 같아지는 것은 $K_0(X)$가 아니라 $G_0(X)$이다. 두 group의 차이는 아래의 [예시 11](#ex11){: data-lid="tpkva" }에서 볼 수 있다. 

## 곡선과 곡면의 Todd class

$\operatorname{Td}(X)$를 정의로부터 계산하려면 embedding과 resolution이 필요하다. $X$의 desingularization을 알고 있으면 [정리 7](#thm7){: data-lid="3p1bs" }의 첫째 결과를 사용하는 편이 간단하다. 

::: 명제 9
$X$를 pure dimension $n\geq1$인 reduced scheme, $\pi:\widetilde{X}\rightarrow X$를 smooth scheme $\widetilde{X}$로부터의 proper morphism이라 하고, $\pi$가 유한 개의 점 $P\in S$를 제외한 곳에서 isomorphism이며 $\pi^{-1}(X\setminus S)$가 $\widetilde{X}$에서 dense라 하자. 그럼 

$$\operatorname{Td}(X)=\pi_\ast\bigl(\operatorname{td}(T_{\widetilde{X}})\cap[\widetilde{X}]\bigr)+\sum_{P\in S}n_P[P]$$

이고, 여기서 

$$n_P=\sum_{i\geq1}(-1)^{i-1}\length\bigl((R^i\pi_\ast\mathcal{O}_{\widetilde{X}})_P\bigr)-\length\bigl((\pi_\ast\mathcal{O}_{\widetilde{X}}/\mathcal{O}_X)_P\bigr)$$

이다. 
:::
::: 증명
$n\geq1$이므로 $X\setminus S$는 $X$의 dense open subset이고, $X$는 reduced이고 $\pi$는 $X\setminus S$ 위에서 isomorphism이므로 $\mathcal{O}_X\rightarrow\pi_\ast\mathcal{O}_{\widetilde{X}}$는 단사이다. 따라서 $G_0(X)$에서 

$$[\mathcal{O}_X]=\pi_\ast[\mathcal{O}_{\widetilde{X}}]-[\pi_\ast\mathcal{O}_{\widetilde{X}}/\mathcal{O}_X]+\sum_{i\geq1}(-1)^{i-1}[R^i\pi_\ast\mathcal{O}_{\widetilde{X}}]$$

이다. $\pi_\ast[\mathcal{O}_{\widetilde{X}}]$를 제외한 항들은 support가 $S$에 포함되는 coherent sheaf의 class이므로 $[\mathcal{O}_P]$에 $P$에서의 length를 곱한 것들의 합이다. Closed embedding $P\rightarrow X$에 [정리 7](#thm7){: data-lid="0izsk" }의 첫째 결과를 적용하면 $\tau_X(\mathcal{O}_P)=[P]$이고, $\pi$에 적용하면 $\tau_X(\pi_\ast[\mathcal{O}_{\widetilde{X}}])=\pi_\ast\operatorname{Td}(\widetilde{X})$이므로 주장을 얻는다. 
:::

$X$가 reduced curve $C$이면 $\pi$로 normalization $\nu:\widetilde{C}\rightarrow C$를 택할 수 있고, 이는 finite이므로 $R^i\nu_\ast=0$ ($i\geq1$)이다. $\delta_P=\length((\nu_\ast\mathcal{O}_{\widetilde{C}}/\mathcal{O}_C)_P)$라 하면 

$$\operatorname{Td}(C)=[C]+\frac{1}{2}\nu_\ast\bigl(c_1(T_{\widetilde{C}})\cap[\widetilde{C}]\bigr)-\sum_P\delta_P[P]\tag{4}$$

이다. 따라서 $C$가 irreducible projective curve이고 $\widetilde{C}$의 genus가 $g$이면 line bundle $\mathcal{L}$에 대하여 $\rchi(C,\mathcal{L})=\deg(c_1(\mathcal{L})\cap[C])+1-g-\sum_P\delta_P$이다. 

::: 예시 10
Node와 cusp에서 $\delta_P$를 계산하자. Length는 completion에서 계산해도 된다. Node의 complete local ring은 $\mathbb{K}[[\x,\y]]/(\x\y)$이고, 이는 $\mathbb{K}[[\x]]\times\mathbb{K}[[\y]]$에서 상수항이 같은 원소들의 subring이다. Cusp의 complete local ring은 $\mathbb{K}[[t^2,t^3]]\subseteq\mathbb{K}[[t]]$이고, quotient는 $t$의 image로 생성된다. 따라서 두 경우 모두 $\delta_P=1$이다. 

$C\subseteq\mathbb{P}^2$을 nodal cubic $\y^2\z=\x^2(\x+\z)$ 또는 cuspidal cubic $\y^2\z=\x^3$이라 하고, $\mathbb{K}$의 characteristic이 $2$가 아니라 하자. 두 경우 모두 $\widetilde{C}\cong\mathbb{P}^1$이다. $\nu_\ast:A_0(\mathbb{P}^1)\rightarrow A_0(C)$는 전사이므로 $A_0(C)$는 한 점의 class $[P]$로 생성되고 degree에 의하여 $\mathbb{Z}$와 같다. (4)에 의하여 

$$\operatorname{Td}(C)=[C]+\frac{1}{2}\cdot2[P]-[P]=[C]$$

이고 $\rchi(C,\mathcal{O}_C)=0$이다. 

이를 (3)과 비교하자. Degree $d$인 plane curve $C$에서 $h=c_1(\mathcal{O}(1)\vert_C)$라 하면 $T_C=[T_{\mathbb{P}^2}\vert_C]-[\mathcal{O}(d)\vert_C]$이므로 

$$\operatorname{Td}(C)=[C]+\frac{3-d}{2}h\cap[C]$$

이고, $d=3$이면 이는 $[C]$이다. 일반적인 $d$에서 두 식의 degree를 비교하면 $C$가 reduced이고 irreducible일 때 $\sum_P\delta_P=\frac{1}{2}(d-1)(d-2)-g$를 얻는다. 
:::

(3)에는 singularity가 나타나지 않는다. Plane curve의 virtual tangent bundle은 $T_{\mathbb{P}^2}$와 $\mathcal{O}(d)$의 restriction만으로 정해지고, 그래서 smooth cubic과 nodal cubic, cuspidal cubic의 Todd class가 모두 $[C]$이다. 이 세 curve의 차이는 vector bundle의 $K$-group에서 나타난다. 

::: 예시 11
$\mathbb{K}=\mathbb{C}$라 하고 $C$를 [예시 10](#ex10){: data-lid="c6npf" }의 nodal cubic 또는 cuspidal cubic이라 하자. [따름정리 8](#cor8){: data-lid="okphy" }에 의하여 $G_0(C)\otimes\mathbb{Q}\cong A_1(C)_\mathbb{Q}\oplus A_0(C)_\mathbb{Q}\cong\mathbb{Q}^2$이다. 한편 exact sequence $1\rightarrow\mathcal{O}_C^\times\rightarrow\nu_\ast\mathcal{O}_{\widetilde{C}}^\times\rightarrow\nu_\ast\mathcal{O}_{\widetilde{C}}^\times/\mathcal{O}_C^\times\rightarrow1$에서 $H^0(C,\mathcal{O}_C^\times)=H^0(\widetilde{C},\mathcal{O}_{\widetilde{C}}^\times)=\mathbb{C}^\times$이므로 

$$0\rightarrow(\nu_\ast\mathcal{O}_{\widetilde{C}}^\times/\mathcal{O}_C^\times)_P\rightarrow\Pic(C)\rightarrow\Pic(\mathbb{P}^1)\rightarrow0$$

은 exact이다. Node에서 kernel은 두 branch에서의 값의 비 $\mathbb{C}^\times$이고, cusp에서는 $1+at+\cdots\mapsto a$에 의하여 additive group $\mathbb{C}$이다. 

$\mathcal{L}$을 이 kernel의 torsion이 아닌 원소라 하자. $c_1(\mathcal{L})\cap[C]=\nu_\ast(c_1(\nu^\ast\mathcal{L})\cap[\widetilde{C}])=0$이므로 $\tau_C(\mathcal{L})=\operatorname{ch}(\mathcal{L})\cap[C]=[C]=\tau_C(\mathcal{O}_C)$이고, 따라서 $G_0(C)\otimes\mathbb{Q}$에서 $[\mathcal{L}]=[\mathcal{O}_C]$이다. 그러나 determinant $K_0(C)\rightarrow\Pic(C)$에 의하여 $K_0(C)\otimes\mathbb{Q}$에서는 $[\mathcal{L}]\neq[\mathcal{O}_C]$이다. 즉 $K_0(C)\otimes\mathbb{Q}\rightarrow G_0(C)\otimes\mathbb{Q}$는 단사가 아니다. Node와 cusp를 구별하는 $\mathbb{C}^\times$와 $\mathbb{C}$의 원소들은 $\Pic(C)$와 $K_0(C)$에서는 보이지만, $G_0(C)\otimes\mathbb{Q}$에서는 모두 $[\mathcal{O}_C]$와 같아진다. 
:::

다음은 (3)을 사용할 수 없는 경우이다. 한 점을 지나는 세 직선은 이들이 놓인 모양에 따라 서로 다른 Todd class를 갖는다. 

::: 예시 12
$C\subseteq\mathbb{P}^3$을 한 점 $P$를 지나는 서로 다른 세 직선의 합집합에 reduced 구조를 준 것이라 하자. $\widetilde{C}$는 세 $\mathbb{P}^1$의 disjoint union이고 $\nu_\ast(\frac{1}{2}c_1(T_{\widetilde{C}})\cap[\widetilde{C}])=3[P]$이므로 $\operatorname{Td}(C)=[C]+(3-\delta_P)[P]$이다. 

세 직선이 한 평면에 있지 않으면 $P$ 근방에서 $C$는 $\mathbb{A}^3$의 세 coordinate axis이다. 이 때 coordinate ring은 $\mathbb{K}[\x]\times\mathbb{K}[\y]\times\mathbb{K}[\z]$에서 상수항이 모두 같은 원소들의 subring이므로 $\delta_P=2$이고 $\rchi(C,\mathcal{O}_C)=1$이다. 세 직선이 한 평면에 있으면 $C$는 plane cubic이므로 [예시 10](#ex10){: data-lid="e78tw" }에서와 같이 $\rchi(C,\mathcal{O}_C)=0$이고 $\delta_P=3$이다. 

$\mathbb{A}^3$의 세 coordinate axis의 ideal $(\x\y,\y\z,\z\x)$는 두 개의 원소로 생성되지 않으므로 첫째 경우의 $C$는 local complete intersection이 아니다. 이 경우에는 virtual tangent bundle이 정의되지 않지만 $\operatorname{Td}(C)=[C]+[P]$는 여전히 의미를 갖는다. 
:::

곡면에서는 $R^1\pi_\ast\mathcal{O}_{\widetilde{X}}$의 기여가 나타난다. 

::: 예시 13
$B\subseteq\mathbb{P}^2$을 degree $d$인 smooth curve, $X\subseteq\mathbb{P}^3$을 vertex가 $P$인 $B$ 위의 cone이라 하자. $\mathbb{P}^3$을 $P$에서 blowup한 것은 $\mathbb{P}^2$ 위의 $\mathbb{P}^1$-bundle이고, $B$의 preimage $\widetilde{X}$는 $B$ 위의 $\mathbb{P}^1$-bundle이므로 smooth이다. $\pi:\widetilde{X}\rightarrow X$는 $P$ 밖에서 isomorphism이다. $\pi$에 [명제 9](#prop9){: data-lid="0gnpk" }를 적용하여 $n_P$를 구하자. 

$\widetilde{X}\rightarrow B$를 따른 $\mathcal{O}_{\widetilde{X}}$의 pushforward는 $\mathcal{O}_B$이고 higher direct image는 $0$이므로 $\rchi(\widetilde{X},\mathcal{O}_{\widetilde{X}})=\rchi(B,\mathcal{O}_B)=1-\binom{d-1}{2}$이다. 한편 $0\rightarrow\mathcal{O}_{\mathbb{P}^3}(-d)\rightarrow\mathcal{O}_{\mathbb{P}^3}\rightarrow\mathcal{O}_X\rightarrow0$으로부터 $\rchi(X,\mathcal{O}_X)=1+\binom{d-1}{3}$이다. 따라서 [따름정리 8](#cor8){: data-lid="5i78k" }에 의하여 

$$n_P=\binom{d-1}{3}+\binom{d-1}{2}=\binom{d}{3}$$

이다. $X$는 singular locus의 codimension이 $2$인 hypersurface이므로 normal이고 $\pi_\ast\mathcal{O}_{\widetilde{X}}=\mathcal{O}_X$이다. 즉 $n_P$는 $R^1\pi_\ast\mathcal{O}_{\widetilde{X}}$의 length이다. Quadric cone에서는 $d=2$이므로 $n_P=0$이고 $\operatorname{Td}(X)$는 $\operatorname{Td}(\widetilde{X})$의 pushforward이다. Cubic cone에서는 $n_P=1$이고, $\widetilde{X}$ 위의 계산에 $[P]$를 더해야 $\rchi(X,\mathcal{O}_X)=1$을 얻는다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[BFM]** P. Baum, W. Fulton and R. MacPherson, *Riemann–Roch for singular varieties*, Publications Mathématiques de l'IHÉS 45 (1975), 101–145.
