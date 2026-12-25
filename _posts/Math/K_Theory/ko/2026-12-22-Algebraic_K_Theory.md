---
title: "대수적 K-이론"
description: "Scheme 위의 locally free sheaf와 coherent sheaf의 Grothendieck group을 정의하고, 둘이 갖는 서로 다른 functoriality와 regular scheme에서의 isomorphism을 살펴본다. 이어 localization sequence와 projective bundle의 K-theory를 증명하고, Grothendieck–Riemann–Roch 정리를 projective bundle의 projection과 zero section에서 확인한다."
excerpt: "Locally free sheaf와 coherent sheaf의 Grothendieck group, proper pushforward, localization sequence, projective bundle, Grothendieck–Riemann–Roch"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/algebraic_k_theory
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 8

published: false

---

$K$-theory는 원래 Grothendieck이 Riemann–Roch 정리를 morphism에 대한 정리로 일반화하면서 algebraic variety 위에서 도입한 것이다. Topological $K$-theory와의 가장 큰 차이는 algebraic vector bundle들의 short exact sequence가 일반적으로 split하지 않는다는 것과, vector bundle뿐 아니라 모든 coherent sheaf를 함께 다룰 수 있다는 것이다. 후자 덕분에 proper morphism을 따른 pushforward를 정의할 수 있지만, 그 대가로 두 개의 서로 다른 $K$-group을 구분해야 한다.

이 글에서 scheme은 field $\mathbb{K}$ 위의 quasi-projective scheme, 즉 projective scheme의 open subscheme이고, morphism은 $\mathbb{K}$ 위의 morphism이다. 특히 모든 scheme은 Noetherian이고 separated이다. Locally free sheaf는 항상 finite rank를 갖는 것으로 하고, 이를 vector bundle과 구별하지 않는다.

## 두 개의 Grothendieck group

::: 정의 1
Scheme $X$에 대하여, $K_0(X)$는 locally free sheaf들의 isomorphism class $[\mathcal{E}]$로 생성되고 short exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow 0$마다 관계식

