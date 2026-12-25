---
title: "Universal curve와 stabilization"
description: "Stable curve의 marked point 하나를 잊고 stable이 아니게 된 component를 contract하는 것이 family에서 base change와 교환됨을 보이고, 그 역과정인 stabilization을 fractional ideal의 blowup으로 구성한다. 이로부터 marked point가 하나 많은 moduli stack이 universal curve와 같다는 Knudsen의 정리를 증명하고, clutching morphism을 정의한다."
excerpt: "점을 잊는 morphism과 stabilization, Knudsen의 정리와 clutching morphism"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/universal_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 11

published: false
---

[§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="7hijg" }의 stack $\overline{\mathcal{M}}_{g,n}$들은 서로 독립적이지 않다. Smooth curve의 경우, 이미 있는 $n$개의 점과 다른 점 하나를 더 고르는 것은 universal curve에서 $n$개의 section을 제외한 부분의 점을 고르는 것이다. 새로운 점이 기존의 marked point나 node로 다가가면 그 극한은 곡선에 $\mathbb{P}^1$을 하나 더한 stable curve이고, 이번 글에서는 이 대응이 family에서도 성립하여 $\overline{\mathcal{M}}_{g,n+1}$이 $\overline{\mathcal{M}}_{g,n}$ 위의 universal curve가 됨을 증명한다. 또 두 marked point를 붙여 node를 만드는 morphism을 정의한다. 

$T$는 $\mathbb{K}$ 위의 locally Noetherian scheme이고, 모든 결과는 임의의 표수에서 성립한다. $n+1$개의 marked point를 갖는 family $(\pi:\mathcal{C}\rightarrow T,\sigma_1,\ldots,\sigma_{n+1})$을 다룰 때에는 처음 $n$개만을 모아 

$$\Sigma=\sum_{i=1}^n\sigma_i(T),\qquad\mathcal{L}=\omega_\pi(\Sigma)$$

로 적는다. $\overline{\mathcal{M}}_{0,3}$과 $\overline{\mathcal{M}}_{1,1}$의 곡선에서 marked point 하나를 잊으면 $2g-2+n=0$이 되어 stable curve를 얻을 방법이 없으므로, $(g,n)=(0,2)$와 $(1,0)$은 항상 제외한다. 즉 $2g-2+n>0$을 가정한다. 

## Family 사이의 morphism을 따른 pushforward

우선 곡선의 family 사이의 morphism에 대한 두 사실을 준비한다. 

::: 보조정리 1
$\mathcal{C}$와 $\mathcal{C}'$이 $T$ 위에서 proper이고 $c:\mathcal{C}\rightarrow\mathcal{C}'$이 fiber의 차원이 $1$ 이하인 $T$-morphism이라 하자. $\mathcal{F}$가 $T$ 위에서 flat인 $\mathcal{C}$ 위의 coherent sheaf이고 모든 $t\in T$에 대하여 $R^1c_{t\ast}\mathcal{F}_t=0$이면, $R^1c_\ast\mathcal{F}=0$이고 $c_\ast\mathcal{F}$는 $T$ 위에서 flat이며 임의의 base change $T'\rightarrow T$와 교환된다. 
:::
::: 증명
$T=\Spec A$라 하고 $\mathcal{C}'$의 affine open subset $\Spec B$를 택하여 $\mathcal{C}_B=c^{-1}(\Spec B)$라 하자. $A$-module $M$에 대하여 $F^i(M)=H^i(\mathcal{C}_B,\mathcal{F}\otimes_AM)$이라 하면, $\mathcal{F}$가 $A$ 위에서 flat이므로 $F^i$들은 long exact sequence를 이루고, fiber의 차원에 대한 가정에 의하여 $i\geq2$이면 $F^i=0$이다. 따라서 $F^1$은 right exact이고 direct sum과 교환되므로 $F^1(M)=F^1(A)\otimes_AM$이다. $F^1(A)$는 finitely generated $B$-module이고, 가정에 의하여 $F^1(A)\otimes_A\kappa(t)=0$이 모든 $t$에 대하여 성립하므로 $F^1(A)$의 모든 closed point에서의 fiber가 $0$이다. Nakayama 보조정리에 의하여 $F^1(A)=0$이고, 따라서 모든 $M$에 대하여 $F^1(M)=0$이다. 그럼 $F^0$은 exact이고 direct sum과 교환되므로 $F^0(M)=F^0(A)\otimes_AM$이며 $F^0(A)$는 flat $A$-module이다. $M=A'$으로 두면 base change에 대한 주장을 얻는다. 
:::

::: 보조정리 2
$\pi:\mathcal{C}\rightarrow T$와 $\pi':\mathcal{C}'\rightarrow T$가 flat proper이고 geometric fiber들이 nodal curve이며, $\pi'$이 $T$에서 local하게 projective라 하자. $c$와 $\mathcal{F}$가 [보조정리 1](#lem1){: data-lid="w7pu8" }의 가정을 만족하면 canonical isomorphism

$$c_\ast\sHom(\mathcal{F},\omega_\pi)\cong\sHom(c_\ast\mathcal{F},\omega_{\pi'})$$

이 존재한다. 이는 base change와 호환된다. 즉 임의의 $T'\rightarrow T$에 대하여, 양변의 pullback에서 $T'$ 위의 family에 대한 양변으로 가는 자연스러운 morphism들과 함께 commutative square를 이룬다. 
:::
::: 증명
$T$의 affine open subset $T_1$과 $\pi'^{-1}(T_1)$ 위의 coherent sheaf $\mathcal{G}$에 대하여 자연스러운 morphism

$$R^1\pi'_\ast(\mathcal{G}\otimes c_\ast\mathcal{F})\rightarrow R^1\pi'_\ast\bigl(c_\ast(c^\ast\mathcal{G}\otimes\mathcal{F})\bigr)\rightarrow R^1\pi_\ast(c^\ast\mathcal{G}\otimes\mathcal{F})\tag{1}$$

이 있다. $\mathcal{G}$가 vector bundle이면 projection formula에 의하여 첫째 morphism은 isomorphism이고 $R^1c_\ast(c^\ast\mathcal{G}\otimes\mathcal{F})=\mathcal{G}\otimes R^1c_\ast\mathcal{F}=0$이므로 둘째 morphism도 isomorphism이다. $\pi$와 $\pi'$의 fiber는 $1$차원이므로 식 (1)의 양 끝은 $\mathcal{G}$에 대하여 right exact이다. $\pi'$이 projective인 $T_1$ 위에서 모든 $\mathcal{G}$는 vector bundle 사이의 morphism의 cokernel이므로 식 (1)의 합성은 항상 isomorphism이다. [§Nodal curve와 dualizing sheaf, ⁋정의 1](/ko/math/moduli_of_curves/nodal_curves#def1){: data-lid="o1eay" }을 두 번 적용하면 

$$\Hom\bigl(\mathcal{G},c_\ast\sHom(\mathcal{F},\omega_\pi)\bigr)=\Hom(c^\ast\mathcal{G}\otimes\mathcal{F},\omega_\pi)\cong\Hom\bigl(R^1\pi'_\ast(\mathcal{G}\otimes c_\ast\mathcal{F}),\mathcal{O}_{T_1}\bigr)\cong\Hom\bigl(\mathcal{G},\sHom(c_\ast\mathcal{F},\omega_{\pi'})\bigr)$$

를 얻는다. 이는 $\mathcal{G}$에 대하여 functorial이고 $T_1$을 줄이는 것과 호환되므로 원하는 isomorphism을 준다. 

자연스러운 morphism $R^1\pi'_\ast(c_\ast\omega_\pi)\rightarrow R^1\pi_\ast\omega_\pi$와 $\operatorname{tr}_\pi$의 합성에 [§Nodal curve와 dualizing sheaf, ⁋정의 1](/ko/math/moduli_of_curves/nodal_curves#def1){: data-lid="18m87" }에 의하여 대응하는 morphism을 $\operatorname{tr}_c:c_\ast\omega_\pi\rightarrow\omega_{\pi'}$이라 하자. $\mathcal{G}=c_\ast\sHom(\mathcal{F},\omega_\pi)$와 그 identity에 위의 대응을 적용하면, 얻은 isomorphism은 $\phi:\mathcal{F}\rightarrow\omega_\pi$를 합성 

