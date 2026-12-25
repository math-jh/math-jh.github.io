---
title: "테일러 정리"
description: "함수를 다항식으로 근사하는 테일러 다항식을 정의하고, 라그랑주 나머지를 가진 테일러 정리를 코시 평균값 정리로 증명한다. 초등함수의 매클로린 다항식과 극한·근사 계산 응용을 다룬다."
excerpt: "테일러 다항식, 라그랑주 나머지, 매클로린 다항식과 테일러 정리의 증명"

categories: [Math / Calculus]
permalink: /ko/math/calculus/taylor_theorem
sidebar: 
    nav: "calculus-ko"

date: 2026-06-25
weight: 9

---

[§미분과 도함수](/ko/math/calculus/derivatives){: data-lid="uf9ok" }에서 우리는 함수를 한번 미분하여 얻어진 미분계수가 함수의 접선 

$$f(x) \approx f(a)+f'(a)(x-a)$$

을 주는 것을 확인하였다. 관점을 바꿔서 보면 이것은 주어진 함수를 1차식으로 근사하는 것으로, 미분을 여러 차례 적용하면 이를 더 정교한 근사로 바꿀 수 있다.

## 테일러 다항식

함수 $f$가 점 $a$에서 $n$번 미분가능하면, $a$에서 함숫값과 처음 $n$개의 도함수 값을 $f$와 똑같이 갖는, 차수가 $n$ 이하인 다항식을 만들 수 있다. 

::: 정의 1
함수 $f$가 점 $a$에서 $n$번 미분가능할 때, $f$의 $a$에서의 *$n$차 테일러 다항식<sub>Taylor polynomial</sub>*은

$$P_n(x)=\sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\cdots+\frac{f^{(n)}(a)}{n!}(x-a)^n$$

이다. 중심이 $a=0$인 경우를 특히 *매클로린 다항식<sub>Maclaurin polynomial</sub>*이라 한다.
:::

실질적으로 사용할 때에는 어차피 모든 함수를 원점으로 옮겨놓고 계산한 후 원래대로 평행이동 시키면 되므로, $a=0$인 경우를 정의로 취급해도 큰 문제는 없다. 

## 테일러 정리

도입부에서 주장한 것과 같이, 테일러 전개는 주어진 함수를 $n$차다항식으로 근사하는 방식이다. 

{% interactive Math/Calculus/Taylor_Theorem-1 width="23.68em" alt="sin 함수와 그 테일러 다항식 근사" %}

위의 그래프는 $\sin$함수의 처음 몇 개의 테일러 전개를 그린 것으로, 이를 보면 실제로 이 근사가 점점 $\sin$ 함수에 가까워지는 것을 확인할 수 있다. 그러나 이것이 실제로 오차를 줄여나간다는 것을 수학적으로 증명하기 위해서는 다음 정리가 필요하다. 

::: 정리 2 (라그랑주 나머지항)
함수 $f$가 $a$와 $x$를 포함하는 구간에서 $n+1$번 미분가능하면, $a$와 $x$ 사이의 어떤 $c$에 대하여

$$f(x)=\sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x), \qquad R_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$

이 성립한다.
:::
::: 증명
$x=a$이면 양변이 모두 $f(a)$이므로 확인할 것이 없다. 따라서 $x \neq a$를 고정하고, $a$와 $x$ 사이의 변수 $t$에 대해 두 함수

$$g(t)=f(x)-\sum_{k=0}^{n}\frac{f^{(k)}(t)}{k!}(x-t)^k, \qquad h(t)=(x-t)^{n+1}$$

을 생각하자. $f$가 $n+1$번 미분가능하므로 $g$와 $h$는 $a$와 $x$를 양 끝점으로 하는 닫힌구간에서 미분가능하며, 양 끝점에서의 값은

$$g(x)=0,\quad g(a)=f(x)-P_n(x)=R_n(x),\qquad h(x)=0, \quad h(a)=(x-a)^{n+1}$$

