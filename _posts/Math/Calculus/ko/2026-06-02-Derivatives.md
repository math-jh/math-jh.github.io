---
title: "미분과 도함수"
description: "함수의 순간변화율인 미분계수를 극한으로 정의하고, 미분가능성이 연속성을 함의함을 보인다. 도함수와 고계도함수, 선형 근사로서의 미분, 그리고 미분가능성과 매끄러움의 위계를 정리한다."
excerpt: "미분계수의 정의, 미분가능성과 연속성, 도함수와 고계도함수"

categories: [Math / Calculus]
permalink: /ko/math/calculus/derivatives
sidebar: 
    nav: "calculus-ko"

date: 2026-06-02
weight: 6

---

우리는 [§연속함수](/ko/math/calculus/continuity){: data-lid="jv8y8" }에서 함수가 연속이라는 정의를 앞서 도입한 $\epsilon$-$\delta$의 언어로 재정립하였다. 이제 자연스러운 흐름은 함수의 미분을 정의하는 것이다.

## 미분계수의 정의

미분가능성의 정의 또한 고등학교 때의 정의와 같다. 즉 두 점 $(a,f(a))$와 $(x,f(x))$를 잇는 직선의 기울기는 평균변화율 $\frac{f(x)-f(a)}{x-a}$로 주어지며, 이 때 $x$를 $a$로 보내는 극한을 취하면 미분계수를 얻으며, 고등학교 때와 다른 점은 이렇게 정의하는 극한이 실제로 수학적으로 정의되었다는 것 뿐이다. 

::: 정의 1
함수 $f$가 점 $a$에서 *미분가능<sub>differentiable</sub>*하다는 것은 극한

$$\lim_{x\rightarrow a} \frac{f(x)-f(a)}{x-a}=\lim_{h\rightarrow 0} \frac{f(a+h)-f(a)}{h}$$

이 존재하는 것이다. 이러한 상황에서 그 값을 $f$의 $a$에서의 *미분계수<sub>derivative</sub>*라 부르고 $f'(a)$로 표기한다. $f$가 정의역의 모든 점에서 미분가능하면, $x \mapsto f'(x)$로 정의되는 함수 $f'$를 $f$의 *도함수<sub>derivative function</sub>*라 한다.
:::

{% interactive Math/Calculus/Derivatives-1 width="22em" alt="할선이 접선으로 다가가는 모습" %}

정의의 두 표현은, 당연히, $x=a+h$로 두면 같은 것이며, 위의 평균변화율에 대한 논의에 의해 미분계수 $f'(a)$는 점 $(a, f(a))$에서 그래프에 그은 접선의 기울기라는 기하학적 의미를 갖는다. 한편 임의의 직선은 기울기와 그 위의 한 점에 의해 완벽하게 결정되며, 특히 이 접선은 $(a,f(a))$를 지난다는 것이 이미 주어진 것이므로 점 $a$에서 미분가능한 함수의 접선은

$$y=f(a)+f'(a)(x-a)$$

로 주어진다. 이 일차함수는 $a$ 근방에서 $f$를 가장 잘 근사하여, $h$가 작을 때 $f(a+h) \approx f(a)+f'(a)h$로 쓴다. 도함수는 라이프니츠 표기법을 따라 

$$\frac{\dd{f}}{\dd{x}},\qquad \frac{d}{\dd{x}}f$$ 

등으로도 적지만, 미적분학에서는 $f'$ 표기로 충분할 때가 많다. 

보다 다양한 함수의 미분은 다음 글에서 본격적으로 다루겠지만, 다음 예시는 정의로부터 바로 계산할 수 있는 미분의 예시이다.

::: 예시 2 ($x^\alpha$꼴의 미분)
상수함수의 평균변화율은 항상 $0$이므로 도함수도 $0$이다. $f(x)=x^2$의 경우에는 평균변화율을

$$\frac{(a+h)^2-a^2}{h}=2a+h$$

로 정리하면 $f'(a)=2a$를 얻으며, 보다 일반적으로 양의 정수 $n$에 대해 거듭제곱의 차를 인수분해하면

$$\frac{(a+h)^n-a^n}{h}=\sum_{j=0}^{n-1}(a+h)^{n-1-j}a^j$$

이므로 $h\rightarrow 0$인 극한을 취하면 우변의 $n$개 항이 각각 $a^{n-1}$로 수렴하므로 $(x^n)'=nx^{n-1}$이다.

