---
title: "Hirzebruch-Riemann-Roch"
description: "Hirzebruch-Riemann-Roch 정리로 smooth projective variety 위의 coherent sheaf의 Euler characteristic을 계산하는 방법을 다룬다."
permalink: /ko/math/algebraic_varieties/hirzebruch_riemann_roch
excerpt: "Hirzebruch-Riemann-Roch 정리와 그 특수한 경우들"
categories: [Math / Algebraic Varieties]
sidebar:
    nav: "algebraic_varieties-ko"
date: 2026-05-07
weight: 24
published: false
---

Riemann-Roch 정리는 algebraic geometry의 핵심 정리 중 하나로, 주어진 variety 위의 sheaf의 cohomology에 대한 정보를 그 variety의 기하학적 불변량으로 계산하는 공식을 제공한다. Curve에서의 classical Riemann-Roch 정리는 divisor의 degree와 curve의 genus만을 사용하여 Euler characteristic을 계산하며, surface로의 일반화에서는 intersection number가 추가적으로 등장한다. Hirzebruch는 이러한 저차원의 결과들을 통일적인 공식으로 일반화하여, 임의의 차원을 갖는 smooth projective variety 위의 coherent sheaf에 대한 Riemann-Roch 공식을 얻었다. 본 글에서는 이 **Hirzebruch-Riemann-Roch (HRR)** 정리를 서술하고, 저차원으로의 환원, 증명의 개요, 그리고 구체적인 계산 예시를 다룬다.

::: 정의 1
Smooth projective variety $X$ 위의 coherent sheaf $\mathcal{F}$에 대하여, 그 **Euler characteristic** $\chi(X,\mathcal{F})$를

$$\chi(X,\mathcal{F})=\sum_{i\geq 0}(-1)^i\dim H^i(X,\mathcal{F})$$

으로 정의한다. $X$가 projective이고 $\mathcal{F}$가 coherent이므로 각 cohomology group이 finite dimensional이며, $i>\dim X$에서는 소멸하므로 위의 합은 유한합이다.
:::

HRR 정리의 좌변은 바로 이 Euler characteristic이며, 우변은 $X$의 intersection theory 위에서의 적분으로 주어진다. 이를 위해서는 Chern character와 Todd class라는 두 가지 characteristic class가 필요하다. 이들의 정의와 성질은 [§Todd Class](/ko/math/algebraic_varieties/todd_class){: data-lid="ifwab" }에서 자세히 다루었으므로, 본 글에서는 필요한 최소한의 사실만을 상기시킨다.

::: 정리 2 (Hirzebruch-Riemann-Roch)
Algebraically closed field 위의 smooth projective variety $X$와 그 위의 coherent sheaf $\mathcal{F}$에 대하여 다음이 성립한다.

$$\chi(X,\mathcal{F})=\int_X\operatorname{ch}(\mathcal{F})\cdot\operatorname{td}(T_X)$$

여기서 $\operatorname{ch}(\mathcal{F})$는 $\mathcal{F}$의 Chern character, $\operatorname{td}(T_X)$는 tangent bundle $T_X$의 Todd class이며, $\int_X$는 Chow group $A^{\dim X}(X)$ (또는 cohomology $H^{2\dim X}(X,\mathbb{Q})$) 위의 degree map을 의미한다.
:::

