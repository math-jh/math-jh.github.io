---
title: "Hodge bundle과 tautological class"
description: "Stable curve의 family의 holomorphic differential들이 이루는 Hodge bundle과 그 Chern class, cotangent line bundle의 Chern class, universal curve를 따른 pushforward로 정의되는 kappa class를 도입하고, 점을 잊는 morphism과 clutching morphism을 따른 pullback과 pushforward 공식을 증명한다."
excerpt: "Lambda, psi, kappa class와 그 pullback, pushforward 공식"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/hodge_bundle
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 25

published: false
---

$\overline{\mathcal{M}}_{g,n}$은 smooth proper Deligne–Mumford stack이므로 그 위에서 class들을 곱하고 적분할 수 있다. Universal curve에는 $\overline{\mathcal{M}}_{g,n}$의 정의만으로 주어지는 line bundle과 section들이 있고, 이들로부터 만든 class는 곡선의 family가 주어질 때마다 그 family의 불변량이 된다. 이번 글에서는 이러한 class 세 종류를 정의한다. 곡선 위의 differential들이 이루는 vector bundle의 Chern class $\lambda_i$, marked point에서의 cotangent line의 Chern class $\psi_i$, 그리고 relative dualizing sheaf의 거듭제곱을 pushforward하여 얻는 $\kappa_a$이다. 우리의 목표는 이들이 점을 잊는 morphism과 clutching morphism을 따라 어떻게 변하는지를 계산하는 것이다. 

