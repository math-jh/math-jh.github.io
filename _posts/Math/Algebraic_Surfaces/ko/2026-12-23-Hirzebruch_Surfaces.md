---
title: "Hirzebruch surface와 elementary transformation"
description: "Projective line 위의 geometrically ruled surface를 모두 찾는다. Hirzebruch surface의 projective embedding과 divisor의 cone을 계산하고, 한 점을 blowup한 뒤 원래의 fiber를 contract하는 elementary transformation으로 이들이 어떻게 연결되는지 살펴본다. 이로부터 곡선 위의 minimal ruled surface를 분류하고, 마지막으로 rational normal scroll의 방정식을 구한다."
excerpt: "Hirzebruch surface의 cone과 embedding, elementary transformation, rational normal scroll"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/hirzebruch_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 7

published: false
---

앞선 글에서 우리는 smooth projective curve $B$ 위의 geometrically ruled surface가 $B$ 위의 rank $2$ vector bundle $\mathcal{E}$의 projectivization $\mathbb{P}(\mathcal{E})$라는 것을 보았다. $B=\mathbb{P}^1$이면 이러한 vector bundle은 모두 line bundle의 direct sum이므로, 이 경우의 geometrically ruled surface는 정수 $n\geq0$ 하나로 결정된다. 이번 글에서는 이들의 geometry를 계산한다. 

서로 다른 $n$에 대한 surface들은 isomorphic하지 않지만 birational하고, 한 점을 blowup한 뒤 다른 curve를 contract하는 것으로 $n$이 $1$만큼 다른 두 surface를 오갈 수 있다. 이 과정은 임의의 $B$ 위에서도 정의되며, 이를 사용하면 $(-1)$-curve를 갖지 않는 ruled surface를 결정할 수 있다. 

앞선 글과 같이 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, $\mathbb{P}(\mathcal{E})$는 $\mathcal{E}$의 fiber 안의 직선들의 공간이며, $B$는 genus가 $b$인 smooth projective connected curve이다. Ruling은 $\varphi:X\rightarrow B$로, 그 fiber의 class는 $F$로 적는다. Topological한 성질을 말할 때에는 $\mathbb{K}=\mathbb{C}$라 가정한다. 

## Projective line 위의 geometrically ruled surface

정수 $n\geq0$에 대하여 $\mathbb{P}^1$ 위의 geometrically ruled surface

$$\mathbb{F}_n=\mathbb{P}(\mathcal{O}\oplus\mathcal{O}(n))$$