이다. 이제 $g$와 $h$를 미분하자. 합의 각 항을 곱의 미분법으로 미분하면

$$g'(t)=-f'(t)+\bigl(f'(t)-f''(t)(x-t)\bigr)+\cdots+\left(\frac{f^{(n)}(t)}{(n-1)!}(x-t)^{n-1}-\frac{f^{(n+1)}(t)}{n!}(x-t)^n\right)=-\frac{f^{(n+1)}(t)}{n!}(x-t)^n$$

이고, $h'(t)=-(n+1)(x-t)^n$이므로 [§평균값 정리, ⁋정리 6](/ko/math/calculus/mean_value_theorem#thm6){: data-lid="j4wzu" }을 이 구간에서 $g$와 $h$에 적용하면

$$\bigl(g(x)-g(a)\bigr)h'(c)=\bigl(h(x)-h(a)\bigr)g'(c)$$

를 만족하는 $c$가 $a$와 $x$ 사이에 존재하는 것을 안다. 여기에 위에서 구한 값들을 대입하면

$$\bigl(-R_n(x)\bigr)\bigl(-(n+1)(x-c)^n\bigr)=\bigl(-(x-a)^{n+1}\bigr)\left(-\frac{f^{(n+1)}(c)}{n!}(x-c)^n\right)$$

이고, 양변을 $(n+1)(x-c)^n$으로 나누면

$$R_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$

을 얻는다.
:::

따라서, 이제 위 정리의 나머지항을 계산하여 $n \rightarrow \infty$에서 $R_n(x) \rightarrow 0$임을 보이면, 함수가 무한급수와 일치한다는 것을 안다. 이렇게 얻어지는 무한급수를 $f$의 *테일러 급수<sub>Taylor series</sub>*, 혹은 중심이 $0$이면 *매클로린 급수<sub>Maclaurin series</sub>*라 한다.

실제 몇몇 예시에서 이들 계산을 따라가보자.

::: 예시 3
$f(x)=e^x$의 임의의 미분은 자기 자신인 것을 [§미분법, §§삼각함수와 지수함수의 도함수](/ko/math/calculus/differentiation_rules#삼각함수와-지수함수의-도함수){: data-lid="0zmhp" }에서 확인하였으므로, 임의의 $k$에 대하여 $f^{(k)}(0)=1$이다. 따라서 테일러 다항식은

$$P_n(x)=\sum_{k=0}^n \frac{x^k}{k!}$$

이다. 나머지는 $0$과 $x$ 사이의 어떤 $c$에 대해 

$$R_n(x)=\frac{e^c x^{n+1}}{(n+1)!}$$

으로 주어지고, 고정된 $x$에서

$$\lvert R_n(x)\rvert \leq \frac{e^{\lvert x\rvert}\lvert x\rvert^{n+1}}{(n+1)!} \rightarrow 0 \qquad (n \rightarrow \infty)$$

이므로 ([§수열의 극한, ⁋예시 6](/ko/math/calculus/sequences#ex6){: data-lid="4l0s1" }) 모든 실수 $x$에서

$$e^x=\sum_{k=0}^{\infty}\frac{x^k}{k!}$$

이 성립한다. 특히 $x=1$이면 $e=\sum_{k=0}^\infty 1/k!$이다.

{% interactive Math/Calculus/Taylor_Theorem-2 width="24em" alt="e^x와 그 테일러 다항식" %}
:::

비슷하게, 우리가 알고 있는 삼각함수에서도 다음이 성립한다. 

::: 예시 4 (삼각함수)
$\sin x$는 도함수가 $\cos x, -\sin x, -\cos x, \sin x$로 주기적이므로, $f^{(k)}(0)$이 $0, 1, 0, -1$을 반복한다. 모든 미분이 $\lvert f^{(n+1)}\rvert \leq 1$로 유계이므로, 위의 [예시 3](#ex3){: data-lid="i8ddn" }과 같은 논법으로 나머지가 $0$으로 간다는 것을 보일 수 있고, 따라서 모든 $x$에서

$$\sin x=\sum_{k=0}^\infty \frac{(-1)^k x^{2k+1}}{(2k+1)!}, \qquad \cos x=\sum_{k=0}^\infty \frac{(-1)^k x^{2k}}{(2k)!}$$

이다.

{% interactive Math/Calculus/Taylor_Theorem-3 width="24em" alt="sin x, cos x와 그 테일러 다항식" %}
:::

다음은 수렴반경이 무한대가 아닌 예시이다.

::: 예시 5
$x>-1$에서 정의된 함수 $f(x)=\ln(1+x)$를 생각하자. [§미분법, ⁋명제 6](/ko/math/calculus/differentiation_rules#prop6){: data-lid="dh53x" }에 의해 $(\ln y)'=1/y$이므로 [§미분법, ⁋정리 4](/ko/math/calculus/differentiation_rules#thm4){: data-lid="z5otu" }에 의해 $f'(x)=(1+x)^{-1}$이고, 여기에 거듭제곱의 미분을 반복하면

$$f^{(k)}(x)=(-1)^{k-1}(k-1)!(1+x)^{-k} \qquad (k \geq 1)$$

이다. 특히 $f(0)=0$이고 $f^{(k)}(0)=(-1)^{k-1}(k-1)!$이므로 $f$의 테일러 급수는

$$\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k} x^k$$

이며, 인접한 계수의 비의 절댓값이 $k/(k+1) \rightarrow 1$이므로 그 수렴반경은 $1$이다. 이제 이 급수가 $-1<x \leq 1$에서 $\ln(1+x)$와 같음을 보이자.

우선 $\lvert x\rvert<1$에서 이 급수의 값을 $g(x)$라 하면, [§미분법, ⁋명제 1](/ko/math/calculus/differentiation_rules#prop1){: data-lid="bvyms" }에 의해 $g$는 미분가능하고 그 도함수는 공비가 $-x$인 기하급수

$$g'(x)=\sum_{k=0}^\infty (-1)^{k}x^k=\frac{1}{1+x} \qquad (\lvert x\rvert<1)$$

이다. ([§무한급수, ⁋예시 2](/ko/math/calculus/series#ex2){: data-lid="1b83v" }) 따라서 $(-1, 1)$에서 $g'=f'$이므로 [§평균값 정리, ⁋따름정리 5](/ko/math/calculus/mean_value_theorem#cor5){: data-lid="6kuy3" }에 의해 $g-f$는 상수이고, $g(0)=f(0)=0$이므로 $g=f$이다. 남은 점 $x=1$에서는 [정리 2](#thm2){: data-lid="ywkw2" }를 쓴다. $0$과 $1$ 사이의 어떤 $c$에 대하여

$$\lvert R_n(1)\rvert=\frac{\lvert f^{(n+1)}(c)\rvert}{(n+1)!}=\frac{1}{(n+1)(1+c)^{n+1}} \leq \frac{1}{n+1}$$

이므로 $n \rightarrow \infty$에서 $R_n(1) \rightarrow 0$이다. 따라서

$$\ln(1+x)=\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k} x^k \qquad (-1<x \leq 1)$$

이다.

{% interactive Math/Calculus/Taylor_Theorem-4 width="24em" alt="ln(1+x)와 그 테일러 다항식" %}

한편 위의 식 $1/(1+x)=\sum_{k=0}^\infty (-1)^k x^k$는 더 일반적으로, 실수 $\alpha$에 대해 정의된 다음의 일반화된 이항급수

$$(1+x)^\alpha=\sum_{k=0}^\infty \binom{\alpha}{k} x^k, \qquad \binom{\alpha}{k}=\frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!} \qquad (\lvert x\rvert<1)$$

의 $\alpha=-1$인 경우이다. 또 다른 예시로 $\alpha=1/2$은 

$$\sqrt{1+x}=1+\frac{x}{2}-\frac{x^2}{8}+\cdots$$

를 준다. 
:::

위의 [예시 4](#ex4){: data-lid="7jlla" }처럼 모든 도함수가 하나의 상수로 동시에 통제되는 경우에는 그 테일러 급수가 자기자신과 같다. 이를 정식으로 적으면 다음과 같다. 

::: 명제 6
$f$가 $a$를 포함하는 구간 $I$에서 무한히 미분가능하고, 어떤 상수 $M$에 대해 모든 $n$과 모든 $x \in I$에서 $\lvert f^{(n)}(x)\rvert \leq M$이면, $f$는 $I$에서 자신의 테일러 급수와 일치한다.
:::
::: 증명
테일러 정리의 나머지는

$$\lvert R_n(x)\rvert=\frac{\lvert f^{(n+1)}(c)\rvert}{(n+1)!}\lvert x-a\rvert^{n+1} \leq \frac{M\lvert x-a\rvert^{n+1}}{(n+1)!}$$

이다. 우변은 고정된 $x$에서 $n \rightarrow \infty$일 때 $0$으로 가므로 ([§수열의 극한, ⁋예시 6](/ko/math/calculus/sequences#ex6){: data-lid="zmb5i" }의 $r^n/n! \rightarrow 0$), $R_n(x) \rightarrow 0$이고 부분합이 $f(x)$로 수렴한다.
:::

한편, [정리 2](#thm2){: data-lid="12v03" }는 본질적으로 수치적인 것으로, 이를 사용하면 근삿값이 얼마나 정확한지를 손으로 평가할 수 있다.

::: 예시 7
$\sin(0.1)$을 삼차근사다항식 $P_3(x)=x-x^3/6$을 이용하여 근사값을 구하자. $\sin$의 4계도함수는 다시 $\sin$이므로, [정리 2](#thm2){: data-lid="pzeti" }에 의해 $0$과 $0.1$ 사이의 어떤 $c$에 대하여

$$\lvert R_3(0.1)\rvert=\frac{\sin c}{4!}(0.1)^4 \leq \frac{c}{4!}(0.1)^4 < \frac{(0.1)^5}{4!} \approx 4.2\times 10^{-7}$$

이고 ([§함수의 극한, ⁋예시 10](/ko/math/calculus/functions_and_limits#ex10){: data-lid="z9gr2" }), 따라서 이 근삿값은 소수점 여섯째 자리까지 정확하다. 비슷하게, $e=\sum_k 1/k!$를 처음 $n+1$항에서 끊은 오차는 $0$과 $1$ 사이의 어떤 $c$에 대하여

$$\lvert R_n(1)\rvert=\frac{e^c}{(n+1)!} < \frac{3}{(n+1)!}$$

이다. 여기서 $e^c<e<3$을 사용하였다.
:::

또 다른 예시로, 테일러 전개는 단순히 최고차항 혹은 최저차항만 기억하는 것이 아니므로, $0/0$ 꼴의 극한을 계산할 때 강력하게 사용할 수 있다. 

::: 예시 8
극한 

$$\lim_{x\rightarrow 0}\frac{e^x-1-x}{x^2}$$

를 구하자. [예시 3](#ex3){: data-lid="l8bo0" }에서 

$$e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}+\cdots$$

이므로

$$\frac{e^x-1-x}{x^2}=\frac{x^2/2+x^3/6+\cdots}{x^2}=\frac{1}{2}+\frac{x}{6}+\cdots \rightarrow \frac{1}{2}$$

이다. 이는 [§평균값 정리, ⁋정리 19](/ko/math/calculus/mean_value_theorem#thm19){: data-lid="o1adk" }을 두 번 적용하여도 확인할 수 있는 결과로, 테일러 전개가 고차식의 정보까지 기억하고 있으므로 이를 분모와 분자 양쪽에서 약분해도 여전히 정보가 남아있기 때문이다. 
:::

---

**참고문헌**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