$$[\mathcal{E}]=[\mathcal{E}']+[\mathcal{E}'']$$

을 갖는 abelian group이다. Locally free sheaf 대신 coherent sheaf를 사용하여 같은 방식으로 정의한 abelian group을 $G_0(X)$로 적는다.
:::

문헌에 따라 $K_0(X)$를 $K^0(X)$로, $G_0(X)$를 $K_0(X)$로 적기도 하므로 주의해야 한다. Locally free sheaf와의 tensor product는 exact이므로, tensor product는 $K_0(X)$에 commutative ring 구조를, $G_0(X)$에 $K_0(X)$-module 구조를 준다. 또 locally free sheaf는 coherent이므로 $K_0(X)$-linear map

$$c_X:K_0(X)\rightarrow G_0(X);\qquad[\mathcal{E}]\mapsto[\mathcal{E}]$$

가 정의된다. 유한 길이의 exact sequence는 short exact sequence들로 쪼갤 수 있으므로, coherent sheaf들의 exact sequence $0\rightarrow\mathcal{F}_n\rightarrow\cdots\rightarrow\mathcal{F}_0\rightarrow 0$에 대하여 $G_0(X)$에서 $\sum_i(-1)^i[\mathcal{F}_i]=0$이다. 전사인 morphism $\mathcal{E}\rightarrow\mathcal{E}''$의 kernel은 $\mathcal{E}$와 $\mathcal{E}''$이 locally free이면 다시 locally free이므로, 모든 항이 locally free이면 같은 식이 $K_0(X)$에서도 성립한다.

특히 vector bundle $\mathcal{E}$에 대하여 $\lambda_t(\mathcal{E})=\sum_i[\bigwedge^i\mathcal{E}]t^i\in K_0(X)[t]$로 두면, short exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow 0$에 대하여

$$\lambda_t(\mathcal{E})=\lambda_t(\mathcal{E}')\lambda_t(\mathcal{E}'')\tag{1}$$

이다. $\bigwedge^k\mathcal{E}$가 $\mathcal{E}'$의 section을 $i$개 이상 포함하는 wedge들로 생성되는 subsheaf들에 의한 filtration을 갖고, 그 quotient가 $\bigwedge^i\mathcal{E}'\otimes\bigwedge^{k-i}\mathcal{E}''$이기 때문이다. 앞 글들과 같이 $\lambda_{-1}(\mathcal{E})=\sum_i(-1)^i[\bigwedge^i\mathcal{E}]$로 적는다.

$c_X$는 일반적으로 isomorphism이 아니다.

::: 예시 2
$A=\mathbb{K}[\epsilon]/(\epsilon^2)$이고 $X=\Spec A$라 하자. $A$는 local ring이므로 finitely generated projective $A$-module은 free이고, $K_0(X)=\mathbb{Z}$는 $[\mathcal{O}_X]$로 생성된다. 한편 finitely generated $A$-module은 유한한 length를 갖고 그 composition series의 quotient는 모두 residue field $\kappa=A/(\epsilon)$이므로, $G_0(X)$는 $[\kappa]$로 생성되고 length가 isomorphism $G_0(X)\cong\mathbb{Z}$를 준다. $A$의 length는 $2$이므로

$$c_X:\mathbb{Z}\overset{2}{\rightarrow}\mathbb{Z}$$

이다. 즉 $[\kappa]$는 $c_X$의 image에 속하지 않는다. 특히 $\kappa$는 locally free sheaf들로 이루어진 유한 길이의 resolution을 갖지 않는다.

또 tensor product는 $G_0(X)$의 곱을 정의하지 않는다. $0\rightarrow\kappa\rightarrow A\rightarrow\kappa\rightarrow 0$에 $\kappa$를 tensor하면 가운데 항의 length는 $1$이고 양 끝의 length의 합은 $2$이다.
:::

이 예시에서 문제가 되는 것은 $X$가 regular가 아니라는 점이다. 이를 보이기 위해 coherent sheaf를 다루는 데 필요한 두 가지 사실을 준비하자.

::: 보조정리 3
$X$를 scheme이라 하자.

1. $U$가 $X$의 open subscheme, $\mathcal{Q}$가 $X$ 위의 quasi-coherent sheaf이고 $\mathcal{F}\subseteq\mathcal{Q}\vert_U$가 $U$ 위의 coherent subsheaf라 하면, $\mathcal{F}'\vert_U=\mathcal{F}$인 coherent subsheaf $\mathcal{F}'\subseteq\mathcal{Q}$가 존재한다. 특히 $U$ 위의 임의의 coherent sheaf는 $X$ 위의 coherent sheaf로 확장된다.
2. $X$ 위의 임의의 coherent sheaf $\mathcal{F}$에 대하여, locally free sheaf $\mathcal{E}$와 전사인 morphism $\mathcal{E}\rightarrow\mathcal{F}$가 존재한다.
:::
::: 증명
1. $X$는 유한 개의 affine open subset으로 덮이므로, affine open subset을 하나씩 추가하는 귀납법에 의하여 $X=U\cup V$이고 $V=\Spec A$인 경우만 보이면 된다. $j:U\cap V\rightarrow V$를 inclusion이라 하고, $\mathcal{Q}\vert_V\rightarrow j_\ast(\mathcal{Q}\vert_{U\cap V})$에 의한 $j_\ast(\mathcal{F}\vert_{U\cap V})$의 preimage를 $\mathcal{Q}'\subseteq\mathcal{Q}\vert_V$라 하자. [\[스킴\] §준연접층, ⁋정리 16](/ko/math/scheme_theory/quasicoherent_sheaves#thm16){: data-lid="nzidz" }에 의하여 $\mathcal{Q}'$은 quasi-coherent이고, $\mathcal{Q}'\vert_{U\cap V}=\mathcal{F}\vert_{U\cap V}$이다. $\mathcal{Q}'$에 대응하는 $A$-module은 finitely generated submodule들의 합집합이고 $\mathcal{F}\vert_{U\cap V}$는 Noetherian scheme 위의 coherent sheaf이므로, 적당한 coherent subsheaf $\mathcal{G}\subseteq\mathcal{Q}'$에 대하여 이미 $\mathcal{G}\vert_{U\cap V}=\mathcal{F}\vert_{U\cap V}$이다. $\mathcal{F}$와 $\mathcal{G}$를 붙인 것이 $\mathcal{F}'$이다. 마지막 주장은 inclusion $U\rightarrow X$에 의한 $\mathcal{F}$의 pushforward를 $\mathcal{Q}$로 두면 된다.
2. $X$가 projective space $\mathbb{P}^N$의 closed subscheme $\overline{X}$의 open subscheme이라 하자. 첫째 결과에 의하여 $\mathcal{F}$를 $\overline{X}$ 위의 coherent sheaf로 확장하고, 이를 $\mathbb{P}^N$으로 pushforward한 것을 $\overline{\mathcal{F}}$라 하자. [\[스킴\] §스킴의 층 코호몰로지, ⁋보조정리 8](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#lem8){: data-lid="ild8d" }에 의하여 충분히 큰 $d$에 대해 $\overline{\mathcal{F}}(d)$는 유한 개의 global section으로 생성되므로, 전사인 morphism $\mathcal{O}(-d)^{\oplus m}\rightarrow\overline{\mathcal{F}}$가 존재한다. 이를 $X$로 제한하면 된다.
:::

::: 정리 4
$X$가 regular scheme이면 $X$ 위의 모든 coherent sheaf는 locally free sheaf들로 이루어진 유한 길이의 resolution을 갖고, $c_X:K_0(X)\rightarrow G_0(X)$는 isomorphism이다.
:::
::: 증명
$\mathcal{F}$를 coherent sheaf라 하자. [보조정리 3](#lem3){: data-lid="lu2i5" }을 반복하면 locally free sheaf들로 이루어진 resolution $\cdots\rightarrow\mathcal{E}_1\rightarrow\mathcal{E}_0\rightarrow\mathcal{F}\rightarrow 0$을 얻는다. $d=\dim X$라 하고 $\mathcal{Z}$를 이 resolution의 $d$번째 syzygy라 하면, 각 점 $x$에서 $\mathcal{O}_{X,x}$는 차원이 $d$ 이하인 regular local ring이므로 [\[가환대수학\] §호몰로지 차원, ⁋명제 13](/ko/math/commutative_algebra/homological_dimension#prop13){: data-lid="f5em8" }과 [\[가환대수학\] §호몰로지 차원, ⁋명제 2](/ko/math/commutative_algebra/homological_dimension#prop2){: data-lid="deg0x" }에 의하여 $\mathcal{Z}_x$는 projective이고, 따라서 free이다. $\mathcal{Z}$는 coherent이므로 locally free이고, $0\rightarrow\mathcal{Z}\rightarrow\mathcal{E}_{d-1}\rightarrow\cdots\rightarrow\mathcal{E}_0\rightarrow\mathcal{F}\rightarrow 0$이 원하는 resolution이다.

이제 유한 길이의 locally free resolution $\mathcal{E}_\bullet\rightarrow\mathcal{F}$에 대하여 $e(\mathcal{F})=\sum_i(-1)^i[\mathcal{E}_i]\in K_0(X)$로 두자. 이것이 resolution의 선택에 의존하지 않고 short exact sequence에 대해 additive임을 보이면, $e$는 homomorphism $G_0(X)\rightarrow K_0(X)$를 정의하고 이는 분명히 $c_X$의 역이다.

우선 두 resolution $\mathcal{E}_\bullet,\mathcal{E}_\bullet'\rightarrow\mathcal{F}$에 대하여, 이들로의 모든 항에서 전사인 chain map을 갖는 셋째 resolution $\mathcal{E}_\bullet''\rightarrow\mathcal{F}$가 존재함을 보이자. [보조정리 3](#lem3){: data-lid="wjsvd" }에 의하여 $\mathcal{E}_0\times_\mathcal{F}\mathcal{E}_0'$으로의 전사인 morphism을 갖는 locally free sheaf $\mathcal{E}_0''$을 잡는다. $\mathcal{E}_0$과 $\mathcal{E}_0'$에서 $\mathcal{F}$로의 morphism이 모두 전사이므로 $\mathcal{E}_0''\rightarrow\mathcal{E}_0$과 $\mathcal{E}_0''\rightarrow\mathcal{E}_0'$은 전사이고, $\mathcal{F}$로의 morphism들의 kernel을 $\mathcal{Z}_0,\mathcal{Z}_0',\mathcal{Z}_0''$이라 하면 $\mathcal{Z}_0''\rightarrow\mathcal{Z}_0\oplus\mathcal{Z}_0'$ 또한 전사이다. 다음 단계에서는 $\mathcal{Z}_0''\times_{\mathcal{Z}_0\oplus\mathcal{Z}_0'}(\mathcal{E}_1\oplus\mathcal{E}_1')$으로의 전사인 morphism을 갖는 locally free sheaf $\mathcal{E}_1''$을 잡는다. 그럼 $\mathcal{E}_1''$은 $\mathcal{Z}_0''$과 $\mathcal{E}_1\oplus\mathcal{E}_1'$으로 전사이다. $\mathcal{E}_1''\rightarrow\mathcal{Z}_0''$의 kernel $\mathcal{Z}_1''$에서 $\mathcal{Z}_1\oplus\mathcal{Z}_1'$으로의 morphism도 다시 전사이므로 이 과정을 반복할 수 있고, 충분히 큰 단계에서 syzygy가 locally free가 되면 이를 마지막 항으로 두어 멈춘다. 이제 $\mathcal{E}_\bullet''\rightarrow\mathcal{E}_\bullet$의 kernel은 locally free sheaf들로 이루어진 유한 길이의 exact complex이므로 $\sum_i(-1)^i[\mathcal{E}_i'']=\sum_i(-1)^i[\mathcal{E}_i]$이고, $\mathcal{E}_\bullet'$에 대해서도 마찬가지이다.

다음으로 short exact sequence $0\rightarrow\mathcal{F}'\rightarrow\mathcal{F}\rightarrow\mathcal{F}''\rightarrow 0$과 resolution $\mathcal{E}_\bullet''\rightarrow\mathcal{F}''$이 주어졌다 하자. 같은 방식으로 $\mathcal{F}\times_{\mathcal{F}''}\mathcal{E}_0''$으로의 전사인 morphism에서 출발하여 $\mathcal{F}$의 유한 길이의 locally free resolution $\mathcal{E}_\bullet$과 모든 항에서 전사인 chain map $\mathcal{E}_\bullet\rightarrow\mathcal{E}_\bullet''$을 얻는다. 그 kernel은 long exact sequence에 의하여 $\mathcal{F}'$의 locally free resolution이므로 $e(\mathcal{F})=e(\mathcal{F}')+e(\mathcal{F}'')$이다.
:::

[정리 4](#thm4){: data-lid="30d18" }의 isomorphism은 임의의 separated regular Noetherian scheme에서도 성립한다. 이 정리에 의하여 regular scheme $X$에서는 $G_0(X)$가 ring 구조를 갖는다. 두 coherent sheaf $\mathcal{F},\mathcal{G}$에 대하여 $\mathcal{F}$의 resolution에 $\mathcal{G}$를 tensor하면

$$[\mathcal{F}]\cdot[\mathcal{G}]=\sum_{i\geq 0}(-1)^i[\mathcal{T}or_i^{\mathcal{O}_X}(\mathcal{F},\mathcal{G})]$$

이다. [예시 2](#ex2){: data-lid="5r4n6" }에서 tensor product만으로는 곱이 정의되지 않았던 것을 higher Tor가 보정하는 것이다.

## Pullback과 pushforward

$K_0$와 $G_0$가 근본적으로 다른 점은 이들이 morphism에 대해 어떻게 움직이는지에 있다. Morphism $\varphi:X\rightarrow Y$에 대하여 locally free sheaf의 pullback은 locally free이고 short exact sequence를 보존하므로, ring homomorphism $\varphi^\ast:K_0(Y)\rightarrow K_0(X)$가 항상 정의된다. 반면 coherent sheaf의 pullback은 일반적으로 exact하지 않으므로 $\varphi^\ast:G_0(Y)\rightarrow G_0(X)$는 $\varphi$가 flat일 때에만 이 식으로 정의된다.

Pushforward의 경우에는 역할이 바뀐다. Proper morphism $\varphi:X\rightarrow Y$와 coherent sheaf $\mathcal{F}$에 대하여 higher direct image $R^i\varphi_\ast\mathcal{F}$는 모두 coherent이고, 충분히 큰 $i$에 대해서는 $0$이다. 여기서는 이 사실을 증명 없이 사용한다. 따라서

$$\varphi_\ast:G_0(X)\rightarrow G_0(Y);\qquad[\mathcal{F}]\mapsto\sum_{i\geq 0}(-1)^i[R^i\varphi_\ast\mathcal{F}]$$

로 정의할 수 있고, short exact sequence가 유도하는 $R^i\varphi_\ast$의 long exact sequence에 의하여 이는 잘 정의된 homomorphism이다. $Y=\Spec\mathbb{K}$이면 $G_0(Y)=\mathbb{Z}$이고 $\varphi_\ast[\mathcal{F}]$는 Euler characteristic $\rchi(X,\mathcal{F})=\sum_i(-1)^i\dim H^i(X,\mathcal{F})$이다. $\varphi$가 closed embedding이면 $\varphi_\ast$가 exact이므로 $\varphi_\ast[\mathcal{F}]=[\varphi_\ast\mathcal{F}]$이다.

::: 명제 5
$\varphi:X\rightarrow Y$를 proper morphism이라 하자.

1. Proper morphism $\psi:Y\rightarrow Z$에 대하여 $(\psi\circ\varphi)_\ast=\psi_\ast\circ\varphi_\ast$이다.
2. (Projection formula) $\alpha\in K_0(Y)$와 $\beta\in G_0(X)$에 대하여 $\varphi_\ast(\varphi^\ast\alpha\cdot\beta)=\alpha\cdot\varphi_\ast\beta$이다.
3. Flat morphism $\psi:Y'\rightarrow Y$에 대하여 $X'=X\times_YY'$이라 하고 $\psi':X'\rightarrow X$와 $\varphi':X'\rightarrow Y'$을 projection이라 하면, $\psi^\ast\circ\varphi_\ast=\varphi_\ast'\circ\psi'^\ast$이다.
:::
::: 증명
1. $Z$의 affine open subset마다 그 preimage들에 [\[대수다양체\] §층 코호몰로지, ⁋명제 19](/ko/math/algebraic_varieties/sheaf_cohomology#prop19){: data-lid="huo9b" }를 적용하여 얻는 spectral sequence $E_2^{p,q}=R^p\psi_\ast(R^q\varphi_\ast\mathcal{F})\Rightarrow R^{p+q}(\psi\circ\varphi)_\ast\mathcal{F}$를 생각하자. 각각의 page는 $0$이 아닌 항이 유한 개인 coherent sheaf들로 이루어지고, complex와 그 cohomology는 $G_0(Z)$에서 같은 alternating sum을 가지므로 $\sum_{p,q}(-1)^{p+q}[E_r^{p,q}]$는 $r$에 의존하지 않는다. $r=2$일 때 이는 $\psi_\ast\varphi_\ast[\mathcal{F}]$이고 $r=\infty$일 때 $(\psi\circ\varphi)_\ast[\mathcal{F}]$이다.
2. Locally free sheaf $\mathcal{E}$에 대하여 $R^i\varphi_\ast(\varphi^\ast\mathcal{E}\otimes\mathcal{F})\cong\mathcal{E}\otimes R^i\varphi_\ast\mathcal{F}$임을 보이면 된다. $i=0$일 때는 [\[스킴\] §준연접층, ⁋명제 17](/ko/math/scheme_theory/quasicoherent_sheaves#prop17){: data-lid="l0u7r" }이다. 일반적인 $i$에 대해서도 자연스러운 morphism이 있고, 이것이 isomorphism이라는 것은 $Y$ 위에서 국소적인 문제이므로 $\mathcal{E}$가 free인 자명한 경우로 환원된다.
3. $\psi^\ast R^i\varphi_\ast\mathcal{F}\cong R^i\varphi_\ast'(\psi'^\ast\mathcal{F})$임을 보이면 된다. $Y=\Spec A$, $Y'=\Spec A'$이라 해도 된다. $X$의 유한한 affine open covering에 대한 $\mathcal{F}$의 Čech complex에 $A'$을 tensor하면 $X'$ 위의 $\psi'^\ast\mathcal{F}$의 Čech complex를 얻고, $A'$은 flat $A$-module이므로 cohomology를 취하는 것은 $A'$을 tensor하는 것과 commute한다.
:::

이와 같이 $K_0$는 pullback과 곱을, $G_0$는 proper pushforward를 갖는다. $\mathcal{E}$가 locally free라 해도 $R^i\varphi_\ast\mathcal{E}$는 일반적으로 locally free가 아니므로 $K_0$ 위의 pushforward는 정의되지 않는다. 이는 단순한 구성의 문제가 아니다. [예시 2](#ex2){: data-lid="95a3y" }의 $X$와 closed point의 inclusion $\iota:\Spec\kappa\rightarrow X$에 대하여 $\iota_\ast[\mathcal{O}_{\Spec\kappa}]=[\kappa]$는 $c_X$의 image에 속하지 않으므로, $c_X\circ\iota_!=\iota_\ast\circ c_{\Spec\kappa}$를 만족하는 homomorphism $\iota_!:K_0(\Spec\kappa)\rightarrow K_0(X)$는 존재하지 않는다.

반면 $Y$가 regular이면 [정리 4](#thm4){: data-lid="2t7c5" }에 의하여 $\varphi$가 proper일 때

$$\varphi_!=c_Y^{-1}\circ\varphi_\ast\circ c_X:K_0(X)\rightarrow K_0(Y)$$

를 정의할 수 있다. 이 때 $X$가 regular일 필요는 없다. Singular scheme 위에서 $K$-theory의 계산을 할 때에는 $K_0$와 $G_0$의 구분이 실제로 필요하다. 가령 $\mathbb{K}$ 위의 proper scheme $X$와 morphism $f:X\rightarrow Y$가 주어졌다 하고, $\alpha\in K_0(Y)$와 $\beta\in G_0(X)$를 택하자. $f^\ast\alpha$는 $K_0(X)$에 속하고 $X$의 structure sheaf와 같은 coherent sheaf의 class $\beta$는 $G_0(X)$에 속하므로, 이들의 곱 $f^\ast\alpha\cdot\beta$는 $G_0(X)$의 $K_0(X)$-module 구조로 주어지는 $G_0(X)$의 원소이다. 이를 $\Spec\mathbb{K}$로 pushforward하면 정수를 얻는다.

## Localization sequence

$G_0$는 closed subscheme과 그 complement로 분해하여 계산할 수 있다. 다음은 Chow group의 localization exact sequence에 해당하는 결과이다. ([\[대수다양체\] §저우 군, ⁋명제 8](/ko/math/algebraic_varieties/chow_groups#prop8){: data-lid="04wf1" })

::: 정리 6 (Localization sequence)
Scheme $X$의 closed subscheme $\iota:Z\rightarrow X$와 그 complement $j:U\rightarrow X$에 대하여, 다음의 sequence

$$G_0(Z)\overset{\iota_\ast}{\rightarrow}G_0(X)\overset{j^\ast}{\rightarrow}G_0(U)\rightarrow 0$$

은 exact이다.
:::
::: 증명
$U$ 위에서 $\iota_\ast\mathcal{F}$는 $0$이므로 $j^\ast\iota_\ast=0$이다. 우선 $\mathcal{F}\vert_U=0$인 $X$ 위의 coherent sheaf $\mathcal{F}$에 대하여 $[\mathcal{F}]$가 $\iota_\ast$의 image에 속함을 보이자. $Z$의 ideal sheaf를 $\mathcal{I}$라 하자. 각각의 affine open subset $\Spec A$에서 $\mathcal{I}$에 대응하는 ideal의 원소 $f$에 대하여, $\mathcal{F}$에 대응하는 module의 $f$에서의 localization은 $0$이므로 $f$의 적당한 거듭제곱이 이 module을 소멸시킨다. $X$가 Noetherian이므로 적당한 $n$에 대하여 $\mathcal{I}^n\mathcal{F}=0$이고, $\mathcal{I}^k\mathcal{F}/\mathcal{I}^{k+1}\mathcal{F}$는 $\mathcal{I}$에 의해 소멸하므로 $Z$ 위의 coherent sheaf의 pushforward이다. 따라서 $[\mathcal{F}]=\sum_{k<n}[\mathcal{I}^k\mathcal{F}/\mathcal{I}^{k+1}\mathcal{F}]\in\im\iota_\ast$이다.

$C=G_0(X)/\im\iota_\ast$라 하고, $j^\ast$가 유도하는 $C\rightarrow G_0(U)$의 역을 구성하자. $U$ 위의 coherent sheaf $\mathcal{F}$에 대하여 [보조정리 3](#lem3){: data-lid="4082g" }에 의하여 $\mathcal{F}'\vert_U\cong\mathcal{F}$인 $X$ 위의 coherent sheaf $\mathcal{F}'$을 잡고 $s(\mathcal{F})=[\mathcal{F}']\in C$로 둔다. $\mathcal{F}''$이 또 다른 extension이면, isomorphism $\mathcal{F}'\vert_U\cong\mathcal{F}''\vert_U$의 graph를 확장하는 coherent subsheaf $\mathcal{G}\subseteq\mathcal{F}'\oplus\mathcal{F}''$이 존재한다. $\mathcal{G}\rightarrow\mathcal{F}'$과 $\mathcal{G}\rightarrow\mathcal{F}''$은 $U$ 위에서 isomorphism이므로 그 kernel과 cokernel은 $U$ 위에서 $0$이고, 위에서 보인 것에 의하여 $C$에서 $[\mathcal{F}']=[\mathcal{G}]=[\mathcal{F}'']$이다. 즉 $s(\mathcal{F})$는 extension의 선택에 의존하지 않는다. $U$ 위의 short exact sequence $0\rightarrow\mathcal{A}\rightarrow\mathcal{F}\rightarrow\mathcal{B}\rightarrow 0$이 주어지면, $\mathcal{F}$의 extension $\mathcal{F}'$과 $\mathcal{A}$를 확장하는 coherent subsheaf $\mathcal{A}'\subseteq\mathcal{F}'$을 잡아 $\mathcal{F}'/\mathcal{A}'$을 $\mathcal{B}$의 extension으로 사용할 수 있으므로 $s$는 additive이다. 따라서 $s$는 homomorphism $G_0(U)\rightarrow C$를 정의하고, 이는 $C\rightarrow G_0(U)$의 역이다.
:::

첫째 homomorphism $\iota_\ast$는 일반적으로 단사가 아니며, 이 sequence를 왼쪽으로 연장하는 것이 higher algebraic $K$-theory이다. $X$와 $U$가 regular라 해도 $Z$는 그렇지 않을 수 있고 이 때 $c_Z$가 전사라는 보장이 없으므로, [정리 6](#thm6){: data-lid="v0ayw" }의 $G_0(Z)$를 $K_0(Z)$로 바꿀 수는 없다.

## 사영다발

Scheme $X$ 위의 rank $n\geq 1$ vector bundle $\mathcal{E}$에 대하여, $\pi:\mathbb{P}(\mathcal{E})\rightarrow X$를 $\mathcal{E}$의 fiber 안의 직선들을 parametrize하는 projective bundle이라 하고 그 tautological line bundle을 $\mathcal{L}\subseteq\pi^\ast\mathcal{E}$라 하자. 이는 [§Splitting principle과 Thom isomorphism, ⁋정리 2](/ko/math/k-theory/thom_isomorphism#thm2){: data-lid="hga46" }에서와 같은 관례이고, $\mathcal{L}=\mathcal{O}(-1)$이며

$$\pi_\ast\mathcal{O}(d)\cong\Sym^d(\mathcal{E}^\vee)\qquad(d\geq 0)$$

이다. Fiber의 quotient line을 parametrize하는 관례에서는 이 공간을 $\mathbb{P}(\mathcal{E}^\vee)$로 적는다. [\[스킴\] §스킴의 층 코호몰로지, ⁋정리 7](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm7){: data-lid="sol9d" }을 $X$의 affine open subset마다 적용하자. 그 증명에서 Čech complex의 cohomology는 monomial마다 따로 계산되므로, 임의의 module을 tensor하는 것과 commute한다. 따라서 $X$ 위의 coherent sheaf $\mathcal{F}$에 대하여

$$\pi_\ast\bigl(\pi^\ast[\mathcal{F}]\cdot[\mathcal{L}]^i\bigr)=\begin{cases}[\mathcal{F}]&\text{if $i=0$}\\0&\text{if $0<i<n$}\end{cases}\tag{2}$$

를 얻는다. 이로부터 다음을 보일 수 있다.

::: 정리 7
Scheme $X$ 위의 rank $n\geq 1$ vector bundle $\mathcal{E}$에 대하여

$$G_0(X)^{\oplus n}\rightarrow G_0(\mathbb{P}(\mathcal{E}));\qquad(\alpha_0,\ldots,\alpha_{n-1})\mapsto\sum_{i=0}^{n-1}\pi^\ast\alpha_i\cdot[\mathcal{L}]^i$$

은 isomorphism이다. 특히 $X$가 regular이면 $\y\mapsto[\mathcal{L}]$은 ring isomorphism

$$K_0(X)[\y]\Big/\Bigl(\sum_{i=0}^n(-1)^i\Bigl[\bigwedge\nolimits^i\mathcal{E}\Bigr]\y^{n-i}\Bigr)\cong K_0(\mathbb{P}(\mathcal{E}))$$

를 정의한다.
:::
::: 증명
$P=\mathbb{P}(\mathcal{E})$라 하자. 단사임을 먼저 보이자. $\sum_i\pi^\ast\alpha_i\cdot[\mathcal{L}]^i=0$이고 모든 $\alpha_i$가 $0$인 것은 아니라 하고, $\alpha_k\neq 0$인 가장 작은 $k$를 잡자. 양변에 $[\mathcal{L}]^{-k}$를 곱하고 $\pi_\ast$를 취하면 (2)에 의하여 $\alpha_k=0$이 되어 모순이다.

전사임을 보이기 위해 diagonal $\Delta\subseteq P\times_XP$의 structure sheaf의 resolution을 사용하자. $\mathcal{Q}=\pi^\ast\mathcal{E}/\mathcal{L}$은 rank $n-1$ vector bundle이다. $P\times_XP$ 위의 합성

$$\pr_1^\ast\mathcal{L}\hookrightarrow\pr_1^\ast\pi^\ast\mathcal{E}=\pr_2^\ast\pi^\ast\mathcal{E}\rightarrow\pr_2^\ast\mathcal{Q}$$

는 vector bundle $\mathcal{H}=\pr_1^\ast\mathcal{L}^\vee\otimes\pr_2^\ast\mathcal{Q}$의 global section $\sigma$를 정의하고, $\sigma$가 $0$이 되는 것은 두 직선이 같은 것과 동치이다. $\mathcal{E}$가 trivial인 $X$의 affine open subset $\Spec A$ 위에서 $\Delta$의 근방의 coordinate를 두 직선 $(1,a_1,\ldots,a_{n-1})$과 $(1,b_1,\ldots,b_{n-1})$로 잡으면 $\sigma$의 성분은 $a_i-b_i$이므로 이들은 regular sequence이고, 그 zero locus는 scheme으로서 $\Delta$이다. 따라서 [\[가환대수학\] §코쥴 복합체, ⁋따름정리 8](/ko/math/commutative_algebra/koszul_complex#cor8){: data-lid="qseuw" }에 의하여 Koszul complex

$$0\rightarrow\bigwedge\nolimits^{n-1}\mathcal{H}^\vee\rightarrow\cdots\rightarrow\mathcal{H}^\vee\rightarrow\mathcal{O}_{P\times_XP}\rightarrow\mathcal{O}_\Delta\rightarrow 0\tag{3}$$

은 $\Delta$의 근방에서 exact이고, $\sigma\neq 0$인 곳에서도 exact이다. 여기서 $\bigwedge^i\mathcal{H}^\vee\cong\pr_1^\ast\mathcal{L}^{\otimes i}\otimes\pr_2^\ast\bigwedge^i\mathcal{Q}^\vee$이다.

$\mathcal{F}$를 $P$ 위의 coherent sheaf라 하자. (3)의 모든 항은 $\pr_2$에 대하여 flat이므로, (3)에 $\pr_2^\ast\mathcal{F}$를 tensor한 것도 exact이고 그 마지막 항은 diagonal embedding에 의한 $\mathcal{F}$의 pushforward이다. 이것의 $\pr_1$에 의한 pushforward는 $\mathcal{F}$이므로, $\pr_1$에 의한 pushforward를 취하고 [명제 5](#prop5){: data-lid="g95db" }를 사용하면

$$\begin{aligned}[\mathcal{F}]&=\sum_{i=0}^{n-1}(-1)^i\pr_{1\ast}\Bigl(\pr_1^\ast[\mathcal{L}]^i\cdot\pr_2^\ast\Bigl(\Bigl[\bigwedge\nolimits^i\mathcal{Q}^\vee\Bigr]\cdot[\mathcal{F}]\Bigr)\Bigr)\\&=\sum_{i=0}^{n-1}(-1)^i[\mathcal{L}]^i\cdot\pi^\ast\pi_\ast\Bigl(\Bigl[\bigwedge\nolimits^i\mathcal{Q}^\vee\Bigr]\cdot[\mathcal{F}]\Bigr)\end{aligned}$$

이다. 이는 주어진 homomorphism의 image에 속한다.

$X$가 regular이면 $P$도 regular이므로 [정리 4](#thm4){: data-lid="3xba7" }에 의하여 $K_0(P)$는 $1,[\mathcal{L}],\ldots,[\mathcal{L}]^{n-1}$을 basis로 갖는 free $K_0(X)$-module이다. $0\rightarrow\mathcal{L}\rightarrow\pi^\ast\mathcal{E}\rightarrow\mathcal{Q}\rightarrow 0$에 (1)을 적용하면 $\pi^\ast\lambda_t(\mathcal{E})=(1+[\mathcal{L}]t)\lambda_t(\mathcal{Q})$이고, $t=-[\mathcal{L}]^{-1}$을 대입한 후 $[\mathcal{L}]^n$을 곱하면 $\sum_i(-1)^i[\bigwedge^i\mathcal{E}][\mathcal{L}]^{n-i}=0$이다. 이 관계식은 $[\mathcal{L}]$에 대한 최고차항의 계수가 $1$인 degree $n$의 polynomial이므로 원하는 isomorphism을 얻는다.
:::

이는 topological $K$-theory에서의 식과 같은 꼴이다. $K_0$에 대한 주장은 $X$가 regular라는 가정 없이도 성립하지만, 그 증명에는 $\pi_\ast$가 locally free sheaf를 보존하는 경우로 환원하는 별도의 논증이 필요하다.

::: 예시 8
$X=\Spec\mathbb{K}$이면 $K_0(X)=\mathbb{Z}$이므로 [정리 7](#thm7){: data-lid="0m03o" }에 의하여 $x=[\mathcal{O}(-1)]-1$에 대하여

$$K_0(\mathbb{P}^n)=\mathbb{Z}[x]/(x^{n+1})$$

이다. Hyperplane $\mathbb{P}^{n-1}\subseteq\mathbb{P}^n$에 대한 exact sequence $0\rightarrow\mathcal{O}(-1)\rightarrow\mathcal{O}\rightarrow\mathcal{O}_{\mathbb{P}^{n-1}}\rightarrow 0$으로부터 $[\mathcal{O}_{\mathbb{P}^{n-1}}]=-x$이고, 더 일반적으로 codimension $k$인 linear subspace $\Lambda$에 대하여 $[\mathcal{O}_\Lambda]=(-x)^k$이다. 이는 $\Lambda$를 정의하는 $k$개의 linear form의 Koszul complex가 $\mathcal{O}_\Lambda$의 resolution이기 때문이다.

[정리 6](#thm6){: data-lid="zfbq6" }을 $\mathbb{P}^{n-1}\subseteq\mathbb{P}^n$과 그 complement $\mathbb{A}^n$에 적용하면, $G_0(\mathbb{P}^{n-1})$은 linear subspace들의 structure sheaf의 class로 생성되므로 $\iota_\ast$의 image는 $x$로 생성되는 ideal이고

$$K_0(\mathbb{A}^n)\cong\mathbb{Z}[x]/(x)=\mathbb{Z}$$

이다. 즉 $\mathbb{K}[\x_1,\ldots,\x_n]$ 위의 모든 finitely generated projective module $M$은 적당한 $a,b\geq 0$에 대하여 $M\oplus A^a\cong A^b$를 만족한다. 여기서 $A=\mathbb{K}[\x_1,\ldots,\x_n]$이고, affine scheme 위에서는 locally free sheaf들의 short exact sequence가 split한다는 사실을 사용하였다.
:::

## Koszul resolution과 Thom class

[정리 7](#thm7){: data-lid="2e5wd" }의 증명에서 사용한 Koszul complex는 vector bundle의 section이 정의하는 subscheme의 class를 계산해 준다. Vector bundle $\mathcal{E}$의 section $\sigma$가 *regular*하다는 것은 $\mathcal{E}$의 local trivialization에 대한 $\sigma$의 성분들이 그 zero locus의 각 점의 local ring에서 regular sequence인 것이다.

::: 명제 9
Scheme $X$ 위의 rank $n$ vector bundle $\mathcal{E}$의 regular section $\sigma$의 zero locus를 $\iota:Z\rightarrow X$라 하자. 그럼 $G_0(X)$에서

$$\iota_\ast[\mathcal{O}_Z]=\lambda_{-1}(\mathcal{E}^\vee)$$

이고, $\alpha\in K_0(X)$에 대하여 $\iota_\ast(\iota^\ast\alpha\cdot[\mathcal{O}_Z])=\alpha\cdot\lambda_{-1}(\mathcal{E}^\vee)$이다.
:::
::: 증명
$\sigma$는 $\mathcal{O}_X$-linear map $\mathcal{E}^\vee\rightarrow\mathcal{O}_X$를 정의하고 그 image는 $Z$의 ideal sheaf이다. 이로부터 정의되는 Koszul complex

$$0\rightarrow\bigwedge\nolimits^n\mathcal{E}^\vee\rightarrow\cdots\rightarrow\mathcal{E}^\vee\rightarrow\mathcal{O}_X\rightarrow\iota_\ast\mathcal{O}_Z\rightarrow 0$$

은 $Z$의 점에서는 [\[가환대수학\] §코쥴 복합체, ⁋따름정리 8](/ko/math/commutative_algebra/koszul_complex#cor8){: data-lid="o2vdg" }에 의하여 exact이고, 그 밖의 점에서는 $\sigma$의 성분 중 하나가 unit이므로 exact이다. 이것이 첫째 식이고, 둘째 식은 [명제 5](#prop5){: data-lid="65kco" }의 projection formula이다.
:::

여기에 나타나는 것은 $\lambda_{-1}(\mathcal{E})$가 아니라 $\lambda_{-1}(\mathcal{E}^\vee)$이다. 이는 [§Splitting principle과 Thom isomorphism, ⁋정리 6](/ko/math/k-theory/thom_isomorphism#thm6){: data-lid="bsfaj" }의 Thom class $u_E$가 zero section 위에서 $\lambda_{-1}(E)$로 제한되었던 것과 다르므로, 둘의 관계를 확인해 두자. $P=\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)$ 위에서 합성 $\mathcal{L}\hookrightarrow\pi^\ast(\mathcal{E}\oplus\mathcal{O}_X)\rightarrow\pi^\ast\mathcal{E}$는 vector bundle $\pi^\ast\mathcal{E}\otimes\mathcal{L}^\vee$의 section을 정의하고, 이는 직선이 $\mathcal{O}_X$와 같은 곳, 즉 zero section $\iota:X\rightarrow P$에서만 $0$이 된다. $\mathcal{E}$의 fiber의 coordinate를 사용하면 이 section은 regular하므로, [명제 9](#prop9){: data-lid="0dybw" }에 의하여 zero section의 structure sheaf의 class는

$$\iota_\ast[\mathcal{O}_X]=\lambda_{-1}(\pi^\ast\mathcal{E}^\vee\otimes\mathcal{L})=\sum_{i=0}^n(-1)^i\Bigl[\bigwedge\nolimits^i\mathcal{E}^\vee\Bigr][\mathcal{L}]^i\tag{4}$$

이다. $\bigwedge^i\mathcal{E}^\vee\cong\bigwedge^{n-i}\mathcal{E}\otimes(\bigwedge^n\mathcal{E})^\vee$이므로 이는

$$(-1)^n\Bigl[\bigwedge\nolimits^n\mathcal{E}\Bigr]^{-1}\sum_{i=0}^n(-1)^i\Bigl[\bigwedge\nolimits^i\mathcal{E}\Bigr][\mathcal{L}]^{n-i}$$

와 같다. 합으로 주어진 부분이 $u_E$의 image $p_E([L])$이므로, zero section의 structure sheaf에 대응하는 것은 $u_E$에 unit을 곱한 [§Chern character, ⁋명제 9](/ko/math/k-theory/chern_character#prop9){: data-lid="69oea" }의 Thom class $u_E'=(-1)^n[\lambda^n(E)]^{-1}u_E$이다. 두 관례는 $K_0(X)$의 unit만큼만 다르므로 Thom isomorphism의 성립 여부에는 영향이 없지만, pushforward와 호환되는 것은 $u_E'$이다.

## Grothendieck–Riemann–Roch 정리

이제 $\mathbb{K}$가 algebraically closed field라 하고, smooth quasi-projective variety $X$의 Chow ring을 $A^\bullet(X)$, $A^\bullet(X)_\mathbb{Q}=A^\bullet(X)\otimes\mathbb{Q}$로 적자. [\[대수다양체\] §Todd Class, ⁋명제 2](/ko/math/algebraic_varieties/todd_class#prop2){: data-lid="v3x86" }에 의하여 Chern character는 ring homomorphism

$$\operatorname{ch}:K_0(X)\rightarrow A^\bullet(X)_\mathbb{Q}$$

를 정의하고, 이는 pullback과 호환된다. 그러나 proper pushforward와는 호환되지 않으며, 그 차이를 정확히 기술하는 것이 다음 정리이다. Smooth variety는 regular이므로 $\varphi_!$이 정의된다.

::: 정리 10 (Grothendieck–Riemann–Roch)
Smooth quasi-projective variety들 사이의 proper morphism $\varphi:X\rightarrow Y$에 대하여 다음의 diagram

{% diagram Math/K_Theory/Algebraic_K_Theory-1.svg width="13.35em" alt="Grothendieck–Riemann–Roch의 commutative square" %}

은 commute한다. 즉 모든 $\alpha\in K_0(X)$에 대하여

$$\operatorname{ch}(\varphi_!\alpha)\operatorname{td}(T_Y)=\varphi_\ast\bigl(\operatorname{ch}(\alpha)\operatorname{td}(T_X)\bigr)$$

이다.
:::

$Y=\Spec\mathbb{K}$이면 이는 Hirzebruch–Riemann–Roch 정리이다. [정리 10](#thm10){: data-lid="rb9j2" }은 $X$와 $Y$가 projective인 경우에 [\[대수다양체\] §Hirzebruch-Riemann-Roch, ⁋정리 5](/ko/math/algebraic_varieties/hirzebruch_riemann_roch#thm5){: data-lid="nws8k" }에서 살펴보았고, 여기서도 일반적인 증명은 하지 않는다. 다만 두 가지 기본적인 경우는 앞에서 얻은 식들로 직접 확인할 수 있으며, 이로부터 Todd class가 나타나는 이유를 볼 수 있다.

::: 명제 11
[정리 10](#thm10){: data-lid="0te62" }은 smooth quasi-projective variety $X$ 위의 rank $n$ vector bundle $\mathcal{E}$에 대한 다음의 두 morphism에 대하여 성립한다.

1. Zero section $\iota:X\rightarrow\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)$.
2. Projection $\pi:\mathbb{P}(\mathcal{E})\rightarrow X$.
:::
::: 증명
[\[교차이론\] §Segre class와 Chern class, ⁋명제 8](/ko/math/intersection_theory/chern_classes#prop8){: data-lid="46670" }에 의하여 $\mathcal{E}$가 line bundle들을 quotient로 갖는 filtration을 갖는 경우로 환원할 수 있으므로, $\mathcal{E}$의 Chern root들을 $x_1,\ldots,x_n$이라 하고, $\ell=c_1(\mathcal{L})$로 두자.

1. $P=\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)$, $\mathcal{N}=\pi^\ast\mathcal{E}\otimes\mathcal{L}^\vee$라 하자. $\pi\circ\iota=\id_X$이므로 $\alpha=\iota^\ast\pi^\ast\alpha$이고, [명제 9](#prop9){: data-lid="2zutu" }에 의하여 $\iota_!\alpha=\pi^\ast\alpha\cdot\lambda_{-1}(\mathcal{N}^\vee)$이다. $\mathcal{N}$의 Chern root를 $y_i=x_i-\ell$이라 하면

    $$\operatorname{ch}\bigl(\lambda_{-1}(\mathcal{N}^\vee)\bigr)=\prod_{i=1}^n(1-e^{-y_i})=\prod_{i=1}^ny_i\cdot\prod_{i=1}^n\frac{1-e^{-y_i}}{y_i}=c_n(\mathcal{N})\operatorname{td}(\mathcal{N})^{-1}$$

    이다. $\iota(X)$는 $\mathcal{N}$의 regular section의 zero locus이므로 [\[교차이론\] §Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="0xivo" }에 의하여 $\iota_\ast[X]=c_n(\mathcal{N})$이다. 또 $\iota(X)$의 ideal sheaf를 $\mathcal{I}$라 하면 이 section이 정의하는 $\mathcal{N}^\vee\rightarrow\mathcal{I}$는 isomorphism $\iota^\ast\mathcal{N}^\vee\cong\mathcal{I}/\mathcal{I}^2$를 유도하고 $\iota^\ast\mathcal{L}\cong\mathcal{O}_X$이므로, $\iota$의 normal bundle은 $\iota^\ast\mathcal{N}\cong\mathcal{E}$이다. 그러므로 $\operatorname{td}(T_X)=\iota^\ast(\operatorname{td}(T_P)\operatorname{td}(\mathcal{N})^{-1})$이다. 따라서 [\[대수다양체\] §교차곱, ⁋명제 14](/ko/math/algebraic_varieties/intersection_product#prop14){: data-lid="45w6g" }에 의하여

    $$\begin{aligned}\iota_\ast\bigl(\operatorname{ch}(\alpha)\operatorname{td}(T_X)\bigr)&=\operatorname{ch}(\pi^\ast\alpha)\operatorname{td}(T_P)\operatorname{td}(\mathcal{N})^{-1}\cdot\iota_\ast[X]\\&=\operatorname{ch}(\pi^\ast\alpha)\operatorname{ch}\bigl(\lambda_{-1}(\mathcal{N}^\vee)\bigr)\operatorname{td}(T_P)=\operatorname{ch}(\iota_!\alpha)\operatorname{td}(T_P)\end{aligned}$$

    이다.
2. $P=\mathbb{P}(\mathcal{E})$라 하자. [정리 7](#thm7){: data-lid="9g7e6" }과 양변의 projection formula에 의하여 $\alpha=[\mathcal{L}]^i$, $0\leq i<n$인 경우만 보이면 된다. (2)에 의하여 $\pi_![\mathcal{L}]^i$는 $i=0$이면 $1$, 아니면 $0$이다. 한편 relative tangent bundle은 $\mathcal{L}^\vee\otimes\mathcal{Q}$이고 exact sequence $0\rightarrow\mathcal{O}_P\rightarrow\pi^\ast\mathcal{E}\otimes\mathcal{L}^\vee\rightarrow\mathcal{L}^\vee\otimes\mathcal{Q}\rightarrow 0$이 있으므로, 보여야 할 식은

    $$\pi_\ast\Bigl(e^{i\ell}\prod_{k=1}^n\frac{x_k-\ell}{1-e^{-(x_k-\ell)}}\Bigr)=\begin{cases}1&\text{if $i=0$}\\0&\text{if $0<i<n$}\end{cases}\tag{5}$$

    이다.

    [\[교차이론\] §사영다발과 벡터다발의 Chow group, ⁋정리 2](/ko/math/intersection_theory/projective_bundles#thm2){: data-lid="uezam" }에 의하여 $A^\bullet(P)$는 $1,\ell,\ldots,\ell^{n-1}$을 basis로 갖는 free $A^\bullet(X)$-module이다. Inclusion $\mathcal{L}\subseteq\pi^\ast\mathcal{E}$는 $\pi^\ast\mathcal{E}\otimes\mathcal{L}^\vee$의 어디에서도 $0$이 되지 않는 section을 정의하므로, [\[교차이론\] §Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="45t3m" }에 의하여 $\prod_k(x_k-\ell)=0$이다. 또 $0\leq m<n-1$이면 차원에 의하여 $\pi_\ast(\ell^m)=0$이고, $-\ell$의 fiber로의 restriction은 hyperplane의 class이므로 $\pi_\ast((-\ell)^{n-1})=1$이다. $\ell$에 대한 멱급수 $g$에 대하여 $\pi_\ast(g(\ell))$은 이 사실들만으로 결정되므로, $x_1,\ldots,x_n$이 서로 독립인 변수인 경우에 $\mathbb{Q}[[x_1,\ldots,x_n]]$에서 이를 계산한 후 실제의 $x_k$들을 대입해도 된다. 이 때

    $$\pi_\ast(g(\ell))=\sum_{j=1}^n\frac{g(x_j)}{\prod_{k\neq j}(x_k-x_j)}$$

    이다. 실제로 우변은 $g$가 $\prod_k(x_k-\ell)$의 배수이면 $0$이고, $g=(-\ell)^m$이면 Lagrange interpolation에 의하여 $0\leq m<n-1$일 때 $0$, $m=n-1$일 때 $1$이므로 좌변과 같다. 이를 (5)의 좌변에 적용하면, $\ell=x_j$에서 $k=j$인 factor의 값은 $1$이므로

    $$\sum_{j=1}^n\frac{e^{ix_j}}{\prod_{k\neq j}(1-e^{x_j-x_k})}$$

    를 얻는다. $t_j=e^{x_j}$로 두면 이는 $\sum_jt_j^i/\prod_{k\neq j}(1-t_jt_k^{-1})$이다. 이는 [§Equivariant K-이론, ⁋명제 10](/ko/math/k-theory/equivariant_k_theory#prop10){: data-lid="t4ssk" }에서 character의 개수가 $n$인 경우의 $\Phi([L^\vee]^{-i})$를 나타내는 식과 같으므로, 그 값은 $i=0$이면 $1$, $0<i<n$이면 $0$이다.
:::

첫째 경우의 계산은 [§Chern character](/ko/math/k-theory/chern_character){: data-lid="cbifo" }의 식 $\operatorname{ch}(\lambda_{-1}(E^\vee))=c_n(E)\operatorname{td}(E)^{-1}$과 같은 것이다. 즉 Todd class는 $K$-theory와 cohomology에서 zero section의 class가 서로 다르다는 데에서 온다. 두 proper morphism에 대하여 [정리 10](#thm10){: data-lid="dbdsp" }이 성립하면 [명제 5](#prop5){: data-lid="6nti0" }에 의하여 그 합성에 대해서도 성립한다. Quasi-projective variety 사이의 임의의 proper morphism $\varphi:X\rightarrow Y$는 closed embedding $X\rightarrow\mathbb{P}^m\times Y$와 projection $\mathbb{P}^m\times Y\rightarrow Y$의 합성이고 뒤의 것은 [명제 11](#prop11){: data-lid="73asm" }의 둘째 경우이므로, 일반적인 증명에서 남는 것은 closed embedding이다. 이 경우는 [\[교차이론\] §Normal cone으로의 deformation, ⁋정리 1](/ko/math/intersection_theory/deformation_to_the_normal_cone#thm1){: data-lid="qtqnw" }을 통해 zero section의 경우로 환원된다.

::: 예시 12
$\varphi:C\rightarrow C'$을 smooth projective curve들 사이의 degree $m$인 finite morphism이라 하고, $C$와 $C'$의 genus를 각각 $g$와 $g'$이라 하자. $\varphi$는 finite이므로 $R^i\varphi_\ast=0$ ($i>0$)이고, $\varphi$가 flat이므로 $\varphi_\ast\mathcal{O}_C$는 rank $m$ vector bundle이다. $\operatorname{td}(T_C)=1+\frac{1}{2}c_1(T_C)$의 $A^1(C)_\mathbb{Q}$-성분의 degree는 $1-g$이므로, [정리 10](#thm10){: data-lid="j7sph" }을 $\alpha=1$에 적용하고 $A^1(C')_\mathbb{Q}$-성분의 degree를 비교하면

$$\deg(\varphi_\ast\mathcal{O}_C)+m(1-g')=1-g$$

이다. 가령 $C'=\mathbb{P}^1$이면 $\deg(\varphi_\ast\mathcal{O}_C)=1-g-m$이다. $g=0$이고 $\varphi:\mathbb{P}^1\rightarrow\mathbb{P}^1$의 degree가 $2$이면 이 값은 $-1$이다. 실제로 $\mathbb{P}^1$ 위의 모든 vector bundle은 line bundle들의 direct sum이므로 $H^0(\mathbb{P}^1,\varphi_\ast\mathcal{O})=\mathbb{K}$와 $H^1(\mathbb{P}^1,\varphi_\ast\mathcal{O})=0$으로부터 $\varphi_\ast\mathcal{O}\cong\mathcal{O}\oplus\mathcal{O}(-1)$이다. 반면 $\varphi_\ast(\operatorname{ch}(\mathcal{O}_C))=\varphi_\ast[C]=m$은 $A^1(C')_\mathbb{Q}$-성분을 갖지 않으므로, Todd class 없이 $\operatorname{ch}(\varphi_!\alpha)=\varphi_\ast\operatorname{ch}(\alpha)$라 할 수는 없다.
:::

---

**참고문헌**

**[BS]** A. Borel and J.-P. Serre, *Le théorème de Riemann–Roch*, Bulletin de la Société Mathématique de France 86 (1958), 97–136.  
**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Wei]** C. A. Weibel, *The K-book: An Introduction to Algebraic K-theory*, Graduate Studies in Mathematics 145, American Mathematical Society, 2013.  
