---
title: "Castelnuovo의 contraction 정리"
description: "Self-intersection number가 음수인 rational curve를 projective surface 안에서 한 점으로 contract하고, 그 점에서의 cotangent space를 계산한다. 이로부터 (-1)-curve를 contract하여 얻는 surface가 smooth하다는 Castelnuovo의 정리를 임의의 표수에서 증명하고, cubic surface에 적용한다."
excerpt: "(-1)-curve의 contraction과 그 상의 smoothness"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/castelnuovo_contraction
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 3

published: false
---

앞선 글에서 우리는 isomorphism이 아닌 birational morphism $f:Y\rightarrow X$가 언제나 $E\cong\mathbb{P}^1$이고 $E^2=-1$인 curve를 contract한다는 것을 보았다. ([§Rational map의 해소, ⁋따름정리 8](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor8){: data-lid="pomo6" }) 이번 글에서 증명할 Castelnuovo의 정리는 그 역으로, surface $Y$ 위에 이러한 curve $E$가 있기만 하면 $E$를 smooth point로 contract하는 morphism이 존재한다는 것이다. 따라서 주어진 surface가 다른 surface의 blowup인지는 curve 하나의 intersection number만으로 판정된다. 

$E$를 한 점으로 보내는 morphism 자체는 적당한 linear system으로 어렵지 않게 만들 수 있다. 문제는 그 image가 smooth하다는 것이다. 이를 위해 우리는 $E^2=-n$인 일반적인 경우에 image의 maximal ideal을 $E$ 위의 line bundle의 section들로 계산할 것이며, 그럼 $n=1$이라는 조건이 정확히 smoothness에 해당한다는 것이 드러난다. 

이 글에서도 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, surface는 $\mathbb{K}$ 위의 smooth projective connected surface이다. 

## (-1)-curve

::: 정의 1
Surface $Y$ 위의 irreducible curve $E$가 $E\cong\mathbb{P}^1$이고 $E^2=-n$을 만족하면 $E$를 *$(-n)$-curve*라 부른다. 
:::

점의 blowup의 exceptional curve는 $(-1)$-curve이다. 다음 명제는 $(-1)$-curve를 intersection number만으로 특징짓는다. 

::: 명제 2
Surface $Y$ 위의 irreducible curve $E$에 대하여 다음이 동치이다. 

1. $E$는 $(-1)$-curve이다. 
2. $E^2=K_Y\cdot E=-1$이다. 
3. $E^2<0$이고 $K_Y\cdot E<0$이다. 
:::
::: 증명
$2p_a(E)-2=E^2+K_Y\cdot E$이고 $p_a(E)\geq0$이며, 등호는 $E\cong\mathbb{P}^1$일 때 그리고 그 때만 성립한다. ([§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="ufyhg" }) 1을 가정하면 $-2=-1+K_Y\cdot E$이므로 2를 얻고, 2에서 3은 자명하다. 3을 가정하면 $-2\leq E^2+K_Y\cdot E\leq-1-1$이므로 $E^2=K_Y\cdot E=-1$이고 $p_a(E)=0$이다. 
:::

## Rational curve의 contraction

Projective scheme $X$로 가는 morphism은 basepoint-free linear system으로 주어지고, 이 morphism이 $E$를 한 점으로 보내는 것은 해당하는 line bundle의 $E$에서의 degree가 $0$인 것과 같다. Very ample divisor $H$에서 시작하여 $E$의 배수를 더하면 $E$에서의 degree를 $0$으로 만들 수 있다. 다음 정리의 증명은 이렇게 얻은 linear system을 조사하는 것이며, 필요한 계산은 모두 $\mathbb{P}^1$ 위의 line bundle의 cohomology로 환원된다. 

::: 정리 3
$Y$를 surface, $E\subset Y$를 $(-n)$-curve라 하고 $n\geq1$이라 하자. 그럼 normal projective surface $X$와 점 $p\in X$, morphism $f:Y\rightarrow X$가 존재하여 다음이 성립한다. 