음의 정수 지수 $-m$에 대해서는 함수 $x^{-m}$이 원점을 제외한 점에서만 정의된다. 정의역의 점 $a$에서 평균변화율을 통분하면

$$\frac{(a+h)^{-m}-a^{-m}}{h}=-\frac{(a+h)^m-a^m}{h}\cdot\frac{1}{(a+h)^ma^m}$$

이다. $h\rightarrow 0$일 때 두 분수는 각각 $ma^{m-1}$과 $1/a^{2m}$으로 수렴하므로 $a$에서의 미분계수는 $-ma^{-m-1}$이다.

이제 유리수 지수 $p/q$를 갖는 함수 $x^{p/q}$의 미분을 생각하자. 임의의 유리수를 이러한 꼴로 나타낼 때 우리는 $p$는 임의의 정수로, $q$는 양의 정수라 둘 수 있다. 일반적으로 거듭제곱근 (즉 $1/q$제곱)을 다룰 때에는 정의역의 범위가 문제가 되므로, 이 함수는 $x>0$인 곳에서만 정의된 것으로 생각한다. 그럼 정의역의 임의의 점 $a$에 대하여 $u=\sqrt[q]{a+h}$, $v=\sqrt[q]{a}$라 두면 $h=u^q-v^q$이므로

$$\frac{(a+h)^{p/q}-a^{p/q}}{h}=\frac{(u^p-v^p)/(u-v)}{(u^q-v^q)/(u-v)}$$

