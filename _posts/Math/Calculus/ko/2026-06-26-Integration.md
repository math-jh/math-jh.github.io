---
title: "적분"
description: "부정적분(원시함수)을 미분의 역연산으로 정의하고, 정적분을 분할 위의 리만 합의 극한으로 도입한다. 치환적분과 부분적분, 적분의 평균값 정리, 부호 있는 넓이로서의 의미를 다룬다."
excerpt: "원시함수와 부정적분, 리만 합과 정적분, 적분의 성질과 평균값 정리"

categories: [Math / Calculus]
permalink: /ko/math/calculus/integration
sidebar: 
    nav: "calculus-ko"

date: 2026-06-26
weight: 10
---

우리는 지금까지 함수의 극한을 정의하고, 평균변화율의 극한을 이용해 미분을 정의하였다. 이번 글에서 우리는 그 과정의 역연산인 적분을 정리하고 여러가지 성질을 살펴본다. 

## 원시함수

::: 정의 1
구간 $I$에서 정의된 함수 $f$에 대하여, $I$의 모든 점에서 $F'(x)=f(x)$를 만족하는 미분가능한 함수 $F$를 $f$의 *원시함수<sub>antiderivative</sub>*라 한다.
:::

예를 들어 $F(x)=x^2$은 $f(x)=2x$의 원시함수이다. 그러나 이는 유일하게 정해지는 것은 아닌데, 원시함수에 상수항을 더해 얻어지는 $x^2+1$이나 $x^2+2$ 등의 함수들 모두 도함수가 $2x$가 되기 때문이다. 다음 명제는 이 관찰의 역 또한 성립함을 보여준다. 즉, 어떤 함수의 원시함수가 존재한다면, 다른 원시함수와 이 함수의 차이는 반드시 상수함수이다. 

::: 명제 2
$F$가 구간 $I$에서 $f$의 원시함수이면, $f$의 모든 원시함수는 상수 $C$에 대해 $F(x)+C$의 꼴이다.
:::
::: 증명
$G$도 $f$의 원시함수라 하면 $(G-F)'=f-f=0$이다. 그런데 [§평균값 정리, ⁋따름정리 5](/ko/math/calculus/mean_value_theorem#cor5){: data-lid="urwiw" }에 의해 구간에서 도함수가 항등적으로 $0$인 함수는 상수이므로 $G-F$는 상수함수이다. 즉, 적당한 상수 $C$에 대하여 $G=F+C$이다.
:::

이 명제에 따라 $f$의 원시함수 전체를 하나의 표현으로 묶어

$$\int f(x)\dd{x}=F(x)+C$$