$$c_\ast\mathcal{F}\overset{c_\ast\phi}{\rightarrow}c_\ast\omega_\pi\overset{\operatorname{tr}_c}{\rightarrow}\omega_{\pi'}$$

으로 보내는 것임을 안다. [§Nodal curve와 dualizing sheaf, ⁋정리 3](/ko/math/moduli_of_curves/nodal_curves#thm3){: data-lid="bqa1n" }에 의하여 $\operatorname{tr}_\pi$와 $\operatorname{tr}_{\pi'}$은 base change와 호환되고, fiber가 $1$차원이므로 $R^1\pi'_\ast$는 base change와 교환된다. 따라서 $\operatorname{tr}_c$는 base change와 호환되고, [보조정리 1](#lem1){: data-lid="fielp" }에 의하여 $c_\ast\mathcal{F}$는 base change와 교환되므로 $\phi\mapsto\operatorname{tr}_c\circ c_\ast\phi$도 base change와 호환된다. 
:::

## Contraction

$(C,p_1,\ldots,p_{n+1})$을 $\mathbb{K}$ 위의 genus $g$의 stable curve라 하고 $p_{n+1}$을 잊자. 남은 곡선이 stable이 아닐 수 있는 방법은 제한되어 있다. 

::: 보조정리 3
$2g-2+n>0$이라 하고 $L=\omega_C(p_1+\cdots+p_n)$이라 하자. $(C,p_1,\ldots,p_n)$이 stable이 아니면 $L$의 degree가 $0$ 이하인 component $E$가 유일하게 존재한다. $E$는 $p_{n+1}$을 포함하는 smooth rational curve이고, $\deg L\vert_E=0$이며, $E$의 나머지 special point는 다음 가운데 하나이다. 

1. $C$의 나머지 부분과 만나는 점 하나와 $i\leq n$인 marked point $p_i$ 하나. 
2. $C$의 나머지 부분과 만나는 점 둘. 

이 때 다음을 만족하는 stable curve $(\overline{C},\overline{p}_1,\ldots,\overline{p}_n)$과 morphism $c:C\rightarrow\overline{C}$가 존재한다. $\overline{C}$의 genus는 $g$이고, $c(p_i)=\overline{p}_i$이며, $c$는 $E$를 한 점 $q$로 보내고 $C\setminus E\cong\overline{C}\setminus\{q\}$이다. $q$는 첫째 경우 $\overline{p}_i$이고 둘째 경우 $\overline{C}$의 node이다. 또 $\overline{L}=\omega_{\overline{C}}(\overline{p}_1+\cdots+\overline{p}_n)$이라 하면 

$$c_\ast\mathcal{O}_C=\mathcal{O}_{\overline{C}},\qquad c_\ast\mathcal{O}_C(-p_1-\cdots-p_n)=\mathcal{O}_{\overline{C}}(-\overline{p}_1-\cdots-\overline{p}_n),\qquad L\cong c^\ast\overline{L}$$

이고, $R^1c_\ast\mathcal{O}_C=R^1c_\ast\mathcal{O}_C(-p_1-\cdots-p_n)=0$이다. 
:::
::: 증명
$L$의 component $v$ 위의 degree는 $v$가 $p_{n+1}$을 포함하면 $\ell_v-1$이고 그렇지 않으면 $\ell_v$이다. $\ell_v\geq1$이므로 degree가 $0$ 이하인 component는 $p_{n+1}$을 포함하고 $\ell_v=1$인 것뿐이며, 그 degree는 $0$이고 $(g_v,n_v)$는 $(1,1)$이거나 $(0,3)$이다. $(1,1)$이면 유일한 special point가 $p_{n+1}$이므로 $C$는 genus $1$의 smooth curve이고 $n=0$이 되어 가정에 어긋난다. $(0,3)$이면 나머지 special point가 둘이다. 둘 다 marked point이면 $(g,n)=(0,2)$이고, 둘이 같은 node의 두 preimage이면 $C$는 irreducible이고 $(g,n)=(1,0)$이므로 모두 제외된다. 남는 것은 주장의 두 경우이고, $E$는 스스로와 만나지 않으므로 $\mathbb{P}^1$과 isomorphic하다. 

$Y$를 $E$ 이외의 component들의 합집합이라 하자. 첫째 경우 $\overline{C}=Y$, $q=E\cap Y$라 하고, 둘째 경우 $\overline{C}$를 $Y$에서 $E\cap Y$의 두 점 $y_1,y_2$를 node $q$로 붙인 것이라 하자. $c$를 $Y$에서는 자연스러운 morphism, $E$에서는 $q$로 가는 constant morphism으로 정의한다. $q$의 근방에서 $c_\ast\mathcal{O}_C$의 section은 $E$에서 constant이고 $Y$와 만나는 점에서 그 값이 일치하는 $Y$ 위의 함수이므로 $c_\ast\mathcal{O}_C=\mathcal{O}_{\overline{C}}$이다. 첫째 경우 $p_i$에서 $0$이 되는 함수는 $E$에서 $0$이므로 $c_\ast\mathcal{O}_C(-p_1-\cdots-p_n)$에 대한 등식도 얻는다. $\mathcal{O}_C\rightarrow\mathcal{O}_E$의 kernel은 $\mathcal{O}_Y(-E\cap Y)$이고 $c\vert_Y$는 finite이므로 $R^1c_\ast\mathcal{O}_C$는 $H^1(E,\mathcal{O}_E)=0$과 isomorphic하다. 같은 방법으로 $R^1c_\ast\mathcal{O}_C(-p_1-\cdots-p_n)$은 첫째 경우 $H^1(\mathbb{P}^1,\mathcal{O}(-1))$, 둘째 경우 $H^1(\mathbb{P}^1,\mathcal{O})$과 isomorphic하므로 $0$이다. 이로부터 $h^1(\mathcal{O}_{\overline{C}})=h^1(\mathcal{O}_C)=g$이다. 

[§Nodal curve와 dualizing sheaf, ⁋정리 6](/ko/math/moduli_of_curves/nodal_curves#thm6){: data-lid="t12he" }에 의하여 $L$과 $\overline{L}$의 section을 normalization 위의 rational differential로 적자. $\overline{L}$의 $q$에서의 generator는 첫째 경우 $Y$의 좌표 $u$에 대하여 $\dd{u}/u$이고, 둘째 경우 두 branch의 좌표 $u,v$에 대하여 $(\dd{u}/u,-\dd{v}/v)$이다. $E\cong\mathbb{P}^1$의 좌표 $z$를, $E\cap Y$와 $p_i$가 각각 $0,\infty$이거나 $y_1,y_2$가 각각 $0,\infty$에 해당하도록 택하자. $E$에서 $-\dd{z}/z$를 택하면 그 residue는 $0$에서 $-1$이고 $\infty$에서 $1$이므로, 이는 $Y$ 위의 위 differential과 함께 $E$의 근방에서 $L$의 section을 정의하고 이 section은 $L$을 생성한다. 따라서 $\overline{L}$의 section $\eta$에 $Y$에서 $\eta$이고 $E$에서 $-\operatorname{Res}(\eta)\dd{z}/z$인 $L$의 section을 대응시키면 isomorphism $c^\ast\overline{L}\cong L$을 얻는다. 여기서 $\operatorname{Res}(\eta)$는 $z=0$에 해당하는 $Y$의 점에서의 residue이다. $\overline{L}$의 각 component 위의 degree는 그에 대응하는 $C$의 component 위의 $L$의 degree이므로 양수이고, $\overline{p}_1,\ldots,\overline{p}_n$은 $\overline{C}$의 서로 다른 smooth point이므로 $(\overline{C},\overline{p}_\bullet)$은 stable이다. 
:::

$(C,p_1,\ldots,p_n)$이 이미 stable이면 $\overline{C}=C$, $c=\id$로 둔다. 보조정리의 $(\overline{C},\overline{p}_\bullet)$과 $c$를 $(C,p_\bullet)$의 *contraction*이라 부른다. $L^{\otimes r}\cong c^\ast\overline{L}^{\otimes r}$이고 $R^1c_\ast\mathcal{O}_C=0$이므로 projection formula에 의하여 

$$H^i(C,L^{\otimes r})\cong H^i(\overline{C},\overline{L}^{\otimes r})\tag{2}$$

이다. 따라서 [§Stable curve, ⁋정리 4](/ko/math/moduli_of_curves/stable_curves#thm4){: data-lid="i8iv6" }의 결과 가운데 vanishing과 global generation은 $L$에 대해서도 성립하고, 이를 이용하면 contraction을 family에서 한꺼번에 구성할 수 있다. 

::: 명제 4
$2g-2+n>0$이라 하고 $(\pi:\mathcal{C}\rightarrow T,\sigma_1,\ldots,\sigma_{n+1})$을 genus $g$의 stable curve의 family라 하자. 

1. Genus $g$의 stable curve의 family $(\overline{\pi}:\overline{\mathcal{C}}\rightarrow T,\overline{\sigma}_1,\ldots,\overline{\sigma}_n)$과 $T$-morphism $c:\mathcal{C}\rightarrow\overline{\mathcal{C}}$로서, $c\circ\sigma_i=\overline{\sigma}_i$ ($i\leq n$)이고 모든 geometric fiber에서 contraction인 것이 존재한다. 이는 유일한 isomorphism을 제외하고 유일하며 임의의 base change와 교환된다. 
2. $c_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_{\overline{\mathcal{C}}}$이고 $R^1c_\ast\mathcal{O}_\mathcal{C}=0$이며, 이는 임의의 base change 뒤에도 성립한다. 
3. Canonical isomorphism $\omega_\pi(\sigma_1+\cdots+\sigma_n)\cong c^\ast\bigl(\omega_{\overline{\pi}}(\overline{\sigma}_1+\cdots+\overline{\sigma}_n)\bigr)$이 존재하고, 이는 임의의 base change와 호환된다. 
:::
::: 증명
식 (2)와 [§Stable curve, ⁋정리 4](/ko/math/moduli_of_curves/stable_curves#thm4){: data-lid="5hmzz" }에 의하여 $r\geq2$이면 $\mathcal{L}^{\otimes r}$은 각 fiber에서 $H^1$이 $0$이고 globally generated이다. 따라서 [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="72z1m" }에 의하여 $\pi_\ast\mathcal{L}^{\otimes r}$은 vector bundle이고 base change와 교환되며, $\pi^\ast\pi_\ast\mathcal{L}^{\otimes3}\rightarrow\mathcal{L}^{\otimes3}$은 전사이다. 이제 

$$\overline{\mathcal{C}}=\Proj_T\Bigl(\bigoplus_{k\geq0}\pi_\ast\mathcal{L}^{\otimes3k}\Bigr)$$

라 하자. $\varphi:\mathcal{C}\rightarrow\mathbb{P}=\mathbb{P}\bigl((\pi_\ast\mathcal{L}^{\otimes3})^\vee\bigr)$를 $\mathcal{L}^{\otimes3}$이 정의하는 morphism이라 하면 $\pi_\ast\mathcal{L}^{\otimes3k}$는 coherent sheaf $\varphi_\ast\mathcal{O}_\mathcal{C}$를 $\mathcal{O}_\mathbb{P}(k)$로 twist한 것의 pushforward이다. 따라서 위의 graded algebra는 $T$에서 local하게 $\Sym(\pi_\ast\mathcal{L}^{\otimes3})$ 위의 finitely generated module이고, $\overline{\mathcal{C}}\rightarrow T$는 projective이다. 각 degree의 성분이 vector bundle이고 base change와 교환되므로 $\overline{\mathcal{C}}$는 $T$ 위에서 flat이고 base change와 교환된다. 식 (2)와 $\overline{L}^{\otimes3}$의 ampleness에 의하여 그 geometric fiber는 $\Proj\bigoplus_kH^0(\overline{C},\overline{L}^{\otimes3k})=\overline{C}$이고, $\pi^\ast\pi_\ast\mathcal{L}^{\otimes3}\rightarrow\mathcal{L}^{\otimes3}$이 전사라는 것으로부터 정의되는 $c:\mathcal{C}\rightarrow\overline{\mathcal{C}}$는 각 geometric fiber에서 contraction이다. $\overline{\sigma}_i=c\circ\sigma_i$라 하면 [보조정리 3](#lem3){: data-lid="3ie6k" }에 의하여 $(\overline{\mathcal{C}},\overline{\sigma}_\bullet)$은 stable curve의 family이다. 

[보조정리 3](#lem3){: data-lid="v3x8x" }과 [보조정리 1](#lem1){: data-lid="mfqg9" }에 의하여 $R^1c_\ast\mathcal{O}_\mathcal{C}=0$이고 $c_\ast\mathcal{O}_\mathcal{C}$는 $T$ 위에서 flat이며 base change와 교환된다. $\mathcal{O}_{\overline{\mathcal{C}}}\rightarrow c_\ast\mathcal{O}_\mathcal{C}$는 $T$ 위에서 flat인 coherent sheaf 사이의 morphism이고 각 fiber에서 isomorphism이다. 이러한 morphism은 Nakayama 보조정리에 의하여 전사이고, target이 flat이므로 그 kernel도 base change와 교환되어 다시 Nakayama 보조정리에 의하여 $0$이다. 따라서 둘째 결과가 성립한다. 같은 방법으로 $c_\ast\mathcal{O}_\mathcal{C}(-\Sigma)\rightarrow\mathcal{O}_{\overline{\mathcal{C}}}$의 image는 $\overline{\Sigma}=\sum_i\overline{\sigma}_i(T)$ 위에서 $0$이므로 $c_\ast\mathcal{O}_\mathcal{C}(-\Sigma)\rightarrow\mathcal{O}_{\overline{\mathcal{C}}}(-\overline{\Sigma})$를 얻고, 이는 각 fiber에서 isomorphism이므로 isomorphism이다. 

[보조정리 2](#lem2){: data-lid="05gje" }를 $\mathcal{F}=\mathcal{O}_\mathcal{C}(-\Sigma)$에 적용하면 $c_\ast\mathcal{L}\cong\omega_{\overline{\pi}}(\overline{\Sigma})$이다. $\mathcal{L}_t\cong c_t^\ast\overline{L}_t$이므로 $R^1c_{t\ast}\mathcal{L}_t=0$이고, [보조정리 1](#lem1){: data-lid="coatl" }에 의하여 $c_\ast\mathcal{L}$은 base change와 교환된다. 따라서 $c^\ast c_\ast\mathcal{L}\rightarrow\mathcal{L}$은 각 geometric fiber에서 $c_t^\ast c_{t\ast}c_t^\ast\overline{L}_t\rightarrow c_t^\ast\overline{L}_t$이고, $c_{t\ast}\mathcal{O}=\mathcal{O}$이므로 이는 isomorphism이다. 즉 $c^\ast c_\ast\mathcal{L}\rightarrow\mathcal{L}$은 line bundle 사이의 전사이므로 isomorphism이고, 셋째 결과의 isomorphism을 얻는다. [보조정리 2](#lem2){: data-lid="hp1p3" }의 isomorphism과 $c^\ast c_\ast\mathcal{L}\rightarrow\mathcal{L}$이 모두 base change와 호환되므로 이 isomorphism도 그러하다. 

마지막으로 $c':\mathcal{C}\rightarrow\mathcal{C}'$이 첫째 결과의 조건을 만족하는 또 다른 morphism이라 하자. 위의 두 문단은 각 geometric fiber에서 contraction이라는 것만을 사용하므로 $\mathcal{L}\cong c'^\ast\mathcal{L}'$이고 $c'_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_{\mathcal{C}'}$이다. 여기서 $\mathcal{L}'=\omega_{\pi'}(\sigma'_1+\cdots+\sigma'_n)$이다. 따라서 $\pi'_\ast\mathcal{L}'^{\otimes3k}\cong\pi_\ast\mathcal{L}^{\otimes3k}$이고, $\mathcal{L}'^{\otimes3}$이 relatively ample이므로 $\mathcal{C}'\cong\overline{\mathcal{C}}$이다. 이 isomorphism은 $c$, $c'$과 호환된다. $c$는 전사이고 $c_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_{\overline{\mathcal{C}}}$이므로 $c$와 호환되는 isomorphism은 하나뿐이다. 
:::

따라서 $2g-2+n>0$이면 $(\mathcal{C},\sigma_1,\ldots,\sigma_{n+1})\mapsto(\overline{\mathcal{C}},\overline{\sigma}_1,\ldots,\overline{\sigma}_n)$은 stack의 morphism

$$\pi_{n+1}:\overline{\mathcal{M}}_{g,n+1}\rightarrow\overline{\mathcal{M}}_{g,n}$$

을 정의한다. 이를 $n+1$번째 점을 잊는 *forgetful morphism*이라 부른다. 

## Stabilization

$\overline{\mathcal{M}}_{g,n}$ 위의 *universal curve* $p:\overline{\mathcal{C}}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$을, $T$에 대하여 $T$ 위의 stable curve의 family $(\mathcal{X}\rightarrow T,\sigma_1,\ldots,\sigma_n)$과 추가적인 section $\tau:T\rightarrow\mathcal{X}$의 짝들이 이루는 stack이라 하자. $\tau$에는 아무 조건도 주지 않으므로 $\tau$는 $\sigma_i$나 node를 지날 수 있다. $(\mathcal{X},\sigma_\bullet)$이 정의하는 $T\rightarrow\overline{\mathcal{M}}_{g,n}$을 따른 $p$의 base change는 $\mathcal{X}\rightarrow T$이므로 $p$는 representable이고 proper flat이다. $\overline{\mathcal{M}}_{g,n+1}$의 대상에 대하여 $\tau=c\circ\sigma_{n+1}$이라 하면 [명제 4](#prop4){: data-lid="0u0cs" }에 의하여 morphism

$$\Phi:\overline{\mathcal{M}}_{g,n+1}\rightarrow\overline{\mathcal{C}}_{g,n};\qquad(\mathcal{C},\sigma_1,\ldots,\sigma_{n+1})\mapsto(\overline{\mathcal{C}},\overline{\sigma}_1,\ldots,\overline{\sigma}_n,c\circ\sigma_{n+1})$$

을 얻고, $p\circ\Phi=\pi_{n+1}$이다. $\Phi$의 역을 구성하려면 $\tau$가 $\sigma_i$나 node를 지나는 곳에서 $\mathbb{P}^1$을 끼워 넣어야 한다. 

{% diagram Math/Moduli_of_Curves/Universal_Curves-1.svg width="27.59em" alt="추가적인 점이 marked point나 node에 놓일 때의 stabilization" %}

이를 우선 universal한 경우에 구성한다. $B\rightarrow\overline{\mathcal{M}}_{g,n}$을 étale atlas라 하고, $(\mathcal{C}_B\rightarrow B,\sigma_\bullet)$을 그 위의 family라 하자. 

$$V=\mathcal{C}_B,\qquad\mathcal{X}=\mathcal{C}_B\times_BV$$

라 하고 $\varpi:\mathcal{X}\rightarrow V$를 둘째 projection, $\Delta:V\rightarrow\mathcal{X}$를 diagonal이라 하자. $\sigma_i$의 pullback도 $\sigma_i:V\rightarrow\mathcal{X}$로 적으면, $(\mathcal{X},\sigma_\bullet,\Delta)$는 étale cover $V=\overline{\mathcal{C}}_{g,n}\times_{\overline{\mathcal{M}}_{g,n}}B\rightarrow\overline{\mathcal{C}}_{g,n}$에 대응하는 대상이다. $B$는 smooth이고 [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="hgz67" }의 증명에서와 같이 $V$도 $\mathbb{K}$ 위에서 smooth이다. $\mathcal{J}\subseteq\mathcal{O}_\mathcal{X}$를 $\Delta(V)$의 ideal sheaf, $\mathcal{K}_\mathcal{X}$를 rational function들의 sheaf라 하고 fractional ideal

$$\mathcal{I}=\mathcal{J}^{-1}+\mathcal{O}_\mathcal{X}(\sigma_1+\cdots+\sigma_n)\subseteq\mathcal{K}_\mathcal{X},\qquad\mathcal{J}^{-1}=\{f\in\mathcal{K}_\mathcal{X}\mid f\mathcal{J}\subseteq\mathcal{O}_\mathcal{X}\}$$

을 생각하자. $\Delta$가 $\varpi$의 smooth locus에 놓이고 $\sigma_i$들과 만나지 않는 곳에서 $\mathcal{I}$는 line bundle이다. 

::: 보조정리 5
$c:\widetilde{\mathcal{X}}=\Proj_\mathcal{X}\bigl(\bigoplus_{k\geq0}\mathcal{I}^k\bigr)\rightarrow\mathcal{X}$라 하자. $\sigma_1,\ldots,\sigma_n$과 $\Delta$는 section $\widetilde{\sigma}_1,\ldots,\widetilde{\sigma}_n,\widetilde{\Delta}:V\rightarrow\widetilde{\mathcal{X}}$로 lift되고, $(\widetilde{\mathcal{X}}\rightarrow V,\widetilde{\sigma}_1,\ldots,\widetilde{\sigma}_n,\widetilde{\Delta})$는 $n+1$개의 marked point를 갖는 genus $g$의 stable curve의 family이며 $c$는 그 contraction이다. 
:::
::: 증명
$\mathcal{I}$가 line bundle인 곳에서 $c$는 isomorphism이고 $\Delta$는 $\sigma_i$들과 만나지 않는 smooth locus의 section이므로 증명할 것이 없다. $b\in B$와 $q\in\mathcal{C}_b$에 대하여 $q$가 node이거나 $q=\sigma_i(b)$라 하고, $\xi=(q,q)\in\mathcal{X}$의 근방을 살펴보자. $\mathcal{J}^{-1}$과 $\mathcal{I}^k$는 flat base change와 교환되므로 $\xi$의 étale neighborhood에서 계산하면 된다. 

첫째로 $q$가 node라 하자. [§Nodal curve와 dualizing sheaf, ⁋보조정리 11](/ko/math/moduli_of_curves/nodal_curves#lem11){: data-lid="1i0x8" }에 의하여 $B$를 étale neighborhood로 바꾸면 $q$의 근방에서 $\mathcal{C}_B$는 $\Spec\mathcal{O}_B[x,y]/(xy-s)$ 위에서 étale이다. $V$ 위의 함수로서의 $x,y$를 $x',y'$으로 적으면 $\xi$의 근방에서 $\mathcal{X}$는 $\Spec\mathcal{O}$, 

$$\mathcal{O}=\mathcal{O}_V[x,y]/(xy-x'y')$$

위에서 étale이고, 근방을 충분히 줄이면 $\mathcal{J}$는 $(x-x',y-y')$으로 생성된다. $\mathcal{C}_B$가 smooth이고 $b$ 위에서 $q$가 node이므로 $x',y'$은 $V$의 점 $q$에서 $0$이고 $\mathcal{O}_V$는 domain이라 해도 된다. $a=x-x'$이라 하자. 등식 

$$x(y-y')=-y'(x-x'),\qquad x'(y-y')=-y(x-x')$$

에 의하여 $a^{-1}(x,x')\subseteq\mathcal{J}^{-1}$이다. 거꾸로 $f=h/a\in\mathcal{J}^{-1}$이면 $h\in\mathcal{O}$이고 $h(y-y')\in a\mathcal{O}$이다. $\mathcal{O}/a\mathcal{O}=\mathcal{O}_V[y]/\bigl(x'(y-y')\bigr)$이고 $y-y'$은 $\mathcal{O}_V[y]$의 non-zerodivisor이므로 $h\in(x',a)=(x,x')$이다. 따라서 $\mathcal{J}^{-1}=a^{-1}(x,x')$이고, 이 근방에서 $\sigma_i$들은 없으므로 $\widetilde{\mathcal{X}}$는 ideal $(x,x')$의 blowup이다. 이는 $\lambda=x/x'$을 좌표로 갖는 chart와 $\kappa=x'/x$을 좌표로 갖는 chart로 덮인다. 첫째 chart에서 $x=\lambda x'$이고 $xy=x'y'$에서 $\lambda y=y'$이다. $\mathcal{O}_V[\lambda,y]/(\lambda y-y')$은 $\dim V+1$차원의 domain이고 같은 차원의 domain인 첫째 chart의 coordinate ring으로 전사되므로 둘은 같다. 둘째 chart도 마찬가지로 계산하면 두 chart는 각각 

$$\Spec\mathcal{O}_V[\lambda,y]/(\lambda y-y'),\qquad\Spec\mathcal{O}_V[\kappa,x]/(\kappa x-x')\tag{3}$$

이다. 이들은 $V$ 위에서 flat이고 geometric fiber는 node만을 갖는다. $\xi$의 image $x'=y'=0$ 위의 fiber에서 $c^{-1}(\xi)$는 $\lambda$를 좌표로 갖는 $\mathbb{P}^1$이고, $\lambda=0$에서 $x=0$인 branch와, $\lambda=\infty$에서 $y=0$인 branch와 만난다. Section $\lambda=1$, $y=y'$은 $x=x'$을 만족하므로 $\Delta$의 lift이고 $\widetilde{\mathcal{X}}\rightarrow V$의 smooth locus에 놓인다. 

둘째로 $q=\sigma_i(b)$라 하자. $\sigma_i$를 $z=0$으로 정의하는 함수 $z$에 의하여 $\mathcal{C}_B$는 $q$의 근방에서 $\Spec\mathcal{O}_B[z]$ 위에서 étale이다. 앞에서와 같이 $V$ 위의 함수로서의 $z$를 $z'$이라 하면 $\mathcal{X}$는 $\xi$의 근방에서 $\Spec\mathcal{O}_V[z]$ 위에서 étale이고 $\mathcal{J}=(z-z')$이다. 따라서 

$$\mathcal{I}=\frac{1}{z-z'}\mathcal{O}_\mathcal{X}+\frac{1}{z}\mathcal{O}_\mathcal{X}=\frac{1}{z(z-z')}(z,z')$$

이고 $\widetilde{\mathcal{X}}$는 ideal $(z,z')$의 blowup이다. $\lambda=z/z'$, $\kappa=z'/z$에 대하여 두 chart는 각각 

$$\Spec\mathcal{O}_V[\lambda],\qquad\Spec\mathcal{O}_V[\kappa,z]/(\kappa z-z')\tag{4}$$

이고, $z'=0$ 위의 fiber에서 $c^{-1}(\xi)$는 $\lambda$를 좌표로 갖는 $\mathbb{P}^1$로서 $\lambda=\infty$에서 나머지 부분과 만난다. $\sigma_i$와 $\Delta$는 각각 section $\lambda=0$과 $\lambda=1$로 lift되고 이들은 서로 만나지 않으며 smooth locus에 놓인다. $\sigma_j$들은 서로 만나지 않으므로 $j\neq i$인 $\sigma_j$는 이 근방에 없다. 

$c$가 isomorphism인 곳은 $V$의 dense open subset 위에 놓인 $\Delta$와 $\sigma_i$를 포함한다. $V$는 reduced이고 $\widetilde{\mathcal{X}}\rightarrow\mathcal{X}$는 separated이므로 lift는 유일하고, 따라서 étale neighborhood에서 얻은 lift들은 $V$ 전체의 section들로 붙는다. $\widetilde{\mathcal{X}}\rightarrow V$는 식 (3)과 식 (4)에 의하여 flat proper이고 geometric fiber는 nodal curve이다. $v\in V$ 위의 geometric fiber는 $\mathcal{X}_v$와 같거나, $\Delta(v)$가 $\sigma_i(v)$ 또는 node일 때 그 점에 $\mathbb{P}^1$을 끼워 넣은 것이고, 이 $\mathbb{P}^1$은 $\widetilde{\Delta}(v)$를 포함하여 정확히 세 개의 special point를 갖는다. 나머지 component들의 special point의 개수는 $\mathcal{X}_v$에서와 같다. 따라서 이는 $n+1$개의 marked point를 갖는 genus $g$의 stable curve이고, $c$는 각 geometric fiber에서 contraction이다. 
:::

$\mathcal{J}$를 그대로 blowup하면 원하는 곡선을 얻지 못한다. Node의 경우 $\mathcal{J}^{-1}$이 $(x,x')$과 isomorphic한 것이 이 구성의 핵심이고, 식 (3)은 새로운 두 node의 smoothing parameter가 $V$의 좌표 $y'$과 $x'$임을 보여준다. 

::: 정리 6 (Knudsen)
$2g-2+n>0$이면 $\Phi:\overline{\mathcal{M}}_{g,n+1}\rightarrow\overline{\mathcal{C}}_{g,n}$은 isomorphism이다. 따라서 forgetful morphism $\pi_{n+1}:\overline{\mathcal{M}}_{g,n+1}\rightarrow\overline{\mathcal{M}}_{g,n}$은 $\overline{\mathcal{M}}_{g,n}$ 위의 universal curve이고, 특히 representable이고 flat proper이다. 
:::
::: 증명
$\Phi$가 isomorphism이라는 것은 étale cover $V\rightarrow\overline{\mathcal{C}}_{g,n}$으로 base change한 뒤에 확인하면 충분하다. $F=\overline{\mathcal{M}}_{g,n+1}\times_{\overline{\mathcal{C}}_{g,n}}V$라 하자. $F$의 $T$-point는 morphism $v:T\rightarrow V$와 $n+1$개의 marked point를 갖는 stable curve의 family $(\mathcal{C},\sigma_\bullet)$, 그리고 $c\circ\sigma_i=v^\ast\sigma_i$ ($i\leq n$)와 $c\circ\sigma_{n+1}=v^\ast\Delta$를 만족하는 contraction $c:\mathcal{C}\rightarrow v^\ast\mathcal{X}$로 이루어진다. [보조정리 5](#lem5){: data-lid="pzt1e" }의 family는 projection $f:F\rightarrow V$의 section $s:V\rightarrow F$를 정의한다. 

우선 $F$의 대상의 automorphism은 identity뿐임을 보이자. 이는 $c\circ\psi=c$이고 $\psi\circ\sigma_i=\sigma_i$인 $T$-automorphism $\psi:\mathcal{C}\rightarrow\mathcal{C}$이다. Geometric fiber에서 $\psi$는 contract되는 component $E$ 바깥에서 identity이고, $E\cong\mathbb{P}^1$에서는 [보조정리 3](#lem3){: data-lid="qdbv1" }의 두 special point와 $\sigma_{n+1}$의 점을 고정하므로 identity이다. [§Stable reduction 정리, ⁋따름정리 9](/ko/math/moduli_of_curves/stable_reduction#cor9){: data-lid="x582b" }에 의하여 $\operatorname{Isom}_T(\mathcal{C},\mathcal{C})$는 $T$ 위에서 finite이고 unramified이므로, 두 section $\psi$와 $\id$가 일치하는 곳은 $T$의 open and closed subscheme이다. 이는 모든 geometric point를 포함하므로 $\psi=\id$이다. 따라서 $F$는 algebraic space이다. 

다음으로 algebraically closed field $\kappa$에 대하여 $F(\kappa)\rightarrow V(\kappa)$가 단사임을 보이자. 즉 $\kappa$ 위의 stable curve $(\overline{C},\overline{p}_\bullet)$과 $q\in\overline{C}$가 주어졌을 때 $(C,p_1,\ldots,p_{n+1})$과 $c(p_{n+1})=q$인 contraction $c$가 많아야 하나임을 보이면 된다. $c$가 isomorphism이 아니면 [보조정리 3](#lem3){: data-lid="wct3a" }에 의하여 $q$는 어떤 $\overline{p}_i$이거나 node이고, $c$가 isomorphism이면 $q$는 $\overline{p}_i$들과 다른 smooth point이다. 따라서 $q$가 $\overline{p}_i$나 node가 아니면 $c$는 isomorphism이고 $C$는 유일하다. $q=\overline{p}_i$이면 $C$는 $\overline{C}$의 점 $q$에 세 special point를 갖는 $\mathbb{P}^1$을 붙인 것이고, $q$가 node이면 $C$는 $\overline{C}$를 $q$에서 normalize하여 얻는 두 점에 이러한 $\mathbb{P}^1$의 두 점을 붙인 것이다. $\mathbb{P}^1$의 서로 다른 세 점은 유일한 automorphism에 의하여 $0,1,\infty$로 보내지므로 어느 경우에나 $C$와 $c$는 유일하다. 

$f\circ s=\id_V$이므로 $s$는 monomorphism이고, $F(\kappa)\rightarrow V(\kappa)$가 단사이므로 $s$는 geometric point에서 전사이다. $V\rightarrow\overline{\mathcal{C}}_{g,n}$이 étale이므로 $F$는 $\overline{\mathcal{M}}_{g,n+1}$ 위에서 étale이고, 따라서 [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="gk7gx" }에 의하여 차원 $3g-3+n+1$의 smooth algebraic space이다. $V=\mathcal{C}_B$도 차원 $\dim B+1=3g-3+n+1$의 smooth scheme이다. $f\circ s=\id_V$에서 $s$는 각 closed point의 tangent space에서 단사이고, 두 tangent space의 차원이 같으므로 isomorphism이다. 즉 $s$는 smooth space 사이의 étale morphism이다. Étale monomorphism은 open embedding이고 $s$는 전사이므로 isomorphism이며, 그 inverse인 $f$도 isomorphism이다. 
:::

이 증명은 $\overline{\mathcal{M}}_{g,n}$의 properness를 사용하지 않는다. [정리 6](#thm6){: data-lid="4mywq" }의 역 $\Phi^{-1}$은 임의의 family $(\mathcal{X}\rightarrow T,\sigma_1,\ldots,\sigma_n)$과 section $\tau$에 $n+1$개의 marked point를 갖는 stable curve의 family를 대응시키며, 이를 *stabilization*이라 부른다. $\Phi^{-1}$이 stack의 morphism이므로 stabilization도 base change와 교환되고, $\tau$가 $\sigma_i$나 node를 지나는 곳에서는 식 (3)과 식 (4)를 $T$로 당긴 것이다. 

[정리 6](#thm6){: data-lid="ld6ov" }에 의하여 $\overline{\mathcal{M}}_{g,n+1}$ 위의 대상을 $\overline{\mathcal{M}}_{g,n}$ 위의 곡선에서 계산할 수 있다. $\sigma_i:\overline{\mathcal{M}}_{g,n}\rightarrow\overline{\mathcal{C}}_{g,n}\cong\overline{\mathcal{M}}_{g,n+1}$의 image를 $D_{i,n+1}$이라 하자. 이는 smooth locus의 section의 image이므로 smooth divisor이고, 그 점은 $p_i$와 $p_{n+1}$이 나머지 부분과 한 점에서 만나는 $\mathbb{P}^1$ 위에 다른 special point 없이 놓인 곡선들이다. $\overline{\mathcal{M}}_{g,n}$ 위의 line bundle $L_i$를, 각 family $(\pi:\mathcal{C}\rightarrow T,\sigma_\bullet)$에 대하여 $L_i=\sigma_i^\ast\omega_\pi$인 것으로 정의한다. 이는 $p_i$에서의 cotangent line들이 이루는 line bundle이다. 

::: 명제 7
$2g-2+n>0$이라 하고 $1\leq i\leq n$이라 하자. $\overline{\mathcal{M}}_{g,n+1}$ 위에서 다음이 성립한다. 

1. $L_i\cong\pi_{n+1}^\ast L_i\otimes\mathcal{O}(D_{i,n+1})$이다. 
2. $\Phi$에 의하여 $L_{n+1}\cong\omega_p(\sigma_1+\cdots+\sigma_n)$이다. 즉 $L_{n+1}\cong\omega_{\pi_{n+1}}(D_{1,n+1}+\cdots+D_{n,n+1})$이다. 
3. $L_i$와 $L_{n+1}$의 $D_{i,n+1}$로의 restriction은 trivial이고, $i\neq j$이면 $D_{i,n+1}\cap D_{j,n+1}=\emptyset$이다. 
:::
::: 증명
$(\pi:\mathcal{C}\rightarrow T,\sigma_1,\ldots,\sigma_{n+1})$과 그 contraction $c:\mathcal{C}\rightarrow\overline{\mathcal{C}}$에 대하여, $\sigma_{n+1}$은 $\sigma_1,\ldots,\sigma_n$과 만나지 않으므로 [명제 4](#prop4){: data-lid="up223" }에 의하여 

$$\sigma_{n+1}^\ast\omega_\pi\cong\sigma_{n+1}^\ast\bigl(\omega_\pi(\sigma_1+\cdots+\sigma_n)\bigr)\cong(c\circ\sigma_{n+1})^\ast\bigl(\omega_{\overline{\pi}}(\overline{\sigma}_1+\cdots+\overline{\sigma}_n)\bigr)$$

이다. $\Phi$는 $c\circ\sigma_{n+1}$이 정의하는 morphism이므로 둘째 결과를 얻는다. 

첫째 결과를 보이자. $\overline{\mathcal{M}}_{g,n+1}\cong\overline{\mathcal{C}}_{g,n}$의 étale cover $V$ 위에서 universal한 contraction은 [보조정리 5](#lem5){: data-lid="ykjkm" }의 $c:\widetilde{\mathcal{X}}\rightarrow\mathcal{X}$이고, $D_{i,n+1}$은 식 (4)의 좌표에서 $z'=0$이다. $c^\ast\sigma_i$의 local equation은 $z$이다. 첫째 chart에서 $z=\lambda z'$이고 $\lambda=0$은 $\widetilde{\sigma}_i$이므로, $c^\ast\sigma_i=\widetilde{\sigma}_i+E_i$라 하면 $E_i$는 이 chart에서 $z'=0$으로 주어지는 effective Cartier divisor이다. 따라서 $\widetilde{\sigma}_i^\ast\mathcal{O}(E_i)\cong\mathcal{O}(D_{i,n+1})$이고, 이들은 $V$의 선택과 무관하게 정의된 divisor 사이의 관계이므로 $\overline{\mathcal{M}}_{g,n+1}$ 위에서도 성립한다. $c^\ast\mathcal{O}(\sigma_i)\cong\mathcal{O}(\widetilde{\sigma}_i+E_i)$를 $\widetilde{\sigma}_i$를 따라 당기면 [§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="sxi9x" }에 의하여 $\pi_{n+1}^\ast L_i^\vee\cong L_i^\vee\otimes\mathcal{O}(D_{i,n+1})$이다. 

$\sigma_i$들은 서로 만나지 않으므로 $D_{i,n+1}\cap D_{j,n+1}=\emptyset$이다. $D_{i,n+1}$ 위에서 $E_i$는 서로 만나지 않는 세 section, 곧 $\widetilde{\sigma}_i$, $\widetilde{\Delta}$와 나머지 부분과 만나는 점을 갖는 $\mathbb{P}^1$-bundle이므로 $D_{i,n+1}\times\mathbb{P}^1$과 canonical하게 isomorphic하고 세 section은 constant이다. $\widetilde{\sigma}_i$와 $\widetilde{\Delta}$의 근방에서 곡선은 $E_i$와 같으므로 $L_i$와 $L_{n+1}$의 restriction은 constant section을 따른 $\mathbb{P}^1$의 cotangent line이고, 따라서 trivial이다. 
:::

::: 예시 8
Genus $0$에서 [정리 6](#thm6){: data-lid="0llk4" }을 반복하면 $\overline{M}_{0,n}$을 직접 얻는다. [§Stable curve의 stack, ⁋따름정리 10](/ko/math/moduli_of_curves/stack_of_stable_curves#cor10){: data-lid="svzd6" }에 의하여 $\overline{M}_{0,3}$은 한 점이고 그 위의 universal curve는 세 점 $0,1,\infty$를 갖는 $\mathbb{P}^1$이므로 $\overline{M}_{0,4}\cong\mathbb{P}^1$이다. [명제 7](#prop7){: data-lid="g2ams" }에 의하여 $\overline{M}_{0,4}$ 위에서 

$$\deg L_4=\deg\omega_{\mathbb{P}^1}(0+1+\infty)=1$$

이고, $1\leq i\leq3$이면 $\overline{M}_{0,3}$ 위의 $L_i$는 trivial이므로 $\deg L_i=\deg D_{i,4}=1$이다. 

$\overline{M}_{0,5}$는 $\overline{M}_{0,4}$ 위의 universal curve이고, 이는 $\mathcal{X}=\mathbb{P}^1\times\mathbb{P}^1$에서 [보조정리 5](#lem5){: data-lid="9qbq0" }를 적용한 $\widetilde{\mathcal{X}}$이다. Node는 없으므로 $\widetilde{\mathcal{X}}$는 식 (4)에 의하여 diagonal $\Delta$가 세 section $\{0\},\{1\},\{\infty\}$와 만나는 세 점에서 $\mathbb{P}^1\times\mathbb{P}^1$을 blowup한 것이다. 이 곡면에서 self-intersection이 $-1$인 smooth rational curve로 다음의 열 개가 있다. 세 exceptional divisor가 있고, blowup하는 점을 하나씩 지나는 세 section의 strict transform과, 같은 점들을 지나는 세 fiber의 strict transform은 각각 self-intersection이 $0-1=-1$이다. $\Delta$의 strict transform의 self-intersection은 $2-3=-1$이다. 이들은 $\{1,\ldots,5\}$를 두 개와 세 개의 원소로 나누는 $\binom{5}{2}=10$가지 방법에 대응하는 $\overline{M}_{0,5}$의 boundary divisor들이다. 
:::

$(g,n)=(1,1)$에서 [정리 6](#thm6){: data-lid="2b76x" }은 $\overline{\mathcal{M}}_{1,2}\cong\overline{\mathcal{C}}_{1,1}$이라는 것이다. $\overline{\mathcal{M}}_{1,1}$의 각 점은 nontrivial automorphism $[-1]$을 갖고 이는 곡선의 일반적인 점을 움직이므로, universal curve의 fiber는 곡선 자체이지만 coarse moduli space 사이의 morphism $\overline{M}_{1,2}\rightarrow\overline{M}_{1,1}$의 fiber에 reduced structure를 준 것은 곡선을 automorphism group으로 나눈 것이다. 

## Clutching morphism

곡선의 두 marked point를 하나의 node로 붙이는 것 또한 family에서 정의된다. 다음 명제의 $\mathcal{C}$는 fiber가 connected가 아니어도 되므로, 서로 다른 두 곡선을 한 점씩 붙이는 경우를 포함한다. 

::: 명제 9
$\pi:\mathcal{C}\rightarrow T$가 flat proper이고 $T$에서 local하게 projective이며 geometric fiber들이 nodal curve라 하자. $\sigma_\bullet,\sigma_\star:T\rightarrow\mathcal{C}$를 $\pi$의 smooth locus에 놓이고 서로 만나지 않는 두 section이라 하자. 

1. $T$ 위의 scheme $\pi':\mathcal{C}'\rightarrow T$와 finite morphism $\nu:\mathcal{C}\rightarrow\mathcal{C}'$으로서, $\nu\circ\sigma_\bullet=\nu\circ\sigma_\star$이고 
    
    $$\mathcal{O}_{\mathcal{C}'}=\bigl\{f\in\nu_\ast\mathcal{O}_\mathcal{C}\mid\sigma_\bullet^\ast f=\sigma_\star^\ast f\bigr\}$$
    
    인 것이 유일하게 존재한다. $\pi'$은 flat proper이고 geometric fiber는 $\mathcal{C}$의 fiber에서 두 점을 node로 붙인 nodal curve이며, 이 구성은 임의의 base change와 교환된다. 
2. $\pi'$이 $T$에서 local하게 projective이면 canonical isomorphism $\nu^\ast\omega_{\pi'}\cong\omega_\pi(\sigma_\bullet+\sigma_\star)$가 존재하고, 이는 임의의 base change와 호환된다. 
:::
::: 증명
$t\in T$라 하자. $T$를 줄여 $\mathcal{C}$가 affine scheme 위에서 projective라 하면 $\sigma_\bullet(t)$와 $\sigma_\star(t)$를 포함하는 $\mathcal{C}$의 affine open subset이 존재하고, $T$를 다시 줄이면 두 section의 image를 포함하는 affine open subset $\Spec\mathcal{B}\subseteq\mathcal{C}$가 존재한다. $T=\Spec A$라 하고 $I_\bullet,I_\star\subseteq\mathcal{B}$를 두 section의 ideal이라 하자. 두 section은 만나지 않으므로 $\mathcal{B}\rightarrow A\times A$는 전사이고, 

$$0\rightarrow\mathcal{B}'\rightarrow\mathcal{B}\overset{\sigma_\bullet^\ast-\sigma_\star^\ast}{\rightarrow}A\rightarrow0\tag{5}$$

에서 $\mathcal{B}'$은 $\mathcal{B}$의 subring이다. $e\in\mathcal{B}$를 $(\sigma_\bullet^\ast e,\sigma_\star^\ast e)=(1,0)$인 원소라 하면 $\mathcal{B}=\mathcal{B}'+\mathcal{B}'e$이므로 $\mathcal{B}$는 $\mathcal{B}'$ 위에서 finite이고, $\mathcal{B}$가 $A$ 위에서 finitely generated이므로 $\mathcal{B}'$도 그러하다. $I=I_\bullet\cap I_\star$는 $\mathcal{B}'$과 $\mathcal{B}$ 모두의 ideal이므로 $f\in I$에 대하여 $\mathcal{B}'_f=\mathcal{B}_f$이고, $\mathcal{B}'/I\cong A$이다. 따라서 $\Spec\mathcal{B}\rightarrow\Spec\mathcal{B}'$은 두 section 바깥에서 isomorphism이고, $\Spec\mathcal{B}'$과 $\mathcal{C}\setminus(\sigma_\bullet(T)\cup\sigma_\star(T))$를 붙여 $\mathcal{C}'$과 $\nu$를 얻는다. 이는 주장의 식으로 정해지므로 affine open subset의 선택과 무관하고, 일반적인 $T$ 위에서도 붙는다. 

식 (5)의 $\mathcal{B}$와 $A$는 $A$ 위에서 flat이므로 $\mathcal{B}'$은 flat이고 식 (5)는 임의의 base change 뒤에도 exact이다. 따라서 이 구성은 base change와 교환된다. $\mathcal{C}\times_{\mathcal{C}'}\mathcal{C}$는 $\mathcal{C}\times_T\mathcal{C}$에서 diagonal과 $(\sigma_\bullet,\sigma_\star)$, $(\sigma_\star,\sigma_\bullet)$의 image의 합집합이므로 closed이고, $\nu$가 finite이고 전사이므로 $\mathcal{C}'$은 separated이며 $\mathcal{C}$가 proper이므로 $\mathcal{C}'$도 proper이다. Geometric fiber에서 붙인 점의 complete local ring은 $\{(f_1,f_2)\in\kappa[[u]]\times\kappa[[v]]\mid f_1(0)=f_2(0)\}\cong\kappa[[u,v]]/(uv)$이므로 이는 node이다. 

둘째 결과를 보이자. $\mathcal{F}=\mathcal{O}_\mathcal{C}(-\sigma_\bullet-\sigma_\star)$라 하면 $\nu_\ast\mathcal{F}$는 위의 $I$가 정의하는 ideal sheaf $\mathcal{J}'\subseteq\mathcal{O}_{\mathcal{C}'}$이다. $\nu$는 finite이므로 [보조정리 2](#lem2){: data-lid="zcig3" }에 의하여 $\nu_\ast\bigl(\omega_\pi(\sigma_\bullet+\sigma_\star)\bigr)\cong\sHom(\mathcal{J}',\omega_{\pi'})$이고, 이 isomorphism은 $\phi\mapsto\operatorname{tr}_\nu\circ\nu_\ast\phi$이므로 $\nu_\ast\mathcal{O}_\mathcal{C}$-linear이다. $T$에서 étale local하게 $\mathcal{C}'$은 connected fiber를 갖는 family들의 disjoint union이므로 [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="7jltv" }에 의하여 $\omega_{\pi'}$은 line bundle이고, 따라서 우변은 $\sHom(\mathcal{J}',\mathcal{O}_{\mathcal{C}'})\otimes\omega_{\pi'}$이다. 

이제 $\mathcal{B}$의 원소를 곱하는 것이 isomorphism $\mathcal{B}\cong\Hom_{\mathcal{B}'}(I,\mathcal{B}')$을 정의함을 보이자. 두 section은 Cartier divisor이므로 $\Spec\mathcal{B}'$에서 local하게 $I$는 non-zerodivisor $w\in I$에 대하여 $I=w\mathcal{B}$이고, 특히 이 morphism은 단사이다. $\phi\in\Hom_{\mathcal{B}'}(I,\mathcal{B}')$과 $f\in I$에 대하여 $w\phi(f)=\phi(wf)=f\phi(w)$이므로 $\phi$는 $\phi(w)/w$를 곱하는 것이다. $f=we$로 두면 $\phi(w)e=\phi(we)\in\mathcal{B}'$이고, $\phi(w)\in\mathcal{B}'$이므로 

$$\sigma_\star^\ast\phi(w)=\sigma_\bullet^\ast\phi(w)=\sigma_\bullet^\ast\bigl(\phi(w)e\bigr)=\sigma_\star^\ast\bigl(\phi(w)e\bigr)=0$$

이다. 즉 $\phi(w)\in I=w\mathcal{B}$이고 $\phi(w)/w\in\mathcal{B}$이다. 따라서 $\sHom(\mathcal{J}',\mathcal{O}_{\mathcal{C}'})\cong\nu_\ast\mathcal{O}_\mathcal{C}$이고 

$$\nu_\ast\bigl(\omega_\pi(\sigma_\bullet+\sigma_\star)\bigr)\cong\nu_\ast\mathcal{O}_\mathcal{C}\otimes\omega_{\pi'}\cong\nu_\ast\nu^\ast\omega_{\pi'}$$

이다. 이는 $\nu_\ast\mathcal{O}_\mathcal{C}$-linear이고 $\nu$는 affine이므로 원하는 isomorphism을 주며, 각 단계가 base change와 호환되므로 이 isomorphism도 그러하다. 
:::

$\mathcal{C}$가 marked point들을 더 갖고 $\bullet$과 $\star$를 포함한 모든 marked point에 대하여 stable이라 하자. 두 점을 node로 붙여도 각 component의 special point의 개수는 바뀌지 않으므로 [§Stable curve, ⁋따름정리 5](/ko/math/moduli_of_curves/stable_curves#cor5){: data-lid="5eaca" }에 의하여 $\mathcal{C}'$의 geometric fiber들도 stable이고, [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="342jy" }에 의하여 $\mathcal{C}'$은 $T$에서 local하게 projective이다. 따라서 다음을 얻는다. 

::: 따름정리 10
[명제 9](#prop9){: data-lid="hs310" }의 구성은 다음의 morphism들을 정의한다. 

1. $g=g_1+g_2$, $\{1,\ldots,n\}=S_1\sqcup S_2$이고 $2g_j-2+\#S_j+1>0$ ($j=1,2$)이면 
    
    $$\overline{\mathcal{M}}_{g_1,S_1\cup\{\bullet\}}\times\overline{\mathcal{M}}_{g_2,S_2\cup\{\star\}}\rightarrow\overline{\mathcal{M}}_{g,n}$$
    
    이다. 여기서 $\overline{\mathcal{M}}_{g_1,S_1\cup\{\bullet\}}$은 marked point에 $S_1\cup\{\bullet\}$의 원소로 번호를 붙인 $\overline{\mathcal{M}}_{g_1,\#S_1+1}$이다. 
2. $g\geq1$이고 $2g-2+n>0$이면 $\overline{\mathcal{M}}_{g-1,\{1,\ldots,n\}\cup\{\bullet,\star\}}\rightarrow\overline{\mathcal{M}}_{g,n}$이다. 

이들을 *clutching morphism*이라 부르고 $\xi$로 적는다. $\nu$를 universal curve들 사이의 morphism이라 하면 $\nu^\ast\omega_{\pi'}\cong\omega_\pi(\sigma_\bullet+\sigma_\star)$이다. 
:::
::: 증명
$\xi$의 source의 $T$-point에 대하여 $\mathcal{C}$를 첫째 경우 두 family의 disjoint union, 둘째 경우 주어진 family라 하고 [명제 9](#prop9){: data-lid="qymxk" }를 적용한다. 붙인 곡선의 genus는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 2](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop2){: data-lid="egiwm" }에 의하여 각각 $g_1+g_2$와 $(g-1)+1$이다. 
:::

$D_{i,n+1}$은 clutching morphism의 예이다. $\overline{\mathcal{M}}_{0,3}$은 한 점이므로 $\overline{\mathcal{M}}_{g,(\{1,\ldots,n\}\setminus\{i\})\cup\{\bullet\}}\times\overline{\mathcal{M}}_{0,\{i,n+1,\star\}}\cong\overline{\mathcal{M}}_{g,n}$이고, 이 경우의 $\xi$는 $\bullet$을 $i$번째 marked point로 보았을 때의 section $\sigma_i:\overline{\mathcal{M}}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n+1}$이다. 이는 embedding이지만 일반적인 clutching morphism은 그렇지 않다. 가령 둘째 morphism에서 $\bullet$과 $\star$를 바꾼 두 점은 같은 곡선으로 보내지고, node가 둘 이상인 곡선에서는 어느 node를 끊느냐에 따라 서로 다른 점들이 같은 곡선으로 보내진다. 

---

**참고문헌**

**[Knu]** F. F. Knudsen, *The projectivity of the moduli space of stable curves, II: The stacks $M_{g,n}$*, Mathematica Scandinavica, 1983.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.