이다. [§함수의 극한, ⁋따름정리 6](/ko/math/calculus/functions_and_limits#cor6){: data-lid="bubh4" }에 의해 $h\rightarrow 0$일 때 $u\rightarrow v$이다. 앞서 구한 정수 거듭제곱의 미분계수에 의해 우변의 분자와 분모는 각각 $pv^{p-1}$과 $qv^{q-1}$로 수렴한다. 분모의 극한은 $q>0$, $v>0$이므로 양수이다. 따라서 [§함수의 극한, ⁋명제 5](/ko/math/calculus/functions_and_limits#prop5){: data-lid="chuau" }의 4를 적용하면

$$\lim_{h\rightarrow 0}\frac{(a+h)^{p/q}-a^{p/q}}{h}=\frac{pv^{p-1}}{qv^{q-1}}=\frac{p}{q}a^{p/q-1}$$

이다. 따라서 $x>0$에서 $(x^{p/q})'=(p/q)x^{p/q-1}$이다.
:::

더 일반적으로 임의의 실수 $\alpha$에 대하여 함수 $x^\alpha$를 그 정의역에서 미분한 것은 $\alpha x^{\alpha-1}$로 주어진다. 이는 물론 조임정리와, $\alpha$로 수렴하는 유리수열을 사용하면 증명할 수 있지만, 이 계산은 다음 글에서 미분법의 활용을 사용하여 진행하기 위해 우선은 넘겨두기로 한다.

## 미분가능성과 연속성

위에서 말한 것과 같이, 다양한 함수들의 미분 계산은 주로 다음 글에 맡기고, 우리는 이번 글에서는 미분 및 미분가능한 함수들의 일반적인 성질들에 조금 더 집중하기로 한다. 미분가능한 함수의 첫 번째 성질은 이러한 함수는 자동으로 연속이라는 것이다.

::: 명제 3
$f$가 $a$에서 미분가능하면 $f$는 $a$에서 연속이다.
:::
::: 증명
$x \neq a$에서 

$$f(x)-f(a)=\frac{f(x)-f(a)}{x-a}\cdot(x-a)$$

이다. $x \rightarrow a$일 때 우변의 첫 인자는 $f'(a)$로, 둘째 인자는 $0$으로 수렴하므로, [§함수의 극한, ⁋명제 5](/ko/math/calculus/functions_and_limits#prop5){: data-lid="hocyr" }에 의해 

$$\lim_{x\rightarrow a}\bigl(f(x)-f(a)\bigr)=f'(a)\cdot 0=0$$

이다. 따라서 $f$는 $a$에서 연속이다.
:::

즉, 미분가능성이 연속성보다 강한 조건이다. 그러나 그 역은 성립하지 않는다. 대표적인 예가 $f(x)=\lvert x\rvert$로, 이 함수는 $0$에서 연속이지만 미분가능하지 않다. 

{% diagram Math/Calculus/Derivatives-2.svg width="11.21em" alt="절댓값함수의 그래프" %}

실제로 

$$\frac{f(h)-f(0)}{h}=\frac{\lvert h\rvert}{h}=\begin{cases}1&\text{if $h>0$}\\-1&\text{if $h<0$}\end{cases}$$

이므로, 이 함수의 평균변화율의 극한은 $h \rightarrow 0^+$일 때 $1$, $h \rightarrow 0^-$일 때 $-1$로 서로 달라 극한이 존재하지 않는다. 이 경우는 [§연속함수, ⁋정의 6](/ko/math/calculus/continuity#def6){: data-lid="yv82t" }의 용어를 빌리자면 도함수가 원점에서 jump discontinuity를 갖는 경우에 해당한다. 도함수가 essential singularity를 갖는 경우를 보기 위해서는 $f(x)=\sqrt[3]{x}$를 보면 된다. 이 함수는 $0$에서 평균변화율이 $h^{-2/3} \rightarrow \infty$로 발산하는 *수직접선<sub>vertical tangent</sub>*을 가지므로, 도함수의 값이 $x\rightarrow 0$인 극한에서 존재하지 않는다.

{% diagram Math/Calculus/Derivatives-3.svg width="12.46em" alt="세제곱근함수의 수직접선" %}

비슷하게 $f(x)=x^{2/3}$는 $0$에서 좌우 평균변화율이 $\mp\infty$로 갈라지는 *첨점<sub>cusp</sub>*을 이룬다.

{% diagram Math/Calculus/Derivatives-4.svg width="13.17em" alt="2/3제곱함수의 첨점" %}

이들은 한두 점에서만 미분불가능한 예이지만, 미분불가능성은 훨씬 더 심할 수도 있어서 $\mathbb{R}$ 전체에서 연속이면서 어느 점에서도 접선을 갖지 않는 함수마저 존재한다. ([바이어슈트라스 함수](https://ko.wikipedia.org/wiki/바이어슈트라스_함수))

거꾸로 미분가능성은 한 점에서만 성립할 수도 있는 국소적 성질이어서, 다음과 같은 형태의 극단적인 예시도 가능하다. 

::: 예시 4 (한 점에서만 미분가능한 함수)
함수

$$f(x)=\begin{cases} x^2 & (x \in \mathbb{Q}) \\ 0 & (x \notin \mathbb{Q}) \end{cases}$$

를 보자. $a \neq 0$에서는 $a$에 수렴하는 유리수열과 무리수열을 따라 함숫값이 각각 $a^2$과 $0$으로 갈라지므로 $f$는 불연속이고, [명제 3](#prop3){: data-lid="v5ru4" }의 대우에 의해 미분가능하지 않다. 반면 $0$에서는 $\lvert f(x)\rvert \leq x^2$이라 연속이며, 평균변화율이

$$\left\lvert \frac{f(x)-f(0)}{x-0} \right\rvert=\frac{\lvert f(x)\rvert}{\lvert x\rvert} \leq \lvert x\rvert \rightarrow 0$$

이므로 $f'(0)=0$이 존재한다. 즉 $f$는 오직 $0$에서만 미분가능하다. 
:::

## 미분의 성질

정의에 의해 도함수는 결국엔 평균변화율이라는 함수의 극한이므로, [§함수의 극한, ⁋명제 5](/ko/math/calculus/functions_and_limits#prop5){: data-lid="4jdpl" }로부터 미분도 선형성을 갖는다는 것을 증명할 수 있다.

::: 명제 5
$f, g$가 $a$에서 미분가능하고 $c$가 상수이면, $f+g$와 $cf$도 $a$에서 미분가능하고

$$(f+g)'(a)=f'(a)+g'(a), \qquad (cf)'(a)=c f'(a)$$

이다.
:::
::: 증명
평균변화율이 

$$\frac{(f+g)(a+h)-(f+g)(a)}{h}=\frac{f(a+h)-f(a)}{h}+\frac{g(a+h)-g(a)}{h}$$

로 갈라지고, 각 항이 $f'(a), g'(a)$로 수렴하므로 [§함수의 극한, ⁋명제 5](/ko/math/calculus/functions_and_limits#prop5){: data-lid="bwos3" }에 의해 합도 수렴한다. $cf$도 평균변화율 식을 살펴보면 동일한 결과를 얻는다.
:::

[예시 2](#ex2){: data-lid="8l9ug" }에서 구한 정수 거듭제곱의 도함수와 [명제 5](#prop5){: data-lid="q0vtg" }를 함께 적용하면 임의의 다항함수 $P(x)=\sum_{k=0}^n c_k x^k$의 도함수는

$$P'(x)=\sum_{k=1}^n k c_k x^{k-1}$$

라는 것을 확인할 수 있다. 즉, 미분할 때 상수항은 사라지고 나머지 항은 각자 미분된다. 가령 $P(x)=x^3-2x+1$이면 $P'(x)=3x^2-2$이다.

한편 도함수 $f'$도 다시 함수이므로, 그것이 미분가능하면 또 미분할 수 있다.

::: 정의 6
$f$의 도함수 $f'$이 미분가능하면 그 도함수를 *이계도함수<sub>second derivative</sub>* $f''=(f')'$라 한다. 이를 반복하여 $n$번 미분한 것을 *$n$계도함수<sub>$n$th derivative</sub>* $f^{(n)}$이라 하며, $f^{(0)}=f$로 둔다. 어떤 구간에서 $f^{(n)}$이 존재하고 연속이면 $f$가 그 구간에서 *$C^n$급*이라 하고, 모든 계의 도함수가 존재하면 *$C^\infty$급* 또는 *매끄럽다<sub>smooth</sub>*고 한다.
:::

이계도함수 $f''$은 변화율의 변화율로, $f$가 위치라면 $f''$은 가속도이다. 또 $f''$의 부호는 그래프가 굽는 방향, 즉 함수의 오목성과 볼록성을 알려 준다. 다항함수는 그 최고차항을 넘는만큼 미분하면 $0$이 되고, $0$은 상수함수이므로 계속 미분할 수 있으며 그 값도 $0$이다. 따라서 임의의 다항함수는 $C^\infty$이다. 

또, 도함수도 본질적으로 함수이므로 도함수의 연속성을 생각할 수 있고, [명제 3](#prop3){: data-lid="hr67q" } 직후에 살펴본 것과 같이 [§연속함수, ⁋정의 6](/ko/math/calculus/continuity#def6){: data-lid="vjc5i" }의 분류를 해줄 수 있다. 이러한 경우를 위해 두 극한을 따로 정의해 두면 모서리나 끝점에서의 미분가능성을 편하게 다룰 수 있다.

::: 정의 7
함수 $f$의 점 $a$에서의 *우미분계수<sub>right-hand derivative</sub>*와 *좌미분계수<sub>left-hand derivative</sub>*를 각각

$$f'_+(a) := \lim_{h \rightarrow 0^+} \frac{f(a+h)-f(a)}{h}, \qquad f'_-(a) := \lim_{h \rightarrow 0^-} \frac{f(a+h)-f(a)}{h}$$

로 정의한다.
:::

다소 주의할 것은, 이름에서 헷갈리기 쉬울 수 있지만, 우미분계수 $f'_+(a)$와 미분계수 $f'(x)$의 $x\rightarrow a^+$인 우극한은 명백히 다르다는 것이다. 우미분계수와 좌미분계수가 모두 존재하고 서로 같으면, 그리고 오직 그때에만, $f$는 $a$에서 미분가능하고 그 공통값이 $f'(a)$이다. 이는 양쪽 극한이 일치할 때에만 극한이 존재한다는 사실을 평균변화율에 적용한 것에 지나지 않는다. 예를 들어 절댓값함수 $f(x)=\lvert x\rvert$를 다시 보면 $f'_+(0)=1$, $f'_-(0)=-1$로 둘이 달라 $0$에서 미분 불가능함이 곧바로 확인된다.

가령 정의역이 $[0,\infty)$인 $f(x)=\sqrt{x}$의 경우, 일반적인 점에서는 평소와 같은 평균변화율을 사용하지만 끝점 $0$에서는 오른쪽에서 평균변화율의 극한을 취하여 정의할 수 있다. 다만, $h>0$이면

$$\frac{f(h)-f(0)}{h}=\frac{\sqrt{h}}{h}=\frac{1}{\sqrt{h}}$$

이고, 이 값은 $h\rightarrow 0^+$일 때 $+\infty$로 발산하므로 $0$에서 우미분계수가 존재하지 않는 것을 확인할 수 있다.

---

**참고문헌**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
