---
title: "복소적분"
description: "복소해석학의 경로적분을 매개변수 적분으로 정의하고, 기본 성질과 ML 부등식을 확립한다. 원시함수와 경로적분에 대한 미적분의 기본정리를 보이고 단위원 위의 적분을 계산한다."
excerpt: "경로적분, ML 부등식, 원시함수와 미적분의 기본정리, 단위원 위의 적분"

categories: [Math / Complex Analysis]
permalink: /ko/math/complex_analysis/complex_integration
sidebar: 
    nav: "complex_analysis-ko"

date: 2026-06-21
weight: 4

published: false
---

[§복소정칙함수, ⁋정의 2](/ko/math/complex_analysis/holomorphic_functions#def2){: data-lid="dreds" }에서 holomorphic function의 미분 이론을 정비한 다음 단계는 적분이다. Complex analysis의 깊은 정리들, 가령 holomorphic function의 무한미분가능성이나 멱급수 전개는 모두 함수를 평면의 곡선을 따라 적분하는 데서 출발한다. 실변수 적분이 구간 $[a, b]$ 위에서 이루어지는 것과 달리, 복소적분의 정의역은 평면을 가로지르는 곡선이며, 같은 두 끝점을 잇는 곡선이 무수히 많으므로 적분값이 *경로*에 어떻게 의존하는가가 핵심 물음이 된다. 이 글에서는 곡선을 따라가는 경로적분을 정의하고 그 기본 성질을 확립한 뒤, 원시함수가 있는 함수에 대해서는 적분이 경로와 무관하게 끝점만으로 결정됨을 보인다. 끝으로 원시함수를 갖지 않아 이 환원이 실패하는 가장 중요한 예 $\oint \frac{\dd{z}}{z} = 2\pi i$를 계산하는데, 이 한 등식이 뒤따르는 적분 이론 전체의 씨앗이 된다.

## 경로와 경로적분

적분의 정의역이 될 곡선을 먼저 정비한다. 곡선은 실구간을 평면으로 보내는 연속사상으로 보되, 적분에서 곡선의 *속도* $\gamma'(t)$가 필요하므로 미분가능성을 요구한다. 다만 꺾인 점을 가지는 곡선(가령 사각형의 boundary)을 다루기 위해, 유한히 많은 점을 빼고 미분가능한 *조각마다 smooth* 곡선까지 허용한다.

::: 정의 1
연속사상 $\gamma : [a, b] \rightarrow \mathbb{C}$가 *piecewise $C^1$ curve<sub>조각마다 C¹인 곡선</sub>*이라는 것은, 구간의 분할 $a = t_0 < t_1 < \cdots < t_n = b$이 있어 각 부분구간 $[t_{k-1}, t_k]$ 위에서 $\gamma$가 $C^1$급(곧 도함수 $\gamma'$이 존재하고 연속)인 것이다. 점 $\gamma(a)$를 곡선의 *시점<sub>initial point</sub>*, $\gamma(b)$를 *종점<sub>terminal point</sub>*이라 하고, $\gamma(a) = \gamma(b)$이면 $\gamma$를 *closed curve<sub>닫힌 곡선</sub>*라 한다.
:::

여기서 $\gamma$를 실수부와 허수부로 갈라 $\gamma(t) = x(t) + iy(t)$로 적으면, 그 도함수는 $\gamma'(t) = x'(t) + iy'(t)$로 정의되는 복소숫값 함수이다. 곧 복소숫값 함수의 미분은 실허 두 성분을 각각 미분한 것이며, 각 부분구간 위에서 $x, y$가 $C^1$이라는 뜻이다. 분할의 끝점 $t_k$에서는 좌·우 도함수가 다를 수 있어 $\gamma'$이 불연속일 수 있지만, 그런 점은 유한 개뿐이므로 아래 적분에는 영향을 주지 않는다. 같은 자취를 그리는 곡선이라도 매개변수 $t$를 어떻게 잡느냐에 따라 사상 $\gamma$ 자체는 달라지는데, 증가하는 재매개화가 적분값을 바꾸지 않음은 [명제 4](#prop4){: data-lid="3524h" }에서 확인한다.

이제 곡선 위에서 함수를 적분한다. 발상은 곡선을 따라 미소 변위 $\dd{z} = \gamma'(t)\dd{t}$를 잡고 $f$ 값을 곱해 더하는 것으로, 형식적으로는 치환 $z = \gamma(t)$를 통해 실변수 적분으로 환원된다.

::: 정의 2
$\gamma : [a, b] \rightarrow \mathbb{C}$가 piecewise $C^1$ 곡선이고 $f$가 $\gamma$의 자취 $\gamma([a,b])$를 포함하는 열린집합에서 정의된 연속함수일 때, $\gamma$를 따르는 $f$의 *경로적분<sub>contour integral</sub>*을

$$\int_\gamma f(z)\dd{z} = \int_a^b f(\gamma(t))\gamma'(t)\dd{t}$$

로 정의한다. Closed curve $\gamma$에 대하여는 같은 적분을 $\oint_\gamma f(z)\dd{z}$로도 적는다.
:::

우변의 적분은 복소숫값 함수 $g(t) = f(\gamma(t))\gamma'(t)$를 실구간에서 적분한 것이며, 복소숫값 함수의 적분은 실허부를 따로 적분하여 $\int_a^b g\dd{t} = \int_a^b \Real g\dd{t} + i\int_a^b \Img g\dd{t}$로 정의된다. 피적분함수 $g$는 각 부분구간 $[t_{k-1}, t_k]$ 위에서 연속이므로 (유한 개의 분할점을 빼고) 적분이 잘 정의되며, 전체 적분은 부분구간별 적분의 합 $\sum_k \int_{t_{k-1}}^{t_k} g\dd{t}$이다. 정의가 자취뿐 아니라 매개변수 $\gamma$ 자체에 기대어 적혀 있지만, 곧 보듯 적분값은 증가하는 재매개화에 의해 변하지 않는다.

::: 예시 3 (단위원 위의 적분)
반시계방향 단위원 $\gamma(t) = e^{it}$ ($t \in [0, 2\pi]$) 를 따라 $f(z) = 1/z$를 적분한다. $\gamma'(t) = i e^{it}$이고 자취 위에서 $f(\gamma(t)) = e^{-it}$이므로

$$\oint_\gamma \frac{\dd{z}}{z} = \int_0^{2\pi} e^{-it}(i e^{it})\dd{t} = \int_0^{2\pi} i\dd{t} = 2\pi i$$

이다. 같은 곡선 위에서 $f(z) = z$를 적분하면 $f(\gamma(t)) = e^{it}$이라

$$\oint_\gamma z\dd{z} = \int_0^{2\pi} e^{it}(i e^{it})\dd{t} = i\int_0^{2\pi} e^{2it}\dd{t} = i\left[\frac{e^{2it}}{2i}\right]_0^{2\pi} = 0$$

이 된다. 두 적분의 대비가 이 글의 주제를 압축한다. $z$는 평면 전체에서 원시함수 $z^2/2$를 가져 closed 곡선에서 적분이 $0$인 반면, $1/z$는 원점을 둘러싼 영역에서 단일한 원시함수를 갖지 못해 적분이 $0$이 아니다.
:::

## 기본 성질

경로적분은 정의가 실변수 적분으로 환원되므로, 실적분의 성질이 그대로 옮겨 온다. 먼저 피적분함수에 대한 선형성과 곡선의 방향·이어붙이기에 대한 성질을 정리한다.

::: 명제 4
$\gamma : [a, b] \rightarrow \mathbb{C}$가 piecewise $C^1$ 곡선이고 $f, g$가 $\gamma$의 자취를 포함하는 열린집합에서 연속이라 하자. 그러면 다음이 성립한다.

1. (선형성) 임의의 복소수 $\alpha, \beta$에 대하여 $\int_\gamma (\alpha f + \beta g)\dd{z} = \alpha\int_\gamma f\dd{z} + \beta\int_\gamma g\dd{z}$이다.
2. (재매개화 불변) $\varphi : [c, d] \rightarrow [a, b]$가 $\varphi(c) = a$, $\varphi(d) = b$인 $C^1$급 증가 전단사이면, $\tilde{\gamma} = \gamma \circ \varphi$에 대하여 $\int_{\tilde{\gamma}} f\dd{z} = \int_\gamma f\dd{z}$이다.
3. (역방향) $\gamma$를 거꾸로 지나는 곡선 $(-\gamma)(t) = \gamma(a + b - t)$ ($t \in [a, b]$) 에 대하여 $\int_{-\gamma} f\dd{z} = -\int_\gamma f\dd{z}$이다.
4. (이어붙이기) piecewise $C^1$ curve $\gamma_1 : [a, b] \rightarrow \mathbb{C}$의 종점이 $\gamma_2 : [b, c] \rightarrow \mathbb{C}$의 시점과 같아 이어붙인 곡선 $\gamma_1 + \gamma_2$을 이루고 $f$가 두 자취의 합집합을 포함하는 열린집합에서 연속이면, $\int_{\gamma_1 + \gamma_2} f\dd{z} = \int_{\gamma_1} f\dd{z} + \int_{\gamma_2} f\dd{z}$이다.
:::

::: 증명
(1) [정의 2](#def2){: data-lid="0h3n2" }에서 피적분함수가 $(\alpha f + \beta g)(\gamma(t))\gamma'(t) = \alpha f(\gamma(t))\gamma'(t) + \beta g(\gamma(t))\gamma'(t)$로 갈라지므로, 실변수 복소숫값 함수의 적분이 합과 복소수배를 보존함을 보이면 충분하다. 합에 대해서는 실수부와 허수부에 [\[해석학\] §Riemann 적분, ⁋명제 12](/ko/math/analysis/riemann_integral#prop12){: data-lid="5eelj" }를 적용하면 된다. $\alpha = p + iq$이고 $h = h_1 + ih_2$이면 $\alpha h = (ph_1 - qh_2) + i(ph_2 + qh_1)$이므로, 같은 명제에 의해

$$\int_a^b \alpha h\dd{t} = \Bigl(p\int_a^b h_1\dd{t} - q\int_a^b h_2\dd{t}\Bigr) + i\Bigl(p\int_a^b h_2\dd{t} + q\int_a^b h_1\dd{t}\Bigr) = \alpha\int_a^b h\dd{t}$$

이다.

(2) $\gamma$가 $C^1$인 구간들로 $[a, b]$를 나누고 그에 맞추어 $\varphi$로 $[c, d]$를 나누면, [\[해석학\] §Riemann 적분, ⁋명제 16](/ko/math/analysis/riemann_integral#prop16){: data-lid="8pnyh" }에 의해 양변은 각 구간에서의 적분의 합이다. 따라서 $\gamma$가 $C^1$이라 해도 된다. 이때 피적분함수가 연속이므로 [\[해석학\] §미적분의 기본정리, ⁋명제 8](/ko/math/analysis/fundamental_theorem_of_calculus#prop8){: data-lid="kjyut" }을 쓸 수 있다. $\tilde{\gamma}'(s) = \gamma'(\varphi(s))\varphi'(s)$이므로

$$\int_{\tilde{\gamma}} f\dd{z} = \int_c^d f(\gamma(\varphi(s)))\gamma'(\varphi(s))\varphi'(s)\dd{s}$$

이고, $t = \varphi(s)$로 치환하면 $\dd{t} = \varphi'(s)\dd{s}$이고 $\varphi$가 증가하여 적분 구간이 $s : c \rightarrow d$에서 $t : a \rightarrow b$로 바뀌므로, 우변이 $\int_a^b f(\gamma(t))\gamma'(t)\dd{t} = \int_\gamma f\dd{z}$가 된다.

(3) (2)에서와 같이 $\gamma$가 $C^1$이라 해도 된다. $(-\gamma)(t) = \gamma(a + b - t)$의 도함수는 연쇄법칙으로 $-\gamma'(a + b - t)$이므로

$$\int_{-\gamma} f\dd{z} = \int_a^b f(\gamma(a + b - t))\bigl(-\gamma'(a + b - t)\bigr)\dd{t}$$

이다. [\[해석학\] §미적분의 기본정리, ⁋명제 8](/ko/math/analysis/fundamental_theorem_of_calculus#prop8){: data-lid="8vrdd" }에 의해 $u = a + b - t$로 치환하면 $\dd{u} = -\dd{t}$이고 구간이 $t : a \rightarrow b$에서 $u : b \rightarrow a$로 뒤집히므로

$$\int_{-\gamma} f\dd{z} = \int_b^a f(\gamma(u))\bigl(-\gamma'(u)\bigr)(-\dd{u}) = \int_b^a f(\gamma(u))\gamma'(u)\dd{u} = -\int_a^b f(\gamma(u))\gamma'(u)\dd{u}$$

가 되어 $-\int_\gamma f\dd{z}$와 같다.

(4) 이어붙인 곡선 $\gamma_1 + \gamma_2$은 $[a, c]$ 위에서 $[a, b]$에서는 $\gamma_1$로, $[b, c]$에서는 $\gamma_2$로 주어지는 piecewise $C^1$ 곡선이다. [\[해석학\] §Riemann 적분, ⁋명제 16](/ko/math/analysis/riemann_integral#prop16){: data-lid="se58e" }에 의해

$$\int_{\gamma_1 + \gamma_2} f\dd{z} = \int_a^c f\bigl((\gamma_1 + \gamma_2)(t)\bigr)(\gamma_1 + \gamma_2)'(t)\dd{t} = \int_a^b f(\gamma_1(t))\gamma_1'(t)\dd{t} + \int_b^c f(\gamma_2(t))\gamma_2'(t)\dd{t}$$

이고 이는 $\int_{\gamma_1} f\dd{z} + \int_{\gamma_2} f\dd{z}$이다.
:::

[명제 4](#prop4){: data-lid="qnzh7" }의 둘째 항은 적분값이 증가하는 재매개화에 의해 변하지 않음을 말한다. 재매개화한 곡선은 같은 자취를 같은 순서로 같은 횟수만큼 지나고 속도만 다르므로, 가령 단위원을 $e^{it}$로 한 바퀴 돌든 $e^{2\pi i s^2}$ 류로 속도를 바꿔 돌든 적분값이 같다. 셋째 항의 역방향 부호는 정적분 $\int_a^b = -\int_b^a$의 복소판이며, 넷째 항과 결합하면 closed 곡선을 여러 호로 쪼개 따로 적분한 뒤 합산할 수 있게 해 준다. 다음으로 적분의 크기를 곡선의 길이로 가늠하는 부등식을 세우는데, 이를 위해 곡선의 길이를 정의한다.

::: 정의 5
Piecewise $C^1$ curve $\gamma : [a, b] \rightarrow \mathbb{C}$의 *길이<sub>length</sub>*를

$$\mathrm{length}(\gamma) = \int_a^b \lvert \gamma'(t)\rvert\dd{t}$$

로 정의한다.
:::

피적분함수 $\lvert\gamma'(t)\rvert = \sqrt{x'(t)^2 + y'(t)^2}$은 곡선의 순간 속력이므로, 그 적분은 곡선을 따라 이동한 총 거리, 곧 arc length이다. 가령 단위원 $\gamma(t) = e^{it}$ ($t \in [0, 2\pi]$) 은 $\lvert\gamma'(t)\rvert = \lvert i e^{it}\rvert = 1$이라 $\mathrm{length}(\gamma) = \int_0^{2\pi} 1\dd{t} = 2\pi$로, 반지름 $1$인 원의 둘레와 일치한다. 이 길이를 써서 경로적분의 크기를 위로 어림한다.

::: 명제 6 (ML 부등식)
$\gamma : [a, b] \rightarrow \mathbb{C}$가 piecewise $C^1$ 곡선이고 $f$가 $\gamma$의 자취를 포함하는 열린집합에서 연속이라 하자. 그러면

$$\left\lvert \int_\gamma f(z)\dd{z} \right\rvert \leq \Bigl(\sup_{z \in \gamma([a,b])} \lvert f(z)\rvert\Bigr)\mathrm{length}(\gamma)$$

이다. 특히 $\gamma$의 자취 위에서 $\lvert f\rvert \leq M$이고 $L = \mathrm{length}(\gamma)$이면 $\bigl\lvert\int_\gamma f\dd{z}\bigr\rvert \leq ML$이다.
:::

::: 증명
먼저 $[a, b]$를 유한 개의 구간으로 나누면 각각에서 연속인 유계함수 $g : [a, b] \rightarrow \mathbb{C}$에 대하여 $\bigl\lvert\int_a^b g\dd{t}\bigr\rvert \leq \int_a^b \lvert g\rvert\dd{t}$임에 유의한다. 적분값 $I = \int_a^b g\dd{t}$가 $0$이면 자명하고, $I \neq 0$이면 $I = \lvert I\rvert e^{i\theta}$로 적어 $e^{-i\theta}$를 곱하면

$$\lvert I\rvert = e^{-i\theta} I = \int_a^b e^{-i\theta} g(t)\dd{t} = \Real \int_a^b e^{-i\theta} g(t)\dd{t} = \int_a^b \Real\bigl(e^{-i\theta} g(t)\bigr)\dd{t}$$

이다 ($\lvert I\rvert$이 실수이므로 가운데 적분은 자기 실수부와 같다). 피적분함수에 $\Real w \leq \lvert w\rvert$를 적용하면 $\Real(e^{-i\theta}g(t)) \leq \lvert e^{-i\theta}g(t)\rvert = \lvert g(t)\rvert$이므로 $\lvert I\rvert \leq \int_a^b \lvert g(t)\rvert\dd{t}$이다.

이를 $g(t) = f(\gamma(t))\gamma'(t)$에 적용하면

$$\left\lvert \int_\gamma f\dd{z} \right\rvert = \left\lvert \int_a^b f(\gamma(t))\gamma'(t)\dd{t} \right\rvert \leq \int_a^b \lvert f(\gamma(t))\rvert\lvert\gamma'(t)\rvert\dd{t}$$

이다. 자취 위에서 $\lvert f(\gamma(t))\rvert \leq \sup_{z}\lvert f(z)\rvert =: M$이므로 우변은 $M\int_a^b \lvert\gamma'(t)\rvert\dd{t} = M \cdot \mathrm{length}(\gamma)$ 이하이다.
:::

ML 부등식은 적분의 정확한 값을 모르더라도 그 크기에 상한을 주므로, 곡선을 변형시키며 적분이 $0$으로 가는지를 가늠하는 데 두루 쓰인다. 이름의 $M$은 피적분함수의 최댓값(maximum), $L$은 곡선의 길이(length)를 가리킨다. 가령 반지름 $R$인 원호 위에서 $\lvert f\rvert \leq M_R$이고 $M_R \cdot R \rightarrow 0$이면 그 호를 따른 적분이 $0$으로 감을 즉시 알 수 있는데, 이런 어림이 closed curve 적분의 평가에서 결정적 역할을 한다.

## 원시함수와 미적분의 기본정리

실변수에서 미적분의 기본정리는 적분을 원시함수의 양 끝값 차로 환원한다. 같은 정리가 복소경로적분에도 성립하며, 그 귀결로 원시함수를 갖는 함수의 적분은 경로와 무관하게 끝점만으로 결정된다. 이것이 복소적분 이론의 첫 번째 큰 단순화이다.

::: 정의 7
열린집합 $\Omega \subseteq \mathbb{C}$ 위의 함수 $f$에 대하여, $\Omega$에서 holomorphic이고 $F'(z) = f(z)$ ($z \in \Omega$) 를 만족하는 함수 $F$를 $f$의 *원시함수<sub>primitive</sub>* 혹은 *antiderivative<sub>역도함수</sub>*라 한다.
:::

원시함수는 실변수의 부정적분에 해당하는 복소판이며, holomorphic function $F$의 도함수 $F'$이 다시 $f$가 되는 관계로 정의된다. 가령 $n \geq 0$인 정수에 대해 $z^n$은 평면 전체에서 원시함수 $z^{n+1}/(n+1)$을 가지고, $e^z$는 자기 자신을 원시함수로 가진다 ([§복소정칙함수, ⁋정의 10](/ko/math/complex_analysis/holomorphic_functions#def10){: data-lid="v6ebi" }에서 $(e^z)' = e^z$). 원시함수가 존재할 때, 경로적분은 다음과 같이 끝값의 차로 환원된다.

::: 정리 8 (경로적분에 대한 미적분의 기본정리)
$\Omega \subseteq \mathbb{C}$가 열려 있고 $f$가 $\Omega$에서 연속이며 $F$가 $\Omega$ 위의 $f$의 원시함수라 하자. 그러면 시점 $\gamma(a)$, 종점 $\gamma(b)$를 갖고 자취가 $\Omega$에 들어 있는 임의의 piecewise $C^1$ curve $\gamma : [a, b] \rightarrow \mathbb{C}$에 대하여

$$\int_\gamma f(z)\dd{z} = F(\gamma(b)) - F(\gamma(a))$$

이다.
:::

::: 증명
먼저 $\gamma$이 한 구간 $[a, b]$ 전체에서 $C^1$인 경우를 본다. 합성함수 $t \mapsto F(\gamma(t))$를 생각하면, $F$가 holomorphic이므로 [§복소정칙함수, ⁋명제 3](/ko/math/complex_analysis/holomorphic_functions#prop3){: data-lid="6kxae" }의 합성 규칙 증명에 쓰인 보조함수 논증이 실수 증분 $h \rightarrow 0$에 대해서도 그대로 통하여

$$\frac{d}{\dd{t}}F(\gamma(t)) = F'(\gamma(t))\gamma'(t) = f(\gamma(t))\gamma'(t)$$

이다. 따라서 [정의 2](#def2){: data-lid="kep05" }의 피적분함수가 정확히 $H(t) = F(\gamma(t))$의 도함수 $H'(t)$이고, [\[해석학\] §미적분의 기본정리, ⁋정리 5](/ko/math/analysis/fundamental_theorem_of_calculus#thm5){: data-lid="2oii4" }를 실수부와 허수부에 각각 적용하면

$$\int_\gamma f\dd{z} = \int_a^b H'(t)\dd{t} = H(b) - H(a) = F(\gamma(b)) - F(\gamma(a))$$

이다. 일반적인 piecewise $C^1$ 곡선의 경우, 분할 $a = t_0 < \cdots < t_n = b$의 각 부분구간 $[t_{k-1}, t_k]$에서 $\gamma$이 $C^1$이므로 위 결과를 적용하면

$$\int_\gamma f\dd{z} = \sum_{k=1}^n \bigl( F(\gamma(t_k)) - F(\gamma(t_{k-1})) \bigr) = F(\gamma(t_n)) - F(\gamma(t_0)) = F(\gamma(b)) - F(\gamma(a))$$

로, 중간항이 망원합으로 소거되어 같은 결론을 얻는다.
:::

[정리 8](#thm8){: data-lid="nuf7d" }의 우변은 곡선의 시점과 종점에만 의존하고 그 사이를 어떤 경로로 잇는지에는 전혀 무관하다. 이로부터 원시함수의 존재가 곧 경로 독립성과 closed path integral의 소멸로 번역됨이 따라 나온다.

::: 따름정리 9
$\Omega \subseteq \mathbb{C}$가 열려 있고 연속함수 $f$가 $\Omega$에서 원시함수 $F$를 가진다고 하자. 그러면 다음이 성립한다.

1. (경로 독립) 자취가 $\Omega$에 들어 있고 시점·종점이 같은 두 piecewise $C^1$ curve $\gamma_1, \gamma_2$에 대하여 $\int_{\gamma_1} f\dd{z} = \int_{\gamma_2} f\dd{z}$이다.
2. (closed path) 자취가 $\Omega$에 들어 있는 임의의 closed piecewise $C^1$ curve $\gamma$에 대하여 $\oint_\gamma f\dd{z} = 0$이다.
:::

::: 증명
(1) $\gamma_1, \gamma_2$이 공통 시점 $p$와 공통 종점 $q$를 가진다고 하자. [정리 8](#thm8){: data-lid="vx3yl" }을 각각에 적용하면 $\int_{\gamma_1} f\dd{z} = F(q) - F(p) = \int_{\gamma_2} f\dd{z}$이다.

(2) $\gamma$이 닫혀 있으면 시점과 종점이 같은 점 $p = \gamma(a) = \gamma(b)$이므로, [정리 8](#thm8){: data-lid="oof1o" }에 의해 $\oint_\gamma f\dd{z} = F(p) - F(p) = 0$이다.
:::

[따름정리 9](#cor9){: data-lid="kxx1p" }는 원시함수의 존재가 적분을 얼마나 단순하게 만드는지를 보여 준다. 원시함수가 있으면 적분은 사실상 끝값의 뺄셈이고, closed 곡선을 따라 한 바퀴 돌면 출발점으로 돌아와 차가 $0$이 된다. 거꾸로 보면, 어떤 closed 곡선에서 적분이 $0$이 아니라는 사실은 그 함수가 해당 영역에서 원시함수를 가질 수 없다는 강한 증거가 된다. 바로 이 현상이 다음 절의 핵심 계산에서 드러난다.

## 핵심 계산: ∮dz/z

지금까지의 도구를 $f(z) = z^n$ 꼴의 멱함수에 적용하여, 원점을 둘러싼 원 위에서의 적분을 모든 정수 $n$에 대해 계산한다. 그 결과는 $n = -1$이라는 단 하나의 지수에서만 적분이 $0$이 아닌 값을 주는 극적인 형태를 띤다.

::: 명제 10
$r > 0$이고 $\gamma_r(t) = r e^{it}$ ($t \in [0, 2\pi]$) 이 반시계방향으로 한 바퀴 도는 원이라 하자. 그러면 임의의 정수 $n$에 대하여

$$\oint_{\gamma_r} z^n\dd{z} = \begin{cases} 2\pi i, & n = -1, \\ 0, & n \neq -1 \end{cases}$$

이다.
:::

::: 증명
$\gamma_r(t) = r e^{it}$이면 $\gamma_r'(t) = i r e^{it}$이고 자취 위에서 $z^n = r^n e^{int}$이므로

$$\oint_{\gamma_r} z^n\dd{z} = \int_0^{2\pi} r^n e^{int}(i r e^{it})\dd{t} = i r^{n+1}\int_0^{2\pi} e^{i(n+1)t}\dd{t}$$

이다. $n = -1$이면 지수가 $0$이 되어 피적분함수가 $1$이므로

$$\oint_{\gamma_r} z^{-1}\dd{z} = i r^0 \int_0^{2\pi} 1\dd{t} = i \cdot 2\pi = 2\pi i$$

이다 (반지름 $r$에 무관함에 유의한다). $n \neq -1$이면 $m = n + 1$이 $0$이 아닌 정수이고

$$\int_0^{2\pi} e^{imt}\dd{t} = \left[ \frac{e^{imt}}{im} \right]_0^{2\pi} = \frac{e^{2\pi i m} - 1}{im} = 0$$

인데, $m$이 정수이므로 $e^{2\pi i m} = 1$ ([§복소수와 복소평면, ⁋정의 5](/ko/math/complex_analysis/complex_numbers#def5){: data-lid="lqu4z" }의 Euler 형식에서 $e^{2\pi i m} = \cos(2\pi m) + i\sin(2\pi m) = 1$) 이기 때문이다. 따라서 $n \neq -1$이면 적분이 $0$이다.
:::

[명제 10](#prop10){: data-lid="03q8c" }의 두 경우를 [따름정리 9](#cor9){: data-lid="ogj7d" }에 비추어 해석하면, 이 글 전체의 결론이 또렷해진다. $n \neq -1$인 멱함수 $z^n$은 적분이 $0$인데, 이는 우연이 아니라 $z^n$이 원시함수 $z^{n+1}/(n+1)$을 가지기 때문이다. $n \geq 0$이면 이 원시함수가 평면 전체에서 holomorphic이고, $n \leq -2$이면 원점을 뺀 영역 $\mathbb{C}\setminus\{0\}$에서 holomorphic이어서, 어느 경우든 원 $\gamma_r$의 자취를 품는 영역에서 원시함수가 존재하므로 [따름정리 9](#cor9){: data-lid="156kq" }에 의해 적분이 $0$이다. 유독 $n = -1$, 곧 $f(z) = 1/z$만이 예외인데, 적분값 $2\pi i \neq 0$은 [따름정리 9](#cor9){: data-lid="aw8va" }에 의해 $1/z$이 원 $\gamma_r$의 자취를 포함하는 어떤 영역에서도 원시함수를 가질 수 없음을 뜻한다.

::: 참고 11
$1/z$이 원시함수를 가지지 못하는 까닭은 그 자연스러운 원시함수인 complex logarithm $\log z$가 원점을 둘러싼 영역에서 단일한 값으로 정의되지 않기 때문이다. 곡선을 따라 한 바퀴 돌면 편각 $\arg z$가 ([§복소수와 복소평면, ⁋정의 5](/ko/math/complex_analysis/complex_numbers#def5){: data-lid="07w86" }) $2\pi$만큼 증가하여 $\log z$가 $2\pi i$만큼 점프하는데, [명제 10](#prop10){: data-lid="am1mz" }의 $2\pi i$가 바로 이 점프의 크기이다. 이는 $1/z$이 국소적으로는(원점을 둘러싸지 않는 작은 영역에서는) 원시함수를 갖지만 전역적으로는 갖지 못한다는 뜻으로, 영역의 위상이 적분에 개입하는 첫 신호이다.
:::

[명제 10](#prop10){: data-lid="sgey6" }은 작아 보이지만, 피적분함수가 holomorphic이 아닌 점, 곧 singular point를 closed curve 적분이 어떻게 감지하는가를 보여 주는 원형이다. 적분값 $2\pi i$는 반지름 $r$에 무관하게 항상 같으며, 이는 원을 연속적으로 부풀리거나 수축시켜도 그 안에 갇힌 원점이라는 singular point가 그대로 남아 있는 한 적분이 변하지 않음을 시사한다. 이 invariance는 같은 두 끝점을 잇되 singular point를 사이에 두고 양쪽으로 갈라지는 두 경로의 적분이 서로 다를 수 있다는 사실, 곧 경로 독립성이 영역의 위상에 의존한다는 사실과 동전의 양면이다.

---

**참고문헌**

**[Ahl]** L.V. Ahlfors, *Complex analysis*, 3rd ed., McGraw–Hill, 1979.  
**[Con]** J.B. Conway, *Functions of one complex variable I*, 2nd ed., Graduate Texts in Mathematics 11, Springer, 1978.  
**[SS]** E.M. Stein, R. Shakarchi, *Complex analysis*, Princeton Lectures in Analysis II, Princeton University Press, 2003.