1. $f^{-1}(p)=E$이고, $f$는 isomorphism $Y\setminus E\cong X\setminus\{p\}$를 유도하며, $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이다. 
2. 모든 $m\geq0$에 대하여 $R^1f_\ast\mathcal{O}_Y(-mE)=0$이다. 
3. $\mathfrak{m}_p/\mathfrak{m}_p^2\cong H^0(E,\mathcal{O}_Y(-E)\vert_E)\cong H^0(\mathbb{P}^1,\mathcal{O}(n))$이다. 특히 $\dim\mathfrak{m}_p/\mathfrak{m}_p^2=n+1$이고, $X$가 $p$에서 smooth한 것은 $n=1$인 것과 동치이다. 
:::
::: 증명
**Linear system의 구성.** $Y$ 위의 ample divisor의 충분히 큰 배수를 택하면, very ample divisor $H$로서 모든 $j\geq1$에 대하여 $H^1(Y,\mathcal{O}_Y(jH))=0$인 것을 얻는다 ([\[스킴\] §스킴의 층 코호몰로지, ⁋정리 10](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm10){: data-lid="d8ydn" }). 이 성질은 $H$를 그 양의 배수로 바꾸어도 유지되므로, $H\cdot E=an$이고 $a$는 양의 정수라 가정할 수 있다. $H'=H+aE$라 하면

$$H'\cdot E=an-an=0$$

이다. 먼저 $j\geq1$이고 $0\leq i\leq ja$이면

$$H^1(Y,\mathcal{O}_Y(jH+iE))=0\tag{1}$$

임을 보이자. $i=0$이면 $H$의 선택에서 나온다. $i\geq1$이면 exact sequence

$$0\rightarrow\mathcal{O}_Y(jH+(i-1)E)\rightarrow\mathcal{O}_Y(jH+iE)\rightarrow\mathcal{O}_E(jH+iE)\rightarrow0$$

에서 오른쪽 항은 $\mathbb{P}^1$ 위의 degree $jan-in=n(ja-i)\geq0$인 line bundle이므로 $H^1$이 $0$이고, $i$에 대한 귀납법으로 (1)을 얻는다. 