로 적고, 이를 $f$의 *부정적분<sub>indefinite integral</sub>*이라 한다. 여기서 $C$를 *적분상수*, $f$를 *피적분함수*, 기호 $\dd{x}$를 적분변수의 표시로 본다. [명제 2](#prop2){: data-lid="p0x8b" }가 보장하는 <em-ko>상수 차이뿐</em-ko>이라는 사실 덕분에 적분상수 $C$ 하나로 모든 원시함수를 한꺼번에 나타낼 수 있다.

앞의 정의에서 원시함수의 정의역을 구간 $I$로 한정해 둔 것은 단순히 편의를 위한 것이 아니며, [명제 2](#prop2){: data-lid="s967n" }는 오직 연결된 정의역, 즉 구간에 대해서만 성립한다. 정의역이 끊겨 있으면 각 조각마다 상수가 달라질 수 있기 때문이다. 가령 $1/x$의 정의역은 $x<0$과 $x>0$의 두 구간으로 나뉘는데, $F(x)=\ln\lvert x\rvert$에 두 조각에서 서로 다른 상수를 더한 것도 모두 $1/x$의 원시함수이므로, 정의역 전체에서는 <em-ko>상수 차이뿐</em-ko>이라는 명제가 문자 그대로 적용되지는 않는다. 반면 정의역이 하나의 구간이라면, 원시함수의 한 점에서의 함숫값이 정해지는 순간 상수 $C$가 결정되어 원시함수 전체가 하나로 정해진다.

## 부정적분의 성질과 예시

우리는 [§미분법](/ko/math/calculus/differentiation_rules){: data-lid="vu214" }에서 여러 함수의 미분을 살펴보았고, 부정적분은 미분의 반대이므로 이를 통해 적분공식들을 유도할 수 있다. 우선 그 전에 부정적분의 선형성을 보이자. 

::: 명제 3 (선형성)
$f, g$가 원시함수를 가지고 $a, b$가 상수이면

$$\int \bigl(a f(x)+b g(x)\bigr)\dd{x}=a\int f(x)\dd{x}+b\int g(x)\dd{x}$$

이다.
:::
::: 증명
$F, G$를 각각 $f, g$의 원시함수라 하면, [§미분과 도함수, ⁋명제 5](/ko/math/calculus/derivatives#prop5){: data-lid="3pj9t" }에 의해

$$(aF+bG)'=aF'+bG'=af+bg$$

이므로 $aF+bG$가 $af+bg$의 원시함수이다.
:::

이제 [§미분법](/ko/math/calculus/differentiation_rules){: data-lid="drxbj" }에서의 여러 함수들의 도함수 공식을 뒤집으면 다음의 기본 공식들을 얻는다. 즉, 각 공식의 우변을 미분하면 피적분함수가 된다.

$$\int x^r\dd{x}=\frac{x^{r+1}}{r+1}+C \quad (r \neq -1), \qquad \int \frac{1}{x}\dd{x}=\ln\lvert x\rvert+C,$$

$$\int e^x\dd{x}=e^x+C, \qquad \int \cos x\dd{x}=\sin x+C, \qquad \int \sin x\dd{x}=-\cos x+C,\qquad \int \sec^2 x\dd{x}=\tan x+C,$$

$$\int \frac{\dd{x}}{1+x^2}=\arctan x+C, \qquad \int \frac{\dd{x}}{\sqrt{1-x^2}}=\arcsin x+C.$$

선형성과 이 공식들을 결합하면 기본 함수들의 임의의 합 또한 항별로 적분할 수 있다. 피적분함수가 표준형이 아니면 먼저 다른 도구들로 변형하는데, 가령 삼각함수 관계식

$$\tan^2 x=\sec^2 x-1$$

로 바꾸거나 분수 $(x^2+1)/x$를 $x+1/x$로 나누어 각 항을 위 공식에 맞추는 식이다.

특히 유용하게 쓰이는 치환적분과 부분적분은 각각 [§미분법, ⁋정리 4](/ko/math/calculus/differentiation_rules#thm4){: data-lid="vhmth" }와 [§미분법, ⁋명제 3](/ko/math/calculus/differentiation_rules#prop3){: data-lid="4c97f" }을 거꾸로 읽은 것이다.

::: 정리 4 (치환적분)
$f$가 구간 $I$에서 원시함수를 가지고, $g$가 미분가능하며 모든 $x$에 대해 $g(x) \in I$이면

$$\int f(g(x)) g'(x) \dd{x}=\int f(u) \dd{u} \quad (u=g(x))$$

이다.
:::
::: 증명
$F$를 $f$의 원시함수라 하면 [§미분법, ⁋정리 4](/ko/math/calculus/differentiation_rules#thm4){: data-lid="lftt1" }에 의해

$$\frac{d}{\dd{x}}F(g(x))=F'(g(x))g'(x)=f(g(x))g'(x)$$

이므로, $F(g(x))$가 좌변의 피적분함수의 원시함수이다. 따라서 $\int f(g(x))g'(x)\dd{x}=F(g(x))+C=F(u)+C=\int f(u)\dd{u}$이다.
:::

실용적으로는 $u=g(x)$, $\dd{u}=g'(x) \dd{x}$로 두고 식을 $u$만으로 바꾸어 적분한 뒤 되돌리면 된다. 가령 $u=\cos x$로 두면 $\dd{u}=-\sin x \dd{x}$이므로,

$$\int \tan x \dd{x}=\int \frac{\sin x}{\cos x} \dd{x}=-\int \frac{\dd{u}}{u}=-\ln\lvert\cos x\rvert+C$$

이고, 같은 요령으로 $u=x^2+1$로 치환하면 $\dd{u}=2x\dd{x}$에서

$$\int \frac{x}{x^2+1} \dd{x}=\frac{1}{2}\int\frac{\dd{u}}{u}=\frac{1}{2}\ln(x^2+1)+C$$

를 얻는다.

::: 정리 5 (부분적분)
$u, v$가 미분가능하고 그 도함수가 연속이면

$$\int uv' \dd{x}=uv-\int u'v \dd{x}$$

이다.
:::
::: 증명
[§미분법, ⁋명제 3](/ko/math/calculus/differentiation_rules#prop3){: data-lid="wys3l" }으로 $(uv)'=u'v+uv'$이므로 $uv'=(uv)'-u'v$이고, 양변을 적분하면 원하는 결론을 얻는다.
:::

이를 활용할 때의 핵심은 $u$를 미분하면 단순해지는 쪽, $v'$을 적분할 수 있는 쪽으로 고르는 것이다. 가령 $\int x e^x \dd{x}$에서 $u=x$, $v'=e^x$로 두면 $u'=1$, $v=e^x$이므로,

$$\int x e^x \dd{x}=xe^x-\int e^x \dd{x}=xe^x-e^x+C$$

이다. 비슷하게, 로그함수나 역삼각함수처럼 미분했을 때 간단해지는 함수는 $v'=1$로 보아 함수 전체를 $u$로 택하면 계산이 편해질 때가 많다. 예를 들어 로그함수의 경우 $u=\ln x$, $v'=1$로 두면 $u'=1/x$, $v=x$이므로,

$$\int \ln x \dd{x}=x\ln x-\int \frac{1}{x}\cdot x \dd{x}=x\ln x-\int 1 \dd{x}=x\ln x-x+C$$

를 얻는다.

한편 부분적분이 피적분함수를 단순화하지 않고 자기 자신으로 되돌아오는 경우도 있는데, 이때는 원래의 적분을 미지수로 보고 대수적으로 풀면 된다.

::: 예시 6
$I=\int e^x\cos x \dd{x}$는 부분적분을 두 번 하면 자기 자신으로 돌아오므로, 이를 사용하여 부정적분을 계산할 수 있다. 먼저 부분적분을 위해 $u=e^x$, $v'=\cos x$로 두면 $u'=e^x$, $v=\sin x$이므로

$$I=e^x\sin x-\int e^x\sin x \dd{x}$$

이다. 다시 우변의 $\int e^x\sin x \dd{x}$에서 같은 방식으로 $u=e^x$, $v'=\sin x$로 두면 $u'=e^x$, $v=-\cos x$이므로

$$\int e^x\sin x \dd{x}=-e^x\cos x+\int e^x\cos x \dd{x}=-e^x\cos x+I$$

를 얻는다. 이를 앞 식에 대입하면 

$$I=e^x(\sin x+\cos x)-I$$

가 되어 $2I=e^x(\sin x+\cos x)$이므로

$$I=\frac{e^x(\sin x+\cos x)}{2}+C$$

이다.
:::

이 연장선상에서 부분적분을 반복하면 차수를 한 단계씩 낮추는 점화식을 만들 수 있다.

::: 예시 7 (점화식)
$I_n=\int x^n e^x \dd{x}$에 $u=x^n$, $v'=e^x$로 부분적분하면

$$I_n=x^n e^x-\int nx^{n-1}e^x \dd{x}=x^n e^x-n I_{n-1}$$

이므로, $I_0=e^x$에서 시작하면 적분상수를 제외하고

$$I_1=(x-1)e^x, \quad I_2=(x^2-2x+2)e^x$$

로 차수를 내려가며 구해진다. 같은 방식으로 $n\geq 2$에 대하여 $J_n=\int \sin^n x \dd{x}$이라 하고 $u=\sin^{n-1}x$, $v'=\sin x$로 두면 $u'=(n-1)\sin^{n-2}x\cos x$, $v=-\cos x$이므로, 부분적분과 항등식 $\cos^2 x=1-\sin^2 x$로부터

$$\begin{aligned}
J_n &= -\sin^{n-1}x\cos x+(n-1)\int \sin^{n-2}x\cos^2 x \dd{x}\\
&= -\sin^{n-1}x\cos x+(n-1)\int \sin^{n-2}x(1-\sin^2 x)\dd{x}\\
&= -\sin^{n-1}x\cos x+(n-1)J_{n-2}-(n-1)J_n
\end{aligned}$$

이다. 이를 $J_n$에 대해 정리하면

$$J_n=-\frac{1}{n}\sin^{n-1}x\cos x+\frac{n-1}{n}J_{n-2}$$

라는 점화식을 얻고, $J_0=x$, $J_1=-\cos x$로부터

$$\int \sin^2 x \dd{x}=-\frac{1}{2}\sin x\cos x+\frac{1}{2}x+C=\frac{x}{2}-\frac{\sin 2x}{4}+C,$$

$$\int \sin^3 x \dd{x}=-\frac{1}{3}\sin^2 x\cos x-\frac{2}{3}\cos x+C=-\cos x+\frac{1}{3}\cos^3 x+C$$

와 같이 삼각함수의 거듭제곱도 차례로 계산할 수 있다.
:::

분모가 인수분해되는 유리함수의 경우, 부분분수로 분해하면 앞서 살펴본 로그함수와 역탄젠트로 적분할 수 있으며, 인수분해되지 않는 이차식의 경우 분모를 완전제곱식으로 묶은 후 $\arctan$의 적분을 활용하면 된다. 

::: 예시 8
먼저

$$\frac{1}{x^2-1}=\frac{1}{2}\left(\frac{1}{x-1}-\frac{1}{x+1}\right)$$

로 나눠주면 

$$\int \frac{\dd{x}}{x^2-1}=\frac{1}{2}\bigl(\ln\lvert x-1\rvert-\ln\lvert x+1\rvert\bigr)+C=\frac{1}{2}\ln\left\lvert\frac{x-1}{x+1}\right\rvert+C$$

이다. 혹은 분모가 인수분해되지 않는 이차식이라면, 가령

$$\int \frac{\dd{x}}{x^2+2x+5}$$

의 경우 분모를 완전제곱으로 묶어 $x^2+2x+5=(x+1)^2+4$로 고친 뒤 $u=(x+1)/2$로 치환하면 $\dd{x}=2\dd{u}$이므로,

$$\int \frac{\dd{x}}{x^2+2x+5}=\int \frac{\dd{x}}{(x+1)^2+4}=\frac{1}{4}\int \frac{\dd{x}}{\left(\frac{x+1}{2}\right)^2+1}=\frac{1}{4}\int \frac{2\dd{u}}{u^2+1}=\frac{1}{2}\arctan u+C=\frac{1}{2}\arctan\frac{x+1}{2}+C$$

를 얻는다.
:::

마지막으로 $\sqrt{a^2-x^2}$나 $\sqrt{a^2+x^2}$ 같은 무리식이 포함된 적분은 적절한 삼각함수로 치환하여 근호를 없앤 뒤 계산할 수 있다.

::: 예시 9
가령 $\int \sqrt{1-u^2} \dd{u}$을 생각하자. 여기서 $-1 \leq u \leq 1$이며, 치환적분을 위해 $-\pi/2 \leq x \leq \pi/2$인 $x$에 대하여 $u=\sin x$로 치환한다. 이 범위에서 $\sin x$는 일대일대응이며, $\cos x \geq 0$이므로 $\sqrt{1-u^2}=\cos x$이다. 그럼 $\dd{u}=\cos x \dd{x}$이므로, [정리 4](#thm4){: data-lid="sw3lr" }와 배각공식 $\cos^2 x=(1+\cos 2x)/2$를 적용하면

$$\begin{aligned}
\int \sqrt{1-u^2} \dd{u}&=\int \cos^2 x \dd{x}=\int \frac{1+\cos 2x}{2} \dd{x}\\
&=\frac{x}{2}+\frac{\sin 2x}{4}+C=\frac{1}{2}(\arcsin u+u\sqrt{1-u^2})+C
\end{aligned}$$

를 얻는다.
:::

## 분할과 리만 합

위에서 살펴본 적분은 미분의 역연산으로 정의되지만, 역사적으로 적분은 어떠한 양이 누적되었을 때 그 총량을 구하는 문제에서 시작되었다. 예를 들어 곡선 $y=f(x)$ 아래, 구간 $[a,b]$ 위의 넓이를 재는 문제가 이에 해당한다. 이 구간의 넓이를 직사각형으로 잘게 쪼개어 근사하고, 쪼갬을 한없이 세밀하게 하는 것이 다음 정의의 아이디어다. 

::: 정의 10
닫힌구간 $[a, b]$의 *분할<sub>partition</sub>* $P$는 유한개의 점 $a=x_0<x_1<\cdots<x_n=b$이다. 각 부분구간 $[x_{i-1}, x_i]$의 길이를 $\Delta x_i=x_i-x_{i-1}$, 가장 긴 부분구간의 길이를 분할의 *mesh<sub>너비</sub>* $\lVert P\rVert=\max_i \Delta x_i$라 한다. 각 부분구간에서 표본점 $c_i \in [x_{i-1}, x_i]$을 택했을 때

$$S(P, f)=\sum_{i=1}^{n} f(c_i)\Delta x_i$$

를 함수 $f$의 *리만 합<sub>Riemann sum</sub>*이라 한다.
:::

리만 합은 곡선 아래 영역을 폭이 $\Delta x_i$, 높이가 $f(c_i)$인 직사각형들로 근사한 넓이이다. 표본점 $c_i$를 각 부분구간의 왼쪽 끝, 오른쪽 끝, 또는 함수의 최솟값과 최댓값을 주는 점으로 잡으면 각각 좌우 리만 합, 하합과 상합이 된다.

{% interactive Math/Calculus/Integration-1 width="26em" alt="분할 개수와 표본점에 따른 리만 합" %}

직관적으로, 우리는 분할을 한없이 잘게 하면 이 근사가 표본점 선택과 무관하게 한 값으로 수렴하기를 기대한다.

::: 정의 11
어떤 실수 $S$가 존재하여, 임의의 $\epsilon>0$에 대해 $\delta>0$이 있어 $\lVert P\rVert<\delta$인 모든 분할과 표본점의 선택에 대해 $\lvert S(P, f)-S\rvert<\epsilon$이 성립하면, $f$가 $[a,b]$에서 *적분가능<sub>integrable</sub>*하다고 하고 $S$를 *정적분*이라 하여

$$\int_a^b f(x)\dd{x}=S$$

로 적는다. $a$와 $b$를 각각 적분의 아래끝과 위끝이라 한다.
:::

곧 살펴볼 [정리 12](#thm12){: data-lid="inmcs" }에 의해 $x$와 $x^2$은 $[0,1]$에서 적분가능하므로, 이 정의를 직접 적용해 그 정적분을 계산할 수 있다. $[0,1]$을 $n$등분하고 오른쪽 끝점 $c_i=i/n$을 택하면, 

$$\int_0^1 x\dd{x}$$

의 리만 합은

$$\sum_{i=1}^n \frac{i}{n}\cdot\frac{1}{n}=\frac{1}{n^2}\cdot\frac{n(n+1)}{2}=\frac{n+1}{2n} \rightarrow \frac{1}{2}$$

이고, 같은 방식으로

$$\int_0^1 x^2\dd{x}=\lim_{n\rightarrow\infty}\sum_{i=1}^n \frac{i^2}{n^3}=\lim_{n\rightarrow\infty}\frac{n(n+1)(2n+1)}{6n^3}=\frac{1}{3}$$

이다. 특히 첫째 결과의 경우 삼각형의 넓이공식으로부터 자명하게 검산 또한 가능하다. 뿐만 아니라, 일반적으로 임의의 연속인 함수는 적분가능하다.

::: 정리 12
$[a, b]$에서 연속인 함수는 적분가능하다.
:::

그러나 이 정리의 증명 또한 현재 우리의 범위를 벗어나므로 받아들이고 넘어가야만 한다. 적분가능성에 관한 다음의 세 사실도 같은 수준의 것으로, 받아들이고 사용하기로 한다.

- $[a,b]$에서 적분가능한 함수는 임의의 부분구간에서도 적분가능하다.
- $f$가 적분가능하면 $\lvert f\rvert$도 적분가능하다.
- 적분가능한 두 함수의 곱 또한 적분가능하다.

## 정적분의 성질

그럼 리만 합이 합과 극한으로 정의되므로, 정적분은 다음 성질들을 물려받는다.

::: 명제 13
$f, g$가 $[a,b]$에서 적분가능하면 다음이 성립한다.

1. 상수 $\alpha, \beta$에 대해 $\int_a^b (\alpha f(x)+\beta g(x))\dd{x}=\alpha\int_a^b f(x)\dd{x}+\beta\int_a^b g(x)\dd{x}$.
2. $a<c<b$에 대해 $\int_a^b f(x)\dd{x}=\int_a^c f(x)\dd{x}+\int_c^b f(x)\dd{x}$.
3. 모든 $x$에서 $f(x) \leq g(x)$이면 $\int_a^b f(x)\dd{x} \leq \int_a^b g(x)\dd{x}$.
:::

::: 증명
세 성질 모두 리만 합 수준에서 성립하고 극한으로 보존된다. 선형성은 

$$S(P, \alpha f+\beta g)=\alpha S(P, f)+\beta S(P, g)$$

에서 얻어지며, 셋째 결과는 $f(c_i) \leq g(c_i)$이면 $S(P, f) \leq S(P, g)$인 것에서 따라나온다. 둘째 결과는 $c$를 분할의 한 점으로 포함하는 분할들만 생각하면 리만 합이 두 구간의 리만 합으로 갈라짐에서 얻는다.
:::

관례적으로 $\int_a^a f(x)\dd{x}=0$, 그리고 $\int_b^a f(x)\dd{x}=-\int_a^b f(x)\dd{x}$로 두면 둘째 결과는 $a, b, c$의 대소에 무관하게 성립한다. 셋째 결과로부터 두 가지 유용한 계산이 따라나오는데, 우선 $m \leq f \leq M$이면

$$m(b-a) \leq \int_a^b f(x)\dd{x} \leq M(b-a)$$

이며, 셋째 결과를 $-\lvert f\rvert \leq f \leq \lvert f\rvert$에 적용하고 첫째 결과를 쓰면 삼각부등식의 적분판

$$\left\lvert \int_a^b f(x)\dd{x}\right\rvert  \leq \int_a^b \lvert f(x)\rvert \dd{x}$$

을 얻는다. 첫 부등식을 연속함수에 적용하면, 적분값이 어떤 점에서의 함숫값에 의해 정확히 달성됨을 보일 수 있다.

::: 명제 14 (적분의 평균값 정리)
$f$가 $[a,b]$에서 연속이면 

$$\int_a^b f(x)\dd{x}=f(c)(b-a)$$

를 만족하는 $c \in [a,b]$가 존재한다.
:::

::: 증명
[§연속함수, ⁋정리 4](/ko/math/calculus/continuity#thm4){: data-lid="zio3w" }로 $f$는 $[a,b]$에서 최솟값 $m$과 최댓값 $M$을 가진다. 위 계산에서 평균값 

$$\frac{1}{b-a}\int_a^b f(x)\dd{x}$$

가 $[m, M]$에 속한다. 이 값이 $m$이거나 $M$이면 최솟값 또는 최댓값을 주는 점을 $c$로 택하면 되고 ($f$가 상수라 $m=M$인 경우도 여기에 포함된다), 그렇지 않으면 최솟값과 최댓값을 주는 두 점 사이의 구간에 [§연속함수, ⁋정리 5](/ko/math/calculus/continuity#thm5){: data-lid="4qkel" }를 적용하여 그 값을 취하는 $c$, 즉 $f(c)=\frac{1}{b-a}\int_a^b f(x)\dd{x}$인 $c$를 얻는다.
:::

여기서 

$$\frac{1}{b-a}\int_a^b f(x)\dd{x}$$

를 $f$의 $[a,b]$에서의 *평균값*이라 하며, [명제 14](#prop14){: data-lid="t4k2u" }는 연속함수가 자신의 평균값을 적어도 한 점에서 실제로 취함을 말한다.

## 넓이와 응용

정적분은 <em-ko>부호가 있는</em-ko> 넓이로 이해하는 것이 가장 직관적이다. 가령 $f<0$인 구간에서는 리만 합의 항 $f(c_i)\Delta x_i$가 음수이므로, $\int_a^b f(x)\dd{x}$는 $x$축과 $f$로 둘러싸인 영역에 마이너스 부호를 붙여준 것이다. 이 관점은 적분 구간 위에서 함수의 부호가 바뀔 때 특히 분명해진다.

::: 예시 15
$\int_{-1}^{1} x\dd{x}=0$인 까닭은 $[-1,0]$에서의 음의 넓이와 $[0,1]$에서의 양의 넓이가 정확히 상쇄되기 때문이다. 각 조각은 밑변과 높이가 $1$인 직각삼각형이라 넓이가 $\frac{1}{2}$이고, [명제 13](#prop13){: data-lid="p6uew" }의 둘째 결과를 사용해 갈라 쓰면

$$\int_{-1}^{1} x\dd{x}=\int_{-1}^{0} x\dd{x}+\int_{0}^{1} x\dd{x}=-\frac{1}{2}+\frac{1}{2}=0$$

이다. 곡선과 $x$축이 둘러싼 *실제* 넓이를 원한다면 부호를 지운 $\lvert x\rvert$를 적분해야 하며,

$$\int_{-1}^{1} \lvert x\rvert \dd{x}=\int_{-1}^{0} (-x)\dd{x}+\int_{0}^{1} x\dd{x}=\frac{1}{2}+\frac{1}{2}=1$$

이 되며, 삼각부등식이 등호가 아니라 실제 부등호로 성립하게 된다. 
:::

가중치를 곱한 적분에 대해서도, 가중치의 부호가 일정하기만 하면 같은 정리가 성립한다.

::: 명제 16 (가중 평균값 정리)
$f$가 $[a,b]$에서 연속이고 $\mu$가 $[a,b]$에서 적분가능하며 $\mu \geq 0$이라면, 어떤 $c \in [a,b]$가 존재하여 

$$\int_a^b f(x)\mu(x)\dd{x}=f(c)\int_a^b \mu(x)\dd{x}$$

이다.
:::
::: 증명
[§연속함수, ⁋정리 4](/ko/math/calculus/continuity#thm4){: data-lid="utufw" }로 $f$는 최솟값 $m$과 최댓값 $M$을 가진다. $\mu \geq 0$이므로 $m\mu(x) \leq f(x)\mu(x) \leq M\mu(x)$이고, 단조성과 선형성으로 적분하면

$$m\int_a^b \mu(x)\dd{x} \leq \int_a^b f(x)\mu(x) \dd{x}\leq M\int_a^b \mu(x) \dd{x}$$

를 얻는다. 만약 $\int_a^b \mu(x)\dd{x}=0$이면 가운데 적분도 $0$이라 임의의 $c$로 등식이 성립한다. $\int_a^b \mu(x)\dd{x}>0$이면 위 부등식을 그 값으로 나누어 

$$\frac{\int_a^b f(x)\mu(x) \dd{x}}{\int_a^b \mu(x)\dd{x}} \in [m, M]$$

임을 얻는다. 이 값이 $m$이거나 $M$이면 최솟값 또는 최댓값을 주는 점을 $c$로 택하면 되고, 그렇지 않으면 최솟값과 최댓값을 주는 두 점 사이의 구간에 [§연속함수, ⁋정리 5](/ko/math/calculus/continuity#thm5){: data-lid="ryo7o" }를 적용하여 이 값을 취하는 $c$를 얻는다. 따라서 양변에 $\int_a^b \mu(x)\dd{x}$를 곱하면 주장하는 등식을 얻는다.
:::

위의 명제에서 $\mu \equiv 1$로 두면 가중 평균값 정리는 [명제 14](#prop14){: data-lid="2y8p5" }로 환원된다. 물리적 직관으로는 [명제 16](#prop16){: data-lid="wvmxj" }의 $\mu$는 일종의 밀도를 추가하는 것으로 생각할 수 있다.

---

**참고문헌**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
