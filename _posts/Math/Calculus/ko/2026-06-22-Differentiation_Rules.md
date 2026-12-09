---
title: "미분법"
description: "멱급수의 항별 미분으로 지수함수의 도함수를 얻고, 삼각함수의 도함수와 곱·연쇄법칙, 몫의 미분법, 역함수의 미분법을 정리한다. 이로써 초등함수로 이루어진 함수를 체계적으로 미분할 수 있게 된다."
excerpt: "멱급수의 항별 미분, 초등함수의 도함수, 곱의 미분법, 몫의 미분법, 연쇄법칙"

categories: [Math / Calculus]
permalink: /ko/math/calculus/differentiation_rules
sidebar: 
    nav: "calculus-ko"

date: 2026-06-22
weight: 7

---

우리는 [§미분과 도함수](/ko/math/calculus/derivatives){: data-lid="65feo" }에서 미분의 정의와 기본적인 성질들을 다루었다. 이번 글에서 우리는 구체적인 함수에 대한 미분들과, 일반적인 함수들에 대해 적용되는 미분규칙들을 다룬다.

## 멱급수의 항별 미분

우리는 [§미분과 도함수, ⁋명제 5](/ko/math/calculus/derivatives#prop5){: data-lid="4405y" }에서 미분은 덧셈을 보존한다는 것을 살펴보았다. 그러나 일반적으로 미분은 무한합과 잘 어울리지 <em-ko>않으므로</em-ko>, 다항함수와는 달리 멱급수의 미분은 이 명제로부터 바로 따라오는 것이 아니며 다음 명제가 중요하다. 

::: 명제 1 (멱급수의 항별 미분)
멱급수 $f(x)=\sum_{n=0}^\infty c_n x^n$이 수렴반경 $R>0$을 가지면, $f$는 $\lvert x\rvert<R$에서 미분가능하고

$$f'(x)=\sum_{n=1}^\infty n c_n x^{n-1}$$

이며, 이 급수의 수렴반경도 $R$이다.
:::

이 명제의 증명 또한 (지금 할 수는 있지만) 해석학의 범위에 속하므로 여기서는 사실로 받아들이고 넘어가기로 한다. 도함수 급수의 수렴반경이 여전히 $R$이므로 이 명제를 반복 적용하면 멱급수가 $\lvert x\rvert<R$에서 무한번 미분가능함도 바로 따라온다. 다만 경계점 $\lvert x\rvert=R$에서의 수렴 여부까지 미분으로 보존되는 것은 아니라는 것을 주의해야 하는데, 예를 들어 [§멱급수, ⁋정리 2](/ko/math/calculus/power_series#thm2){: data-lid="0vs7e" } 직후에서 살펴본 급수 $\sum_{n=1}^\infty x^n/n$의 domain of convergence는 $[-1,1)$이지만, 이를 항별로 미분한 $\sum_{n=1}^\infty x^{n-1}$은 $x=-1$에서 발산하여 domain of convergence가 $(-1,1)$로 줄어든다.

## 삼각함수와 지수함수의 도함수

본격적으로 미분규칙들을 살펴보기 전에, 우리는 이미 살펴본 함수들의 도함수를 유도한다. 가장 단순한 것은 다항함수로, 우리는 [§미분과 도함수, ⁋명제 5](/ko/math/calculus/derivatives#prop5){: data-lid="kpn80" } 직후에서 이미 그 도함수를 구해 두었으며, 위의 [명제 1](#prop1){: data-lid="d3yu1" }에서 멱급수 또한 항별로 미분이 가능하다는 것을 확인하였으므로 멱급수로 정의된 함수들 또한 미분을 해 줄 수 있다.

우선 지수함수는 [§멱급수, ⁋예시 3](/ko/math/calculus/power_series#ex3){: data-lid="00w8x" }에서 $e^x=\sum_{n\geq 0} x^n/n!$로 정의하였다. 여기에 [명제 1](#prop1){: data-lid="z8pkw" }을 적용하면 그 미분은 항별 미분의 합

$$(e^x)'=\sum_{n=1}^\infty n \frac{x^{n-1}}{n!}=\sum_{n=1}^\infty \frac{x^{n-1}}{(n-1)!}=\sum_{m=0}^\infty \frac{x^m}{m!}=e^x$$

이므로, 지수함수 $e^x$는 여러번 미분해도 자기자신이 나온다는 것을 알 수 있다. 이는, 고등학교에서는 다음의 극한

$$\lim_{h\rightarrow 0}(e^h-1)/h=1$$

로부터 얻어지는 결과였다.

삼각함수 또한 머지않아 멱급수의 형태로 쓸 것이지만, 이를 위해서는 어쨌든 별도의 경로로 미분을 얻어내야 한다. 우리는 이미 [§함수의 극한, ⁋예시 10](/ko/math/calculus/functions_and_limits#ex10){: data-lid="gvxns" }에서 다음의 극한

$$\lim_{h \rightarrow 0} \frac{\sin h}{h}=1$$

을 얻었으며, 같은 예시에서 세운 부등식 $\lvert 1-\cos h\rvert \leq h^2/2$로부터 $\lvert(1-\cos h)/h\rvert \leq \lvert h\rvert/2$이므로 이와 유사한 극한

$$\lim_{h \rightarrow 0} \frac{1-\cos h}{h}=0$$

또한 알고 있다. 그럼 이들을 이용하여 다음을 증명할 수 있다. 

::: 명제 2 (삼각함수의 도함수)
모든 점에서 $(\sin x)'=\cos x$이고 $(\cos x)'=-\sin x$이다.
:::

::: 증명
덧셈정리 $\sin(x+h)=\sin x\cos h+\cos x \sin h$에 의하여

$$\frac{\sin(x+h)-\sin x}{h}=\sin x \cdot \frac{\cos h-1}{h}+\cos x \cdot \frac{\sin h}{h}$$

이고, $h \rightarrow 0$일 때 위 두 극한에 의해 그 값은 $\sin x \cdot 0+\cos x \cdot 1=\cos x$로 수렴한다. $\cos x$의 도함수도 같은 방법으로 얻는다.
:::

## 여러가지 미분법

이제 우리는 일반적인 형태에 적용되는 미분규칙들을 정의한다. [§미분과 도함수, ⁋명제 5](/ko/math/calculus/derivatives#prop5){: data-lid="ogd67" }에서 우리는 미분이 상수곱과 덧셈에 대해서는 잘 행동하는 것을 보았지만, 곱에 대해서는 단순히 분배되지 않는다.

::: 명제 3 (곱의 미분법)
$f, g$가 $a$에서 미분가능하면 $fg$도 $a$에서 미분가능하고

$$(fg)'(a)=f'(a) g(a)+f(a) g'(a)$$

이다.
:::
::: 증명
평균변화율에 같은 항을 더하고 빼면

$$\frac{f(a+h)g(a+h)-f(a)g(a)}{h}=\frac{f(a+h)-f(a)}{h} g(a+h)+f(a) \frac{g(a+h)-g(a)}{h}$$

이다. $h \rightarrow 0$일 때 첫 항의 평균변화율은 $f'(a)$로, $g(a+h)$는 $g$의 연속성으로 ([§미분과 도함수, ⁋명제 3](/ko/math/calculus/derivatives#prop3){: data-lid="hzft9" }) $g(a)$로 수렴하는 것을 안다. 비슷하게 둘째 항의 평균변화율은 $g'(a)$로 수렴하며, 따라서 [§함수의 극한, ⁋명제 5](/ko/math/calculus/functions_and_limits#prop5){: data-lid="edoso" }에 의해 합은 $f'(a)g(a)+f(a)g'(a)$로 수렴한다.
:::

또 다른 유용한 결과 중 하나는 연쇄법칙으로, 이는 다음과 같이 합성함수를 미분하는 것에 대한 것이다.

::: 정리 4 (연쇄법칙)
$f$가 $a$에서 미분가능하고 $g$가 $b=f(a)$에서 미분가능하면, 합성 $g \circ f$도 $a$에서 미분가능하고

$$(g \circ f)'(a)=g'(f(a)) f'(a)$$

이다.
:::
::: 증명
함수

$$G(y)=\begin{cases} \frac{g(y)-g(b)}{y-b}, & y \neq b,\\g'(b), & y=b \end{cases}$$

를 생각하자. 그럼 $g$가 미분가능하므로 $G$는 $b$에서 연속이고, 모든 $y$에 대하여 다음 등식

$$g(y)-g(b)=G(y)(y-b)$$

을 확인할 수 있다. 이제 이 식에 $y=f(a+h)$를 대입하고 양변을 $h$로 나누면

$$\frac{g(f(a+h))-g(f(a))}{h}=G(f(a+h)) \frac{f(a+h)-f(a)}{h}$$

이고, 이 등식에 $h \rightarrow 0$인 극한을 취하면 우변의 첫째 인자는 $f$의 연속성에 의하여 $G(f(a+h)) \rightarrow G(b)=g'(b)$로 수렴하고, 둘째 인자는 정의에 의해 $f'(a)$로 수렴하므로 그 극한은 $g'(f(a))f'(a)$이다. ([§함수의 극한, ⁋명제 5](/ko/math/calculus/functions_and_limits#prop5){: data-lid="gm0v4" })
:::

이제 몫의 미분법은 곱의 미분법과 연쇄법칙의 따름정리로 따라온다.

::: 따름정리 5 (몫의 미분법)
$f, g$가 $a$에서 미분가능하고 $g(a) \neq 0$이면 $f/g$도 $a$에서 미분가능하고

$$\left(\frac{f}{g}\right)'(a)=\frac{f'(a) g(a)-f(a) g'(a)}{g(a)^2}$$

이다.
:::
::: 증명
함수 $h(t)=1/t$로 정의하면 $1/g =h \circ g$이고, [§미분과 도함수, ⁋예시 2](/ko/math/calculus/derivatives#ex2){: data-lid="1hzrt" }에 의해 $h'(t)=-1/t^2$이다. 따라서 [정리 4](#thm4){: data-lid="xpo63" }에 의해 

$$\left(\frac{1}{g}\right)'(a)=-\frac{g'(a)}{g(a)^2}$$

이다. 이제 $f/g=f\cdot(1/g)$에 곱의 미분법을 적용하면

$$\left(\frac{f}{g}\right)'(a)=\frac{f'(a)}{g(a)}-\frac{f(a)g'(a)}{g(a)^2}=\frac{f'(a)g(a)-f(a)g'(a)}{g(a)^2}$$

을 얻는다.
:::

가령 $\tan x=\frac{\sin x}{\cos x}$이므로

$$(\tan x)'=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}=\sec^2 x$$

이고, 같은 방법으로 $(\cot x)'=-\csc^2 x$이다.

마지막으로, 함수가 순단조이면 그 역함수의 도함수도 따로 계산할 필요 없이 곧바로 얻어진다.

::: 명제 6 (역함수의 미분)
$f$가 구간 $I$에서 연속인 순단조함수라 하고, 그 역함수를 $f^{-1}$이라 하자. 만일 $f$가 $a \in I$에서 미분가능하며 $f'(a) \neq 0$이면, 역함수 $f^{-1}$ 또한 $b=f(a)$에서 미분가능하고

$$(f^{-1})'(b)=\frac{1}{f'(a)}=\frac{1}{f'(f^{-1}(b))}$$

이다.
:::
::: 증명
주어진 함수 $f$의 image를 $J=f(I)$라 하면, [§연속함수, ⁋명제 7](/ko/math/calculus/continuity#prop7){: data-lid="t16wr" }에 의해 $J$도 구간이며 역함수 $f^{-1} : J \rightarrow I$가 존재하고 연속이다. 특히 $f$가 $a$에서 미분가능하므로 $a$는 $I$의 내부에 있고[^1], $f$가 순단조라는 것과 $J$가 구간이라는 사실로부터 $b=f(a)$의 근방도 $J$에 포함되므로 $y \rightarrow b$인 극한이 잘 정의되는 것을 안다.

이제 $y\neq b$인 $y\in J$에 대해서는 $x=f^{-1}(y)$와 $a=f^{-1}(b)$가 서로 다르므로, $f^{-1}$의 평균변화율을

$$\frac{f^{-1}(y)-f^{-1}(b)}{y-b}=\frac{x-a}{f(x)-f(a)}=\left(\frac{f(x)-f(a)}{x-a}\right)^{-1}$$

로 고쳐 쓸 수 있다. 그럼 $f^{-1}$의 연속성에 의해 $y\rightarrow b$인 극한에서 $x \rightarrow a$이고 우변의 괄호 안이 $f'(a)$로 수렴하므로, [§함수의 극한, ⁋명제 5](/ko/math/calculus/functions_and_limits#prop5){: data-lid="bpd9d" }의 넷째 결과에 의해 위 평균변화율은 $1/f'(a)$로 수렴한다. 즉 $f^{-1}$은 $b$에서 미분가능하고 $(f^{-1})'(b)=1/f'(a)$이다.
:::

{% diagram Math/Calculus/Differentiation_Rules-1.svg width="22.48em" alt="역함수의 그래프와 접선" %}

이로써 우리는 앞에서 살펴본 함수들의 역함수에 대한 미분 또한 진행할 수 있다. 가령, $e^x$의 역함수인 *로그함수<sub>logarithmic function</sub>* $\ln x$에 대하여, 우리는 위에서 $(e^x)'=e^x$임을 확인했으므로 

$$(\ln y)'=\frac{1}{e^{\ln y}}=\frac{1}{y}$$

임을 유도할 수 있다. 

이를 사용하면 거듭제곱의 미분 공식을 임의의 실수 지수 $r$로 확장할 수 있다. $x>0$에서 $x^r=e^{r\ln x}$이므로 [정리 4](#thm4){: data-lid="9kebn" }에 의해

$$(x^r)'=e^{r\ln x}\cdot\frac{r}{x}=rx^{r-1}$$

이기 때문이다. 비슷하게, 밑이 $b>0$인 지수함수도 $b^x=e^{x\ln b}$로 쓰면 연쇄법칙으로 미분하여

$$(b^x)'=b^x\ln b$$

임을 확인할 수 있고, $b\neq 1$일 때 $b^x$의 역함수인 $\log_b x$의 경우 (역함수의 미분법을 직접 사용하거나) 밑변환 공식 $\log_b x=(\ln x)/(\ln b)$을 사용하면

$$(\log_b x)'=\frac{1}{x\ln b}$$

임을 안다. 

한편, 삼각함수의 경우 정의역을 실수 전체로 두면 함수가 일대일대응이 되지 않으므로 정의역을 적당히 제한해주어야 하는데, 예를 들어 $\sin$을 $(-\pi/2, \pi/2)$로 제한한 역함수 $\arcsin$에 대해서는 $f'(x)=\cos x$이며 이 범위에서 $\cos x$는 양수이므로 $\sqrt{1-\sin^2 x}$로 쓸 수 있어서

$$(\arcsin y)'=\frac{1}{\sqrt{1-y^2}} \qquad (\lvert y\rvert<1)$$

임을 안다. 비슷하게 $\cos x$의 정의역을 $(0,\pi)$로 제한하여 얻어지는 역함수 $\arccos$ 또한 이 범위에서 $\sin x=\sqrt{1-\cos^2 x}$임을 이용하면

$$(\arccos y)'=-\frac{1}{\sqrt{1-y^2}} \qquad (\lvert y\rvert<1)$$

임을 보일 수 있으며, $\tan x$의 정의역을 $(-\pi/2,\pi/2)$로 제한하여 얻어지는 $\arctan$는 위의 미분과 등식 $1+\tan^2 x=\sec^2 x$로부터

$$(\arctan y)'=\frac{1}{1+y^2}$$

임을 보일 수 있다.

미분가능성에 대한 착각을 쉽게 잡아줄 수 있는 것이 다음의 반례이다.

::: 예시 7
함수 $f$를 $x\neq 0$에서

$$f(x)=x^2\sin\frac{1}{x}$$

로 두고 $f(0)=0$으로 정의하자. 그럼 $0$에서의 평균변화율은

$$\frac{f(h)-f(0)}{h}=h\sin\frac{1}{h}$$

이며, [§함수의 극한, ⁋예시 11](/ko/math/calculus/functions_and_limits#ex11){: data-lid="i73q8" }에 의해 $h\rightarrow 0$일 때 이 값은 $0$으로 수렴하므로 $f'(0)=0$이다.

그러나 $x\neq 0$에서는 [명제 3](#prop3){: data-lid="y57o8" }과 [정리 4](#thm4){: data-lid="fbtpr" }에 의해

$$f'(x)=2x\sin\frac{1}{x}-\cos\frac{1}{x}$$

이며, 따라서 $x\rightarrow 0$인 극한에서 $f'(x)$는 우변의 둘째 항 때문에 극한을 갖지 않으므로 $0$에서 불연속이다. 따라서 $f$는 어디서나 미분가능하지만, $0$에서 도함수가 불연속이어서 $C^1$이 되지 않는다. ([§미분과 도함수, ⁋정의 6](/ko/math/calculus/derivatives#def6){: data-lid="gd3pp" })

{% diagram Math/Calculus/Differentiation_Rules-2.svg width="36.08em" alt="x^2 sin(1/x)와 그 도함수" %}
:::

즉 모든 점에서 미분가능하다는 것이 도함수의 연속성을 보장하지는 않으며, 따라서 점 $a$에서의 미분계수 $f'(a)$와, $x\rightarrow a$일 때 도함수 $f'(x)$의 극한이 다를 수 있다. 

## 미분법의 응용

마지막으로 지금까지 살펴본 규칙들을 적용하는 법을 살펴보며 이 글을 마친다. 먼저, [명제 1](#prop1){: data-lid="ms3m5" }은, 다소 주객이 전도된 방향이지만, 급수의 값을 구할 때 사용할 수 있다. 

::: 예시 8 (무한급수의 합)
기하급수 ([§무한급수, ⁋예시 2](/ko/math/calculus/series#ex2){: data-lid="we10a" })

$$\frac{1}{1-x}=\sum_{n=0}^\infty x^n \qquad (\lvert x\rvert<1)$$

의 양변을 미분하자. 좌변은 [정리 4](#thm4){: data-lid="jve2i" }에 의하여 

$$\left(\frac{1}{1-x}\right)'=1/(1-x)^2$$

이고, 우변은 [명제 1](#prop1){: data-lid="p7bvq" }을 적용하면 $\sum_{n\geq 1} n x^{n-1}$이므로

$$\sum_{n=1}^\infty n x^{n-1}=\frac{1}{(1-x)^2} \qquad (\lvert x\rvert<1)$$

이고, 양변에 $x$를 곱하면

$$\sum_{n\geq 1} n x^n=\frac{x}{(1-x)^2}$$

를 얻는다. 가령 $x=1/2$를 대입하면, 우리는 급수의 합 $\sum_{n\geq 1} n/2^n=2$도 계산할 수 있다.
:::

두 번째 응용이 미적분학이라는 이 카테고리에 조금 더 부합하는 결과로, 실제로 주어진 함수를 미분하는 규칙을 알려준다.

::: 예시 9 (여러가지 미분법)
단위원 $x^2+y^2=1$ 위의 한 점에서 접선의 기울기를 구하는 상황을 생각하자. 요령없이 이를 구하기 위해서는 우선 주어진 점의 위치에 따라 $y=\sqrt{1-x^2}$ 혹은 $y=-\sqrt{1-x^2}$으로 두고 [정리 4](#thm4){: data-lid="bwzm5" }를 적용하여 계산을 직접 해야 할 것이다. 

이러한 상황에서 활용할 수 있는 것이 *음함수 미분법<sub>implicit differentiation</sub>*으로, 이는 $x$와 $y$ 사이의 방정식을 $y$에 대해 명시적으로 풀지 않은 채, 미분을 구하고 싶은 점의 근방에서 $y$를 $x$의 미분가능한 함수로 보고 양변을 $x$에 대해 미분한 뒤 $y'$을 구하는 방법이다. 예를 들어, $x^2+y^2=1$의 양변을 $x$에 대해 미분할 때 $y^2$에 [정리 4](#thm4){: data-lid="1ba1e" }를 적용하면

$$2x+2y y'=0$$

이므로, $y \neq 0$인 점에서 $y'=-x/y$를 얻고, 따라서 그러한 점 $(x_0,y_0)$에서의 접선의 기울기를 구할 수 있다.

한편, 지수에 변수가 있는 함수는 양변에 로그를 취한 뒤 미분하는 *로그 미분법<sub>logarithmic differentiation</sub>*을 사용하는 것이 편하다. 예를 들어 $x>0$에서 정의된 함수 $y=x^x$에 로그를 취한 후 얻어지는 식 $\ln y=x\ln x$의 양변을 미분하면, $(\ln y)'=y'/y$와 곱의 미분법으로

$$\frac{y'}{y}=\ln x+1 \quad\implies\quad y'=x^x(\ln x+1)$$

임을 알 수 있다.
:::

---

**참고문헌**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.

---

[^1]: $a$가 $I$의 끝점이어서 [§미분과 도함수, ⁋정의 7](/ko/math/calculus/derivatives#def7){: data-lid="ubge1" }의 우미분계수나 좌미분계수만 존재하는 경우, 즉 한쪽에서만 미분가능한 경우에도 같은 논증이 그대로 성립한다. 이때 $b=f(a)$는 $J$의 끝점이 되며, 그 점에서의 한쪽 미분계수를 보면 된다.