을 *Hirzebruch surface*라 부른다. Subbundle $\mathcal{O}(n)$과 $\mathcal{O}$에 대응하는 section을 각각 $C_0$과 $C_\infty$라 하자. [§Ruled surface와 Noether–Enriques 정리, ⁋명제 5](/ko/math/algebraic_surfaces/ruled_surfaces#prop5){: data-lid="4236f" }에 의하여 이 둘은 만나지 않고

$$C_0^2=-n,\qquad C_\infty^2=n,\qquad C_\infty\sim C_0+nF$$

이다. 또 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 6](/ko/math/algebraic_surfaces/ruled_surfaces#thm6){: data-lid="p8iqd" }에서 $h=C_0$이므로 $\Pic(\mathbb{F}_n)=\mathbb{Z}C_0\oplus\mathbb{Z}F$이고

$$K_{\mathbb{F}_n}\sim-2C_0-(n+2)F,\qquad K_{\mathbb{F}_n}^2=8\tag{1}$$

이다. 즉 $-K_{\mathbb{F}_n}\sim C_0+C_\infty+2F$이다. 

::: 정리 1
$\mathbb{P}^1$ 위의 모든 geometrically ruled surface는 정확히 하나의 $n\geq0$에 대하여 $\mathbb{F}_n$과 isomorphic하다. 특히 $\mathbb{P}^1$ 위의 rank $2$ vector bundle은 모두 두 line bundle의 direct sum이다. 
:::
::: 증명
$\mathcal{E}$를 $\mathbb{P}^1$ 위의 rank $2$ vector bundle이라 하자. [§Ruled surface와 Noether–Enriques 정리, ⁋명제 9](/ko/math/algebraic_surfaces/ruled_surfaces#prop9){: data-lid="es8yl" }에 의하여 $\mathbb{P}(\mathcal{E})$는 self-intersection number가 $2b=0$ 이하인 section을 갖지만, $\mathcal{E}$가 두 line bundle의 direct sum이 아니면 모든 section의 self-intersection number는 $2-2b=2$ 이상이다. 따라서 $\mathcal{E}\cong\mathcal{O}(k)\oplus\mathcal{O}(l)$이고 $k\leq l$이라 할 수 있다. $\mathcal{O}(-k)$를 tensor하면 $\mathbb{P}(\mathcal{E})\cong\mathbb{F}_{l-k}$이다. 이제 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 4](/ko/math/algebraic_surfaces/ruled_surfaces#thm4){: data-lid="1et1r" }에 의하여 모든 geometrically ruled surface는 어떤 $\mathbb{F}_n$이다. 서로 다른 $n$에 대한 $\mathbb{F}_n$들은 음의 self-intersection number를 갖는 curve로 구별된다. ([\[교차이론\] §사영다발과 벡터다발의 Chow group, ⁋예시 5](/ko/math/intersection_theory/projective_bundles#ex5){: data-lid="gu05o" })
:::

$\mathbb{F}_0\cong\mathbb{P}^1\times\mathbb{P}^1$이다. 식 (1)에 의하여 $\mathbb{F}_n$들은 $K^2$이 모두 같고, $\mathbb{K}=\mathbb{C}$일 때 Betti number도 같으므로, 이러한 불변량으로는 구별되지 않는다. 

## Projective space로의 morphism

$\mathbb{F}_n$ 위의 line bundle의 section은 polynomial로 적을 수 있다. $s,t$를 $\mathbb{P}^1$의 homogeneous coordinate의 pullback이라 하면 이들은 $\mathcal{O}(F)$의 section이다. Tautological line bundle $\mathcal{O}(-1)\subset\varphi^\ast(\mathcal{O}\oplus\mathcal{O}(n))$에서 두 성분으로의 projection

$$u:\mathcal{O}(-1)\rightarrow\mathcal{O},\qquad v:\mathcal{O}(-1)\rightarrow\varphi^\ast\mathcal{O}(n)$$

은 각각 $\mathcal{O}(C_0)$과 $\mathcal{O}(C_\infty)$의 section이고, $u$의 영점은 $C_0$, $v$의 영점은 $C_\infty$이다. $a\geq0$이면

$$\varphi_\ast\mathcal{O}(aC_0+cF)\cong\Sym^a(\mathcal{O}\oplus\mathcal{O}(-n))\otimes\mathcal{O}(c)\cong\bigoplus_{i=0}^a\mathcal{O}(c-in)$$

이고, $i$번째 성분의 section은 $s,t$에 대한 degree $c-in$의 homogeneous polynomial $g_i$에 대하여 $g_i(s,t)u^{a-i}v^i$ 꼴이다. 따라서

$$h^0(\mathbb{F}_n,aC_0+cF)=\sum_{i=0}^a\max(0,c-in+1)\tag{2}$$

이다. 특히 $a\geq0$일 때 $C_0+(n+a)F$의 section들은 $s,t$의 degree $n+a$의 monomial에 $u$를 곱한 것과 degree $a$의 monomial에 $v$를 곱한 것을 basis로 갖는다. 

::: 명제 2
정수 $a,n\geq0$에 대하여 $a+n\geq1$이라 하고 $H=C_0+(n+a)F$라 하자. 그럼 $\lvert H\rvert$는 base point를 갖지 않고, $N=2a+n+1$에 대하여 morphism

$$f:\mathbb{F}_n\rightarrow\mathbb{P}^N;\qquad x\mapsto[vs^a:vs^{a-1}t:\cdots:vt^a:us^{n+a}:us^{n+a-1}t:\cdots:ut^{n+a}]$$

를 정의한다. 이 때 다음이 성립한다. 

1. $a\geq1$이면 $f$는 closed embedding이고, 그 image의 degree는 $H^2=2a+n$이다. 
2. $a=0$이고 $n\geq1$이면 $f$는 $C_0$을 한 점 $o=[1:0:\cdots:0]$으로 보내고 $\mathbb{F}_n\setminus C_0$에서는 embedding이다. $f$의 image는 $\mathbb{P}^n$의 rational normal curve 위의, $o$를 꼭짓점으로 하는 cone이다. 
:::
::: 증명
$s,t$는 동시에 $0$이 되지 않고 $u,v$도 그러하므로 위의 section들은 공통 영점을 갖지 않는다. $H^2=-n+2(n+a)=2a+n$이다. 

$\mathbb{F}_n$은 $s,t$ 가운데 하나와 $u,v$ 가운데 하나가 $0$이 아닌 네 open subset으로 덮이고, 이들은 모두 $\mathbb{A}^2$와 isomorphic하다. $s\neq0$, $v\neq0$인 open subset의 좌표는 $\tau=t/s$와 $w=us^n/v$이다. $a\geq1$이면 이 open subset은 $vs^a\neq0$인 곳이고

$$\frac{vs^{a-1}t}{vs^a}=\tau,\qquad\frac{us^{n+a}}{vs^a}=w$$

이므로, $\mathbb{P}^N$의 해당하는 affine chart의 coordinate ring에서 이 open subset의 coordinate ring으로의 map은 전사이다. $s\neq0$, $u\neq0$인 open subset은 $us^{n+a}\neq0$인 곳이고 그 좌표는 $\tau$와 $w^{-1}$이다. $n+a\geq1$이므로

$$\frac{us^{n+a-1}t}{us^{n+a}}=\tau,\qquad\frac{vs^a}{us^{n+a}}=w^{-1}$$

이고 역시 전사이다. $s$와 $t$를 바꾸어도 같다. $f$의 image는 closed이고 위의 네 affine chart에 포함되므로 $a\geq1$이면 $f$는 closed embedding이다. 

$a=0$이면 $u\neq0$인 두 open subset에서는 위의 계산이 그대로 성립하고, $f^{-1}(o)$는 $u=0$인 곳, 곧 $C_0$이다. $u\neq0$인 점의 image는 $[v/u:s^n:s^{n-1}t:\cdots:t^n]$이고 $v/u$는 fiber 위에서 임의의 값을 가지므로, 이들은 $o$와 rational normal curve의 점을 잇는 직선에서 $o$를 제외한 것이다. 
:::

$C_0\cdot H=a$, $C_\infty\cdot H=n+a$, $F\cdot H=1$이므로, $a\geq1$일 때 fiber들은 직선으로, $C_0$과 $C_\infty$는 각각 degree $a$와 $n+a$인 rational normal curve로 보내진다. 

이 명제에서 $n$이 작은 경우는 실수 위에서 그림으로 그릴 수 있다. $n=0$, $a=1$이면 $\mathbb{F}_0$은 $\mathbb{P}^3$의 quadric surface이고, 그 실수점은 one-sheeted hyperboloid이다. Fiber들은 이 곡면에 놓인 두 직선족 가운데 하나를 이루고, $C_0$과 $C_\infty$는 나머지 직선족에 속하는 서로 만나지 않는 두 직선이다. $n=1$, $a=0$이면 $\mathbb{P}^N=\mathbb{P}^2$이므로 $f:\mathbb{F}_1\rightarrow\mathbb{P}^2$는 점 $o$의 blowup이다. ([§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="iy50p" }) $C_0$은 exceptional curve, fiber들은 $o$를 지나는 직선들의 proper transform, $C_\infty$는 $o$를 지나지 않는 직선이다. $o$의 근방에서 각 점의 높이를 그 점과 $o$를 잇는 직선이 놓인 방향의 각으로 잡으면, $C_0$은 $o$ 위의 수직선이 되고 fiber들은 이 수직선을 축으로 회전하면서 올라가는 직선들이 된다. $n=2$, $a=0$이면 $f$의 image는 $\mathbb{P}^3$의 quadric cone이고, fiber들은 꼭짓점을 지나는 직선들로 보내진다. $C_0$은 꼭짓점으로 contract되며, $C_\infty$는 꼭짓점을 지나지 않는 평면으로 자른 conic이다. 꼭짓점의 maximal ideal을 blowup하면 다시 $C_0$이 나타난다는 것은 [§Castelnuovo의 contraction 정리, ⁋예시 4](/ko/math/algebraic_surfaces/castelnuovo_contraction#ex4){: data-lid="bujcf" }에서 계산하였다. 다음 그림은 이 세 경우를 나타낸 것이다. 

![왼쪽부터 hyperboloid로 나타낸 F_0, 평면의 한 점의 blowup으로 나타낸 F_1, F_2의 image인 quadric cone](/assets/images/Math/Algebraic_Surfaces/Hirzebruch_Models.png){: .align-center width="640px"}

왼쪽과 가운데에서 파란 선은 fiber이고 빨간 선은 $C_0$이다. 오른쪽은 $\mathbb{F}_2$의 image인 cone으로, 파란 선은 fiber들의 image이고 빨간 점은 $C_0$의 image이다. 노란 선은 가운데와 오른쪽에서는 $C_\infty$를 나타내고, 왼쪽에서는 $C_0$과 같은 직선족에 속하는 직선들로 그 각각을 $C_\infty$로 잡을 수 있다. 왼쪽과 오른쪽은 한 affine chart의 일부만을 그린 것이므로, 왼쪽에서 $C_0$과 만나지 않는 것처럼 보이는 fiber들도 그려진 범위의 바깥에서 $C_0$과 한 점에서 만난다. 가운데 그림은 $\mathbb{P}^2$의 실수점 전체를 $o$를 중심으로 하는 원판에 담아 그린 것이다. 여기서 두 초록 직선은 같은 fiber이므로 표시된 방향을 맞추어 동일시하고, 각 fiber의 양 끝은 무한원에 있는 같은 점을 나타낸다. 따라서 $C_\infty$의 양 끝에 표시한 두 점도 같은 점이다. 아래쪽에서 $C_0$과 $C_\infty$가 겹쳐 보이는 곳은 $C_0$이 곡면 뒤로 지나가는 곳이고, 두 curve는 만나지 않는다. 

$C_0^2=-n$이 $0$인 경우와 음수인 경우의 차이는 $C_0$을 움직일 수 있는지에서 드러난다. $\mathbb{F}_0$에서는 $C_0$을 그것이 속한 직선족 안에서 움직일 수 있지만, $n\geq1$이면 $C_0$은 움직이지 않는다. 식 (2)에 의하면 $n\geq1$일 때 $h^0(\mathcal{O}(C_0))=1$이다. 

## Divisor의 cone

Cone of curves $\overline{\operatorname{NE}}(X)$와 nef cone $\operatorname{Nef}(X)$는 $N^1(X)=\Num(X)\otimes\mathbb{R}$ 안의 closed convex cone이다. ([§Curve의 cone과 ample cone, ⁋정의 4](/ko/math/algebraic_surfaces/cone_of_curves#def4){: data-lid="gvl2h" }) $\mathbb{F}_n$에서 $N^1$은 $2$차원이므로 이 둘을 완전히 적을 수 있다. 

::: 명제 3
$D\sim aC_0+cF$를 $\mathbb{F}_n$ 위의 divisor라 하자. 

1. $\lvert D\rvert$가 irreducible curve를 포함하는 것은 $D\sim C_0$이거나, $D\sim F$이거나, $a\geq1$, $c\geq1$이고 $c\geq na$인 것과 동치이다. 이러한 curve의 arithmetic genus는 $a\geq1$일 때 $(a-1)(c-1-\frac{na}{2})$이다. 
2. $\overline{\operatorname{NE}}(\mathbb{F}_n)$은 $C_0$과 $F$가 생성하고, $\operatorname{Nef}(\mathbb{F}_n)$은 $C_\infty$와 $F$가 생성한다. 
3. $D$가 nef인 것, $\lvert D\rvert$가 base point를 갖지 않는 것, $a\geq0$이고 $c\geq na$인 것은 서로 동치이다. 
4. $D$가 ample인 것, very ample인 것, $a>0$이고 $c>na$인 것은 서로 동치이다. 
:::
::: 증명
$D\cdot F=a$이고 $D\cdot C_0=c-na$이다. 

1. $C\sim aC_0+cF$가 $C_0$이 아닌 irreducible curve라 하자. $a=C\cdot F\geq0$이고, $a=0$이면 $C$는 한 fiber에 포함되므로 fiber이다. $a\geq1$이면 $c-na=C\cdot C_0\geq0$이다. 여기서 $c=0$이면 $n=0$이고 $C\cdot C_0=0$이므로 $C$는 $\mathbb{F}_0=\mathbb{P}^1\times\mathbb{P}^1$의 다른 projection의 fiber이고, $C\sim C_0$이다. 거꾸로 $a\geq1$, $c\geq1$이고 $c\geq na$라 하자. $s,t$에 대한 $c$개의 서로 다른 일차식의 곱 $g_0$과, $g_0$과 공통 영점을 갖지 않는 degree $c-na$의 homogeneous polynomial $g_a\neq0$을 택하여 $D$의 section

    $$g_0u^a+g_av^a$$

    의 zero scheme을 $C$라 하자. $g_0$과 $g_a$는 공통 영점을 갖지 않으므로 $C$는 fiber를 component로 갖지 않고, $C_0$ 위에서 이 section은 $g_av^a$이므로 $C_0$도 component로 갖지 않는다. $s=1$로 두고 $w=v/u$로 적으면 $C$의 generic fiber는 $\mathbb{K}(t)[w]$의 원소 $g_aw^a+g_0$으로 정의된다. 좌표변환을 하여 $g_0$이 $s$로 나누어지지 않는다고 하면, $g_0$의 한 근에서 $g_0$은 정확히 한 번 소멸하고 $g_a$는 소멸하지 않으므로 Eisenstein 판정법에 의하여 이 polynomial은 $\mathbb{K}(t)$ 위에서 irreducible이다. 따라서 $C$는 irreducible curve이다. Genus는 식 (1)과

    $$2p_a(C)-2=C^2+K\cdot C=(2ac-na^2)+(na-2a-2c)$$

    로부터 얻는다. 

2. 1에 의하여 모든 irreducible curve의 class는 $C_0$과 $F$의 음이 아닌 정수를 계수로 하는 일차결합이고 $C_0$과 $F$는 irreducible curve이므로 첫째 주장이 성립한다. 따라서 $D$가 nef인 것은 $D\cdot F\geq0$이고 $D\cdot C_0\geq0$인 것, 곧 $a\geq0$이고 $c\geq na$인 것과 같다. 이 때 

    $$D\sim aC_\infty+(c-na)F$$

    이므로 둘째 주장이 성립한다. 

3. $\lvert D\rvert$가 base point를 갖지 않으면 $D$는 nef이다. $a\geq0$이고 $c\geq na$이면 $\lvert F\rvert$와 $\lvert C_\infty\rvert$가 base point를 갖지 않으므로 $\lvert D\rvert$도 그러하다. $\lvert C_\infty\rvert$에 대해서는 $u,v$가 동시에 $0$이 되지 않으므로, 이 linear system에 속하는 $v$와 $us^n$, $ut^n$이 공통 영점을 갖지 않는다. 

4. $D$가 ample이면 $D\cdot F>0$이고 $D\cdot C_0>0$이다. 거꾸로 $a>0$이고 $c>na$이면

    $$D\sim\bigl(C_0+(n+1)F\bigr)+(a-1)C_\infty+(c-na-1)F$$

    이고, [명제 2](#prop2){: data-lid="hem47" }에 의하여 첫째 항은 very ample, 나머지 두 항은 base point를 갖지 않는다. 따라서 $D$는 very ample이다. ([\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 12](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop12){: data-lid="577mz" }) 
:::

$n\geq1$일 때 $\overline{\operatorname{NE}}(\mathbb{F}_n)$의 두 ray에 대응하는 contraction은 $C_0$의 contraction과 ruling $\varphi$이다. $K\cdot F=-2$이고 $K\cdot C_0=n-2$이므로, 두 ray가 모두 $K$와 음수로 만나는 것은 $n\leq1$일 때이다. 이는 [명제 3](#prop3){: data-lid="0fcjv" }에서 $-K\sim2C_0+(n+2)F$가 ample인 것이 $n+2>2n$, 곧 $n\leq1$인 것과 같다는 것과 맞는다. $\mathbb{F}_2$에서는 $K\cdot C_0=0$이고 $-K$는 nef이지만 ample이 아니다. 

::: 예시 4
$n\geq2$라 하자. $\mathbb{A}^1$의 좌표를 $\epsilon$이라 하고, $\mathbb{P}^1$의 두 affine chart의 교집합 위에서의 transition matrix

$$\begin{pmatrix}z^{-1}&\epsilon\\0&z^{n-1}\end{pmatrix}$$

으로 $\mathbb{P}^1\times\mathbb{A}^1$ 위의 rank $2$ vector bundle $\mathcal{V}$를 정의하고, $\mathbb{P}(\mathcal{V})\rightarrow\mathbb{A}^1$을 생각하자. $\epsilon=0$ 위의 fiber는 degree가 $n$만큼 다른 두 line bundle의 direct sum에서 오므로 $\mathbb{F}_n$이다. $\epsilon\neq0$이면

$$\begin{pmatrix}1&0\\-z^{n-1}/\epsilon&1\end{pmatrix}\begin{pmatrix}z^{-1}&\epsilon\\0&z^{n-1}\end{pmatrix}\begin{pmatrix}1&0\\-z^{-1}/\epsilon&1\end{pmatrix}=\begin{pmatrix}0&\epsilon\\-z^{n-2}/\epsilon&0\end{pmatrix}$$

이고, 왼쪽에 곱한 행렬은 $z$의 polynomial을, 오른쪽에 곱한 행렬은 $z^{-1}$의 polynomial을 성분으로 하므로 이들은 각각 한 chart에서의 basis의 변환이다. 따라서 이 fiber는 degree가 $n-2$만큼 다른 두 line bundle의 direct sum에서 오고 $\mathbb{F}_{n-2}$와 isomorphic하다. 즉 $\mathbb{F}_{n-2}$들의 family가 $\epsilon\rightarrow0$에서 $\mathbb{F}_n$으로 변한다. 

$\mathbb{K}=\mathbb{C}$이면 $\mathbb{P}(\mathcal{V})\rightarrow\mathbb{A}^1$은 proper submersion이므로 Ehresmann의 정리에 의하여 모든 fiber는 서로 diffeomorphic하다. 따라서 $n\equiv m\pmod2$이면 $\mathbb{F}_n$과 $\mathbb{F}_m$은 diffeomorphic하다. $n\not\equiv m\pmod2$이면 이들은 homeomorphic하지도 않다. $(aC_0+cF)^2=-na^2+2ac$이므로 $H^2(\mathbb{F}_n;\mathbb{Z})$의 모든 원소의 제곱이 짝수인 것은 $n$이 짝수인 것과 동치이기 때문이다. 
:::

## Elementary transformation

이제 다시 일반적인 base $B$를 생각하자. $X\rightarrow B$가 geometrically ruled surface이고 $p\in X$가 fiber $F_q$ 위의 점이면, $p$의 blowup $\pi:\widetilde{X}\rightarrow X$에서 $F_q$의 proper transform $\widetilde{F}_q$는 $\mathbb{P}^1$과 isomorphic하고 $\widetilde{F}_q^2=0-1=-1$이다. 따라서 $\widetilde{F}_q$를 contract할 수 있다. $b\geq1$일 때 $B\times\mathbb{P}^1$에 대하여 이것이 새로운 minimal surface를 준다는 것은 [§Minimal surface, ⁋예시 11](/ko/math/algebraic_surfaces/minimal_surfaces#ex11){: data-lid="was2x" }에서 보았다. 

::: 정의 5
$\varphi:X\rightarrow B$를 geometrically ruled surface, $p\in X$를 점이라 하고 $q=\varphi(p)$라 하자. $p$의 blowup $\pi:\widetilde{X}\rightarrow X$와 $(-1)$-curve $\widetilde{F}_q$의 contraction $f:\widetilde{X}\rightarrow X'$에 대하여, $X'$을 $\operatorname{elm}_p(X)$로 적고 birational map $f\circ\pi^{-1}:X\dashrightarrow\operatorname{elm}_p(X)$를 $p$에서의 *elementary transformation*이라 부른다. 
:::

$\varphi\circ\pi$는 $\widetilde{F}_q$를 한 점으로 보내므로 $f$를 지난다. ([§Castelnuovo의 contraction 정리, ⁋명제 6](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop6){: data-lid="rdf8v" }) 따라서 $\operatorname{elm}_p(X)$는 $B$로의 morphism을 갖는다. 다음 명제는 이것이 다시 geometrically ruled surface라는 것과, 이에 대응하는 vector bundle이 무엇인지를 알려 준다. 

::: 명제 6
$X=\mathbb{P}(\mathcal{E})$이고 $p\in F_q$가 직선 $\ell\subset\mathcal{E}_q$에 대응한다고 하자. $\mathcal{E}'=\ker(\mathcal{E}\rightarrow\mathcal{E}_q/\ell)$이라 하면 다음이 성립한다. 

1. $B$ 위의 isomorphism $\operatorname{elm}_p(X)\cong\mathbb{P}(\mathcal{E}')$이 존재한다. 
2. $p'=f(\widetilde{F}_q)\in\operatorname{elm}_p(X)$라 하면 $\operatorname{elm}_{p'}(\operatorname{elm}_p(X))\cong X$이고, 두 elementary transformation은 서로의 inverse이다. 
3. $X$의 section $C$의 proper transform의 $\operatorname{elm}_p(X)$에서의 image를 $C'$이라 하면 $C'$은 section이고, $p\in C$이면 $C'^2=C^2-1$이고 $p'\not\in C'$, $p\not\in C$이면 $C'^2=C^2+1$이고 $p'\in C'$이다. 
:::
::: 증명
1. $q$의 바깥에서는 $\mathcal{E}'=\mathcal{E}$이다. $q$의 근방에서 $q$에서만 소멸하는 local parameter $\tau$와, $e_1(q)$가 $\ell$을 생성하는 $\mathcal{E}$의 basis $e_1,e_2$를 택하자. 그럼 $\mathcal{E}'$은 $e_1$과 $\tau e_2$를 basis로 갖는 vector bundle이다. $\mathbb{P}(\mathcal{E})$의 점을 $e_1+ye_2$로 적으면 $\mathbb{P}(\mathcal{E})$는 $(\tau,y)$를 좌표로 하는 chart와 $(\tau,y^{-1})$을 좌표로 하는 chart로 덮이고, $p$는 $\tau=y=0$이다. $e_1+ye_2=e_1+y'(\tau e_2)$에서

    $$y=\tau y'$$

    이므로 $\mathbb{P}(\mathcal{E}')$은 $(\tau,y')$과 $(\tau,y'^{-1})$을 좌표로 하는 두 chart로 덮인다. $\mathbb{P}(\mathcal{E}')$의 점 $\tau=y'^{-1}=0$을 $p'$이라 하자. 

    $\mathbb{P}(\mathcal{E})$에서 $\tau=y=0$을 blowup하면 $(\tau,y)$를 좌표로 하는 chart는 $(\tau,y/\tau)=(\tau,y')$과 $(y,\tau/y)=(y,y'^{-1})$을 좌표로 하는 두 chart로 바뀐다. $\mathbb{P}(\mathcal{E}')$에서 $\tau=y'^{-1}=0$을 blowup하면 $(\tau,y'^{-1})$을 좌표로 하는 chart는 $(\tau,y'^{-1}/\tau)=(\tau,y^{-1})$과 $(y'^{-1},\tau y')=(y'^{-1},y)$를 좌표로 하는 두 chart로 바뀐다. 즉 두 blowup은 같은 function field 안에서 같은 세 chart

    $$(\tau,y^{-1}),\qquad(y,y'^{-1}),\qquad(\tau,y')$$

    로 덮이므로 서로 isomorphic하다. $p'$의 exceptional curve는 첫 번째 chart에서 $\tau=0$이고, 이는 $\widetilde{F}_q$이다. 따라서 $\mathbb{P}(\mathcal{E}')$은 $\widetilde{F}_q$의 contraction이고, contraction의 유일성에 의하여 $\operatorname{elm}_p(X)$와 isomorphic하다. 

2. 1의 증명에서 $\widetilde{X}$는 $p'$의 blowup이기도 하고, $p'$을 지나는 fiber의 proper transform은 세 번째 chart에서 $\tau=0$으로 주어지는 curve, 곧 $p$의 exceptional curve이다. 이를 contract하면 $X$를 얻는다. 

3. $C$가 line subbundle $\mathcal{L}\subset\mathcal{E}$에 대응한다고 하자. $C'$은 $\mathcal{L}'=\mathcal{L}\cap\mathcal{E}'$에 대응한다. $p\in C$이면 $\mathcal{L}_q=\ell$이므로 $\mathcal{L}'=\mathcal{L}$이고, $p\not\in C$이면 $\mathcal{L}'=\mathcal{L}(-q)$이다. $\deg\mathcal{E}'=\deg\mathcal{E}-1$이므로 [§Ruled surface와 Noether–Enriques 정리, ⁋명제 5](/ko/math/algebraic_surfaces/ruled_surfaces#prop5){: data-lid="j00pg" }에 의하여 $C'^2$은 각각

    $$\deg\mathcal{E}-1-2\deg\mathcal{L}=C^2-1,\qquad\deg\mathcal{E}-1-2(\deg\mathcal{L}-1)=C^2+1$$

    이다. $p'$은 $\tau e_2$가 생성하는 직선에 대응한다. 첫째 경우에 $\mathcal{L}'=\mathcal{L}$의 generator는 어떤 함수 $g$에 대하여 $e_1+g(\tau e_2)$ 꼴이고, $q$에서 $e_1$의 계수가 $0$이 아니므로 $p'\not\in C'$이다. 둘째 경우에 $\mathcal{L}$의 generator는 어떤 함수 $g$에 대하여 $e_2+ge_1$ 꼴이므로, $\mathcal{L}'$의 generator $\tau e_2+\tau ge_1$은 $q$에서 $\tau e_2$와 같은 직선을 생성하고 $p'\in C'$이다. 
:::

{% diagram Math/Algebraic_Surfaces/Hirzebruch_Surfaces-1.svg width="33.87em" alt="F_n의 음의 section 위의 점에서의 elementary transformation과 curve들의 self-intersection number" %}

위의 그림은 $X=\mathbb{F}_n$이고 $p\in C_0$인 경우이다. $C_0$은 $p$를 지나고 $C_\infty$는 지나지 않으므로, 두 section의 self-intersection number는 각각 $1$만큼 줄고 늘어난다. 

::: 따름정리 7
다음이 성립한다. 

1. $p\in\mathbb{F}_0$이면 $\operatorname{elm}_p(\mathbb{F}_0)\cong\mathbb{F}_1$이다. 
2. $n\geq1$이면, $\operatorname{elm}_p(\mathbb{F}_n)$은 $p\in C_0$일 때 $\mathbb{F}_{n+1}$이고 $p\not\in C_0$일 때 $\mathbb{F}_{n-1}$이다. 
:::
::: 증명
$\operatorname{elm}_p(\mathbb{F}_n)$은 [정리 1](#thm1){: data-lid="rwf4s" }에 의하여 어떤 $\mathbb{F}_m$이다. $m\geq1$이면 self-intersection number가 음수인 curve는 $C_0$뿐이므로, $\mathbb{F}_m$이 self-intersection number가 $-k<0$인 section을 가지면 $m=k$이다. $\mathbb{F}_0$의 임의의 점 $p$는 self-intersection number가 $0$인 section에 놓이므로, [명제 6](#prop6){: data-lid="s5v6p" }에 의하여 $\operatorname{elm}_p(\mathbb{F}_0)$은 self-intersection number가 $-1$인 section을 갖는다. $n\geq1$이고 $p\in C_0$이면 $C_0'^2=-n-1$이다. $p\not\in C_0$이면 $C_0'^2=-n+1$이고, $n\geq2$이면 이는 음수이다. $n=1$이면 $C_0'^2=0$인 section을 얻는다. $\mathbb{F}_m$의 section $C\neq C_0$은 $C\sim C_0+cF$이고 $c\geq m$이므로 $C^2=2c-m\geq m$이다. 따라서 $m\geq1$이면 $\mathbb{F}_m$은 self-intersection number가 $0$인 section을 갖지 않고, $m=0$이다. 
:::

모든 $\mathbb{F}_n$은 이렇게 $\mathbb{P}^1\times\mathbb{P}^1$에서 유한 번의 elementary transformation으로 얻어진다. 이는 임의의 $B$에 대해서도 성립한다. 

::: 정리 8
$X,X'$을 $B$ 위의 geometrically ruled surface라 하자. $B$ 위의 모든 birational map $\psi:X\dashrightarrow X'$은 유한개의 elementary transformation과 $B$ 위의 isomorphism의 합성이다. 특히 $B$ 위의 모든 geometrically ruled surface는 $B\times\mathbb{P}^1$에서 유한 번의 elementary transformation으로 얻어진다. 
:::
::: 증명
$X=\mathbb{P}(\mathcal{E})$, $X'=\mathbb{P}(\mathcal{E}')$이라 하고 $K=\mathbb{K}(B)$라 하자. $\mathcal{E}$와 $\mathcal{E}'$의 generic point에서의 stalk를 각각 $V,V'$이라 하면 이들은 $2$차원 $K$-벡터공간이다. $\psi$는 generic fiber 사이의 birational map을 정의하고, 이들은 $K$ 위의 smooth projective curve이므로 $\psi$는 isomorphism $\mathbb{P}(V)\rightarrow\mathbb{P}(V')$을 유도한다. $\mathcal{O}(1)$의 pullback은 degree $1$의 line bundle $\mathcal{O}(1)$이므로 이 isomorphism은 $K$-선형사상 $\theta:V\rightarrow V'$에서 온다. 

Effective divisor $A$가 충분히 크면 $\theta^{-1}(\mathcal{E}'(-A))\subseteq\mathcal{E}$이다. $\mathbb{P}(\mathcal{E}'(-A))\cong\mathbb{P}(\mathcal{E}')$이므로, $\mathcal{E}'$을 $\theta^{-1}(\mathcal{E}'(-A))$로 바꾸어 $\mathcal{E}'\subseteq\mathcal{E}$이고 $\psi$가 이 inclusion에서 온다고 해도 된다. $\mathcal{E}/\mathcal{E}'$은 유한개의 점에 support를 갖는 finite length의 sheaf이므로 subsheaf들의 열

$$\mathcal{E}=\mathcal{E}_0\supset\mathcal{E}_1\supset\cdots\supset\mathcal{E}_m=\mathcal{E}'$$

이 존재하여, 각각의 $\mathcal{E}_i/\mathcal{E}_{i+1}$은 한 점 $q_i$에서의 $1$차원 skyscraper sheaf이다. 전사 $\mathcal{E}_i\rightarrow\mathcal{E}_i/\mathcal{E}_{i+1}$은 fiber $(\mathcal{E}_i)_{q_i}$를 지나고 그 kernel은 직선 $\ell_i\subset(\mathcal{E}_i)_{q_i}$이므로, $\mathcal{E}_{i+1}=\ker(\mathcal{E}_i\rightarrow(\mathcal{E}_i)_{q_i}/\ell_i)$이다. 따라서 [명제 6](#prop6){: data-lid="s9qno" }에 의하여 $\mathbb{P}(\mathcal{E}_i)\dashrightarrow\mathbb{P}(\mathcal{E}_{i+1})$은 elementary transformation이다. 

마지막 주장은 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 3](/ko/math/algebraic_surfaces/ruled_surfaces#thm3){: data-lid="32sj2" }에 의하여 $X$와 $B\times\mathbb{P}^1$이 $B$ 위에서 birational하다는 것에서 나온다. 
:::

## Minimal ruled surface

$B$의 genus가 $1$ 이상이면 geometrically ruled surface는 정확히 $B$ 위의 minimal ruled surface이다. 여기서 *minimal*은 $(-1)$-curve를 갖지 않는 것을 뜻한다. ([§Minimal surface, ⁋명제 2](/ko/math/algebraic_surfaces/minimal_surfaces#prop2){: data-lid="vujqd" })

::: 정리 9
$b\geq1$이고 $X$를 $B\times\mathbb{P}^1$과 birational한 surface라 하자. 

1. 전사인 morphism $\varphi:X\rightarrow B$가 존재하고, 유한개를 제외한 $\varphi$의 fiber는 $\mathbb{P}^1$과 isomorphic하다. 
2. $X$가 minimal인 것은 $\varphi:X\rightarrow B$가 geometrically ruled surface인 것과 동치이다. 
3. $X$에서 curve $B'$으로의 morphism $\varphi':X\rightarrow B'$이 어떤 fiber를 $\mathbb{P}^1$로 가지면, isomorphism $\theta:B\rightarrow B'$이 존재하여 $\varphi'=\theta\circ\varphi$이다. 
:::
::: 증명
1. [§Rational map의 해소, ⁋정리 9](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm9){: data-lid="qpjtf" }에 의하여 surface $Y$와, 점의 blowup들과 isomorphism의 합성인 두 morphism $g:Y\rightarrow X$, $g':Y\rightarrow B\times\mathbb{P}^1$이 존재한다. $\pr_1\circ g':Y\rightarrow B$를 $\varphi_Y$라 하자. $g$를 이루는 blowup들 가운데 마지막 것을 $Y\rightarrow Y_1$이라 하면 그 exceptional curve는 $\mathbb{P}^1$이므로, [§Ruled surface와 Noether–Enriques 정리, ⁋보조정리 7](/ko/math/algebraic_surfaces/ruled_surfaces#lem7){: data-lid="8ryhy" }에 의하여 $\varphi_Y$는 이를 $B$의 한 점으로 보낸다. 따라서 [§Castelnuovo의 contraction 정리, ⁋명제 6](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop6){: data-lid="ovyl0" }에 의하여 $\varphi_Y$는 morphism $Y_1\rightarrow B$를 지난다. 이 morphism에 같은 논증을 되풀이하면 유한 번 만에 $\varphi_Y=\varphi\circ g$인 morphism $\varphi:X\rightarrow B$를 얻고, $\varphi_Y$가 전사이므로 $\varphi$도 전사이다. $g$와 $g'$이 contract하는 curve는 유한개이고 모두 $\varphi_Y$의 fiber에 포함된다. 따라서 유한개를 제외한 $B$의 점 위에서 $\varphi$의 fiber는 $\varphi_Y$의 fiber, 그리고 $\pr_1$의 fiber와 isomorphic하고, 이는 $\mathbb{P}^1$이다. 

2. $X$가 minimal이면 [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 12](/ko/math/algebraic_surfaces/ruled_surfaces#cor12){: data-lid="hbx5q" }에 의하여 $\varphi$는 geometrically ruled surface이다. 거꾸로 $\varphi$가 geometrically ruled surface이고 $E\subset X$가 $(-1)$-curve라 하자. $E\cong\mathbb{P}^1$이므로 $\varphi(E)$는 한 점이고, $E$는 irreducible인 fiber와 같다. 그러나 $F^2=0\neq-1$이므로 모순이다. 

3. $\varphi$의 fiber 가운데 $\mathbb{P}^1$인 것은 [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 8](/ko/math/algebraic_surfaces/ruled_surfaces#cor8){: data-lid="e7rig" }에서 $g(B')=b\geq1$이므로 다시 [§Ruled surface와 Noether–Enriques 정리, ⁋보조정리 7](/ko/math/algebraic_surfaces/ruled_surfaces#lem7){: data-lid="rnhnl" }에 의하여 $\varphi'$에 의해 한 점으로 보내진다. $\varphi$의 section $\sigma$를 택하여 $\theta=\varphi'\circ\sigma$라 하면, $\varphi'$과 $\theta\circ\varphi$는 이러한 fiber들 위에서 일치하므로 $X$ 전체에서 일치한다. $\varphi$와 $\varphi'$의 역할을 바꾸면 $\varphi=\theta'\circ\varphi'$인 $\theta':B'\rightarrow B$를 얻고, $\varphi$와 $\varphi'$이 전사이므로 $\theta$와 $\theta'$은 서로의 inverse이다. 
:::

따라서 $b\geq1$인 minimal ruled surface의 분류는 $B$ 위의 rank $2$ vector bundle을 line bundle과의 tensor product와 $B$의 automorphism에 의한 pullback을 무시하고 분류하는 것과 같다. 이는 canonical divisor가 nef인 경우와 대조된다. Canonical divisor가 nef인 surface의 birational class에는 minimal surface가 하나뿐이지만 ([§Minimal surface, ⁋따름정리 8](/ko/math/algebraic_surfaces/minimal_surfaces#cor8){: data-lid="dez9r" }), $B\times\mathbb{P}^1$과 birational한 minimal surface는 무수히 많고 [정리 8](#thm8){: data-lid="b3msm" }에 의하여 elementary transformation들로 연결된다. 

$b=0$일 때에는 $\mathbb{P}^1\rightarrow B$가 상수가 아닐 수 있으므로 위의 논증이 성립하지 않는다. 실제로 $\mathbb{P}^1\times\mathbb{P}^1$은 서로 다른 두 ruling을 갖고, $\mathbb{P}^2$는 curve로의 상수가 아닌 morphism을 갖지 않는다. 이 경우의 결과는 다음과 같다. 

::: 따름정리 10
다음이 성립한다. 

1. $\mathbb{P}^2$와 $n\neq1$인 $\mathbb{F}_n$은 minimal이고, $\mathbb{F}_1$은 minimal이 아니다. 
2. Minimal surface $X$가 어떤 fiber를 $\mathbb{P}^1$로 갖는 morphism $X\rightarrow\mathbb{P}^1$을 가지면, $X$는 $n\neq1$인 어떤 $\mathbb{F}_n$과 isomorphic하다. 
3. $\mathbb{K}=\mathbb{C}$이면, 모든 minimal rational surface는 $\mathbb{P}^2$이거나 $n\neq1$인 어떤 $\mathbb{F}_n$이다. 
:::
::: 증명
1. $\mathbb{F}_n$에서 self-intersection number가 음수인 irreducible curve는 $n\geq1$일 때의 $C_0$뿐이고 $C_0^2=-n$이므로, $\mathbb{F}_n$이 $(-1)$-curve를 갖는 것은 $n=1$인 것과 동치이다. $\mathbb{P}^2$에는 self-intersection number가 음수인 curve가 없다. 

2. [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 12](/ko/math/algebraic_surfaces/ruled_surfaces#cor12){: data-lid="p3j72" }와 [정리 1](#thm1){: data-lid="6ghft" }에 의하여 $X\cong\mathbb{F}_n$이고, 1에 의하여 $n\neq1$이다. 

3. $X$를 minimal rational surface라 하자. $K_X$가 nef이면 $X$와 birational인 minimal surface의 canonical divisor는 모두 nef이지만 ([§Minimal surface, ⁋따름정리 8](/ko/math/algebraic_surfaces/minimal_surfaces#cor8){: data-lid="cqkjg" }), $K_{\mathbb{P}^2}$는 nef가 아니므로 모순이다. 따라서 $K_X$는 nef가 아니고, [§Curve의 cone과 ample cone, ⁋따름정리 16](/ko/math/algebraic_surfaces/cone_of_curves#cor16){: data-lid="vep77" }에 의하여 $X\cong\mathbb{P}^2$이거나 $X$는 어떤 curve $B$ 위의 geometrically ruled surface이다. 둘째 경우에 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 6](/ko/math/algebraic_surfaces/ruled_surfaces#thm6){: data-lid="8wkea" }에 의하여 $g(B)=q(X)$이고, $q$는 birational 불변량이므로 이 값은 $q(\mathbb{P}^2)=0$이다. 따라서 $B\cong\mathbb{P}^1$이고 2를 적용할 수 있다. 
:::

## Rational normal scroll

[명제 2](#prop2){: data-lid="mbd3n" }에서 얻은 $\mathbb{P}^N$의 surface를 방정식으로 적어 보자. 정수 $0\leq a\leq b$에 대하여 $b\geq1$이라 하고, $\mathbb{F}_{b-a}$ 위의 divisor $H=C_0+bF$가 정의하는 morphism $f:\mathbb{F}_{b-a}\rightarrow\mathbb{P}^{a+b+1}$의 image를 *rational normal scroll* $S(a,b)$라 부른다. 이 절에서 $b$는 base의 genus가 아니라 이 정수를 뜻한다. $a\geq1$이면 $S(a,b)\cong\mathbb{F}_{b-a}$이고, $S(0,b)$는 degree $b$의 rational normal curve 위의 cone이다. 

$\mathbb{P}^{a+b+1}$의 좌표를 $\x_0,\ldots,\x_a,\y_0,\ldots,\y_b$라 하면 $f$는 $\x_i=vs^{a-i}t^i$, $\y_j=us^{b-j}t^j$이다. $u=0$과 $v=0$은 각각 서로 만나지 않는 $\mathbb{P}^a$와 $\mathbb{P}^b$ 안의 degree $a$와 $b$의 rational normal curve를 주고, $S(a,b)$는 같은 $[s:t]$에 대응하는 두 점을 잇는 직선들의 합집합이다. 

::: 명제 11
$S(a,b)\subset\mathbb{P}^{a+b+1}$은 degree가 $a+b$이고, 행렬

$$M=\begin{pmatrix}\x_0&\x_1&\cdots&\x_{a-1}&\y_0&\y_1&\cdots&\y_{b-1}\\\x_1&\x_2&\cdots&\x_a&\y_1&\y_2&\cdots&\y_b\end{pmatrix}$$

의 $2\times2$ minor들의 공통 영점집합이다. 
:::
::: 증명
$f$는 image 위로 birational하고 $H^2=-(b-a)+2b=a+b$이므로 degree는 $a+b$이다. $S(a,b)$의 점에서 $M$의 첫째 행에 $t$를, 둘째 행에 $s$를 곱한 것은 서로 같으므로 $M$의 rank는 $1$ 이하이다. 거꾸로 $M$의 rank가 $1$ 이하인 점을 택하면, 모두 $0$은 아닌 $s,t\in\mathbb{K}$가 존재하여

$$tx_i=sx_{i+1}\quad(0\leq i<a),\qquad ty_j=sy_{j+1}\quad(0\leq j<b)$$

이다. $s\neq0$이면 $x_i=(t/s)^ix_0$이고 $y_j=(t/s)^jy_0$이며, $t\neq0$이면 $x_i=(s/t)^{a-i}x_a$이고 $y_j=(s/t)^{b-j}y_b$이다. 어느 경우이든 어떤 $u,v\in\mathbb{K}$에 대하여 $x_i=vs^{a-i}t^i$, $y_j=us^{b-j}t^j$이고, 주어진 점은 $f$의 image에 속한다. 
:::

::: 예시 12
$S(1,1)$은 $\x_0\y_1=\x_1\y_0$으로 주어지는 $\mathbb{P}^3$의 smooth quadric이고, $S(0,2)$는 $\y_0\y_2=\y_1^2$으로 주어지는 quadric cone이다. 

$S(1,2)\subset\mathbb{P}^4$는 degree $3$의 surface이고 $\mathbb{F}_1$과 isomorphic하다. $\mathbb{F}_1\rightarrow\mathbb{P}^2$에 의한 직선의 pullback을 $L=C_\infty=C_0+F$, exceptional curve를 $E=C_0$이라 하면

$$H=C_0+2F=2L-E$$

이므로, $S(1,2)$는 한 점을 지나는 plane conic들이 정의하는 rational map $\mathbb{P}^2\dashrightarrow\mathbb{P}^4$의 image의 closure이다. 이 surface에서 $E$는 직선으로, 이 점을 지나지 않는 직선은 conic으로 보내진다. 

$\mathbb{P}^5$의 degree $4$인 smooth scroll은 $S(2,2)$와 $S(1,3)$ 둘이다. 이들은 각각 $\mathbb{F}_0$과 $\mathbb{F}_2$와 isomorphic하므로, degree와 놓인 공간이 같지만 서로 isomorphic하지 않다. $S(1,3)$은 모든 fiber와 만나는 직선 $C_0$을 포함하고, $S(2,2)$에 포함된 직선은 fiber뿐이다. $S(2,2)$에서 $H\sim C_0+2F$이고 $\mathbb{F}_0$의 irreducible curve $aC_0+cF$의 degree는 $2a+c$이므로, 이것이 $1$인 것은 $F$뿐이기 때문이다. 
:::

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.