Smooth variety 위에서 coherent sheaf $\mathcal{F}$는 유한한 길이의 locally free resolution $0\rightarrow\mathcal{E}_m\rightarrow\cdots\rightarrow\mathcal{E}_0\rightarrow\mathcal{F}\rightarrow0$을 갖고, $\operatorname{ch}(\mathcal{F})=\sum_i(-1)^i\operatorname{ch}(\mathcal{E}_i)$로 정의한다. $\operatorname{ch}$가 short exact sequence를 합으로 보내므로 이는 resolution의 선택에 무관하다. Chow ring에 값을 갖는 Chern class는 [\[교차이론\] §Segre class와 Chern class, ⁋정의 4](/ko/math/intersection_theory/chern_classes#def4){: data-lid="2qyzl" }의 것이다.

[정리 2](#thm2){: data-lid="cgruu" }에서 우변의 $\operatorname{ch}(\mathcal{F})\cdot\operatorname{td}(T_X)$는 Chow ring $A^\bullet(X)\otimes_\mathbb{Z}\mathbb{Q}$ 위에서의 곱셈이며, $\int_X$는 이 곱의 $\dim X$차 homogeneous 성분을 취한 후 그 degree를 적분하는 연산이다. 즉, $n=\dim X$일 때

$$\int_X\operatorname{ch}(\mathcal{F})\cdot\operatorname{td}(T_X)=\deg\bigl[\operatorname{ch}(\mathcal{F})\cdot\operatorname{td}(T_X)\bigr]_n$$

으로, 여기서 $[\bullet]_n$는 $n$차 homogeneous 성분을 의미한다.

## 저차원으로의 환원

HRR 정리는 임의의 차원에서 성립하는 보편적인 공식이지만, 저차원으로 낮추면 classical하게 알려진 Riemann-Roch 공식들로 환원된다. 이는 HRR 정리의 검증과 동시에, 고차원의 기하학이 저차원의 결과들을 어떻게 통합하는지를 보여준다.

::: 명제 3 (곡선에서의 환원)
$X=C$를 genus $g$인 smooth projective curve라 하자. 임의의 divisor $D$에 대하여, HRR 정리는 classical Riemann-Roch 정리

$$\ell(D)-\ell(K_C-D)=\deg D+1-g$$

로 환원된다. 여기서 $K_C$는 canonical divisor이며, $\ell(D)=\dim H^0(C,\mathcal{O}_C(D))$이다.
:::
::: 증명
Curve $C$의 차원은 $n=1$이다. Line bundle $\mathcal{L}=\mathcal{O}_C(D)$에 대하여 Chern character는 $\operatorname{ch}(\mathcal{L})=1+c_1(\mathcal{L})$이고, tangent bundle $T_C$의 rank가 $1$이므로 [§Todd Class, ⁋예시 5](/ko/math/algebraic_varieties/todd_class#ex5){: data-lid="ili9t" }에 의해

$$\operatorname{td}(T_C)=1+\frac{1}{2}c_1(T_C)=1-\frac{1}{2}K_C$$

이다. 따라서

$$\operatorname{ch}(\mathcal{L})\cdot\operatorname{td}(T_C)=\left(1+c_1(\mathcal{L})\right)\left(1-\frac{1}{2}K_C\right)$$

의 $1$차 성분은 $c_1(\mathcal{L})-\frac{1}{2}K_C$이며, 이를 적분하면

$$\chi(C,\mathcal{L})=\int_C\left(c_1(\mathcal{L})-\frac{1}{2}K_C\right)=\deg(\mathcal{L})+1-g$$

이 된다. 한편 Euler characteristic의 정의와 Serre duality에 의해

$$\chi(C,\mathcal{L})=\dim H^0(C,\mathcal{L})-\dim H^1(C,\mathcal{L})=\ell(D)-\ell(K_C-D)$$

이므로 classical Riemann-Roch 정리 [§곡선에서의 리만-로흐 정리, ⁋명제 3](/ko/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="3n8vn" }을 복원한다. $\square$
:::

::: 명제 4 (곡면에서의 환원)
$X=S$를 smooth projective surface라 하자. HRR 정리는 다음의 surface Riemann-Roch formula

$$\chi(S,\mathcal{O}_S(D))=\frac{1}{2}D\cdot(D-K_S)+\chi(\mathcal{O}_S)$$

로 환원되며, 특히 $\mathcal{F}=\mathcal{O}_S$를 대입하면 **Noether formula**

$$K_S^2+c_2(S)=12\chi(\mathcal{O}_S)$$

을 얻는다. 여기서 $D\cdot D$는 divisor의 self-intersection number, $K_S$는 canonical divisor, $c_2(S)$는 second Chern class이다.
:::
::: 증명
Surface $S$의 차원은 $n=2$이다. Line bundle $\mathcal{O}_S(D)$에 대하여 Chern character는

$$\operatorname{ch}(\mathcal{O}_S(D))=1+D+\frac{D^2}{2}$$

이며, [§Todd Class, ⁋예시 6](/ko/math/algebraic_varieties/todd_class#ex6){: data-lid="lge7u" }에 의해 tangent bundle의 Todd class는

$$\operatorname{td}(T_S)=1+\frac{c_1(T_S)}{2}+\frac{c_1(T_S)^2+c_2(T_S)}{12}=1-\frac{K_S}{2}+\frac{K_S^2+c_2(S)}{12}$$

이다. 이들의 곱에서 $2$차 성분을 모으면

$$\bigl[\operatorname{ch}(\mathcal{O}_S(D))\cdot\operatorname{td}(T_S)\bigr]_2=\frac{D^2}{2}-\frac{D\cdot K_S}{2}+\frac{K_S^2+c_2(S)}{12}$$

이므로 HRR 정리에 의해

$$\chi(S,\mathcal{O}_S(D))=\frac{D\cdot(D-K_S)}{2}+\frac{K_S^2+c_2(S)}{12}$$

이 성립한다. 특히 $D=0$을 대입하면 $\chi(\mathcal{O}_S)=\frac{K_S^2+c_2(S)}{12}$이므로

$$K_S^2+c_2(S)=12\chi(\mathcal{O}_S)$$

를 얻는다. 이것이 바로 Noether formula이다. 이를 surface Riemann-Roch formula에 되돌리면

$$\chi(S,\mathcal{O}_S(D))=\frac{1}{2}D\cdot(D-K_S)+\chi(\mathcal{O}_S)$$

를 얻어 [§곡면에서의 리만-로흐 정리](/ko/math/algebraic_varieties/riemann_roch_surfaces){: data-lid="khncr" }의 결과와 일치함을 확인한다. $\square$
:::

## Grothendieck-Riemann-Roch 정리

Hirzebruch의 정리는 하나의 variety 위에서의 Euler characteristic을 계산하는 공식이었다. Grothendieck는 이를 두 variety 사이의 proper morphism에 대한 상대적 형태로 일반화하였다.

::: 정리 5 (Grothendieck-Riemann-Roch)
Smooth projective variety들 사이의 proper morphism $f:X\rightarrow Y$와 $X$ 위의 coherent sheaf $\mathcal{F}$에 대하여 다음이 성립한다.

$$f_\ast\bigl(\operatorname{ch}(\mathcal{F})\cdot\operatorname{td}(T_X)\bigr)=\operatorname{ch}(Rf_\ast\mathcal{F})\cdot\operatorname{td}(T_Y)$$

여기서 $f_\ast:A^\bullet(X)\otimes\mathbb{Q}\rightarrow A^\bullet(Y)\otimes\mathbb{Q}$는 Chow group에서의 push-forward, $Rf_\ast\mathcal{F}$는 $\mathcal{F}$의 derived direct image이며, 이의 Chern character는 $\operatorname{ch}(Rf_\ast\mathcal{F})=\sum_i(-1)^i\operatorname{ch}(R^i f_\ast\mathcal{F})$로 정의된다.
:::

[정리 5](#thm5){: data-lid="45z26" }에서 $Y=\Spec(k)$로 두면, $f_\ast$는 적분 $\int_X$가 되고 $Rf_\ast\mathcal{F}$는 $H^\bullet(X,\mathcal{F})$를 나타내므로

$$\int_X\operatorname{ch}(\mathcal{F})\cdot\operatorname{td}(T_X)=\sum_i(-1)^i\dim H^i(X,\mathcal{F})=\chi(X,\mathcal{F})$$

이 되어 [정리 2](#thm2){: data-lid="jig83" }의 HRR 공식이 특수한 경우로 얻어진다. 따라서 Grothendieck-Riemann-Roch 정리는 HRR 정리의 자연스러운 일반화이다.

## 증명 개요

HRR 정리의 완전한 증명은 상당한 기술적 준비를 필요로 하며, 특히 Grothendieck-Riemann-Roch 정리의 체계 내에서 이해된다. 본 절에서는 증명의 전략과 핵심적인 아이디어를 개괄한다.

증명의 출발점은 **Grothendieck group** $K_0(X)$이다. Smooth projective variety $X$ 위의 locally free coherent sheaf들의 isomorphism class로 생성되는 free abelian group에, short exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow 0$마다 관계식 $[\mathcal{E}]=[\mathcal{E}']+[\mathcal{E}'']$를 부여하여 얻어지는 ring이 바로 $K_0(X)$이다. Smooth variety 위에서는 coherent sheaf가 유한한 길이의 locally free resolution을 가지므로, $K_0(X)$의 원소는 임의의 coherent sheaf의 class로 확장된다.

Chern character는 ring homomorphism

$$\operatorname{ch}:K_0(X)\rightarrow A^\bullet(X)\otimes_\mathbb{Z}\mathbb{Q}$$

을 정의하며, Todd class는 vector bundle의 direct sum에 대해 multiplicative이다. 이들을 조합하여

$$\tau_X(\mathcal{F})=\operatorname{ch}(\mathcal{F})\cdot\operatorname{td}(T_X)$$

으로 정의하면, GRR 정리는 $f:X\rightarrow Y$에 대하여

$$f_\ast\circ\tau_X=\tau_Y\circ f_!$$

가 성립함을 주장한다. 여기서 $f_!:K_0(X)\rightarrow K_0(Y)$는 $[\mathcal{F}]\mapsto\sum_i(-1)^i[R^i f_\ast\mathcal{F}]$로 주어지는 push-forward이다.

Grothendieck는 임의의 projective morphism을 두 가지 기본적인 경우로 분해할 수 있음을 보였다. 첫째는 projective bundle의 projection $\pi:\mathbb{P}(E)\rightarrow Y$이고, 둘째는 closed embedding $j:X\hookrightarrow Y$이다. 실제로 projective morphism $f:X\rightarrow Y$는 closed embedding $X\hookrightarrow Y\times\mathbb{P}^N$과 projection $Y\times\mathbb{P}^N\rightarrow Y$의 합성이고, 두 morphism에 대하여 GRR이 성립하면 합성에 대해서도 성립한다. Projective bundle의 경우에는 projective bundle formula를 사용하여 비교적 직접적으로 GRR을 검증할 수 있다.

Closed embedding의 경우가 핵심적인 어려움을 내포하는데, 이를 극복하는 기법이 바로 **deformation to the normal cone**이다. $j:X\hookrightarrow Y$를 closed embedding이라 하자. 그러면 $Y\times\mathbb{P}^1$을 $X\times\{0\}$에 대해 blow-up하여 얻어지는 variety $M$을 고려한다. 이 때 $M$은 $\mathbb{P}^1$ 위의 flat family를 이루며, $t\neq 0$인 fiber $M_t$는 $Y$와 isomorphic하고, $t=0$인 fiber $M_0$는 exceptional divisor $\mathbb{P}(N_{X/Y}\oplus\mathcal{O}_X)$와 blow-up $\widetilde{Y}=\Bl_XY$의 합으로 나타난다. [§교차곱, ⁋명제 9](/ko/math/algebraic_varieties/intersection_product#prop9){: data-lid="5mnyw" }의 구성과는 $X$와 $Y$의 역할이 바뀌어 있고, $\mathbb{A}^1$ 대신 $\mathbb{P}^1$ 위에서 구성하며 $\widetilde{Y}$를 제거하지 않는다는 점이 다르다.

Deformation to the normal cone의 핵심은 다음과 같다. $X$를 $Y$에 embedded시킨 상황에서의 GRR 등식을, $X$를 자신의 normal bundle $N_{X/Y}$에 zero section으로 embedded시킨 훨씬 단순한 상황으로 **변형**할 수 있다는 것이다. $M_t$와 $M_0$은 $\mathbb{P}^1$ 위의 두 fiber이므로 $M$에서 rationally equivalent하다. $X\times\mathbb{P}^1$은 $M$에 embedding되며, $X$ 위의 vector bundle $\mathcal{E}$를 $X\times\mathbb{P}^1$로 pullback한 것의 $M$에서의 locally free resolution을 $\mathcal{G}_\bullet$이라 하면, $\operatorname{ch}(\mathcal{G}_\bullet)$과 $[M_t]$, $[M_0]$의 곱은 $A^\bullet(M)\otimes\mathbb{Q}$에서 같다. 앞의 곱은 $j$에 대한 $\operatorname{ch}(j_\ast\mathcal{E})$를, 뒤의 곱은 zero section에 대한 같은 class를 준다. 여기에서 $X\times\{0\}$은 $\widetilde{Y}$와 만나지 않으므로 $\widetilde{Y}$는 기여하지 않는다. Normal bundle에 대한 zero section embedding의 경우에는 zero section의 structure sheaf가 [\[가환대수학\] §코쥴 복합체, ⁋정의 1](/ko/math/commutative_algebra/koszul_complex#def1){: data-lid="1wqq9" }의 Koszul complex로 resolution되므로 명시적인 계산이 가능하며, 이로부터 closed embedding에 대한 GRR 등식을 유도한다. 이 과정에서 $r=\rank N_{X/Y}$에 대한 등식 $j^\ast j_\ast\alpha=c_r(N_{X/Y})\cap\alpha$, 곧 **self-intersection formula**가 사용된다. 자세한 증명은 [\[교차이론\] §Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 4](/ko/math/intersection_theory/grothendieck_riemann_roch#thm4){: data-lid="i7j18" }에서 다룬다.

이러한 기법들을 종합하여 Grothendieck는 GRR 정리를 증명하였고, 이로부터 $Y$가 점인 특수한 경우인 HRR 정리가 따른다. Fulton 등은 이후 deformation to the normal cone을 보다 체계적으로 발전시켜, intersection theory의 근간을 이루는 일련의 결과들을 통합적으로 증명하였다.

## 예시: 사영공간 $\mathbb{P}^n$

Projective space는 그 기하학이 명시적으로 파악되어 있으므로, HRR 정리를 검증하고 Hilbert polynomial을 유도하기에 적합한 예시이다.

::: 예시 6 ($\mathbb{P}^n$에서의 HRR)
$\mathbb{P}^n$ 위의 line bundle $\mathcal{O}_{\mathbb{P}^n}(d)$에 대하여 HRR 정리를 적용하면, $\mathbb{P}^n$의 Hilbert polynomial

$$\chi(\mathbb{P}^n,\mathcal{O}_{\mathbb{P}^n}(d))=\binom{n+d}{n}$$

이 유도된다.
:::
::: 증명
[§Todd Class, ⁋예시 7](/ko/math/algebraic_varieties/todd_class#ex7){: data-lid="0x04d" }에서 살펴보았듯이, $\mathbb{P}^n$의 Chow ring은 $A^\bullet(\mathbb{P}^n)\cong\mathbb{Z}[h]/(h^{n+1})$이다. 여기서 $h$는 hyperplane class이다. 또 Euler exact sequence

$$0\rightarrow\mathcal{O}_{\mathbb{P}^n}\rightarrow\mathcal{O}_{\mathbb{P}^n}(1)^{\oplus(n+1)}\rightarrow T_{\mathbb{P}^n}\rightarrow 0$$

에 Todd class의 multiplicativity를 적용하면

$$\operatorname{td}(T_{\mathbb{P}^n})=\operatorname{td}(\mathcal{O}_{\mathbb{P}^n}(1))^{n+1}=\left(\frac{h}{1-e^{-h}}\right)^{n+1}$$

이다. 한편 line bundle $\mathcal{O}_{\mathbb{P}^n}(d)$의 Chern character는 $\operatorname{ch}(\mathcal{O}_{\mathbb{P}^n}(d))=e^{dh}$이므로,

$$\operatorname{ch}(\mathcal{O}_{\mathbb{P}^n}(d))\cdot\operatorname{td}(T_{\mathbb{P}^n})=e^{dh}\left(\frac{h}{1-e^{-h}}\right)^{n+1}$$

이다. HRR 정리에 의해 이것의 $n$차 성분을 취한 후 적분하면 $\chi(\mathbb{P}^n,\mathcal{O}_{\mathbb{P}^n}(d))$가 된다. 적분 $\int_{\mathbb{P}^n}$은 사실상 $h^n$의 계수를 추출하는 연산이므로, 우리는

$$\chi(\mathbb{P}^n,\mathcal{O}_{\mathbb{P}^n}(d))=\deg\bigl[e^{dh}\cdot\operatorname{td}(T_{\mathbb{P}^n})\bigr]_n$$

를 계산해야 한다. $h$를 formal variable로 보면 $h^n$의 계수는 residue로 적을 수 있고, $u=1-e^{-h}$로 치환하면 $e^{dh}=(1-u)^{-d}$, $dh=(1-u)^{-1}du$이므로

$$\bigl[e^{dh}\cdot\operatorname{td}(T_{\mathbb{P}^n})\bigr]_n=\operatorname{Res}_{h=0}\frac{e^{dh}}{(1-e^{-h})^{n+1}}dh=\operatorname{Res}_{u=0}\frac{(1-u)^{-d-1}}{u^{n+1}}du$$

이다. 마지막 값은 $(1-u)^{-d-1}$의 $u^n$의 계수 $\binom{n+d}{n}$이다. 예를 들어 $n=2$이면

$$\operatorname{td}(T_{\mathbb{P}^2})=1+\frac{3h}{2}+h^2,\qquad \operatorname{ch}(\mathcal{O}_{\mathbb{P}^2}(d))=1+dh+\frac{d^2h^2}{2}$$

이므로 직접 곱하여도

$$\chi(\mathbb{P}^2,\mathcal{O}_{\mathbb{P}^2}(d))=\frac{d^2}{2}+\frac{3d}{2}+1=\frac{(d+1)(d+2)}{2}=\binom{d+2}{2}$$

를 얻는다. 이는 [§사영공간의 코호몰로지](/ko/math/algebraic_varieties/cohomology_of_projective_spaces){: data-lid="vu2p8" }에서 직접 계산한 cohomology의 결과와 일치하며, 특히 $d\geq 0$일 때 $i>0$에 대하여 $H^i(\mathbb{P}^n,\mathcal{O}_{\mathbb{P}^n}(d))=0$이므로 $\chi$가 $h^0$와 일치하여 $\binom{n+d}{n}$이 됨을 알 수 있다. $\square$
:::

[예시 6](#ex6){: data-lid="tposv" }에서 얻어진 $\chi(\mathbb{P}^n,\mathcal{O}_{\mathbb{P}^n}(d))$는 $d$에 대한 $n$차 polynomial이며, 이를 $\mathbb{P}^n$ 위의 coherent sheaf에 대한 **Hilbert polynomial**의 원형으로 볼 수 있다. 임의의 coherent sheaf $\mathcal{F}$에 대하여 $d\gg 0$이면 Serre vanishing에 의해 $H^i(\mathbb{P}^n,\mathcal{F}(d))=0$ ($i>0$)이 되므로

$$P_{\mathcal{F}}(d)=\chi(\mathbb{P}^n,\mathcal{F}(d))$$

가 $\mathcal{F}$의 Hilbert polynomial이 된다. HRR 정리는 이 Hilbert polynomial을 Chern class와 Todd class의 곱으로 명시적으로 계산하는 방법을 제공한다.

## 예시: $\mathbb{P}^1\times\mathbb{P}^1$

Product of projective spaces는 두 개의 독립적인 projective line의 곱으로, 그 기하학이 각 요인의 기하학으로부터 직접적으로 결정되므로 HRR의 검증에 유용한 예시이다.

::: 예시 7 ($\mathbb{P}^1\times\mathbb{P}^1$에서의 HRR)
Product $Q=\mathbb{P}^1\times\mathbb{P}^1$ 위의 line bundle $\mathcal{O}_Q(a,b)=\pi_1^\ast\mathcal{O}_{\mathbb{P}^1}(a)\otimes\pi_2^\ast\mathcal{O}_{\mathbb{P}^1}(b)$에 대하여 HRR 정리를 적용하면

$$\chi(Q,\mathcal{O}_Q(a,b))=(a+1)(b+1)$$

이 성립한다. 특히 $a,b\geq 0$일 때 이는 $H^0(Q,\mathcal{O}_Q(a,b))$의 차원과 일치하며, 이는 bihomogeneous polynomial의 공간의 차원이다.
:::
::: 증명
$Q=\mathbb{P}^1\times\mathbb{P}^1$의 Chow ring은

$$A^\bullet(Q)\cong\mathbb{Z}[h_1,h_2]/(h_1^2,h_2^2)$$

이며, 여기서 $h_1=\pi_1^\ast h$, $h_2=\pi_2^\ast h$이다. Tangent bundle은 $T_Q\cong\pi_1^\ast T_{\mathbb{P}^1}\oplus\pi_2^\ast T_{\mathbb{P}^1}$이므로, 각 요인의 $c(T_{\mathbb{P}^1})=1+2h$로부터

$$c(T_Q)=(1+2h_1)(1+2h_2)=1+2(h_1+h_2)+4h_1h_2$$

이다. 따라서 $c_1(T_Q)=2h_1+2h_2$, $c_2(T_Q)=4h_1h_2$이며, Todd class는

$$\operatorname{td}(T_Q)=1+\frac{c_1}{2}+\frac{c_1^2+c_2}{12}$$

이다. $h_1^2=h_2^2=0$이므로 $c_1^2=(2h_1+2h_2)^2=8h_1h_2$이고, 따라서

$$\frac{c_1^2+c_2}{12}=\frac{8h_1h_2+4h_1h_2}{12}=h_1h_2$$

이 되어

$$\operatorname{td}(T_Q)=1+(h_1+h_2)+h_1h_2$$

를 얻는다. 한편 $\mathcal{O}_Q(a,b)$의 Chern character는

$$\operatorname{ch}(\mathcal{O}_Q(a,b))=e^{ah_1+bh_2}=1+(ah_1+bh_2)+\frac{(ah_1+bh_2)^2}{2}=1+ah_1+bh_2+abh_1h_2$$

이다. 이들의 곱에서 $2$차 성분을 모으면

$$\bigl[\operatorname{ch}(\mathcal{O}_Q(a,b))\cdot\operatorname{td}(T_Q)\bigr]_2=ab\cdot h_1h_2+a\cdot h_1h_2+b\cdot h_1h_2+h_1h_2=(a+1)(b+1)h_1h_2$$

이다. $Q$ 위의 적분 $\int_Q$는 $h_1h_2$의 계수를 추출하는 것이며, $\deg(h_1h_2)=1$이므로

$$\chi(Q,\mathcal{O}_Q(a,b))=(a+1)(b+1)$$

을 얻는다. Künneth formula에 의해

$$H^i(Q,\mathcal{O}_Q(a,b))\cong\bigoplus_{j+k=i}H^j(\mathbb{P}^1,\mathcal{O}_{\mathbb{P}^1}(a))\otimes H^k(\mathbb{P}^1,\mathcal{O}_{\mathbb{P}^1}(b))$$

이므로, $a,b\geq 0$일 때 $H^0(\mathbb{P}^1,\mathcal{O}_{\mathbb{P}^1}(a))$의 차원은 $a+1$, $H^0(\mathbb{P}^1,\mathcal{O}_{\mathbb{P}^1}(b))$의 차원은 $b+1$이고 높은 차원의 cohomology는 소멸하므로 $h^0(\mathcal{O}_Q(a,b))=(a+1)(b+1)$이며 이는 Euler characteristic과 일치한다. $\square$
:::

---

**참고문헌**

**[Hart]** R. Hartshorne, *Algebraic geometry*, Springer, 1977.  
**[Ful]** W. Fulton, *Intersection Theory*, Springer, 1984.  
**[Hir]** F. Hirzebruch, *Topological Methods in Algebraic Geometry*, Springer, 1966.  
**[SGA6]** P. Berthelot, A. Grothendieck, L. Illusie, *Séminaire de Géométrie Algébrique du Bois Marie 1966/67 (SGA 6)*, Springer, 1971.