모든 $\overline{\mathcal{M}}_{g,n}$에서 $2g-2+n>0$을 가정한다. $\pi:\overline{\mathcal{C}}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$을 universal curve, $\sigma_1,\ldots,\sigma_n$을 그 section들이라 하고 $\Sigma=\sum_i\sigma_i$라 하자. [§Universal curve와 stabilization, ⁋정리 6](/ko/math/moduli_of_curves/universal_curves#thm6){: data-lid="6nwtk" }에 의하여 $\overline{\mathcal{C}}_{g,n}\cong\overline{\mathcal{M}}_{g,n+1}$이고, 이 때 $\pi$는 forgetful morphism $\pi_{n+1}$이다. 두 표기를 모두 사용한다. 

## Stack의 Chow ring

$\overline{\mathcal{M}}_{g,n}$ 위의 class는 [\[스택\] §Deligne–Mumford 스택 위의 적분, §§스택의 저우 군](/ko/math/stacks/integration_on_deligne_mumford_stacks#스택의-저우-군){: data-lid="m42tv" }에서 정의한 rational Chow group의 원소이다. 해당 글은 $\mathbb{C}$ 위의 smooth proper connected stack만을 다루지만 cycle, rational equivalence와 [\[스택\] §Deligne–Mumford 스택 위의 적분, ⁋정의 1](/ko/math/stacks/integration_on_deligne_mumford_stacks#def1){: data-lid="4izcj" }의 pushforward의 정의는 임의의 algebraically closed field $\mathbb{K}$ 위의 finite type Deligne–Mumford stack에서 그대로 의미를 갖는다. Pure dimensional stack $\mathcal{X}$에 대하여 codimension으로 grading을 주어 $A^j(\mathcal{X})_\mathbb{Q}=A_{\dim\mathcal{X}-j}(\mathcal{X})_\mathbb{Q}$로 적는다. 

Vistoli는 [\[교차이론\]](/ko/math/intersection_theory)에서 scheme에 대하여 얻은 구조를 rational coefficient를 갖는 Deligne–Mumford stack으로 옮겼다. 우리는 임의의 표수에서 성립하는 다음의 사실들을 증명 없이 사용한다. Flat pullback과 proper pushforward가 정의되고 이들은 fiber product에서 교환된다. Vector bundle의 Chern class가 정의되어 pullback과 교환되고 projection formula를 만족한다. Localization sequence가 exact이고, vector bundle의 total space로의 pullback은 isomorphism이다. $\mathcal{X}$가 smooth이면 $A^\ast(\mathcal{X})_\mathbb{Q}$는 ring이고, smooth stack 사이의 임의의 morphism을 따른 pullback은 ring homomorphism이다. 또 smooth stack 사이의 flat proper morphism $f:\mathcal{X}\rightarrow\mathcal{Y}$와 smooth stack $\mathcal{Y}'$으로부터의 morphism $u:\mathcal{Y}'\rightarrow\mathcal{Y}$가 주어지고 $f':\mathcal{X}'\rightarrow\mathcal{Y}'$이 $f$의 base change이면, $\mathcal{X}$ 위의 vector bundle들의 Chern class의 polynomial $\alpha$에 대하여 $u^\ast f_\ast\alpha$는 $\alpha$를 $\mathcal{X}'$으로 pullback하여 $[\mathcal{X}']$에 작용시킨 것의 $f'_\ast$이다. 여기서 $\mathcal{X}'$은 smooth가 아니어도 된다. Smooth proper stack 위의 $\int$는 [\[스택\] §Deligne–Mumford 스택 위의 적분, ⁋정의 4](/ko/math/stacks/integration_on_deligne_mumford_stacks#def4){: data-lid="v4p04" }의 적분, 즉 $0$차원 cycle의 degree이다. 

이 글의 class들 사이의 등식은 모두 $A^\ast$에서의 등식이고, 별도의 언급이 없으면 임의의 표수에서 성립한다. Smooth divisor $D$의 class도 $D$로 적는다. 

## Hodge bundle

[§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="qt8mq" }에 의하여, genus $g$의 nodal curve의 family $\pi:\mathcal{C}\rightarrow T$에 대하여 $\pi_\ast\omega_\pi$는 rank $g$의 vector bundle이고 base change와 교환된다. 따라서 다음은 stack 위의 vector bundle을 정의한다. 

::: 정의 1
$\overline{\mathcal{M}}_{g,n}$ 위의 rank $g$ vector bundle

$$\mathbb{E}=\pi_\ast\omega_\pi$$

을 *Hodge bundle*이라 부른다. 그 Chern class를 $\lambda_i=c_i(\mathbb{E})\in A^i(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$로, 특히 $\lambda_1$을 $\lambda$로 적는다. Genus를 밝혀야 할 때에는 $\mathbb{E}$를 $\mathbb{E}_g$로 적는다. 
:::

$[C]$에서 $\mathbb{E}$의 fiber는 $H^0(C,\omega_C)$이다. $\mathbb{K}=\mathbb{C}$이고 $C$가 smooth일 때 이는 holomorphic $1$-form들의 공간이고, 그 basis를 homology class 위에서 적분한 것이 [§Period map과 Torelli 정리](/ko/math/moduli_of_curves/torelli_theorem){: data-lid="075nm" }의 period matrix이다. 또 [§Picard scheme과 Jacobian의 family, ⁋명제 8](/ko/math/moduli_of_curves/picard_schemes#prop8){: data-lid="61r21" }에 의하여 $\mathbb{E}$는 smooth curve의 family의 relative Jacobian의 cotangent bundle을 zero section으로 pullback한 것이다. $g=0$이면 $\mathbb{E}=0$이고 $\lambda_i=0$ ($i\geq1$)이다. 

::: 명제 2
임의의 표수에서 다음이 성립한다. 

1. $\pi_{n+1}^\ast\mathbb{E}\cong\mathbb{E}$이다. 
2. $\xi:\overline{\mathcal{M}}_{g_1,S_1\cup\{\bullet\}}\times\overline{\mathcal{M}}_{g_2,S_2\cup\{\star\}}\rightarrow\overline{\mathcal{M}}_{g,n}$을 clutching morphism이라 하면 $\xi^\ast\mathbb{E}_g\cong\pr_1^\ast\mathbb{E}_{g_1}\oplus\pr_2^\ast\mathbb{E}_{g_2}$이다. 
3. $\xi:\overline{\mathcal{M}}_{g-1,\{1,\ldots,n\}\cup\{\bullet,\star\}}\rightarrow\overline{\mathcal{M}}_{g,n}$을 clutching morphism이라 하면 exact sequence 

    $$0\rightarrow\mathbb{E}_{g-1}\rightarrow\xi^\ast\mathbb{E}_g\overset{\operatorname{Res}_{\sigma_\bullet}}{\rightarrow}\mathcal{O}\rightarrow0$$

    이 존재한다. 
:::
::: 증명
1. $\pi:\mathcal{C}\rightarrow\overline{\mathcal{M}}_{g,n+1}$을 universal curve, $c:\mathcal{C}\rightarrow\overline{\mathcal{C}}$를 $n+1$번째 점을 잊는 contraction, $\overline{\pi}:\overline{\mathcal{C}}\rightarrow\overline{\mathcal{M}}_{g,n+1}$을 contract한 family라 하자. [§Universal curve와 stabilization, ⁋명제 4](/ko/math/moduli_of_curves/universal_curves#prop4){: data-lid="gp7nr" }에 의하여 $c_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_{\overline{\mathcal{C}}}$이고 $R^1c_\ast\mathcal{O}_\mathcal{C}=0$이므로 $R^1\pi_\ast\mathcal{O}_\mathcal{C}\cong R^1\overline{\pi}_\ast\mathcal{O}_{\overline{\mathcal{C}}}$이다. [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="qxvku" }에 의하여 이들의 dual은 각각 $\mathbb{E}$와 $\pi_{n+1}^\ast\mathbb{E}$이다. 
2. Source를 $T$로 적고, $\pi:\mathcal{C}\rightarrow T$를 붙이기 전의 family, $\pi':\mathcal{C}'\rightarrow T$를 $\sigma_\bullet$과 $\sigma_\star$를 붙인 family, $\nu:\mathcal{C}\rightarrow\mathcal{C}'$을 붙이는 morphism이라 하자. 이는 3에서도 같다. [§Universal curve와 stabilization, ⁋명제 9](/ko/math/moduli_of_curves/universal_curves#prop9){: data-lid="8wujr" }의 isomorphism $\nu^\ast\omega_{\pi'}\cong\omega_\pi(\sigma_\bullet+\sigma_\star)$은 morphism 
    
    $$\nu^\ast:\pi'_\ast\omega_{\pi'}\rightarrow\pi_\ast\bigl(\omega_\pi(\sigma_\bullet+\sigma_\star)\bigr)\tag{1}$$
    
    을 준다. 각 geometric fiber에서 이는 [§Nodal curve와 dualizing sheaf, ⁋정리 6](/ko/math/moduli_of_curves/nodal_curves#thm6){: data-lid="15hyn" }의 inclusion이 유도하는 것이므로 단사이다. $\mathcal{C}$는 $T$ 위의 두 family $\mathcal{C}_1,\mathcal{C}_2$의 disjoint union이고, [§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="2yy0g" }을 section 하나에 적용하면 residue theorem에 의하여 $\pi_\ast\bigl(\omega_\pi(\sigma_\bullet)\vert_{\mathcal{C}_1}\bigr)$은 $\mathcal{C}_1$의 Hodge bundle과 같다. $\mathcal{C}_2$에 대해서도 같으므로 식 (1)의 우변은 $\pr_1^\ast\mathbb{E}_{g_1}\oplus\pr_2^\ast\mathbb{E}_{g_2}$이고 그 rank는 $g_1+g_2=g$이다. 식 (1)의 양변은 base change와 교환되는 rank $g$의 vector bundle이고 각 점의 fiber에서 단사이므로 식 (1)은 isomorphism이다. 
3. $\mathcal{C}$의 fiber는 connected이고 genus가 $g-1$이다. [§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="fywzj" }을 두 section $\sigma_\bullet,\sigma_\star$에 적용하면 식 (1)의 우변은 rank $(g-1)+2-1=g$의 vector bundle이므로, 2에서와 같이 식 (1)은 isomorphism이다. 같은 명제의 exact sequence에서 $(\operatorname{Res}_{\sigma_\bullet},\operatorname{Res}_{\sigma_\star})$의 image는 합이 $0$인 원소들이고, 첫째 성분을 택하는 것은 이 image와 $\mathcal{O}$ 사이의 isomorphism이다. 
:::

$\bullet$과 $\star$를 바꾸면 셋째 결과의 $\operatorname{Res}_{\sigma_\bullet}$은 부호가 바뀐다. 따라서 $\operatorname{char}\mathbb{K}\neq2$이면 trivial quotient는 $\Delta_0$의 normalization 위에서가 아니라 두 branch의 순서를 고른 double cover 위에서 얻어진다. 

::: 따름정리 3
$\Gamma$를 $n$개의 leg를 갖는 genus $g$의 stable graph라 하면 

$$\xi_\Gamma^\ast c(\mathbb{E}_g)=\prod_{v\in V(\Gamma)}\pr_v^\ast c(\mathbb{E}_{g_v})$$

이다. 특히 $i>g-b_1(\Gamma)$이면 $\xi_\Gamma^\ast\lambda_i=0$이고, $\Delta_0$의 clutching morphism $\xi$에 대하여 $\xi^\ast\lambda_g=0$이다. 
:::
::: 증명
$\xi_\Gamma$는 edge를 하나씩 붙이는 clutching morphism들의 합성이므로 [명제 2](#prop2){: data-lid="g0vox" }의 둘째와 셋째 결과를 반복하고 $c(\mathcal{O})=1$을 쓰면 첫째 식을 얻는다. $\sum_vg_v=g-b_1(\Gamma)$이므로 우변에는 degree가 $g-b_1(\Gamma)$보다 큰 항이 없다. 
:::

::: 예시 4
$\overline{\mathcal{M}}_{1,1}$에서 $\mathbb{E}$는 line bundle이다. [§타원곡선의 moduli stack, §§Weierstrass equation](/ko/math/moduli_of_curves/elliptic_curves#weierstrass-equation){: data-lid="0l3l2" }에서 보았듯이 genus $1$의 stable curve $(C,p)$는 irreducible이고 $\omega_C$는 zero를 갖지 않는 section으로 생성되므로, $\pi^\ast\mathbb{E}\rightarrow\omega_\pi$는 isomorphism이고 이를 $\sigma_1$로 pullback하면 $\mathbb{E}\cong\sigma_1^\ast\omega_\pi=L_1$이다. 이 논증은 표수에 대한 가정을 사용하지 않는다. 따라서 $\overline{\mathcal{M}}_{1,1}$에서 

$$\lambda=c_1(L_1)$$

을 얻는다. [명제 2](#prop2){: data-lid="bnlux" }에 의하여 $\overline{\mathcal{M}}_{1,n}$의 $\lambda$는 이 class의 pullback이다. $\dim\overline{\mathcal{M}}_{1,1}=1$이므로 모든 $\overline{\mathcal{M}}_{1,n}$에서 $\lambda^2=0$이다. 
:::

## Cotangent line의 Chern class

::: 정의 5
$1\leq i\leq n$에 대하여 $L_i=\sigma_i^\ast\omega_\pi$를 $i$번째 marked point에서의 cotangent line bundle이라 하고 

$$\psi_i=c_1(L_i)\in A^1(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$$

로 정의한다. 
:::

[§Ribbon graph와 cell 분해, ⁋명제 11](/ko/math/moduli_of_curves/ribbon_graphs#prop11){: data-lid="2pqua" } 다음에 살펴본 circle bundle은 $p_i$에서의 tangent line bundle $L_i^\vee$의 circle bundle이므로 그 Euler class는 $-\psi_i$의 image이다. 해당 글에서 $L_i$로 적은 것은 boundary의 둘레이고 이 글의 line bundle과는 다르다. 

$\pi_{n+1}$은 곡선의 component를 contract할 수 있으므로 $\psi_i$는 Hodge bundle과 달리 pullback에 대하여 보존되지 않는다. 그 차이는 $p_i$와 $p_{n+1}$만을 갖는 $\mathbb{P}^1$이 생기는 divisor $D_{i,n+1}=\sigma_i(\overline{\mathcal{M}}_{g,n})$에서 온다. 

::: 명제 6
$\overline{\mathcal{M}}_{g,n+1}$ 위에서 다음이 성립한다. 여기서 $1\leq i,j\leq n$이고 $i\neq j$이다. 

1. $\psi_i=\pi_{n+1}^\ast\psi_i+D_{i,n+1}$이다. 
2. $\psi_iD_{i,n+1}=\psi_{n+1}D_{i,n+1}=0$이고 $D_{i,n+1}D_{j,n+1}=0$이다. 
3. $\sigma_i^\ast D_{i,n+1}=-\psi_i$이다. 
4. $a\geq1$이면 $\psi_i^a=\pi_{n+1}^\ast\psi_i^a+D_{i,n+1}\pi_{n+1}^\ast\psi_i^{a-1}$이다. 

또 $\xi$가 clutching morphism이면 $\xi^\ast\psi_i=\psi_i$이다. 여기서 우변은 $i$번째 marked point가 놓인 factor의 $\psi_i$를 source로 pullback한 것이다. 
:::
::: 증명
첫째 결과는 [§Universal curve와 stabilization, ⁋명제 7](/ko/math/moduli_of_curves/universal_curves#prop7){: data-lid="shp9d" }의 isomorphism $L_i\cong\pi_{n+1}^\ast L_i\otimes\mathcal{O}(D_{i,n+1})$의 $c_1$을 취한 것이다. 같은 명제에 의하여 $L_i$와 $L_{n+1}$의 $D_{i,n+1}$로의 restriction은 trivial이고 $D_{i,n+1}\cap D_{j,n+1}=\emptyset$이므로 둘째 결과를 얻는다. 셋째 결과는 [§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="xmjxv" }의 $\sigma_i^\ast\mathcal{O}(\sigma_i)\cong L_i^\vee$이다. 넷째 결과는 첫째와 둘째 결과로부터 

$$\psi_i^a-\pi_{n+1}^\ast\psi_i^a=(\psi_i-\pi_{n+1}^\ast\psi_i)\sum_{j=0}^{a-1}\psi_i^j\pi_{n+1}^\ast\psi_i^{a-1-j}=D_{i,n+1}\pi_{n+1}^\ast\psi_i^{a-1}$$

을 얻으므로 성립한다. 마지막 주장은 붙이는 morphism $\nu$가 $\sigma_i$의 근방에서 isomorphism이라는 것에서 나온다. 
:::

Genus $0$에서 $\overline{\mathcal{M}}_{0,3}$은 한 점이므로, 첫째 결과를 반복하면 $\psi_i$는 boundary divisor들의 합으로 쓰인다. 이는 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋명제 8](/ko/math/intersection_theory/pointed_rational_curves#prop8){: data-lid="6cad5" }에서 얻은 것이고, [\[그로모프-위튼 이론\] §Descendant 불변량, ⁋따름정리 3](/ko/math/gromov-witten_theory/descendant_invariants#cor3){: data-lid="r228m" }은 genus $0$의 stable map의 moduli에서 넷째 결과에 해당하는 식이다. $g\geq1$이면 $\pi_{n+1}$을 반복하여도 한 점에 이르지 못하므로 $\psi_i$를 boundary만으로 나타내는 이 논증은 적용되지 않는다. 

## Kappa class

Marked point의 선택에 의존하지 않는 class를 얻으려면 universal curve 위의 class를 fiber를 따라 적분하면 된다. $\overline{\mathcal{C}}_{g,n}$ 위에서 

$$K=c_1\bigl(\omega_\pi(\Sigma)\bigr),\qquad\widetilde{K}=c_1(\omega_\pi)$$

라 하자. [§Universal curve와 stabilization, ⁋명제 7](/ko/math/moduli_of_curves/universal_curves#prop7){: data-lid="7q5jk" }에 의하여 $\overline{\mathcal{C}}_{g,n}\cong\overline{\mathcal{M}}_{g,n+1}$ 위에서 $K=\psi_{n+1}$이고, 이로부터 $\widetilde{K}=\psi_{n+1}-\sum_iD_{i,n+1}$이다. $\pi$의 relative dimension이 $1$이므로 $\pi_\ast$는 $A^{a+1}$을 $A^a$로 보낸다. 

::: 정의 7
$a\geq0$에 대하여 

$$\kappa_a=\pi_\ast(K^{a+1})=\pi_{n+1\ast}(\psi_{n+1}^{a+1})\in A^a(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$$

로 정의하고 이를 *kappa class*라 부른다. 또 $\widetilde{\kappa}_a=\pi_\ast(\widetilde{K}^{a+1})$이라 하자. 
:::

$K$와 $\widetilde{K}$의 각 fiber 위에서의 degree로부터 

$$\kappa_0=2g-2+n,\qquad\widetilde{\kappa}_0=2g-2$$

이다. $n=0$이면 $\kappa_a=\widetilde{\kappa}_a$이다. Mumford가 처음 정의한 것은 $n=0$인 경우이고, $n>0$으로의 확장은 두 가지가 모두 쓰인다. $\kappa_a$는 Arbarello와 Cornalba의 정의이다. $\mathbb{K}=\mathbb{C}$이고 $n=0$일 때 $\kappa_a$를 $\mathcal{M}_g$로 제한하여 얻는 cohomology class는 [§모듈라이 공간의 stable cohomology, ⁋정의 4](/ko/math/moduli_of_curves/stable_cohomology#def4){: data-lid="j7fgv" }의 $\kappa_a$와 같다. 이후 kappa class라 하면 항상 $\kappa_a$를 뜻하고, $\widetilde{\kappa}_a$는 $\omega_\pi$가 직접 나타나는 계산에서만 쓴다. 

::: 명제 8
$a\geq0$이면 $\overline{\mathcal{M}}_{g,n}$ 위에서 $\widetilde{\kappa}_a=\kappa_a-\sum_{i=1}^n\psi_i^a$이다. 
:::
::: 증명
$\widetilde{K}=\psi_{n+1}-\sum_iD_{i,n+1}$이고 [명제 6](#prop6){: data-lid="sew2l" }에 의하여 서로 다른 항들의 곱은 $0$이므로 

$$\widetilde{K}^{a+1}=\psi_{n+1}^{a+1}+\sum_{i=1}^n(-D_{i,n+1})^{a+1}$$

이다. $D_{i,n+1}=\sigma_{i\ast}1$이고 $\sigma_i^\ast D_{i,n+1}=-\psi_i$이므로 projection formula에 의하여 $D_{i,n+1}^{a+1}=\sigma_{i\ast}\bigl((-\psi_i)^a\bigr)$이고, 따라서 $(-D_{i,n+1})^{a+1}=-\sigma_{i\ast}(\psi_i^a)$이다. $\pi\circ\sigma_i=\id$이므로 $\pi_\ast$를 취하면 원하는 식을 얻는다. 
:::

두 정의의 차이는 pullback에서 드러난다. 우선 점을 잊는 morphism의 경우를 계산하자. 

::: 명제 9
$a\geq0$이면 $\overline{\mathcal{M}}_{g,n+1}$ 위에서 $\kappa_a=\pi_{n+1}^\ast\kappa_a+\psi_{n+1}^a$이다. 
:::
::: 증명
$n+2$번째 점을 잊는 morphism을 $q:\overline{\mathcal{M}}_{g,n+2}\rightarrow\overline{\mathcal{M}}_{g,n+1}$이라 하고, $\overline{\mathcal{M}}_{g,n}$ 위의 universal curve를 $\pi_{n+2}:\overline{\mathcal{M}}_{g,\{1,\ldots,n,n+2\}}\rightarrow\overline{\mathcal{M}}_{g,n}$으로 적자. $\mathcal{Y}$를 $\pi_{n+1}$과 $\pi_{n+2}$의 fiber product라 하고 $r$과 $s$를 두 projection이라 하면 다음의 가환 diagram이 존재한다. 

{% diagram Math/Moduli_of_Curves/Hodge_Bundle-1.svg width="24.48em" alt="점을 잊는 두 morphism의 fiber product와 contraction" %}

$r$은 $\overline{\mathcal{M}}_{g,n+1}$ 위의 universal curve $q$에서 $n+1$번째 점을 잊어 contract한 family이고, $c$는 [§Universal curve와 stabilization, ⁋명제 4](/ko/math/moduli_of_curves/universal_curves#prop4){: data-lid="xh8pr" }의 contraction이다. $\mathcal{M}_{g,n+1}$ 위에서는 $n+1$번째 점을 잊어도 stable이므로 $c$는 isomorphism이다. $q$와 $r$은 flat이므로 $\mathcal{M}_{g,n+1}$의 preimage는 두 stack에서 모두 dense이고, $c_\ast[\overline{\mathcal{M}}_{g,n+2}]=[\mathcal{Y}]$이다. 

$K=c_1(\omega_{\pi_{n+2}}(\sigma_1+\cdots+\sigma_n))$이라 하자. [§Universal curve와 stabilization, ⁋명제 4](/ko/math/moduli_of_curves/universal_curves#prop4){: data-lid="jev1s" }의 셋째 결과에 의하여 $c^\ast s^\ast K=c_1(\omega_q(\sigma_1+\cdots+\sigma_n))$이고, $q$의 section은 $n+1$개이므로 [§Universal curve와 stabilization, ⁋명제 7](/ko/math/moduli_of_curves/universal_curves#prop7){: data-lid="q5cwo" }에 의하여 이는 $\psi_{n+2}-D_{n+1,n+2}$와 같다. $\pi_{n+1}$이 flat이므로 pushforward와 pullback을 교환하고 projection formula를 쓰면 

$$\pi_{n+1}^\ast\kappa_a=r_\ast s^\ast(K^{a+1})=r_\ast c_\ast\bigl((c^\ast s^\ast K)^{a+1}\bigr)=q_\ast\bigl((\psi_{n+2}-D_{n+1,n+2})^{a+1}\bigr)$$

이다. [명제 8](#prop8){: data-lid="0wqhu" }의 증명과 같은 계산에 의하여 우변은 $q_\ast(\psi_{n+2}^{a+1})-\psi_{n+1}^a=\kappa_a-\psi_{n+1}^a$이다. 
:::

$a=0$이면 이는 $2g-2+(n+1)=(2g-2+n)+1$이다. [명제 6](#prop6){: data-lid="ekqt1" }, [명제 8](#prop8){: data-lid="hesti" }과 [명제 9](#prop9){: data-lid="v4xfm" }를 합치면 $\widetilde{\kappa}_a=\pi_{n+1}^\ast\widetilde{\kappa}_a-\sum_{i=1}^nD_{i,n+1}\pi_{n+1}^\ast\psi_i^{a-1}$ ($a\geq1$)이다. 

::: 명제 10
$\xi$를 clutching morphism이라 하고 $a\geq0$이라 하자. 

1. Source가 $\overline{\mathcal{M}}_{g_1,S_1\cup\{\bullet\}}\times\overline{\mathcal{M}}_{g_2,S_2\cup\{\star\}}$이면 $\xi^\ast\kappa_a=\pr_1^\ast\kappa_a+\pr_2^\ast\kappa_a$이다. 
2. Source가 $\overline{\mathcal{M}}_{g-1,\{1,\ldots,n\}\cup\{\bullet,\star\}}$이면 $\xi^\ast\kappa_a=\kappa_a$이다. 
:::
::: 증명
$T$, $\pi$, $\pi'$, $\nu$를 [명제 2](#prop2){: data-lid="mh8ou" }의 증명에서와 같이 두고 $\Sigma'$을 $\mathcal{C}'$의 marked point들의 합이라 하자. $\overline{\mathcal{C}}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$은 smooth stack 사이의 flat proper morphism이므로 base change에 의하여 $\xi^\ast\kappa_a=\pi'_\ast\bigl(c_1(\omega_{\pi'}(\Sigma'))^{a+1}\bigr)$이다. $\nu$는 finite이고 dense open substack 위에서 isomorphism이므로 $\nu_\ast[\mathcal{C}]=[\mathcal{C}']$이고, $\nu^\ast\omega_{\pi'}(\Sigma')\cong\omega_\pi(\Sigma'+\sigma_\bullet+\sigma_\star)$이다. 따라서 projection formula에 의하여 

$$\xi^\ast\kappa_a=\pi_\ast\bigl(c_1(\omega_\pi(\Sigma'+\sigma_\bullet+\sigma_\star))^{a+1}\bigr)$$

이다. $\omega_\pi(\Sigma'+\sigma_\bullet+\sigma_\star)$는 $\mathcal{C}$의 모든 marked point를 더한 것이므로 우변은 source의 각 factor의 $\kappa_a$를 더한 것이다. 
:::

[명제 8](#prop8){: data-lid="2wokp" }에 의하여 $\widetilde{\kappa}_a$의 경우에는 $\psi_\bullet^a+\psi_\star^a$가 더 나타나 $\xi^\ast\widetilde{\kappa}_a=\widetilde{\kappa}_a+\psi_\bullet^a+\psi_\star^a$이다. $\kappa_a$를 택하면 곡선을 어떻게 나누더라도 class가 component들의 기여의 합이 된다. Boundary divisor의 pullback $\xi^\ast\delta$는 [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="zm5ly" } 다음에 계산하였다. 

## 점을 잊는 pushforward

마지막으로 $\psi$ class들의 곱의 pushforward를 계산하자. $\overline{\mathcal{M}}_{g,n+1}$ 위의 적분은 이 공식으로 $\overline{\mathcal{M}}_{g,n}$ 위의 적분이 된다. 

::: 명제 11
$a_1,\ldots,a_n,b\geq0$이라 하자. $\overline{\mathcal{M}}_{g,n}$ 위에서 다음이 성립한다. 

1. $\pi_{n+1\ast}\bigl(\psi_1^{a_1}\cdots\psi_n^{a_n}\psi_{n+1}^{b+1}\bigr)=\psi_1^{a_1}\cdots\psi_n^{a_n}\kappa_b$이다. 특히 $b=0$이면 이는 $(2g-2+n)\psi_1^{a_1}\cdots\psi_n^{a_n}$이다. 
2. $\pi_{n+1\ast}\bigl(\psi_1^{a_1}\cdots\psi_n^{a_n}\bigr)=\sum_{j:a_j\geq1}\psi_j^{a_j-1}\prod_{i\neq j}\psi_i^{a_i}$이다. 
:::
::: 증명
[명제 6](#prop6){: data-lid="8iulf" }에 의하여 $\psi_{n+1}D_{i,n+1}=0$이므로 $\psi_i^{a_i}\psi_{n+1}^{b+1}=(\pi_{n+1}^\ast\psi_i^{a_i})\psi_{n+1}^{b+1}$이고, 첫째 결과는 projection formula에서 나온다. $D_{i,n+1}D_{j,n+1}=0$ ($i\neq j$)이므로 [명제 6](#prop6){: data-lid="gyfol" }의 넷째 식들을 곱하면 

$$\prod_{i=1}^n\psi_i^{a_i}=\pi_{n+1}^\ast\Bigl(\prod_{i=1}^n\psi_i^{a_i}\Bigr)+\sum_{j:a_j\geq1}D_{j,n+1}\pi_{n+1}^\ast\Bigl(\psi_j^{a_j-1}\prod_{i\neq j}\psi_i^{a_i}\Bigr)$$

이다. 차원에 의하여 $\pi_{n+1\ast}1=0$이고 $\pi_{n+1\ast}D_{j,n+1}=1$이므로 둘째 결과를 얻는다. 
:::

첫째 결과에서 $b=0$인 경우와 둘째 결과를 적분한 것을 각각 *dilaton equation*과 *string equation*이라 부른다. 첫째 결과를 반복하면 $\kappa$ class들의 곱을 $\psi$ class들의 곱의 pushforward로 나타낼 수 있다. $\sigma\in S_m$과 $a_1,\ldots,a_m\geq0$에 대하여, $\sigma$를 disjoint cycle들로 분해하여 

$$\kappa_\sigma=\prod_{\gamma}\kappa_{a(\gamma)},\qquad a(\gamma)=\sum_{j\in\gamma}a_j$$

라 하자. 여기서 곱은 길이가 $1$인 것을 포함한 $\sigma$의 모든 cycle $\gamma$에 대한 것이다. 

::: 따름정리 12
$p:\overline{\mathcal{M}}_{g,n+m}\rightarrow\overline{\mathcal{M}}_{g,n}$을 마지막 $m$개의 점을 잊는 morphism이라 하면 

$$p_\ast\bigl(\psi_{n+1}^{a_1+1}\cdots\psi_{n+m}^{a_m+1}\bigr)=\sum_{\sigma\in S_m}\kappa_\sigma$$

이다. 특히 $m=2$이면 우변은 $\kappa_{a_1}\kappa_{a_2}+\kappa_{a_1+a_2}$이다. 
:::
::: 증명
$0\leq r\leq m$에 대하여 $p_r:\overline{\mathcal{M}}_{g,n+r}\rightarrow\overline{\mathcal{M}}_{g,n}$을 forgetful morphism이라 하고 $\Psi_r=\prod_{j=1}^r\psi_{n+j}^{a_j+1}$이라 하자. 우선 임의의 $a\geq0$에 대하여 

$$\Psi_r\kappa_a=\Psi_r\Bigl(p_r^\ast\kappa_a+\sum_{j=1}^r\psi_{n+j}^a\Bigr)\tag{2}$$

임을 $r$에 대한 귀납법으로 보이자. $r=0$이면 자명하다. $\pi=\pi_{n+r}$이라 하면 [명제 6](#prop6){: data-lid="gt1y4" }에 의하여 $\psi_{n+r}$을 곱한 뒤에는 $j<r$인 $\psi_{n+j}$를 $\pi^\ast\psi_{n+j}$로 바꾸어도 되므로 $\Psi_r=(\pi^\ast\Psi_{r-1})\psi_{n+r}^{a_r+1}$이다. [명제 9](#prop9){: data-lid="45p7r" }에 의하여 

$$\Psi_r\kappa_a=\pi^\ast(\Psi_{r-1}\kappa_a)\psi_{n+r}^{a_r+1}+\Psi_r\psi_{n+r}^a$$

이고, 첫째 항에 귀납적 가정을 적용한 뒤 $\pi^\ast\psi_{n+j}^a$를 다시 $\psi_{n+j}^a$로 바꾸면 식 (2)를 얻는다. 

이제 $m$에 대한 귀납법으로 주장을 보이자. $F(a_1,\ldots,a_m)$을 주장의 좌변이라 하자. $m=0$이면 양변은 $1$이다. [명제 11](#prop11){: data-lid="x9uzg" }에 의하여 $\pi_{n+m\ast}\Psi_m=\Psi_{m-1}\kappa_{a_m}$이므로, 식 (2)와 projection formula에 의하여 

$$F(a_1,\ldots,a_m)=\kappa_{a_m}F(a_1,\ldots,a_{m-1})+\sum_{j=1}^{m-1}F(a_1,\ldots,a_j+a_m,\ldots,a_{m-1})$$

이다. $S_m$의 원소는 $m$을 고정하거나, $S_{m-1}$의 원소의 cycle에서 어떤 $j<m$의 바로 뒤에 $m$을 넣은 것이고 이 표현은 유일하다. 두 경우의 $\kappa_\sigma$의 합은 귀납적 가정에 의하여 각각 우변의 첫째 항과 둘째 항이다. 
:::

::: 예시 13
$\overline{M}_{0,5}$는 $2$차원이다. [따름정리 12](#cor12){: data-lid="xqgu6" }를 $a_1=a_2=1$에 적용하고 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋정리 9](/ko/math/intersection_theory/pointed_rational_curves#thm9){: data-lid="pgqcp" }를 쓰면 

$$\int_{\overline{M}_{0,5}}(\kappa_1^2+\kappa_2)=\int_{\overline{M}_{0,7}}\psi_6^2\psi_7^2=\frac{4!}{2!2!}=6,\qquad\int_{\overline{M}_{0,5}}\kappa_2=\int_{\overline{M}_{0,6}}\psi_6^3=1$$

이므로 $\int_{\overline{M}_{0,5}}\kappa_1^2=5$이다. 

$\overline{\mathcal{M}}_{1,1}$에서는 [예시 4](#ex4){: data-lid="ee2h2" }에 의하여 $\widetilde{K}=\pi^\ast\lambda$이므로 $\widetilde{\kappa}_1=\pi_\ast\pi^\ast(\lambda^2)=0$이고, [명제 8](#prop8){: data-lid="npq69" }에 의하여 $\kappa_1=\psi_1=\lambda$이다. 이 class의 degree는 다음 글에서 계산한다. 
:::

$\lambda_i$는 $\pi_\ast\omega_\pi$의 Chern class이고 $\widetilde{\kappa}_a$는 $\omega_\pi$의 Chern class의 pushforward이다. Vector bundle의 pushforward의 Chern class를 Chern class의 pushforward로 계산하는 것은 Grothendieck–Riemann–Roch 정리이므로, 이를 $\pi$에 적용하면 두 종류의 class 사이의 관계를 얻는다. 다음 글에서 이를 계산한다. 

---

**참고문헌**

**[Mum]** D. Mumford, *Towards an enumerative geometry of the moduli space of curves*, Arithmetic and Geometry, Vol. II, Birkhäuser, 1983.  
**[AC]** E. Arbarello, M. Cornalba, *Combinatorial and algebro-geometric cohomology classes on the moduli spaces of curves*, Journal of Algebraic Geometry, 1996.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.  
**[Vis]** A. Vistoli, *Intersection theory on algebraic stacks and on their moduli spaces*, Inventiones Mathematicae, 1989.