이제 $\lvert H'\rvert$가 basepoint-free임을 보이자. $aE$를 정의하는 $\mathcal{O}_Y(aE)$의 section을 $s_E$라 하면, $s\in H^0(Y,\mathcal{O}_Y(H))$에 대하여 $ss_E$는 $\mathcal{O}_Y(H')$의 section이다. $H$가 very ample이므로 이들은 $Y\setminus E$에 base point를 갖지 않는다. 한편 (1)에 의하여 $H^1(Y,\mathcal{O}_Y(H'-E))=0$이므로

$$H^0(Y,\mathcal{O}_Y(H'))\rightarrow H^0(E,\mathcal{O}_Y(H')\vert_E)=H^0(\mathbb{P}^1,\mathcal{O})=\mathbb{K}$$

는 전사이고, 따라서 $E$의 어떤 점에서도 소멸하지 않는 section이 존재한다. 그러므로 $\lvert H'\rvert$는 morphism $\varphi:Y\rightarrow\mathbb{P}^N$을 정의한다. $\mathcal{O}_Y(H')\vert_E$가 trivial이므로 $\varphi$는 $E$를 한 점 $p'$으로 보낸다. $ss_E$ 꼴의 section들은 $E$에서 모두 소멸하지만 $Y\setminus E$의 각 점에서는 그 중 소멸하지 않는 것이 있으므로 $\varphi^{-1}(p')=E$이다. 또 이들에 해당하는 homogeneous coordinate만을 남기는 linear projection과 $\varphi$의 합성은 $Y\setminus E$에서 $\lvert H\rvert$가 정의하는 embedding과 같다. 따라서 $\varphi\vert_{Y\setminus E}$는 locally closed embedding이고, $\varphi$가 closed map이고 $\varphi^{-1}(p')=E$이므로

$$\varphi\vert_{Y\setminus E}:Y\setminus E\rightarrow\mathbb{P}^N\setminus\{p'\}\tag{2}$$

는 closed embedding이다. 

**$X$의 구성.** $\varphi$는 proper이므로 $\varphi_\ast\mathcal{O}_Y$는 coherent이다 ([\[곡선의 모듈라이\] §Cohomology와 base change, ⁋정리 1](/ko/math/moduli_of_curves/cohomology_and_base_change#thm1){: data-lid="9ijtq" }). $X=\rSpec_{\mathbb{P}^N}(\varphi_\ast\mathcal{O}_Y)$라 하면 ([\[스킴\] §준연접층, ⁋정의 21](/ko/math/scheme_theory/quasicoherent_sheaves#def21){: data-lid="z1ot0" }) $\varphi$는

$$Y\xrightarrow{f}X\xrightarrow{\psi}\mathbb{P}^N$$

으로 분해되고, $\psi$는 finite이며 $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이다. $X$의 affine open subset $V$에 대하여 $\mathcal{O}_X(V)=\mathcal{O}_Y(f^{-1}(V))$이고 $Y$는 normal이므로, $X$는 integral이고 normal이다. 또 $f$의 image는 closed이고 $\mathcal{O}_X\rightarrow f_\ast\mathcal{O}_Y$가 단사이므로 $f$는 전사이다. $\mathcal{A}=\psi^\ast\mathcal{O}(1)$이라 하자. 충분히 큰 $d$에 대하여 $(\psi_\ast\mathcal{O}_X)(d)$는 유한개의 global section으로 생성되므로 $X$는 $\mathbb{P}^N$ 위의 vector bundle $\mathcal{O}(d)^{\oplus r}$의 total space에 closed subscheme으로 들어가고, 이 total space는 projective bundle의 open subset이다. $X$는 proper이므로 projective이다. 또 $X$ 위의 coherent sheaf $\mathcal{F}$에 대하여 $H^i(X,\mathcal{F}\otimes\mathcal{A}^j)=H^i(\mathbb{P}^N,(\psi_\ast\mathcal{F})(j))$이므로, 모든 $i>0$과 충분히 큰 $j$에 대하여

$$H^i(X,\mathcal{F}\otimes\mathcal{A}^{\otimes j})=0\tag{3}$$

이다. $f^\ast\mathcal{A}\cong\mathcal{O}_Y(H')$이다. 

$E$는 connected이고 $\psi(f(E))=p'$이며 $\psi$는 finite이므로 $f(E)$는 한 점 $p$이고, $f$가 전사이고 $\varphi^{-1}(p')=E$이므로 $\psi^{-1}(p')=\{p\}$이고 $f^{-1}(p)=E$이다. (2)는 closed embedding이므로 affine morphism이고, 따라서 $\mathbb{P}^N\setminus\{p'\}$ 위에서 $\varphi_\ast\mathcal{O}_Y$의 relative spectrum은 $Y\setminus E$ 자신이다. 즉 $f$는 isomorphism $Y\setminus E\cong X\setminus\{p\}$를 유도한다. 특히 $X$의 차원은 $2$이고, 첫째 주장이 증명되었다. 

**Higher direct image.** $m\geq0$을 고정하고 $\mathcal{R}=R^1f_\ast\mathcal{O}_Y(-mE)$라 하자. $f$는 $X\setminus\{p\}$ 위에서 isomorphism이므로 $\mathcal{R}$의 support는 $\{p\}$에 포함된다. 충분히 큰 $j$에 대하여 $\mathcal{O}_Y(jH'-mE)=\mathcal{O}_Y(-mE)\otimes f^\ast\mathcal{A}^{\otimes j}$에 Leray spectral sequence를 적용하면, projection formula로부터 exact sequence

$$H^1(Y,\mathcal{O}_Y(jH'-mE))\rightarrow H^0(X,\mathcal{R}\otimes\mathcal{A}^{\otimes j})\rightarrow H^2(X,f_\ast\mathcal{O}_Y(-mE)\otimes\mathcal{A}^{\otimes j})$$

를 얻는다. $jH'-mE=jH+(ja-m)E$이므로 $ja\geq m$이면 왼쪽 항은 (1)에 의하여 $0$이고, 오른쪽 항은 (3)에 의하여 $0$이다. 따라서 $H^0(X,\mathcal{R}\otimes\mathcal{A}^{\otimes j})=0$이다. $\mathcal{R}$의 support가 $\{p\}$에 포함되므로 이는 stalk $\mathcal{R}_p$와 isomorphic하고, $\mathcal{R}=0$이다. 

**Cotangent space의 계산.** $\mathcal{I}_m=f_\ast\mathcal{O}_Y(-mE)$라 하자. $\mathcal{O}_X=f_\ast\mathcal{O}_Y$이고 $f^{-1}(p)=E$이므로, $p$의 근방에서 regular인 함수가 $p$에서 소멸하는 것은 그 pullback이 $E$에서 소멸하는 것과 같다. 즉 $(\mathcal{I}_1)_p=\mathfrak{m}_p$이다. Exact sequence

$$0\rightarrow\mathcal{O}_Y(-2E)\rightarrow\mathcal{O}_Y(-E)\rightarrow\mathcal{O}_E(-E)\rightarrow0$$

에 $f_\ast$를 취하고 $R^1f_\ast\mathcal{O}_Y(-2E)=0$을 사용하면

$$\mathfrak{m}_p/(\mathcal{I}_2)_p\cong H^0(E,\mathcal{O}_E(-E))$$

이다. $\deg\mathcal{O}_E(-E)=-E^2=n$이므로 우변은 $H^0(\mathbb{P}^1,\mathcal{O}(n))$이고 그 차원은 $n+1$이다. 이제 $(\mathcal{I}_2)_p=\mathfrak{m}_p^2$를 보이면 된다. $E$에서 소멸하는 함수의 곱은 $E$를 따라 order $2$ 이상으로 소멸하므로 $\mathfrak{m}_p^2\subseteq(\mathcal{I}_2)_p$이다. 

거꾸로 $H^0(\mathbb{P}^1,\mathcal{O}(n))$에서 공통의 zero가 없는 두 section을 택하고, 위의 isomorphism으로 이들에 대응하는 $x,y\in\mathfrak{m}_p$를 택하자. $x$와 $y$는 $E$의 각 점에서 line bundle $\mathcal{L}=\mathcal{O}_Y(-E)$를 생성하고, $f$가 closed map이므로 $p$의 적당한 열린근방 $V$에 대하여 $f^{-1}(V)$ 위에서 $\mathcal{L}$을 생성한다. 전사 $(x,y):\mathcal{O}^{\oplus2}\rightarrow\mathcal{L}$의 kernel은 line bundle이고, determinant를 비교하면 $\mathcal{L}^{-1}$이다. 여기에 $\mathcal{L}$을 tensor하면 $f^{-1}(V)$ 위의 exact sequence

$$0\rightarrow\mathcal{O}_Y\rightarrow\mathcal{O}_Y(-E)^{\oplus2}\xrightarrow{(x,y)}\mathcal{O}_Y(-2E)\rightarrow0$$

을 얻는다. $R^1f_\ast\mathcal{O}_Y=0$이므로 $f_\ast$를 취하면 $\mathfrak{m}_p^{\oplus2}\rightarrow(\mathcal{I}_2)_p$는 전사이고, 따라서 $(\mathcal{I}_2)_p=x\mathfrak{m}_p+y\mathfrak{m}_p\subseteq\mathfrak{m}_p^2$이다. $\mathcal{O}_{X,p}$는 $2$차원이므로 $p$에서 $X$가 smooth한 것은 $n+1=2$인 것과 동치이다. 
:::

증명에서 $E\cong\mathbb{P}^1$이라는 것은 degree가 $0$ 이상인 line bundle의 $H^1$이 소멸한다는 데에 쓰였고, $E^2<0$이라는 것은 $H+aE$의 $E$에서의 degree를 $0$으로 만드는 데에 쓰였다. 

::: 예시 4
$n=2$인 경우를 직접 확인하자. Quadric cone $X=\{\x\y=\z^2\}\subset\mathbb{A}^3$의 꼭짓점의 maximal ideal $(x,y,z)$를 blowup하자. $z^2=xy$이므로 이 ideal을 blowup한 scheme은 $x$가 generator인 chart와 $y$가 generator인 chart로 덮인다. 첫 번째 chart에서 $z=xt$라 하면 $y=xt^2$이므로 이 chart는 $x$와 $t$를 좌표로 하는 $\mathbb{A}^2$이고, 같은 방법으로 두 번째 chart는 $y$와 $t^{-1}$을 좌표로 하는 $\mathbb{A}^2$이다. Exceptional curve $E$는 첫 번째 chart에서 $x=0$, 두 번째 chart에서 $y=0$이므로 $t$를 좌표로 하는 $\mathbb{P}^1$이고, $\mathcal{O}(-E)\vert_E$의 두 local generator $x$와 $y$는 $y=t^2x$를 만족한다. 따라서 $\mathcal{O}(-E)\vert_E\cong\mathcal{O}(2)$이고 $E^2=-2$이다. $H^0(\mathbb{P}^1,\mathcal{O}(2))$의 basis $1,t,t^2$은 $x,z,y$에 대응하고, 이는 꼭짓점에서의 cotangent space가 $3$차원이라는 것과 맞는다. 
:::

## Castelnuovo의 정리

::: 정리 5 (Castelnuovo)
$Y$를 surface, $E\subset Y$를 $(-1)$-curve라 하자. 그럼 surface $X$와 점 $p\in X$, birational morphism $f:Y\rightarrow X$가 존재하여, $f$는 $X$의 $p$에서의 blowup이고 $E$는 그 exceptional curve이다. 
:::
::: 증명
[정리 3](#thm3){: data-lid="bfq8x" }에 $n=1$을 적용하자. $X\setminus\{p\}\cong Y\setminus E$는 smooth이고 $X$는 $p$에서도 smooth하므로, $X$는 smooth projective surface이고 $f$는 정확히 하나의 irreducible curve $E$를 contract하는 birational morphism이다. [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="nagyl" }에 의하여 $f$는 한 점의 blowup과 isomorphism의 합성이고, 그 점은 $f(E)=p$이다. 
:::

이 $f$를 $E$의 *contraction*이라 부른다. [§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="q8w3z" }에 의하여 $\Pic(X)$는 $\Pic(Y)$에서 $E$의 orthogonal complement와 isomorphic하고, $K_X^2=K_Y^2+1$이다. 다음 명제는 contraction이 $Y$와 $E$만으로 결정된다는 것을 보여준다. 

::: 명제 6
$f:Y\rightarrow X$를 [정리 3](#thm3){: data-lid="x3g0d" }의 morphism이라 하자. Scheme $Z$로의 morphism $g:Y\rightarrow Z$가 $E$를 한 점으로 보내면, $g=\bar{g}\circ f$인 morphism $\bar{g}:X\rightarrow Z$가 유일하게 존재한다. 특히 $E$의 contraction $f:Y\rightarrow X$는 $X$의 isomorphism을 무시하면 유일하다. 
:::
::: 증명
$f$는 전사이고 $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이므로, $\bar{g}$는 존재한다면 집합 사이의 함수로도, structure sheaf 사이의 map으로도 유일하게 결정된다. $X\setminus\{p\}$에서는 $f$가 isomorphism이므로 $p$의 근방에서 $\bar{g}$를 정의하면 충분하다. $W\subseteq Z$를 점 $g(E)$의 affine open neighborhood라 하자. $f$는 closed map이므로 $V=X\setminus f(Y\setminus g^{-1}(W))$는 $X$의 open subset이고, $E\subseteq g^{-1}(W)$이므로 $p\in V$이며 $f^{-1}(V)\subseteq g^{-1}(W)$이다. 그럼 ring homomorphism

$$\mathcal{O}_Z(W)\rightarrow\mathcal{O}_Y(f^{-1}(V))=\mathcal{O}_X(V)$$

이 morphism $V\rightarrow W$를 정의하고, 이를 $f$와 합성하면 $g$를 얻는다. 
:::

$E\cong\mathbb{P}^1$이라는 조건은 뺄 수 없다. $\mathbb{P}^2$에서 node를 갖는 irreducible cubic $C$의 smooth point 열 개를 택하여 blowup하면, $C$의 proper transform $\widetilde{C}$는 $\widetilde{C}^2=9-10=-1$을 만족하지만 $p_a(\widetilde{C})=p_a(C)=1$이다. [§Rational map의 해소, ⁋따름정리 8](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor8){: data-lid="pklcg" }에 의하여 surface 사이의 birational morphism이 contract하는 curve는 $\mathbb{P}^1$이므로, $\widetilde{C}$를 smooth point로 contract하는 것은 불가능하다. 이 경우 $K\cdot\widetilde{C}=1$이므로 [명제 2](#prop2){: data-lid="qdhhk" }의 셋째 조건이 성립하지 않는다. 

## 응용

[명제 2](#prop2){: data-lid="j65rj" }에서 $E^2<0$이라는 조건은, 어떤 plurigenus가 $0$이 아닌 surface에서는 $K_Y\cdot E<0$으로부터 자동으로 따라온다. 

::: 명제 7
Surface $Y$가 어떤 $m\geq1$에 대하여 $P_m(Y)\geq1$을 만족한다고 하자. 

1. Irreducible curve $C$가 $K_Y\cdot C<0$을 만족하면 $C$는 $(-1)$-curve이다. 
2. $Y$의 $(-1)$-curve는 유한개이고, 서로 다른 두 $(-1)$-curve는 만나지 않는다. 
:::
::: 증명
Effective divisor $D\in\lvert mK_Y\rvert$를 택하자. $K_Y\cdot C<0$이면 $D\cdot C<0$이므로 $D\neq0$이고 $C$는 $D$의 component이다. $C$를 component로 갖지 않는 effective divisor $D'$에 대하여 $D=aC+D'$, $a\geq1$이라 하면

$$aC^2=D\cdot C-D'\cdot C<0$$

이므로 $C^2<0$이고, [명제 2](#prop2){: data-lid="cc2ga" }에 의하여 $C$는 $(-1)$-curve이다. 특히 모든 $(-1)$-curve는 $D$의 component이므로 유한개이다. 서로 다른 두 $(-1)$-curve $E,E'$이 $E\cdot E'\geq1$을 만족한다고 하자. 그럼 $(E+E')\cdot E\geq0$이고 $(E+E')\cdot E'\geq0$이며, 다른 irreducible curve와 $E+E'$의 intersection number도 $0$ 이상이므로 $(E+E')\cdot D\geq0$이다. 그러나 $(E+E')\cdot D=mK_Y\cdot(E+E')=-2m<0$이므로 모순이다. 
:::

$P_m(Y)\geq1$이라는 가정은 필요하다. $\mathbb{P}^2$를 서로 다른 두 점에서 blowup하면 두 점을 지나는 직선의 proper transform은 두 exceptional curve와 모두 만나는 $(-1)$-curve이고, 직선의 pullback $H$는 $K\cdot H=-3$이지만 $H^2=1$이다. 

::: 예시 8
$S\subset\mathbb{P}^3$을 degree $d$의 smooth surface라 하고 $H$를 그 hyperplane section이라 하자. Adjunction formula에 의하여 $K_S=(d-4)H$이므로 ([\[대수다양체\] §표준선다발, ⁋명제 9](/ko/math/algebraic_varieties/canonical_bundle#prop9){: data-lid="lmx7o" }), $S$에 포함된 직선 $L$은 $-2=L^2+(d-4)$, 곧 $L^2=2-d$를 만족한다. 따라서 $d=3$이면 $S$ 위의 직선은 모두 $(-1)$-curve이다. 거꾸로 이 때 $K_S\cdot E=-H\cdot E$이므로 $(-1)$-curve $E$는 $H\cdot E=1$, 곧 직선이다. 

이제 $d=3$이고 $S$가 서로 만나지 않는 두 직선 $M,N$을 포함한다고 하자. $N$을 포함하는 평면들은 $S$ 위에서 linear system $\lvert H-N\rvert$에 속하는 pencil을 정의한다. 이 pencil의 fixed component는 $N$을 포함하는 모든 평면에 포함되므로 $kN$ 꼴이고, [§Rational map의 해소, ⁋명제 1](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#prop1){: data-lid="t9ays" }에 의하여

$$0\leq(H-(k+1)N)^2=3-2(k+1)-(k+1)^2$$

이므로 $k=0$이다. $(H-N)^2=0$이므로 이 pencil은 base point 또한 갖지 않고 morphism $S\rightarrow\mathbb{P}^1$을 정의한다. $M$에 대해서도 같으므로 이 둘을 묶어 morphism

$$\psi:S\rightarrow\mathbb{P}^1\times\mathbb{P}^1$$

을 얻는다. $(H-N)\cdot(H-M)=3-1-1+0=1$이므로 $\psi$의 일반적인 fiber는 한 점이다. 실제로 $\mathbb{P}^1\times\mathbb{P}^1$의 임의의 점 위의 fiber는 $\lvert H-N\rvert$와 $\lvert H-M\rvert$의 원소의 교집합이므로 유한하다면 정확히 한 점이고 reduced이다. 따라서 $\psi$는 birational morphism이다. 

$K_S^2=H^2=3$이고 $\mathbb{P}^1\times\mathbb{P}^1$에서는 $K^2=8$이므로 [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="2by27" }에 의하여 $\psi$는 정확히 $5$개의 irreducible curve를 contract한다. 이러한 curve $C$는 $C^2<0$이고 $K_S\cdot C=-H\cdot C<0$이므로 $(-1)$-curve, 곧 직선이며, $(H-N)\cdot C=(H-M)\cdot C=0$이므로 $M$, $N$과 한 점씩에서 만난다. 거꾸로 $M$과 $N$을 모두 만나는 $S$ 위의 직선은 $\psi$에 의해 contract된다. 즉 $S$에는 $M$과 $N$을 모두 만나는 직선이 정확히 $5$개 있다. Contract되는 curve들의 intersection matrix는 negative definite이고 대각성분이 모두 $-1$이므로 이들은 서로 만나지 않으며, $\psi$는 $\mathbb{P}^1\times\mathbb{P}^1$의 서로 다른 다섯 점의 blowup이다. $\mathbb{P}^1\times\mathbb{P}^1$의 한 점의 blowup은 $\mathbb{P}^2$의 두 점의 blowup이므로 ([§Rational map의 해소, ⁋예시 11](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#ex11){: data-lid="20lbd" }), $S$에서 $\mathbb{P}^2$로의 birational morphism이 존재하고 이것이 contract하는 curve는 $9-3=6$개이다. 앞에서와 같이 이들은 서로 만나지 않는 $(-1)$-curve이므로, $S$는 $\mathbb{P}^2$의 서로 다른 여섯 점의 blowup이다. 
:::

::: 예시 9
$\operatorname{char}\mathbb{K}\neq3$이라 하고 $\omega$를 primitive cube root of unity라 하자. Fermat cubic $S=\{\x_0^3+\x_1^3+\x_2^3+\x_3^3=0\}$은 직선

$$M=\{\x_0=-\x_1,\x_2=-\x_3\},\qquad N=\{\x_0=-\omega\x_1,\x_2=-\omega\x_3\}$$

을 포함하고, $M\cap N=\emptyset$이다. 다음의 다섯 직선이 $M$과 $N$을 모두 만난다. 

$$\begin{aligned}
&\{\x_0=-\x_1,\x_2=-\omega\x_3\},\qquad\{\x_0=-\omega\x_1,\x_2=-\x_3\},\\
&\{\x_0=-\omega^c\x_2,\x_1=-\omega^c\x_3\}\qquad(c=0,1,2)
\end{aligned}$$

[예시 8](#ex8){: data-lid="y8qvk" }에 의하여 이러한 직선은 이들뿐이다. 
:::

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.  
