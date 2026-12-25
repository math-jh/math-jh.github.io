---
title: "Stable curve"
description: "Marked point를 갖는 stable curve를 dualizing sheaf의 ampleness로 정의하고, 이것이 각 component의 special point 개수에 대한 조건, automorphism group의 유한성과 동치임을 증명한다. Dualizing sheaf의 세제곱이 very ample임을 보이고, dual graph를 써서 주어진 genus의 stable curve의 유형이 유한함을 보인다."
excerpt: "Dualizing sheaf의 ampleness와 automorphism의 유한성, dual graph"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/stable_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 7

published: false
---

[§곡선의 family, ⁋정리 4](/ko/math/moduli_of_curves/families_of_curves#thm4){: data-lid="q90tq" }에 의하여 genus $g\geq2$인 smooth curve의 automorphism group은 유한하고, [§Cohomology와 base change, ⁋정리 13](/ko/math/moduli_of_curves/cohomology_and_base_change#thm13){: data-lid="6rz56" }에 의하여 $\omega_C^{\otimes3}$은 very ample이다. Nodal curve에서는 두 성질이 모두 깨질 수 있다. 가령 나머지 부분과 한 점에서만 만나는 $\mathbb{P}^1$을 component로 가지면 그 점을 고정하는 $\mathbb{P}^1$의 automorphism이 곡선 전체로 연장되고, $\omega_C$의 이 component 위에서의 degree는 $-1$이다. 이번 글에서는 두 성질이 정확히 같은 조건에서 성립함을 보이고, 이 조건을 만족하는 곡선들을 component들이 만나는 방식에 따라 분류한다. 

모든 결과는 임의의 표수에서 성립한다. $T$는 $\mathbb{K}$ 위의 locally Noetherian scheme이고, prestable curve와 그 family는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정의 1](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#def1){: data-lid="pgsc9" }과 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정의 8](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#def8){: data-lid="d7uub" }의 것이다. Prestable curve $(C,p_1,\ldots,p_n)$에 대하여 $\Sigma=\sum_ip_i$로 적고, family $(\pi:\mathcal{C}\rightarrow T,\sigma_1,\ldots,\sigma_n)$에 대하여 $\Sigma=\sum_i\sigma_i(T)$로 적는다. 

## Stable curve

::: 정의 1
Genus $g$의 prestable curve $(C,p_1,\ldots,p_n)$에 대하여 $\omega_C(\Sigma)$가 ample이면 이를 *stable curve*라 한다. $T$ 위의 *stable curve의 family*란 $T$ 위의 prestable curve로서 모든 geometric fiber가 stable인 것이다. 
:::

Normalization $\nu:\widetilde{C}\rightarrow C$의 connected component들을 $\widetilde{C}_v$라 하고 그 genus를 $g_v$라 하자. $\widetilde{C}$의 점 가운데 node의 preimage와 marked point의 preimage를 *special point*라 부르고, $\widetilde{C}_v$ 위의 special point의 개수를 $n_v$라 하자. [§Nodal curve와 dualizing sheaf, ⁋명제 8](/ko/math/moduli_of_curves/nodal_curves#prop8){: data-lid="ll2xq" }에 의하여 $\omega_C(\Sigma)$의 $\widetilde{C}_v$로의 pullback의 degree는 

$$\ell_v=2g_v-2+n_v$$

이다. $\ell_v>0$이 아닌 것은 $g_v=0$이고 $n_v\leq2$인 경우와 $g_v=1$이고 $n_v=0$인 경우뿐이며, $C$가 connected이므로 후자는 $C$가 genus $1$의 smooth curve이고 $n=0$인 경우이다. 여기에서 $n_v$는 normalization 위에서 센 것이므로, $C$의 component가 스스로와 만나는 node는 두 번 세어진다. 

$C$의 *subcurve*란 $C$의 irreducible component 몇 개의 합집합에 reduced structure를 준 것이다. Dualizing sheaf의 subcurve로의 restriction도 residue를 이용하여 계산된다. 

::: 명제 2
$Y$를 projective nodal curve $C$의 subcurve라 하고, $Y'$을 $Y$에 속하지 않는 component들의 합집합이라 하자. 그럼 $\omega_C\vert_Y\cong\omega_Y(Y\cap Y')$이다. 특히 $Y$가 connected이고 genus가 $g_Y$, $Y\cap Y'$이 $k_Y$개의 점이면 $\deg\omega_C\vert_Y=2g_Y-2+k_Y$이다. 
:::
::: 증명
$Y\cap Y'$의 점은 $C$의 node이고 두 branch가 각각 $Y$와 $Y'$에 속하므로 $Y$의 smooth point이다. $\eta$를 $\omega_C$의 local section이라 하고, 이를 [§Nodal curve와 dualizing sheaf, ⁋정리 6](/ko/math/moduli_of_curves/nodal_curves#thm6){: data-lid="gszky" }에 의하여 $\widetilde{C}$ 위의 rational differential로 보자. $\eta$의 $\widetilde{Y}$로의 restriction은 $Y$의 node에서 residue 조건을 그대로 만족하고 $Y\cap Y'$의 점에서는 simple pole까지 허용되므로 $\omega_Y(Y\cap Y')$의 section이다. 이렇게 얻는 morphism $\omega_C\rightarrow\omega_Y(Y\cap Y')$은 $\mathcal{O}_C$-linear이고, $Y\cap Y'$의 점에서 $\omega_C$의 generator를 generator $\dd{x}/x$로 보내므로 전사이다. 따라서 이는 두 line bundle 사이의 전사 $\omega_C\vert_Y\rightarrow\omega_Y(Y\cap Y')$을 유도하고, line bundle 사이의 전사는 isomorphism이다. Degree에 대한 주장은 $\deg\omega_Y=2g_Y-2$로부터 나온다. 
:::

## Very ampleness

이제 $\ell_v$가 모두 양수라는 가정으로부터 $\omega_C(\Sigma)$의 거듭제곱의 cohomology를 계산한다. 소멸은 모두 다음 보조정리로부터 얻는다. 

::: 보조정리 3
$C$가 connected projective nodal curve이고, line bundle $\mathcal{N}$의 $\widetilde{C}$의 각 component로의 pullback의 degree가 모두 $0$ 이하이며 그 가운데 적어도 하나는 음수라 하자. 그럼 $H^0(C,\mathcal{N})=0$이다. 
:::
::: 증명
$s\in H^0(C,\mathcal{N})$이라 하자. Degree가 음수인 component 위에서 $s$는 $0$이다. Degree가 $0$인 component 위에서 $s$는 어디에서도 $0$이 아니거나 항등적으로 $0$이므로, 한 점에서 $0$이면 항등적으로 $0$이다. $s$가 어떤 component 위에서 $0$이면 그와 만나는 component들 위에서도 $0$이므로, $C$가 connected라는 것으로부터 $s=0$이다. 
:::

::: 정리 4
$n$개의 marked point를 갖는 genus $g$의 prestable curve $(C,p_1,\ldots,p_n)$이 모든 $v$에 대하여 $\ell_v>0$을 만족한다 하고, $\mathcal{L}=\omega_C(\Sigma)$라 하자. 

1. $r\geq2$이면 $H^1(C,\mathcal{L}^{\otimes r})=0$이고 $h^0(C,\mathcal{L}^{\otimes r})=r(2g-2+n)+1-g$이며, $\mathcal{L}^{\otimes r}$은 globally generated이다. 
2. $r\geq3$이면 $\mathcal{L}^{\otimes r}$은 very ample이다. 

특히 $n=0$이고 $r\geq2$이면 $h^0(C,\omega_C^{\otimes r})=(2r-1)(g-1)$이다. 
:::
::: 증명
$\mathcal{M}=\mathcal{L}^{\otimes r}\otimes\omega_C^\vee=\mathcal{L}^{\otimes(r-1)}(\Sigma)$라 하고, $\widetilde{C}_v$ 위의 marked point의 개수를 $k_v$라 하자. $\mathcal{M}$의 $\widetilde{C}_v$ 위에서의 degree는 $(r-1)\ell_v+k_v\geq r-1$이다. 임의의 ideal sheaf $\mathcal{I}\subseteq\mathcal{O}_C$에 대하여 [§Nodal curve와 dualizing sheaf, ⁋정의 1](/ko/math/moduli_of_curves/nodal_curves#def1){: data-lid="x4kkz" }로부터 

$$H^1(C,\mathcal{I}\otimes\mathcal{L}^{\otimes r})^\ast\cong\Hom(\mathcal{I}\otimes\mathcal{L}^{\otimes r},\omega_C)\cong H^0\bigl(C,\sHom(\mathcal{I},\mathcal{O}_C)\otimes\mathcal{M}^\vee\bigr)$$

이다. 

$\mathcal{I}=\mathcal{O}_C$이고 $r\geq2$이면 $\mathcal{M}^\vee$의 degree가 모든 component에서 음수이므로 [보조정리 3](#lem3){: data-lid="eppqt" }에 의하여 $H^1(C,\mathcal{L}^{\otimes r})=0$이다. $\deg\mathcal{L}=2g-2+n$이므로 $h^0$은 [§Nodal curve와 dualizing sheaf, ⁋명제 8](/ko/math/moduli_of_curves/nodal_curves#prop8){: data-lid="gpths" }로부터 얻어진다. 

나머지 주장을 위해 $\sHom(\mathcal{I},\mathcal{O}_C)$를 계산한다. $x\in C$의 ideal을 $\mathfrak{m}_x$로 적자. $x$가 smooth point이면 $\sHom(\mathfrak{m}_x,\mathcal{O}_C)=\mathcal{O}_C(x)$이다. $x$가 node이면 $\mu:C'\rightarrow C$를 $x$에서의 normalization이라 하고 $x$의 preimage를 $x_1,x_2$라 하자. $x$에서의 completion은 $\mathbb{K}[[u,v]]/(uv)$이고, 그 total ring of fractions $\mathbb{K}((u))\times\mathbb{K}((v))$ 안에서 $\mathfrak{m}_x$는 $u\mathbb{K}[[u]]\times v\mathbb{K}[[v]]$, $\mathfrak{m}_x^2$은 $u^2\mathbb{K}[[u]]\times v^2\mathbb{K}[[v]]$이다. $\mathfrak{m}_x$와 $\mathfrak{m}_x^2$이 non-zerodivisor를 포함하므로 $\sHom(\mathfrak{m}_x,\mathcal{O}_C)$와 $\sHom(\mathfrak{m}_x^2,\mathcal{O}_C)$는 total ring of fractions의 원소 $(a,b)$ 가운데 각각 $\mathfrak{m}_x$와 $\mathfrak{m}_x^2$을 $\mathcal{O}_C$ 안으로 보내는 것들이다. $(au,0)\in\mathbb{K}[[u,v]]/(uv)$는 $au\in u\mathbb{K}[[u]]$와 동치이고 $v$에 대해서도 마찬가지이므로 

$$\sHom(\mathfrak{m}_x,\mathcal{O}_C)=\mu_\ast\mathcal{O}_{C'},\qquad\sHom(\mathfrak{m}_x^2,\mathcal{O}_C)=\mu_\ast\mathcal{O}_{C'}(x_1+x_2)$$

이다. 

$\mathcal{L}^{\otimes r}$이 globally generated라는 것은 모든 $x$에 대하여 $H^1(C,\mathfrak{m}_x\otimes\mathcal{L}^{\otimes r})=0$임을 보이면 충분하다. $r\geq2$라 하자. $x$가 node이면 $H^0(C',\mu^\ast\mathcal{M}^\vee)=0$을 보이면 되고, 이는 $\mu^\ast\mathcal{M}^\vee$의 degree가 모든 component에서 음수이므로 성립한다. $x$가 $\widetilde{C}_v$의 smooth point이면 $\mathcal{M}^\vee(x)$의 degree는 $\widetilde{C}_v$에서 $-(r-1)\ell_v-k_v+1\leq0$이고 다른 component에서는 음수이다. 따라서 [보조정리 3](#lem3){: data-lid="k76mg" }에 의하여 $H^0(C,\mathcal{M}^\vee(x))\neq0$이려면 $C$가 irreducible이고 $r=2$, $\ell_v=1$, $k_v=0$이어야 한다. 그런데 $C$가 irreducible이고 $k_v=0$이면 $n=0$이고 $\ell_v=\deg\omega_C=2g-2$는 짝수이므로 이는 불가능하다. 

$r\geq3$이라 하자. 이 때 $\mathcal{M}^\vee$의 degree는 모든 component에서 $-2$ 이하이다. 모든 $x,y\in C$에 대하여 $H^1(C,\mathfrak{m}_x\mathfrak{m}_y\otimes\mathcal{L}^{\otimes r})=0$임을 보인다. 

1. $x$와 $y$가 모두 smooth point인 경우, $x=y$인 것도 허용하면 $H^0(C,\mathcal{M}^\vee(x+y))=0$을 보이면 된다. 이 line bundle의 degree는 모든 component에서 $0$ 이하이다. 모든 component에서 $0$이려면 각 component가 $x$와 $y$를 모두 포함해야 하므로 $C$는 irreducible이고 $(r-1)\ell_v+k_v=2$, 즉 $r=3$, $\ell_v=1$, $k_v=0$이다. 이는 위와 같이 불가능하므로 [보조정리 3](#lem3){: data-lid="h8h1o" }을 적용할 수 있다. 
2. $x$가 node이고 $y$가 smooth point인 경우, $H^0(C',\mu^\ast\mathcal{M}^\vee(y))=0$을 보이면 된다. 이 line bundle의 degree는 모든 component에서 $-1$ 이하이다. 
3. $x$와 $y$가 서로 다른 node인 경우, $C$를 두 점에서 normalize한 곡선으로 $\mathcal{M}^\vee$를 당긴 것이 $0$이 아닌 section을 갖지 않음을 보이면 되고, 이 degree도 모든 component에서 음수이다. 
4. $x=y$가 node인 경우, $H^0(C',\mu^\ast\mathcal{M}^\vee(x_1+x_2))=0$을 보이면 된다. $C$가 connected이므로 $C'$의 각 connected component는 $x_1$과 $x_2$ 가운데 적어도 하나를 포함한다. $C'$이 connected가 아니면 $x_1$과 $x_2$는 서로 다른 connected component에 속하고, 모든 degree는 $-1$ 이하이다. $C'$이 connected이면 모든 degree는 $0$ 이하이고, 모두 $0$이려면 첫째 경우와 같이 $C$가 irreducible이고 $r=3$, $\ell_v=1$, $k_v=0$이어야 하므로 불가능하다. 

$V=H^0(C,\mathcal{L}^{\otimes r})$이라 하고 $\varphi:C\rightarrow\mathbb{P}(V^\ast)$를 $\mathcal{L}^{\otimes r}$이 정의하는 morphism이라 하자. $x\neq y$일 때 위의 소멸은 $V\rightarrow\mathcal{L}^{\otimes r}\otimes(\mathcal{O}_C/\mathfrak{m}_x\mathfrak{m}_y)$가 전사라는 것이므로 $\varphi(x)\neq\varphi(y)$이다. $x=y$일 때의 소멸은 $V\rightarrow\mathcal{L}^{\otimes r}\otimes(\mathcal{O}_C/\mathfrak{m}_x^2)$이 전사라는 것이므로, $x$에서 $0$이 되는 section들이 $\mathfrak{m}_x/\mathfrak{m}_x^2$을 생성하고 $\varphi(x)$의 maximal ideal은 $\mathfrak{m}_x/\mathfrak{m}_x^2$으로 전사이다. $\varphi$는 proper이고 단사이므로 finite이고, 따라서 stalk $(\varphi_\ast\mathcal{O}_C)_{\varphi(x)}=\mathcal{O}_{C,x}$는 $\mathcal{O}_{\mathbb{P}(V^\ast),\varphi(x)}$ 위의 finitely generated module이다. Nakayama 보조정리를 $\mathfrak{m}_x$에 적용하면 $\varphi(x)$의 maximal ideal은 $\mathfrak{m}_x$를 생성하고, residue field가 모두 $\mathbb{K}$이므로 다시 Nakayama 보조정리에 의하여 $\mathcal{O}_{\mathbb{P}(V^\ast),\varphi(x)}\rightarrow\mathcal{O}_{C,x}$는 전사이다. 즉 $\varphi$는 closed embedding이다. 
:::

지수 $3$은 줄일 수 없다. Genus $2$의 smooth curve에서 $\omega_C^{\otimes2}$는 $h^0=3$이고 degree가 $4$이다. $s_0,s_1$이 $H^0(C,\omega_C)$의 basis이면 $s_0^2,s_0s_1,s_1^2$은 $H^0(C,\omega_C^{\otimes2})$의 basis이므로, $\omega_C^{\otimes2}$가 정의하는 morphism은 $2:1$ morphism $[s_0:s_1]:C\rightarrow\mathbb{P}^1$을 거쳐 plane conic으로 가고 embedding이 아니다. 

::: 따름정리 5
Prestable curve $(C,p_1,\ldots,p_n)$이 stable인 것은 모든 $v$에 대하여 $\ell_v=2g_v-2+n_v>0$인 것과 동치이다. 
:::
::: 증명
$\omega_C(\Sigma)$가 ample이면 finite morphism $\widetilde{C}_v\rightarrow C$에 의한 pullback도 ample이므로 그 degree $\ell_v$는 양수이다. 거꾸로 모든 $\ell_v$가 양수이면 [정리 4](#thm4){: data-lid="y8n0o" }에 의하여 $\omega_C(\Sigma)^{\otimes3}$이 very ample이므로 $\omega_C(\Sigma)$는 ample이다. 
:::

따라서 stable curve란 genus $0$인 component의 normalization이 special point를 셋 이상 갖고, genus $1$인 component의 normalization이 special point를 하나 이상 갖는 prestable curve이다. 이는 [\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간, ⁋정의 1](/ko/math/gromov-witten_theory/moduli_of_stable_maps#def1){: data-lid="vtz3v" }에서 target이 한 점인 경우와 같은 것이다. 그 정의의 조건은 automorphism group이 유한하다는 것이고, 두 조건이 동치임은 아래의 [정리 8](#thm8){: data-lid="r32xq" }에서 보인다. 

[정리 4](#thm4){: data-lid="k8n7n" }의 소멸은 family의 각 fiber에서 성립하므로 pushforward에 대한 결과를 준다. 

::: 명제 6
$(\pi:\mathcal{C}\rightarrow T,\sigma_1,\ldots,\sigma_n)$을 genus $g$의 prestable curve의 family라 하고 $\mathcal{L}=\omega_\pi(\Sigma)$라 하자. 

1. Fiber $\mathcal{C}_{\bar{t}}$가 stable인 점 $t$들은 $T$의 open subset을 이룬다. 
2. $\pi$가 stable curve의 family이고 $r\geq2$이면, $R^1\pi_\ast\mathcal{L}^{\otimes r}=0$이고 $\pi_\ast\mathcal{L}^{\otimes r}$은 rank $r(2g-2+n)+1-g$의 vector bundle이며 base change와 교환되고, $\pi^\ast\pi_\ast\mathcal{L}^{\otimes r}\rightarrow\mathcal{L}^{\otimes r}$은 전사이다. 
3. $\pi$가 stable curve의 family이고 $r\geq3$이면, 이 전사가 정의하는 $T$-morphism $\mathcal{C}\rightarrow\mathbb{P}\bigl((\pi_\ast\mathcal{L}^{\otimes r})^\vee\bigr)$은 closed embedding이다. 
:::
::: 증명
[§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="x689z" }에 의하여 $\mathcal{L}$은 line bundle이고 그 geometric fiber로의 restriction은 $\omega_{\mathcal{C}_{\bar{t}}}(\Sigma_{\bar{t}})$이다. [정리 4](#thm4){: data-lid="fs5re" }의 결과들은 $\kappa(t)$의 algebraic closure 위에서 확인할 수 있는 성질이므로 $\mathcal{C}_t$에 대해서도 성립한다. 

둘째 결과의 cohomology에 대한 주장은 [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="e59nc" }이다. $\pi_\ast\mathcal{L}^{\otimes r}$이 base change와 교환되고 $\mathcal{L}_t^{\otimes r}$이 globally generated이므로 $\pi^\ast\pi_\ast\mathcal{L}^{\otimes r}\rightarrow\mathcal{L}^{\otimes r}$은 각 fiber에서 전사이고, Nakayama 보조정리에 의하여 전사이다. 셋째 결과의 morphism은 각 fiber에서 $\mathcal{L}_t^{\otimes r}$의 complete linear system이 정의하는 closed embedding이므로 [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="3ujpt" }에 의하여 closed embedding이다. 

첫째 결과를 보이자. $\mathcal{C}_{\bar{t}}$가 stable이라 하자. $H^1(\mathcal{C}_t,\mathcal{L}_t^{\otimes3})=0$이므로 [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="bhqyv" }에 의하여 $T$를 $t$의 neighborhood로 줄이면 $\pi_\ast\mathcal{L}^{\otimes3}$은 vector bundle이고 base change와 교환된다. $\pi^\ast\pi_\ast\mathcal{L}^{\otimes3}\rightarrow\mathcal{L}^{\otimes3}$의 cokernel의 support는 $\mathcal{C}_t$와 만나지 않는 closed subset이고 $\pi$가 proper이므로, $T$를 다시 줄이면 이 morphism은 전사이고 $T$-morphism $\varphi:\mathcal{C}\rightarrow\mathbb{P}\bigl((\pi_\ast\mathcal{L}^{\otimes3})^\vee\bigr)$을 정의한다. $\varphi$의 fiber의 local dimension이 $1$ 이상인 점들은 $\mathcal{C}$의 closed subset을 이루고 $\mathcal{C}_t$와 만나지 않으므로, $T$를 다시 줄이면 $\varphi$는 quasi-finite이고 proper이므로 finite이다. 그럼 모든 $t'\in T$에 대하여 $\mathcal{L}_{t'}^{\otimes3}$은 finite morphism에 의한 $\mathcal{O}(1)$의 pullback이므로 ample이다. 
:::

## Automorphism

$T$ 위의 stable curve의 두 family 사이의 isomorphism을 모두 모으자. $(\mathcal{C},\sigma_\bullet)$과 $(\mathcal{C}',\sigma'_\bullet)$이 $T$ 위의 stable curve의 family로서 genus와 marked point의 개수가 같다 하고, locally Noetherian $T$-scheme $T'$에 대하여 

$$\operatorname{Isom}_T\bigl((\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)\bigr)(T')=\bigl\{\psi:\mathcal{C}_{T'}\rightarrow\mathcal{C}'_{T'}\text{ a $T'$-isomorphism}\mid\psi\circ\sigma_i=\sigma'_i\text{ for all $i$}\bigr\}$$

로 정의한다. $\mathcal{C}$와 $\mathcal{C}'$은 [명제 6](#prop6){: data-lid="54f1x" }에 의하여 $T$에서 local하게 projective이므로, $n=0$이면 이는 [§Hilbert scheme, ⁋정리 16](/ko/math/moduli_of_curves/hilbert_schemes#thm16){: data-lid="5r87o" }의 Isom scheme이다. Stable curve의 경우에는 projective linear group을 이용하여 이를 직접 구성할 수 있고, affine이라는 추가적인 성질을 얻는다. 

::: 명제 7
$\operatorname{Isom}_T\bigl((\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)\bigr)$은 $T$ 위에서 affine이고 finite type인 scheme으로 represent된다. 
:::
::: 증명
$T$에서 local한 주장이므로 $T=\Spec A$라 하자. $\mathcal{L}=\omega_\pi(\Sigma)$, $\mathcal{L}'=\omega_{\pi'}(\Sigma')$이라 하고, [명제 6](#prop6){: data-lid="9j2qh" }에 의하여 같은 rank $N+1$의 vector bundle인 $\mathcal{E}=\pi_\ast\mathcal{L}^{\otimes3}$과 $\mathcal{E}'=\pi'_\ast\mathcal{L}'^{\otimes3}$이 모두 free라 해도 된다. 이들에 의하여 $\mathcal{C}\subseteq\mathbb{P}(\mathcal{E}^\vee)$, $\mathcal{C}'\subseteq\mathbb{P}(\mathcal{E}'^\vee)$으로 본다. $\mathbb{P}(\mathcal{E}^\vee)_{T'}$에서 $\mathbb{P}(\mathcal{E}'^\vee)_{T'}$으로 가는 $T'$-isomorphism들의 functor는 $\PGL_{N+1}\times T$와 isomorphic한 scheme $P$로 represent되고, $P$는 $T$ 위에서 affine이고 finite type이다. $\operatorname{Isom}_T$가 $P$의 closed subscheme임을 보인다. 

$\psi\in\operatorname{Isom}_T(T')$이라 하자. Relative dualizing sheaf는 isomorphism과 호환되고 $\psi^\ast\Sigma'=\Sigma$이므로 canonical isomorphism $\psi^\ast\mathcal{L}'\cong\mathcal{L}$이 있고, 이는 $\mathcal{E}'_{T'}\cong\mathcal{E}_{T'}$을 유도한다. 이로부터 얻는 $\alpha_\psi\in P(T')$은 $\alpha_\psi\vert_{\mathcal{C}_{T'}}=\psi$를 만족하고, 특히 

$$\alpha(\mathcal{C}_{T'})=\mathcal{C}'_{T'},\qquad\alpha\circ\sigma_i=\sigma'_i\quad(1\leq i\leq n)\tag{1}$$

를 만족한다. 거꾸로 $\alpha\in P(T')$이 식 (1)을 만족하면 $\psi=\alpha\vert_{\mathcal{C}_{T'}}$은 $\operatorname{Isom}_T(T')$에 속한다. 이 때 $\alpha=\alpha_\psi$임을 보이자. $\beta=\alpha_\psi^{-1}\circ\alpha$는 $\mathcal{C}_{T'}$ 위에서 identity인 $\mathbb{P}(\mathcal{E}^\vee)_{T'}$의 automorphism이다. $T'$에서 local하게 $\beta$를 $\mathcal{E}_{T'}^\vee$의 automorphism $B$로 lift하고, $\mathcal{C}_{T'}$의 open subset 위에서 embedding을 $\mathcal{E}^\vee$의 어디에서도 $0$이 아닌 section $\widetilde{x}$로 lift하면 $B\widetilde{x}=c\widetilde{x}$인 unit $c$가 존재한다. $\widetilde{x}$에 unit을 곱해도 $c$는 바뀌지 않으므로 이들은 $\mathcal{C}_{T'}$ 전체의 함수로 붙고, [§Cohomology와 base change, ⁋명제 11](/ko/math/moduli_of_curves/cohomology_and_base_change#prop11){: data-lid="irxhu" }에 의하여 $c\in\mathcal{O}_{T'}(T')$이다. 그럼 $B-c$의 dual은 $\mathcal{E}_{T'}$의 endomorphism으로서, 그 image에 속하는 section들은 $\mathcal{C}_{T'}$ 위의 $\mathcal{L}^{\otimes3}$의 section으로서 $0$이다. $\mathcal{E}_{T'}$은 $\mathcal{L}^{\otimes3}$의 pushforward이므로 $B=c$이고 $\beta=\id$이다. 

따라서 식 (1)이 $P$ 위의 closed condition임을 보이면 된다. $\mathbb{P}(\mathcal{E}'^\vee)$은 $T$ 위에서 separated이므로 $\alpha\circ\sigma_i=\sigma'_i$는 closed condition이다. 충분히 큰 $m$에 대하여 $\mathcal{C}'$의 ideal sheaf를 $m$번 twist한 것은 유한 개의 global section $f_j$로 생성된다. $P$에서 local하게 universal한 $\alpha$를 linear isomorphism으로 lift하여 $f_j$를 당기면 $\mathcal{C}_P$ 위의 $\mathcal{L}^{\otimes3m}$의 section $\alpha^\ast f_j$를 얻고, $\alpha(\mathcal{C})\subseteq\mathcal{C}'$은 $\alpha^\ast f_j$들이 모두 $0$이라는 것과 같다. $\pi_\ast\mathcal{L}^{\otimes3m}$은 vector bundle이고 base change와 교환되므로 이는 이 vector bundle의 유한 개의 section이 $0$이라는 조건이고, 따라서 closed condition이다. 마지막으로 $\alpha(\mathcal{C}_{T'})\subseteq\mathcal{C}'_{T'}$이면 각 fiber에서 $\alpha$는 Hilbert polynomial이 같은 두 곡선 사이의 closed embedding이므로 isomorphism이고, [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="b83qm" }에 의하여 $\alpha:\mathcal{C}_{T'}\rightarrow\mathcal{C}'_{T'}$은 isomorphism이다. 
:::

이제 $T=\Spec\mathbb{K}$인 경우에 이 scheme의 tangent space를 계산하면 automorphism group의 유한성을 얻는다. $\Aut(C,p_1,\ldots,p_n)$은 각 $p_i$를 고정하는 $C$의 automorphism들의 group이다. 

::: 정리 8
Prestable curve $(C,p_1,\ldots,p_n)$에 대하여 다음이 동치이다. 

1. $(C,p_1,\ldots,p_n)$은 stable이다. 
2. $H^0\bigl(C,\mathcal{T}_C(-\Sigma)\bigr)=0$이다. 즉 $\Hom(\Omega_C(\Sigma),\mathcal{O}_C)=0$이다. 
3. $\Aut(C,p_1,\ldots,p_n)$은 유한하다. 
:::
::: 증명
$D$를 $\widetilde{C}$ 위의 node의 preimage들의 합, $\widetilde{\Sigma}$를 marked point의 preimage들의 합이라 하면 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 4](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop4){: data-lid="0pgtm" }에 의하여

$$H^0\bigl(C,\mathcal{T}_C(-\Sigma)\bigr)=\bigoplus_vH^0\bigl(\widetilde{C}_v,\mathcal{T}_{\widetilde{C}}(-D-\widetilde{\Sigma})\vert_{\widetilde{C}_v}\bigr)$$

이고 우변의 line bundle의 degree는 $-\ell_v$이다. $\ell_v>0$이면 해당하는 항은 $0$이다. $\ell_v\leq0$이면 $g_v=0$이고 $n_v\leq2$이거나 $g_v=1$이고 $n_v=0$이며, line bundle은 각각 $\mathcal{O}_{\mathbb{P}^1}(2-n_v)$와 $\mathcal{O}_{\widetilde{C}_v}$이므로 $0$이 아닌 section을 갖는다. 따라서 [따름정리 5](#cor5){: data-lid="2y09k" }에 의하여 첫째 조건과 둘째 조건은 동치이다. 

$(C,p_1,\ldots,p_n)$이 stable이 아니라 하고 $\ell_v\leq0$인 $v$를 택하자. $g_v=1$이면 $C$는 genus $1$의 smooth curve이고 $n=0$이므로, 한 점을 원점으로 하는 타원곡선으로서의 translation들은 $\Aut(C)$의 무한한 subgroup을 이룬다. $g_v=0$이면 $\widetilde{C}_v\cong\mathbb{P}^1$의 special point들이 $0$과 $\infty$ 가운데 있다고 할 수 있다. $\lambda\in\mathbb{K}^\times$에 대하여 $\widetilde{C}_v$에서 $\lambda$를 곱하고 다른 component에서 identity인 $\widetilde{C}$의 automorphism은 모든 special point를 고정한다. $\mathcal{O}_C$는 $\nu_\ast\mathcal{O}_{\widetilde{C}}$의 원소 가운데 각 node의 두 preimage에서 같은 값을 갖는 것들이므로 이는 $C$의 automorphism을 유도하고, 따라서 $\Aut(C,p_1,\ldots,p_n)$은 무한하다. 

이제 $(C,p_1,\ldots,p_n)$이 stable이라 하고 $G=\operatorname{Isom}_\mathbb{K}\bigl((C,p_\bullet),(C,p_\bullet)\bigr)$이라 하자. [명제 7](#prop7){: data-lid="eiqp2" }에 의하여 $G$는 $\mathbb{K}$ 위의 finite type scheme이고 $G(\mathbb{K})=\Aut(C,p_1,\ldots,p_n)$이다. $\psi\in G(\mathbb{K})$에서의 tangent space는 $\psi$로 restrict되는 $G(\mathbb{K}[\epsilon])$의 원소들의 집합이고, $\psi^{-1}$을 합성하면 이는 $C\times\Spec\mathbb{K}[\epsilon]$의 automorphism 가운데 $\epsilon=0$에서 identity이고 $p_i$들을 보존하는 것들의 집합과 같다. 이러한 automorphism은 $f\mapsto f+\epsilon\delta(f)$의 꼴이고, 이것이 ring homomorphism이라는 것은 $\delta$가 $\mathcal{O}_C$의 $\mathbb{K}$-derivation이라는 것, $p_i$를 보존한다는 것은 $\delta(\mathfrak{m}_{p_i})\subseteq\mathfrak{m}_{p_i}$라는 것과 같다. $p_i$는 smooth point이므로 이러한 $\delta$들의 공간은 $H^0\bigl(C,\mathcal{T}_C(-\Sigma)\bigr)$이고, 이는 $0$이다. 따라서 $G$의 모든 $\mathbb{K}$-point에서 tangent space가 $0$이므로 각 local ring은 $\mathbb{K}$이다. 즉 $G$는 $\Spec\mathbb{K}$들의 disjoint union이고 finite type이므로 유한집합이다. 
:::

$H^0\bigl(C,\mathcal{T}_C(-\Sigma)\bigr)$는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정리 5](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#thm5){: data-lid="jy1g6" }의 $T^0(C,p_\bullet)$이다. 그러므로 stable curve에서는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋따름정리 6](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#cor6){: data-lid="0zcr8" }으로부터 $\dim T^1(C,p_\bullet)=3g-3+n$이다. 표수 $p$에서는 group scheme이 reduced가 아닐 수 있으므로, 위의 증명에서 $\Aut(C,p_1,\ldots,p_n)$이 유한집합이라는 것보다 tangent space가 $0$이라는 것이 더 강한 결과이다. 이를 family에 대하여 적으면 다음과 같다. 

::: 따름정리 9
[명제 7](#prop7){: data-lid="8rz94" }의 $\operatorname{Isom}_T\bigl((\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)\bigr)$은 $T$ 위에서 unramified이다. 특히 모든 fiber는 유한집합이다. 
:::
::: 증명
$I=\operatorname{Isom}_T\bigl((\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)\bigr)$이라 하자. $\Omega_{I/T}$는 coherent이므로 $T$의 각 geometric point $\bar{t}$에 대하여 $\Omega_{I_{\bar{t}}}=0$임을 보이면 충분하다. $I_{\bar{t}}$가 비어 있지 않으면 closed point $\psi$를 택하여 합성하는 것으로 $I_{\bar{t}}$는 $\mathcal{C}_{\bar{t}}$의 automorphism group scheme과 isomorphic하고, 이는 [정리 8](#thm8){: data-lid="nkajo" }의 증명에 의하여 $\Spec\kappa(\bar{t})$의 유한 개의 disjoint union이다. 
:::

## Dual graph

Stable curve의 component들과 그들이 만나는 방식은 유한한 조합적 자료로 기록된다. 

::: 정의 10
Prestable curve $(C,p_1,\ldots,p_n)$의 *dual graph* $\Gamma$는 다음과 같은 graph이다. 

1. Vertex의 집합 $V(\Gamma)$는 $C$의 irreducible component들의 집합이고, 각 vertex $v$는 그 normalization의 genus $g_v$를 갖는다. 
2. Edge의 집합 $E(\Gamma)$는 $C$의 node들의 집합이고, node $p$에 해당하는 edge는 $p$의 두 preimage가 속하는 component들을 잇는다. 
3. 각 marked point $p_i$에 대하여, 이를 포함하는 component에 $i$로 표시된 *leg*가 하나 붙는다. 
:::

두 preimage가 같은 component에 속하면 edge는 loop이다. Edge를 둘로 자른 것을 *half-edge*라 하면 이는 node의 preimage와 대응하므로, $v$에 붙은 half-edge와 leg의 개수가 $n_v$이다. 다음 그림의 왼쪽은 genus $1$인 $C_1$과, node를 하나 갖고 normalization이 $\mathbb{P}^1$인 $C_2$가 두 점에서 만나는 곡선이고 오른쪽은 그 dual graph이다. $C_2$의 normalization은 special point를 다섯 개 갖는다. 

{% diagram Math/Moduli_of_Curves/Stable_Curves-1.svg width="31.51em" alt="genus 1인 component와 스스로와 만나는 rational component로 이루어진 pointed curve와 그 dual graph" %}

$C$가 connected이므로 $\Gamma$는 connected이고, first Betti number는 $b_1(\Gamma)=\#E(\Gamma)-\#V(\Gamma)+1$이다. 따라서 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 2](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop2){: data-lid="kgqd1" }의 공식은 

$$g=\sum_{v\in V(\Gamma)}g_v+b_1(\Gamma)\tag{2}$$

가 된다. 위 그림의 곡선은 $g=1+0+2=3$이다. 일반적으로 각 vertex에 정수 $g_v\geq0$이 주어지고 $n$개의 leg를 갖는 connected finite graph $\Gamma$의 genus를 식 (2)로 정의하고, 모든 vertex가 $2g_v-2+n_v>0$을 만족하면 이를 *stable graph*라 하자. [따름정리 5](#cor5){: data-lid="d5dza" }에 의하여 prestable curve가 stable인 것은 그 dual graph가 stable인 것과 동치이다. 

::: 명제 11
$g,n\geq0$이라 하자. 

1. $n$개의 leg를 갖는 genus $g$의 stable graph $\Gamma$에 대하여 
    
    $$\sum_{v\in V(\Gamma)}(2g_v-2+n_v)=2g-2+n,\qquad\sum_{v\in V(\Gamma)}(3g_v-3+n_v)=3g-3+n-\#E(\Gamma)$$
    
    이다. 특히 $2g-2+n>0$이고, $\#V(\Gamma)\leq2g-2+n$이며 $\#E(\Gamma)\leq3g-3+n$이다. $\#E(\Gamma)=3g-3+n$인 것은 모든 vertex가 $g_v=0$, $n_v=3$을 만족하는 것과 동치이다. 
2. $n$개의 leg를 갖는 genus $g$의 stable graph는 isomorphism을 제외하고 유한 개이고, 각각은 어떤 stable curve의 dual graph이다. 
3. $2g-2+n>0$이면 $\#E(\Gamma)=3g-3+n$인 stable graph $\Gamma$가 존재한다. 
:::
::: 증명
$\sum_vn_v=2\#E(\Gamma)+n$이고 식 (2)에 의하여 $\sum_vg_v=g-1+\#V(\Gamma)-\#E(\Gamma)$이다. 이를 대입하면 첫째 결과의 두 등식을 얻는다. 첫 등식의 각 항은 $1$ 이상이므로 $2g-2+n\geq\#V(\Gamma)\geq1$이다. $2g_v-2+n_v>0$이면 $g_v=0$일 때 $n_v\geq3$, $g_v=1$일 때 $n_v\geq1$이므로 $3g_v-3+n_v\geq0$이고, 등호는 $g_v=0$, $n_v=3$일 때에만 성립한다. 이로부터 $\#E(\Gamma)$에 대한 주장을 얻는다. 

Vertex와 edge의 개수가 제한되어 있고 $\sum_vg_v\leq g$이므로 stable graph는 유한 개이다. Stable graph $\Gamma$가 주어지면 각 $v$마다 genus $g_v$의 smooth curve와 그 위의 서로 다른 점 $n_v$개를 택하고, 각 edge를 이루는 두 half-edge에 해당하는 점들을 node로 붙이면 dual graph가 $\Gamma$인 prestable curve를 얻는다. 이는 stable이다. 

셋째 결과를 보이기 위해 모든 vertex가 $g_v=0$, $n_v=3$인 graph를 구성하자. $(g,n)=(0,3)$이면 vertex 하나와 leg 셋이고, $(1,1)$이면 vertex 하나에 loop 하나와 leg 하나가 붙은 것이다. $(g,n)$에 대한 graph가 있으면 leg나 edge 하나의 중간에 vertex를 놓고 그 vertex에 새로운 leg를 붙여 $(g,n+1)$에 대한 것을 얻으므로, $g=0$인 경우와 $g=1$인 경우를 모두 얻는다. $g\geq2$일 때 $(g-1,1)$에 대한 graph의 leg 끝에 loop를 하나 가진 vertex를 놓으면, leg가 edge로 바뀌고 그 vertex의 $n_v$는 $3$이므로 $(g,0)$에 대한 graph를 얻는다. 다시 leg를 더하면 모든 $n$에 대하여 얻는다. 
:::

첫째 결과의 두 번째 등식은 [정리 8](#thm8){: data-lid="xee0r" }로부터도 얻어진다. Stable curve $C$에서 $H^0\bigl(C,\mathcal{T}_C(-\Sigma)\bigr)=0$이고 $\widetilde{C}_v$ 위의 degree가 $-\ell_v$이므로 $h^1\bigl(C,\mathcal{T}_C(-\Sigma)\bigr)=\sum_v(\ell_v+g_v-1)=\sum_v(3g_v-3+n_v)$이다. [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정리 5](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#thm5){: data-lid="miswc" }에서 이는 $T^1(C,p_\bullet)$ 가운데 모든 node를 유지하는 방향들의 차원이고, 나머지 $\#E(\Gamma)$개의 차원이 node들을 smooth하게 만드는 방향이다. 따라서 $\#E(\Gamma)=3g-3+n$인 stable curve는 node를 모두 유지하면서는 deform되지 않는다. 

$\Gamma$의 automorphism을 $g_v$를 보존하고 각 leg를 고정하는, vertex들과 half-edge들의 permutation으로서 두 half-edge가 같은 edge를 이룬다는 관계와 half-edge가 vertex에 붙어 있다는 관계를 보존하는 것으로 정의하자. $C$의 automorphism은 component들과 node의 preimage들을 permute하므로 exact sequence 

$$1\rightarrow\prod_{v\in V(\Gamma)}\Aut(\widetilde{C}_v,\text{special points})\rightarrow\Aut(C,p_1,\ldots,p_n)\rightarrow\Aut(\Gamma)\tag{3}$$

가 성립한다. 여기에서 왼쪽 항은 special point를 하나씩 고정하는 automorphism들의 group이다. 모든 vertex가 $g_v=0$, $n_v=3$을 만족하는 경우에는 $\mathbb{P}^1$의 서로 다른 세 점을 서로 다른 세 점으로 보내는 automorphism이 유일하게 존재하므로 $\Aut(C,p_1,\ldots,p_n)\cong\Aut(\Gamma)$이다. 

::: 예시 12
$g=2$이고 $n=0$인 stable graph는 다음의 일곱 개이다. 원 안의 수는 $g_v$이고, arrow는 edge 하나를 contract하는 것을 나타낸다. 서로 다른 두 vertex를 잇는 edge를 contract하면 genus가 더해지고, loop를 contract하면 vertex의 genus가 $1$ 늘어난다. 

{% diagram Math/Moduli_of_Curves/Stable_Curves-2.svg width="38.19em" alt="genus 2인 stable curve의 dual graph 일곱 개와 edge 하나의 contraction" %}

실제로 [명제 11](#prop11){: data-lid="8yxn7" }에 의하여 $\sum_v\ell_v=2$이므로 vertex는 $\ell_v=2$인 것 하나이거나 $\ell_v=1$인 것 둘이다. 앞의 경우 $(g_v,n_v)$는 $(2,0)$, $(1,2)$, $(0,4)$이고 half-edge들은 모두 loop를 이루어 $\Gamma_1,\Gamma_2,\Gamma_4$를 얻는다. 뒤의 경우 각 vertex는 $(1,1)$이거나 $(0,3)$이다. 둘 다 $(1,1)$이면 $\Gamma_3$이고, 하나만 $(1,1)$이면 $\Gamma_5$이며, 둘 다 $(0,3)$이면 두 vertex를 잇는 edge의 개수가 $3$이거나 $1$이어서 $\Gamma_6$과 $\Gamma_7$을 얻는다. 

$\Gamma_6$과 $\Gamma_7$은 $3g-3=3$개의 edge를 가지므로 이들을 dual graph로 갖는 stable curve는 각각 하나뿐이다. 전자는 두 $\mathbb{P}^1$이 세 점에서 만나는 곡선이고, $\Aut(\Gamma_6)$은 세 edge의 permutation과 두 vertex의 교환으로 이루어지므로 $S_3\times\mathbb{Z}/2$이다. 후자에서는 각 loop의 두 half-edge를 바꾸는 것과 두 vertex를 바꾸는 것이 $\Aut(\Gamma_7)$을 생성하고, 이는 $(\mathbb{Z}/2)^2\rtimes\mathbb{Z}/2$이다. 따라서 두 곡선의 automorphism group의 order는 표수와 무관하게 각각 $12$와 $8$이다. 
:::

---

**참고문헌**

**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.
