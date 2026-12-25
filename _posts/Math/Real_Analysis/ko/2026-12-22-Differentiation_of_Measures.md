---
title: "측도의 미분"
description: "유클리드 공간 위의 complex Borel measure에 대하여 maximal function의 weak type 부등식을 증명하고, 거의 모든 점이 Lebesgue point임을 보인다. 이로부터 measure의 symmetric derivative가 Radon–Nikodym derivative와 같음을 얻고, singular measure의 derivative를 계산한다."
excerpt: "Hardy–Littlewood maximal function, Lebesgue point, measure의 symmetric derivative와 singular measure"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/differentiation_of_measures
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 13

published: false

---

[§복소측도와 Radon–Nikodym 정리, ⁋따름정리 9](/ko/math/real_analysis/complex_measures#cor9){: data-lid="zx7di" }의 $h=\dd{\lambda}/\dd{\mu}$는 Hilbert space의 정리로부터 존재만이 보장된 함수이고, $\lambda$와 $\mu$의 값으로부터 $h(x)$를 직접 계산하는 방법은 주지 않는다. $h$가 $x$에서 연속이면 $x$를 포함하는 작은 집합 $E$에 대하여 $\lambda(E)/\mu(E)$는 $h(x)$에 가까우므로, 일반적인 경우에도 이러한 비율의 극한으로 $h$를 얻을 수 있을 것이라 기대할 수 있다. 이 글에서는 $\mu$가 유클리드 공간의 Lebesgue measure일 때 이것이 거의 모든 점에서 성립함을 증명한다.

글 전체에서 $k$를 고정하고 $m$은 $\mathbb{R}^k$의 Lebesgue measure이다. 중심이 $x$이고 반지름이 $r$인 열린공을 $B(x,r)=\{y\in\mathbb{R}^k\mid\lvert y-x\rvert<r\}$로 적자. $\omega=m(B(0,1))$이라 하면 [§Lebesgue 측도, ⁋정리 7](/ko/math/real_analysis/lebesgue_measure#thm7){: data-lid="ky7jf" }에 의해 $m(B(x,r))=\omega r^k$이다. Measure를 밝히지 않은 a.e.는 $m$에 대한 것이다.

## Maximal function

::: 정의 1
$\mathbb{R}^k$ 위의 complex Borel measure $\mu$와 $x\in\mathbb{R}^k$, $r>0$에 대하여

$$(Q_r\mu)(x)=\frac{\mu(B(x,r))}{m(B(x,r))}$$

이라 하자. 극한

$$(D\mu)(x)=\lim_{r\rightarrow 0}(Q_r\mu)(x)$$

가 존재할 때 이를 $x$에서의 $\mu$의 *symmetric derivative*라 부른다. 또 함수

$$(M\mu)(x)=\sup_{0<r<\infty}(Q_r\lvert\mu\rvert)(x)$$

를 $\mu$의 *maximal function*이라 부른다.
:::

$D\mu$가 존재함을 보이려면 $r\rightarrow 0$일 때 $Q_r\mu$의 진동을 통제하여야 한다. $M\mu$는 모든 $r$에 대한 $Q_r\mu$를 한꺼번에 위에서 막는 함수이므로, $M\mu$가 큰 값을 갖는 점들의 집합이 작다는 것을 보이면 이를 오차의 추정에 쓸 수 있다.

::: 보조정리 2
Complex Borel measure $\mu$와 임의의 실수 $t$에 대하여 $\{x\mid(M\mu)(x)>t\}$는 열린집합이다. 특히 $M\mu:\mathbb{R}^k\rightarrow[0,\infty]$는 Borel function이다.
:::
::: 증명
$M\mu\geq 0$이고 $\{M\mu>0\}=\bigcup_n\{M\mu>1/n\}$이므로 $t>0$이라 하여도 된다. $(M\mu)(x)>t$이면 어떤 $r>0$과 $s>t$에 대하여 $\lvert\mu\rvert(B(x,r))=s\omega r^k$이다. $(r+\delta)^k<r^ks/t$인 $\delta>0$을 택하자. $\lvert y-x\rvert<\delta$이면 $B(x,r)\subseteq B(y,r+\delta)$이므로

$$\lvert\mu\rvert(B(y,r+\delta))\geq s\omega r^k>t\omega(r+\delta)^k=tm(B(y,r+\delta))$$

이고, 따라서 $(M\mu)(y)>t$이다.
:::

$(M\mu)(x)>t$인 점 $x$마다 $\lvert\mu\rvert(B)>tm(B)$인 열린공 $B$가 있다. 이러한 공들이 서로소이면 이들의 $m$에 대한 measure의 합은 $t^{-1}\lvert\mu\rvert(\mathbb{R}^k)$를 넘지 않는다. 서로 겹치는 공들로부터 서로소인 공들을 골라내는 것이 다음의 보조정리이다.

::: 보조정리 3
$W$가 유한개의 열린공 $B(x_i,r_i)$ ($1\leq i\leq N$)의 합집합이면, 다음을 만족하는 $S\subseteq\{1,\ldots,N\}$이 존재한다.

1. $i\in S$에 대한 공 $B(x_i,r_i)$들은 서로소이다.
2. $W\subseteq\bigcup_{i\in S}B(x_i,3r_i)$이다. 따라서 $m(W)\leq 3^k\sum_{i\in S}m(B(x_i,r_i))$이다.
:::
::: 증명
$B_i=B(x_i,r_i)$라 하고 $r_1\geq r_2\geq\cdots\geq r_N$이 되도록 번호를 붙이자. $i_1=1$이라 하고, $B_{i_1},\ldots,B_{i_j}$ 모두와 서로소인 $B_i$가 있으면 그중 가장 작은 $i$를 $i_{j+1}$이라 한다. 이 과정은 유한 번 만에 끝나며, 이렇게 얻은 첨자들의 집합을 $S$라 하면 첫째 조건이 성립한다. 모든 $B_i$는 $i'\leq i$인 어떤 $i'\in S$에 대하여 $B_{i'}$과 만난다. $r_i\leq r_{i'}$이므로 $B_i$의 점과 $x_{i'}$ 사이의 거리는 $2r_i+r_{i'}\leq 3r_{i'}$보다 작고, 따라서 $B_i\subseteq B(x_{i'},3r_{i'})$이다.

{% diagram Math/Real_Analysis/Differentiation_of_Measures-1.svg width="37.35em" alt="큰 것부터 골라낸 서로소인 공 B_1, B_3, B_7과 반지름을 세 배로 늘린 공" %}
:::

::: 정리 4
$\mathbb{R}^k$ 위의 complex Borel measure $\mu$와 $t>0$에 대하여

$$m(\{x\mid(M\mu)(x)>t\})\leq\frac{3^k}{t}\lvert\mu\rvert(\mathbb{R}^k)$$

이다.
:::
::: 증명
$K$를 열린집합 $\{M\mu>t\}$에 포함되는 compact set이라 하자. $K$의 각 점은 $\lvert\mu\rvert(B)>tm(B)$인 어떤 열린공 $B$의 중심이므로 $K$는 이러한 공 유한개로 덮이고, [보조정리 3](#lem3){: data-lid="t30ea" }에 의해 그중 서로소인 $B_1,\ldots,B_n$이 존재하여

$$m(K)\leq 3^k\sum_{i=1}^nm(B_i)\leq\frac{3^k}{t}\sum_{i=1}^n\lvert\mu\rvert(B_i)\leq\frac{3^k}{t}\lvert\mu\rvert(\mathbb{R}^k)$$

이다. [§Lebesgue 측도, ⁋정리 3](/ko/math/real_analysis/lebesgue_measure#thm3){: data-lid="d596q" }에 의해 열린집합은 inner regular이므로 $K$에 대해 supremum을 취하면 된다.
:::

$f\in L^1(\mathbb{R}^k)$에 대하여 $\dd{\mu}=f\dd{m}$이라 하면 [§복소측도와 Radon–Nikodym 정리, ⁋명제 13](/ko/math/real_analysis/complex_measures#prop13){: data-lid="9n95s" }에 의해 $\dd{\lvert\mu\rvert}=\lvert f\rvert\dd{m}$이다. 이때 $M\mu$를 $Mf$로 적고 $f$의 *Hardy–Littlewood maximal function*이라 부른다. 즉

$$(Mf)(x)=\sup_{0<r<\infty}\frac{1}{m(B(x,r))}\int_{B(x,r)}\lvert f(y)\rvert\dd{y}$$

이고, [정리 4](#thm4){: data-lid="xiruw" }에 의해

$$m(\{x\mid(Mf)(x)>t\})\leq\frac{3^k}{t}\lVert f\rVert_1\tag{1}$$

이다. 한편 $\{\lvert f\rvert>t\}$ 위에서 $\lvert f\rvert$를 적분하면

$$m(\{x\mid\lvert f(x)\rvert>t\})\leq\frac{1}{t}\lVert f\rVert_1\tag{2}$$

이다. 따라서 $\lVert Mf\rVert_1\leq C\lVert f\rVert_1$인 상수 $C$가 있으면 (1)과 같은 꼴의 부등식이 나오지만, 다음 예시와 같이 이러한 상수는 존재하지 않는다. (1)과 같이 $\lVert f\rVert_1$로 통제되는 것이 $Mf$의 $L^1$-norm이 아니라 $t\cdot m(\{Mf>t\})$인 부등식을 *weak type* 부등식이라 부른다.

::: 예시 5
$\mathbb{R}$에서 $f=\chi_{[0,1]}$이라 하자. $0<x<1$이면 충분히 작은 $r$에 대하여 $B(x,r)\subseteq[0,1]$이므로 $(Mf)(x)=1$이다. $x\geq 1$이면 $B(x,r)=(x-r,x+r)$과 $[0,1]$의 교집합의 길이는 $r\leq x-1$일 때 $0$, $x-1\leq r\leq x$일 때 $r-x+1$, $r\geq x$일 때 $1$이다. 이를 $2r$로 나눈 값은 $r=x$에서 최대이므로 $(Mf)(x)=1/(2x)$이고, 대칭에 의해 $x\leq 0$이면 $(Mf)(x)=1/(2(1-x))$이다.

{% diagram Math/Real_Analysis/Differentiation_of_Measures-2.svg width="32.76em" alt="구간 [0,1]의 특성함수 f와 그 maximal function Mf의 그래프" %}

$\int_1^\infty(2x)^{-1}\dd{x}=\infty$이므로 $Mf\notin L^1(\mathbb{R})$이다. 반면 $0<t<1/2$이면 $\{Mf>t\}$는 열린구간 $(1-1/(2t),1/(2t))$이므로 그 measure는 $1/t-1$이고, (1)의 우변 $3/t$보다 작다.
:::

이는 이 예시에 한정된 현상이 아니다. $f\in L^1(\mathbb{R}^k)$이고 $\lVert f\rVert_1>0$이면 $a=\int_{B(0,R)}\lvert f\rvert\dd{m}>0$인 $R$이 존재한다. $\lvert x\rvert>R$이면 $B(0,R)\subseteq B(x,2\lvert x\rvert)$이므로

$$(Mf)(x)\geq\frac{a}{2^k\omega\lvert x\rvert^k}\qquad(\lvert x\rvert>R)$$

이다. $2^jR<\lvert x\rvert\leq 2^{j+1}R$인 점들 위에서 $\lvert x\rvert^{-k}$의 적분은 $(2^{j+1}R)^{-k}\cdot\omega(2^{(j+1)k}-2^{jk})R^k=\omega(1-2^{-k})$ 이상이고, 이를 $j=0,1,2,\ldots$에 대하여 더하면 $\infty$이다. 따라서 $f\neq 0$이면 $Mf\notin L^1(\mathbb{R}^k)$이다.

## Lebesgue point

::: 정의 6
$f\in L^1(\mathbb{R}^k)$에 대하여

$$\lim_{r\rightarrow 0}\frac{1}{m(B(x,r))}\int_{B(x,r)}\lvert f(y)-f(x)\rvert\dd{y}=0$$

인 $x\in\mathbb{R}^k$를 $f$의 *Lebesgue point*라 부른다.
:::

$f$가 $x$에서 연속이면 $x$는 $f$의 Lebesgue point이다. $x$가 Lebesgue point이면

$$\left\lvert\frac{1}{m(B(x,r))}\int_{B(x,r)}f(y)\dd{y}-f(x)\right\rvert\leq\frac{1}{m(B(x,r))}\int_{B(x,r)}\lvert f(y)-f(x)\rvert\dd{y}$$

이므로 $f(x)$는 $x$를 중심으로 하는 공 위에서의 $f$의 평균의 극한이다. 이 정의는 점에서의 값 $f(x)$를 쓰므로 $f$를 a.e. 같은 함수로 바꾸면 Lebesgue point들의 집합도 바뀔 수 있지만, 그 차이는 measure가 $0$인 집합이다.

::: 정리 7
$f\in L^1(\mathbb{R}^k)$이면 a.e. $x\in\mathbb{R}^k$는 $f$의 Lebesgue point이다.
:::
::: 증명
$r>0$에 대하여

$$(T_rf)(x)=\frac{1}{m(B(x,r))}\int_{B(x,r)}\lvert f(y)-f(x)\rvert\dd{y},\qquad(Tf)(x)=\limsup_{r\rightarrow 0}(T_rf)(x)$$

라 하고 a.e. $Tf=0$임을 보이자. $t>0$이라 하고 $n$을 자연수라 하자. [§수렴의 종류, ⁋정리 2](/ko/math/real_analysis/modes_of_convergence#thm2){: data-lid="iylov" }에 의해 $\lVert f-g\rVert_1<1/n$인 $g\in C_c(\mathbb{R}^k)$가 존재하고, $g$는 연속이므로 $Tg=0$이다. $h=f-g$라 하면

$$(T_rh)(x)\leq\frac{1}{m(B(x,r))}\int_{B(x,r)}\lvert h(y)\rvert\dd{y}+\lvert h(x)\rvert\leq(Mh)(x)+\lvert h(x)\rvert$$

이고, $T_rf\leq T_rg+T_rh$이므로 $Tf\leq Mh+\lvert h\rvert$이다. 따라서

$$\{Tf>2t\}\subseteq\{Mh>t\}\cup\{\lvert h\rvert>t\}$$

이고, (1)과 (2)에 의해 우변의 measure는 $(3^k+1)/(tn)$보다 작다. 좌변은 $n$에 의존하지 않으므로, 모든 $n$에 대하여 우변의 교집합을 취하면 $\{Tf>2t\}$는 measure가 $0$인 집합에 포함된다. $m$은 complete measure이므로 $m(\{Tf>2t\})=0$이고, $t=1,1/2,1/3,\ldots$에 대해 합집합을 취하면 a.e. $Tf=0$이다.
:::

증명은 먼저 dense subset $C_c(\mathbb{R}^k)$에서 결론을 확인하고, 오차 $h$의 기여를 maximal function으로 통제하는 것이다. $h$의 $L^1$-norm이 작다는 것만으로는 $T_rh$를 각각의 $r$에 대해 통제할 수 있을 뿐이지만, (1)에 의해 모든 $r$에 대한 supremum도 measure가 작은 집합을 제외하면 작다.

Lebesgue point는 점 근처에서의 성질이므로, $\mathbb{R}^k$ 위의 Lebesgue measurable function $f$가 모든 compact set 위에서 적분가능하기만 하면 $\chi_{B(0,n)}f$에 [정리 7](#thm7){: data-lid="gmmi3" }을 적용하여 같은 결론을 얻는다.

평균을 취하는 집합이 공이어야 하는 것도 아니다. Lebesgue measurable set들의 열 $(E_i)$에 대하여, 상수 $c>0$과 $r_i\rightarrow 0$인 양수 $r_i$들이 존재하여 모든 $i$에서

$$E_i\subseteq B(x,r_i),\qquad m(E_i)\geq cm(B(x,r_i))$$

일 때 $(E_i)$가 $x$로 *shrink nicely*한다고 한다. $x\in E_i$일 필요는 없다.

::: 따름정리 8
$f\in L^1(\mathbb{R}^k)$이고 $x$가 $f$의 Lebesgue point라 하자.

1. $(E_i)$가 $x$로 shrink nicely하면 $\lim_{i\rightarrow\infty}\frac{1}{m(E_i)}\int_{E_i}f\dd{m}=f(x)$이다.
2. $k=1$일 때 $F(y)=\int_{(-\infty,y]}f\dd{m}$이라 하면 $F$는 $x$에서 미분가능하고 $F'(x)=f(x)$이다. 특히 a.e. $F'=f$이다.
:::
::: 증명
1. $E_i\subseteq B(x,r_i)$이고 $m(E_i)\geq cm(B(x,r_i))$이므로

    $$\left\lvert\frac{1}{m(E_i)}\int_{E_i}f\dd{m}-f(x)\right\rvert\leq\frac{1}{m(E_i)}\int_{E_i}\lvert f-f(x)\rvert\dd{m}\leq\frac{1}{cm(B(x,r_i))}\int_{B(x,r_i)}\lvert f-f(x)\rvert\dd{m}$$

    이고, 우변은 $0$으로 수렴한다.
2. $h_i>0$이고 $h_i\rightarrow 0$이면 $E_i=(x,x+h_i]$는 $B(x,2h_i)$에 포함되고 $m(E_i)=m(B(x,2h_i))/4$이므로 $x$로 shrink nicely하며, $(F(x+h_i)-F(x))/h_i$는 $E_i$에서의 $f$의 평균이다. $h_i<0$인 경우에는 $E_i=(x+h_i,x]$로 둔다. 마지막 주장은 [정리 7](#thm7){: data-lid="dwnuq" }이다.
:::

::: 예시 9
$E\in\mathcal{L}(\mathbb{R}^k)$라 하자. $\chi_E$는 모든 compact set 위에서 적분가능하므로 거의 모든 점이 $\chi_E$의 Lebesgue point이고, 따라서 $r\rightarrow 0$일 때 $m(E\cap B(x,r))/m(B(x,r))$은 a.e. $x\in E$에서 $1$로, a.e. $x\notin E$에서 $0$으로 수렴한다. 이로부터 $\mathbb{R}$의 모든 bounded interval $I$에 대하여 $m(E\cap I)=m(I)/2$인 $E\in\mathcal{L}(\mathbb{R})$은 존재하지 않는다. 그러한 $E$가 있다면 이 비율의 극한은 모든 점에서 $1/2$이어야 하기 때문이다.

공 위에서의 평균이 $f(x)$로 수렴하더라도 $x$는 Lebesgue point가 아닐 수 있다. $\mathbb{R}$에서 $f=\chi_{(0,1)}-\chi_{(-1,0)}$이라 하면 $0<r<1$일 때 $B(0,r)$에서의 평균은 $0=f(0)$이지만, $\lvert f-f(0)\rvert$의 평균은 $1$이다. 이때 $F(y)=\int_{(-\infty,y]}f\dd{m}$은 $[-1,1]$에서 $\lvert y\rvert-1$이므로 $0$에서 미분가능하지 않다.
:::

## Measure의 derivative

이제 일반적인 complex Borel measure $\mu$를 생각하자. [§복소측도와 Radon–Nikodym 정리, ⁋정리 8](/ko/math/real_analysis/complex_measures#thm8){: data-lid="egc4p" }에 의해 $\dd{\mu}=f\dd{m}+\dd{\mu_s}$, $f\in L^1(\mathbb{R}^k)$, $\mu_s\perp m$으로 쓸 수 있고, $f\dd{m}$ 부분은 [따름정리 8](#cor8){: data-lid="2vyr7" }로 다루어진다. Singular한 부분은 measure가 $0$인 집합에 놓여 있으므로, 거의 모든 점의 근처에서 그 기여는 $m$에 비해 작다.

::: 정리 10
$\mu$가 $\mathbb{R}^k$ 위의 complex Borel measure이고 $\dd{\mu}=f\dd{m}+\dd{\mu_s}$가 $\mu$의 $m$에 대한 Lebesgue decomposition이라 하자. 그럼 a.e. $x$에 대하여, $x$로 shrink nicely하는 Borel set들의 임의의 열 $(E_i)$가

$$\lim_{i\rightarrow\infty}\frac{\mu(E_i)}{m(E_i)}=f(x)$$

를 만족한다. 특히 a.e. $D\mu=f$이다. 따라서 $\mu\perp m$인 것은 a.e. $D\mu=0$인 것과 동치이고, $\mu\ll m$인 것은 모든 Borel set $E$에 대하여 $\mu(E)=\int_ED\mu\dd{m}$인 것과 동치이다.
:::
::: 증명
[정리 7](#thm7){: data-lid="ivypx" }과 [따름정리 8](#cor8){: data-lid="ve795" }에 의해 $\dd{\mu}=f\dd{m}$인 경우는 성립한다. 따라서 $\mu\perp m$일 때 첫째 주장을 $f=0$에 대하여 보이면 충분하다. $\nu=\lvert\mu\rvert$라 하면 [§복소측도와 Radon–Nikodym 정리, ⁋명제 5](/ko/math/real_analysis/complex_measures#prop5){: data-lid="ar3m5" }에 의해 $\nu\perp m$이고, $E_i\subseteq B(x,r_i)$, $m(E_i)\geq cm(B(x,r_i))$이면

$$\left\lvert\frac{\mu(E_i)}{m(E_i)}\right\rvert\leq\frac{\nu(E_i)}{m(E_i)}\leq\frac{1}{c}(Q_{r_i}\nu)(x)$$

이므로, $(\overline{D}\nu)(x)=\limsup_{r\rightarrow 0}(Q_r\nu)(x)$라 할 때 a.e. $\overline{D}\nu=0$임을 보이면 된다.

$t>0$이고 $\varepsilon>0$이라 하자. $\nu$는 $m(A)=0$인 어떤 Borel set $A$에 concentrated되어 있고, [§Riesz 표현정리, ⁋따름정리 9](/ko/math/real_analysis/riesz_representation_theorem#cor9){: data-lid="zl57e" }에 의해 $\nu$는 regular measure이므로 $\nu(K)>\nu(\mathbb{R}^k)-\varepsilon$인 compact set $K\subseteq A$가 존재한다. $\nu_2(E)=\nu(E\setminus K)$로 정의하면 $\nu_2(\mathbb{R}^k)<\varepsilon$이다. $x\notin K$이면 충분히 작은 $r$에 대하여 $B(x,r)\cap K=\emptyset$이므로 $(\overline{D}\nu)(x)\leq(M\nu_2)(x)$이다. 따라서

$$\{\overline{D}\nu>t\}\subseteq K\cup\{M\nu_2>t\}$$

이고, $m(K)=0$이므로 [정리 4](#thm4){: data-lid="ltiha" }에 의해 우변의 measure는 $3^k\varepsilon/t$ 이하이다. $\varepsilon$은 임의이므로 $m(\{\overline{D}\nu>t\})=0$이고, $t=1,1/2,1/3,\ldots$에 대해 합집합을 취하면 된다.

$E_i=B(x,r_i)$로 두면 a.e. $D\mu=f$를 얻는다. $\mu\perp m$인 것은 $f=0$인 것과, $\mu\ll m$인 것은 $\mu_s=0$인 것과 동치이므로 나머지 주장이 성립한다.
:::

즉 a.e. $x$에 대하여 $D\mu$는 $\mu$의 absolutely continuous한 부분만을 되찾아 주고, $\mu_s$에 대한 정보는 $m$의 값이 $0$인 집합 위에 남는다. $\mu_s$의 입장에서 거의 모든 점을 보면 결과는 정반대이다.

::: 정리 11
$\mu$가 $\mathbb{R}^k$ 위의 positive Borel measure이고 $\mu\perp m$이면, $\mu$-a.e. $x$에 대하여

$$\lim_{r\rightarrow 0}\frac{\mu(B(x,r))}{m(B(x,r))}=\infty$$

이다.
:::
::: 증명
$\mu$가 concentrated되어 있고 $m(A)=0$인 Borel set $A$를 택하고, $j=1,2,\ldots$에 대하여 $m(V_j)<1/j$인 열린집합 $V_j\supseteq A$를 택하자. 자연수 $N$에 대하여, $\mu(B(x,r))<Nm(B(x,r))$인 $r>0$이 $0$에 얼마든지 가깝게 존재하는 $x\in A$들의 집합을 $A_N$이라 하자. $x\in A\setminus\bigcup_NA_N$이면 각각의 $N$에 대하여 충분히 작은 모든 $r$에서 $\mu(B(x,r))/m(B(x,r))\geq N$이므로 원하는 극한이 성립한다. $\mu(\mathbb{R}^k\setminus A)=0$이므로, 각각의 $A_N$이 $\mu$의 값이 $0$인 Borel set에 포함됨을 보이면 된다.

$N$과 $j$를 고정하자. 각각의 $x\in A_N$에 대하여

$$B(x,r_x)\subseteq V_j,\qquad\mu(B(x,r_x))<Nm(B(x,r_x))$$

인 $r_x$를 택하고, 공 $B(x,r_x/3)$들의 합집합을 $W_{j,N}$이라 하자. $W_{j,N}$은 $A_N$을 포함하고 $V_j$에 포함되는 열린집합이다. $K$가 $W_{j,N}$의 compact subset이면 $K$는 유한개의 $B(x,r_x/3)$으로 덮이고, [보조정리 3](#lem3){: data-lid="18vj1" }에 의해 그중 서로소인 것들을 유한집합 $F\subseteq A_N$에 대한 $B(x,r_x/3)$ ($x\in F$)으로 골라 $K\subseteq\bigcup_{x\in F}B(x,r_x)$이도록 할 수 있다. 따라서

$$\mu(K)\leq\sum_{x\in F}\mu(B(x,r_x))\leq N\sum_{x\in F}m(B(x,r_x))=3^kN\sum_{x\in F}m(B(x,r_x/3))\leq 3^kNm(V_j)<\frac{3^kN}{j}$$

이다. $W_{j,N}$은 증가하는 compact set들의 합집합이므로 ([§Riesz 표현정리, ⁋따름정리 9](/ko/math/real_analysis/riesz_representation_theorem#cor9){: data-lid="x099y" }) $\mu(W_{j,N})\leq 3^kN/j$이다. 이제 $G_N=\bigcap_jW_{j,N}$은 $A_N$을 포함하는 Borel set이고 모든 $j$에 대하여 $\mu(G_N)\leq 3^kN/j$이므로 $\mu(G_N)=0$이다.
:::

::: 예시 12
$r_1,r_2,\ldots$가 $\mathbb{Q}$의 모든 원소를 한 번씩 나열한 것이라 하고 $\mathbb{R}$ 위의 Borel measure $\mu=\sum_{n=1}^\infty 2^{-n}\delta_{r_n}$을 생각하자. $\mu$는 $\mathbb{Q}$에 concentrated되어 있고 $m(\mathbb{Q})=0$이므로 $\mu\perp m$이다. $(Q_r\mu)(r_n)\geq 2^{-n}/(2r)$이므로 모든 유리수에서 $r\rightarrow 0$일 때 $Q_r\mu$는 $\infty$로 발산하고, 이는 [정리 11](#thm11){: data-lid="84cq4" }의 결론과 같다. 그런데 [정리 10](#thm10){: data-lid="ac9h3" }에 의하면 a.e. $D\mu=0$이다. 즉 임의의 열린구간 $I$에 대하여 $\mu(I)>0$이고 $I$ 안에는 $Q_r\mu$가 발산하는 점이 무한히 많음에도, 거의 모든 점에서 $\mu$의 derivative는 $0$이다. $F(y)=\mu((-\infty,y])$로 정의한 함수 $F$는 모든 유리수에서 불연속인 증가함수이고, $x$로 shrink nicely하는 구간 $(x,x+h_i]$와 $(x-h_i,x]$에 [정리 10](#thm10){: data-lid="4nfv6" }을 적용하면 a.e. $F'=0$이다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[SS]** E.M. Stein and R. Shakarchi, *Real analysis: measure theory, integration, and Hilbert spaces*, Princeton University Press, 2005.
