---
title: "Morse 이론과 stationary phase 근사"
description: "모스 함수의 임계점과 헤시안을 정의하고, 진동적분의 점근행동을 분석하는 데 핵심적인 모스 보조정리, 정상위상 공식, 렙셰츠 팀블의 구성을 정리한다."
excerpt: "모스 함수의 임계점과 모스 보조정리, 진동적분의 점근전개"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/morse_stationary_phase
sidebar:
    nav: "symplectic_geometry-ko"

date: 2023-05-15
weight: 7

published: false

---

해석학과 기하학의 여러 응용에서 다음 형태의 oscillating integral

$$\mathcal{I}(z) = \int_\gamma e^{W(x)/z}\,\omega$$

의 $z\rightarrow 0$ 점근행동이 자주 등장하며, 그 점근치가 phase function $W$의 critical point에서의 국소 데이터로 환원된다는 사실은 양자역학의 semiclassical limit, partial differential equation의 WKB 해석, singularity theory 등 다양한 맥락에서 핵심적이다. 이러한 환원은 두 개의 기초 위에 서 있다. 첫째는 critical point 근방에서 phase를 표준형으로 환원하는 *Morse lemma*이며, 둘째는 Gaussian integral의 다변수 일반화로 얻어지는 *stationary phase formula*이다. 또한 적분 경로의 선택을 통제하는 *Lefschetz thimble*의 구성도 본질적으로 Morse 이론의 gradient flow에 의해 주어진다. 본 글에서는 이 세 도구를 차례로 정리한다.

## Morse function과 임계점

우선 critical point와 그 non-degeneracy 개념을 정확히 하자.

::: 정의 1
Smooth manifold ([\[미분다양체\] §미분다양체, ⁋정의 1](/ko/math/manifolds/smooth_manifolds#def1){: data-lid="k8377" }) $M$과 smooth function $f:M\rightarrow\mathbb{R}$이 주어졌다 하자. 점 $p\in M$이 $f$의 *critical point<sub>임계점</sub>*라는 것은 differential ([\[미분다양체\] §미분사상, ⁋정의 7](/ko/math/manifolds/differentials#def7){: data-lid="8vfl2" }) $\dd{f_p}:T_pM\rightarrow\mathbb{R}$이 zero map인 것을 뜻한다. 여기서 $T_pM$은 $p$에서의 tangent space이다 ([\[미분다양체\] §접공간, ⁋정의 3](/ko/math/manifolds/tangent_space#def3){: data-lid="mczqe" }).
:::

좌표 $(x_1,\ldots,x_n)$을 점 $p$ 근방에 잡으면 위 조건은 $\partial f/\partial x_i(p)=0$이 모든 $i$에 대해 성립한다는 것과 동치이다. Critical point에서는 일차 정보가 사라지므로, 함수의 국소적 형상은 이차 정보, 즉 Hessian이 결정한다.

::: 정의 2
$f:M\rightarrow\mathbb{R}$의 critical point $p$에서의 *Hessian<sub>헤시안</sub>* $\operatorname{Hess}_p(f)$는 다음의 식

$$\operatorname{Hess}_p(f)(X,Y) = X_p(\tilde{Y} f)$$

으로 정의되는 대칭 bilinear form $T_pM\times T_pM\rightarrow\mathbb{R}$이다. 여기서 $\tilde{Y}$는 $Y$의 임의의 smooth extension이고, $p$가 critical point라는 사실에 의해 위 표현은 extension의 선택과 무관하다.
:::

좌표 $(x_1,\ldots,x_n)$에서는

$$\operatorname{Hess}_p(f) = \left[\frac{\partial^2 f}{\partial x_i\partial x_j}(p)\right]_{i,j}$$

으로 주어지는 대칭행렬이다. Critical point가 $\dd{f_p}=0$이라는 1차 조건만으로 결정되는 데에 반해, Hessian은 그 critical point가 어떤 종류인가, 즉 극소·극대·안장점인가를 구분하는 이차 정보를 담는다.

::: 정의 3
Critical point $p$가 *non-degenerate<sub>비퇴화</sub>*라는 것은 $\operatorname{Hess}_p(f)$가 비퇴화 대칭 bilinear form인 것, 즉 좌표를 잡았을 때 이 Hessian matrix가 가역인 것을 뜻한다. 모든 critical point가 non-degenerate인 smooth function $f:M\rightarrow\mathbb{R}$을 *Morse function<sub>모스 함수</sub>*이라 부른다.
:::

Non-degenerate critical point $p$에서 $\operatorname{Hess}_p(f)$의 signature는 좌표 변환에 대한 불변량이다. Positive eigenvalue의 개수와 음의 eigenvalue의 개수가 좌표 선택에 의존하지 않으므로 다음 정의가 의미를 가진다.

::: 정의 4
Non-degenerate critical point $p$의 *Morse index<sub>모스 지수</sub>* $\lambda_p$는 $\operatorname{Hess}_p(f)$의 음의 eigenvalue의 개수이다. 또 $\operatorname{Hess}_p(f)$의 *signature<sub>부호수</sub>* $\sigma_p$는 positive eigenvalue의 개수에서 음의 eigenvalue의 개수를 뺀 값이다. 즉 $n=\dim M$일 때

$$\sigma_p = n - 2\lambda_p$$

이다.
:::

::: 참고 5
문헌에 따라 signature를 $\det\operatorname{Hess}_p(f)$의 부호와 혼동하는 경우가 있으나, 우리는 signature를 위와 같이 *eigenvalue 부호의 부호화*로 정의한다. Stationary phase formula의 위상 인자 $e^{i\pi\sigma_p/4}$에서 사용되는 것은 이 정의이다.
:::

## Morse lemma

Non-degenerate critical point는 Hessian의 signature 외에는 어떠한 추가적인 좌표 불변량을 갖지 않는다. 다음 정리가 이 사실을 엄밀히 진술한다.

::: 정리 6 (Morse lemma)
$f:M\rightarrow\mathbb{R}$의 non-degenerate critical point $p$에 대하여, 적당한 좌표 차트 $(U,\varphi=(y_1,\ldots,y_n))$이 존재하여 $\varphi(p)=0$이고

$$f\circ\varphi^{-1}(y) = f(p) - y_1^2 - \cdots - y_{\lambda_p}^2 + y_{\lambda_p+1}^2 + \cdots + y_n^2$$

가 $\varphi(U)$ 위에서 성립한다.
:::

::: 증명
논의를 $M=\mathbb{R}^n$의 원점 근방으로 옮겨도 무방하다. $f(0)=0$, $\dd{f_0}=0$이라 가정하자. 우선 다음의 보조 항등식이 필요하다. 임의의 smooth function $g:U\rightarrow\mathbb{R}$이 $g(0)=0$을 만족하면

$$g(x) = \int_0^1 \frac{d}{\dd{t}}g(tx)\dd{t} = \sum_{i=1}^n x_i\int_0^1 \frac{\partial g}{\partial x_i}(tx)\dd{t} = \sum_{i=1}^n x_i\,g_i(x)$$

로 쓸 수 있다. 여기서 $g_i(x)=\int_0^1 (\partial g/\partial x_i)(tx)\dd{t}$는 smooth이고 $g_i(0)=(\partial g/\partial x_i)(0)$이다.

이 보조항등식을 $f$ 자신에 한 번 적용하면 $f(x)=\sum_i x_i f_i(x)$를 얻으며, $\dd{f_0}=0$이므로 $f_i(0)=0$이다. 따라서 각 $f_i$에 다시 같은 항등식을 적용하면

$$f_i(x) = \sum_{j=1}^n x_j h_{ij}(x)$$

이 되고, 이를 합치면

$$f(x) = \sum_{i,j} x_i x_j h_{ij}(x)$$

이다. $h_{ij}$를 $(h_{ij}+h_{ji})/2$로 대체해도 합은 변하지 않으므로 $h_{ij}$가 대칭이라 가정해도 좋다. 한편 양변을 두 번 미분하여 원점에서 평가하면 $h_{ij}(0)=(\partial^2 f/\partial x_i\partial x_j)(0)/2$이므로, $H(x)=[h_{ij}(x)]$는 원점에서 nondegenerate하고 대칭인 행렬 값 smooth function이다.

이제 비퇴화 대칭행렬은 *국소적으로* 표준형으로 정렬할 수 있다는 사실을 사용한다. 구체적으로, 원점 근방의 대칭행렬 $H(x)$에 대하여 smooth하게 정해지는 가역행렬 $Q(x)$가 존재하여

$$Q(x)^\top H(x) Q(x) = \operatorname{diag}(-1,\ldots,-1,+1,\ldots,+1)$$

으로 만들 수 있다. 이는 다음과 같이 귀납적으로 구성한다. 우선 $h_{11}(0)\neq 0$이라 가정해도 좋다. 실제로 어떤 대각성분 $h_{ii}(0)$이 영이 아니라면 좌표를 재배열하면 되고, 대각성분이 모두 영이라면 $H(0)$이 nondegenerate하다는 사실로부터 영이 아닌 비대각성분이 존재하므로 좌표 재배열로 $h_{12}(0)\neq 0$이라 두고 선형변환 $x_1=u+v$, $x_2=u-v$를 취하면 새 좌표에서의 $(1,1)$ 성분이 $h_{11}(0)+2h_{12}(0)+h_{22}(0)=2h_{12}(0)\neq 0$이 된다. 새 변수

$$y_1(x) = \sqrt{\lvert h_{11}(x)\rvert}\left(x_1 + \sum_{j\ge 2}\frac{h_{1j}(x)}{h_{11}(x)}x_j\right)$$

를 도입하면 $y_1$은 원점 근방에서 smooth이고 (제곱근 안의 양은 $h_{11}(0)$의 부호와 같은 부호로 원점 근방에서 영이 되지 않는다), 직접 계산에 의해

$$f(x) = \pm y_1(x)^2 + \sum_{i,j\ge 2} x_i x_j h_{ij}'(x)$$

가 성립한다. 여기서 부호 $\pm$은 $h_{11}(0)$의 부호와 일치하며, $h_{ij}'$는 새로운 대칭 행렬 값 함수로서 원점에서 여전히 nondegenerate하다. 변수 $(y_1,x_2,\ldots,x_n)$이 원점 근방에서 좌표를 이룬다는 것은 Jacobian 계산으로 확인된다. 이제 $(x_2,\ldots,x_n)$에 대한 귀납을 적용하여 모든 변수를 순차적으로 표준화하면

$$f = \sum_{i=1}^n \epsilon_i y_i^2,\qquad \epsilon_i\in\{-1,+1\}$$

을 얻는다. 끝으로 좌표를 재배열하여 음수 부호를 앞쪽 $\lambda_p$개에 모으면 원하는 표준형이 성립한다. 음수 부호의 개수가 Hessian의 음의 eigenvalue 개수와 같다는 것은 이 표준형이 자체로 Hessian을 $\operatorname{diag}(-2,\ldots,-2,+2,\ldots,+2)$로 만들어 준다는 사실로부터 확인된다.
:::

증명에서 두드러지는 핵심은 *Hadamard lemma* 형식의 항등식 $g(x)=\sum_i x_i g_i(x)$를 두 번 적용하여 $f$를 좌표의 이차형식의 *변형*으로 표현하는 것, 그리고 비퇴화 대칭행렬의 대각화를 smooth하게 수행하는 것이다. 즉, Morse lemma는 Hessian이라는 *대수적 데이터*가 함수의 *기하학적 표준형*을 완전히 결정함을 의미한다.

다음 따름정리도 즉시 얻어진다.

::: 따름정리 7
$f$의 non-degenerate critical point는 고립되어 있다. 특히 compact manifold $M$ 위의 Morse function은 유한 개의 critical point를 갖는다.
:::

::: 증명
[정리 6](#thm6){: data-lid="a96a3" }의 표준형 $f(y)=f(p)-y_1^2-\cdots-y_{\lambda_p}^2+y_{\lambda_p+1}^2+\cdots+y_n^2$에서 $\dd{f}(y)=(-2y_1,\ldots,-2y_{\lambda_p},2y_{\lambda_p+1},\ldots,2y_n)$이므로, $y=0$ 외에는 critical point가 존재하지 않는다. 즉 $p$의 적당한 근방에는 $p$ 외의 critical point가 없으므로 $p$는 isolated critical point이다. $M$이 compact이면 critical point 집합이 closed이며 isolated point들로 구성되므로 유한집합이다.
:::

두 가지 표준적인 예시를 살펴본다.

::: 예시 8
평면 $\mathbb{R}^2$ 위의 함수 $f(x,y)=x^2-y^2$을 생각하자. $\dd{f}=(2x,-2y)$이므로 유일한 critical point는 원점이며, 그 Hessian은 $\operatorname{diag}(2,-2)$이므로 nondegenerate하고 Morse index는 $1$, signature는 $0$이다. 즉 원점은 *안장점<sub>saddle point</sub>*이며, 이미 $f$ 자체가 [정리 6](#thm6){: data-lid="gdk0e" }의 표준형으로 주어진 형태이다.
:::

::: 예시 9
$\mathbb{R}^3$에 표준적으로 들어가 있는 토러스 $T^2$ 위의 *height function* $h:T^2\rightarrow\mathbb{R}$, $h(x,y,z)=z$를 생각하자. 토러스를 도넛 모양으로 세워두면 $h$는 정확히 네 개의 critical point를 가진다: 최고점($\lambda=2$), 안쪽 위 안장점($\lambda=1$), 안쪽 아래 안장점($\lambda=1$), 최저점($\lambda=0$). Hessian 계산으로 이들이 모두 nondegenerate함을 확인할 수 있으므로 $h$는 Morse function이며, Morse 부등식으로부터 얻어지는 Euler characteristic의 등식

$$\sum_p (-1)^{\lambda_p} = \chi(T^2) = 0$$

이 $1 - 2 + 1 = 0$으로 성립함을 즉시 확인할 수 있다.

{% diagram Math/Symplectic_Geometry/Morse_Theory_and_Stationary_Phase-1.svg width="22.33em" alt="세워 둔 토러스의 height function h의 네 critical point(최고점 λ=2, 안쪽 위·아래 안장점 λ=1, 최저점 λ=0)와 각 점 근방의 등고선 모양" %}
:::

[예시 9](#ex9){: data-lid="qqqnp" }는 Morse 이론이 단순한 국소 표준화를 넘어 manifold의 *전역적인* 위상 정보 (Euler characteristic, Betti number 등)를 critical point 데이터로부터 복원하는 도구임을 시사하지만, 본 글의 목적상 우리는 국소적 측면만 사용한다.

## Stationary phase 근사

Morse lemma의 첫 번째 응용은 oscillating integral의 점근전개이다. Smooth amplitude $a\in C_c^\infty(M)$과 smooth phase $\phi:M\rightarrow\mathbb{R}$이 주어졌을 때, 우리는 다음의 *oscillating integral*

$$I(\hbar) = \int_M e^{i\phi(x)/\hbar}\,a(x)\dd{x}$$

의 $\hbar\rightarrow 0^+$ 점근 행동을 구하고자 한다. 여기서 $\dd{x}$는 manifold 위의 고정된 (예컨대 Riemannian) volume form이며, support condition은 $a$의 compact support로 보장된다. 직관적으로 $\hbar\rightarrow 0$인 극한에서 phase $\phi/\hbar$가 빠르게 진동하므로 적분의 기여는 phase의 미분이 $0$이 되는 점, 즉 $\phi$의 critical point 근방에서만 살아남는다.

{% interactive Math/Symplectic_Geometry/Morse_Theory_and_Stationary_Phase-2 width="24em" alt="φ(x)=x^3/3−x, a(x)=e^{−x^2}일 때 피적분함수 cos(φ/ħ)a의 그래프: ħ를 줄이면 critical point x=±1 밖에서 빠르게 진동해 상쇄되고, 적분값이 두 critical point의 stationary phase 기여의 합에 다가간다" %}

이를 정량화하는 것이 다음 정리이다.

::: 정리 10 (stationary phase formula)
$\phi:M\rightarrow\mathbb{R}$이 $\operatorname{supp}(a)$ 위에서 유한 개의 non-degenerate critical point만을 가진다고 하자. $n=\dim M$이라 할 때, $\hbar\rightarrow 0^+$에서 다음의 점근전개가 성립한다.

$$I(\hbar) = (2\pi\hbar)^{n/2}\sum_{p\in\operatorname{Crit}(\phi)\cap\operatorname{supp}(a)} \frac{e^{i\phi(p)/\hbar}\,e^{i\pi\sigma_p/4}}{\sqrt{\lvert\det\operatorname{Hess}_p(\phi)\rvert}}\,a(p) + O(\hbar^{n/2+1})$$

여기서 $\sigma_p$는 [정의 4](#def4){: data-lid="l78tr" }의 Hessian signature이고, $\det\operatorname{Hess}_p(\phi)$는 volume form $\dd{x}$의 값이 $1$인 $T_pM$의 basis에서 계산한 것이다.
:::

::: 증명
증명은 다음 세 단계로 나누어진다.

**1단계 (localization).** 우선 critical point 바깥에서는 적분이 임의의 다항 차수보다 빠르게 감소함을 본다. $x_0\in\operatorname{supp}(a)$가 critical point가 아니라 하자. 그럼 $\dd{\phi}(x_0)\neq 0$이므로 $x_0$ 근방에서 vector field $X$를 $X\phi=1$이 되도록 잡을 수 있다. 그럼

$$X\bigl(e^{i\phi/\hbar}\bigr) = \frac{i}{\hbar}(X\phi)e^{i\phi/\hbar} = \frac{i}{\hbar}e^{i\phi/\hbar}$$

이므로 $e^{i\phi/\hbar} = (\hbar/i)\,X(e^{i\phi/\hbar})$로 쓸 수 있다. 이를 적분에 대입하고 divergence theorem (즉 $X$의 transpose에 대한 부분적분)을 $N$번 적용하면 $I(\hbar)$ 중 critical point의 밖에 해당하는 기여가 $O(\hbar^N)$임을 알 수 있다. 따라서 [\[미분다양체\] §미분다양체](/ko/math/manifolds/smooth_manifolds){: data-lid="5aiid" }의 smooth partition of unity를 이용하여 $a$의 support를 critical point들의 작은 근방으로 잘라내도 점근전개의 오차는 임의의 차수로 통제된다. 이제 $\operatorname{supp}(a)$가 단 하나의 critical point $p$의 작은 근방에 들어 있는 경우만 다루면 충분하다.

**2단계 (Morse lemma에 의한 표준화).** [정리 6](#thm6){: data-lid="puk9j" }을 $\phi$에 적용하면 $p$ 근방에서 좌표 $y=(y_1,\ldots,y_n)$이 존재하여

$$\phi(y) = \phi(p) - y_1^2 - \cdots - y_{\lambda_p}^2 + y_{\lambda_p+1}^2 + \cdots + y_n^2 = \phi(p) + \frac{1}{2} Q(y)$$

이라 할 수 있다. 여기서 $Q(y)=\sum_i 2\epsilon_i y_i^2$이며 $\epsilon_i\in\{-1,+1\}$이다. 이 좌표에서 volume form을 $\dd{x}=J(y)\dd{y_1}\wedge\cdots\wedge\dd{y_n}$으로 쓰자. 필요하다면 $y_1$의 부호를 바꾸어 $J>0$이라 할 수 있다. $\tilde{a}(y)=a(y)J(y)$로 두면

$$I(\hbar) = e^{i\phi(p)/\hbar}\int_{\mathbb{R}^n} e^{iQ(y)/(2\hbar)}\,\tilde{a}(y)\dd{y}$$

로 환원된다 (extension은 0으로). 이제 문제는 *Gaussian 형태의 oscillating integral*

$$K(\hbar) = \int_{\mathbb{R}^n} e^{i\sum_i \epsilon_i y_i^2/\hbar}\,\tilde{a}(y)\dd{y}$$

의 $\hbar\rightarrow 0$ 점근을 계산하는 것이다.

**3단계 (oscillating Gaussian integral).** $q(y)=\sum_i\epsilon_iy_i^2$라 하자. 모든 도함수가 임의의 $N$에 대하여 $O(\lvert y\rvert^{-N})$인 $\mathbb{R}^n$ 위의 smooth function을 *Schwartz function*이라 부른다. 우선 임의의 Schwartz function $b$에 대하여 상수 $C$가 존재하여, 모든 $0<\hbar\leq1$에 대해

$$\left\lvert\int_{\mathbb{R}^n}e^{iq(y)/\hbar}b(y)\dd{y}\right\rvert\leq C\hbar^{n/2}\tag{1}$$

임을 보이자. $y=\sqrt{\hbar}u$로 치환하면 좌변의 적분은 $\hbar^{n/2}\int e^{iq(u)}b(\sqrt{\hbar}u)\dd{u}$이다. $\lvert u\rvert\leq1$에서 $1$인 $\chi\in C_c^\infty(\mathbb{R}^n)$을 고정하면, $\chi(u)b(\sqrt{\hbar}u)$의 적분은 $\hbar$와 무관한 상수로 bounded이다. 나머지 $g(u)=(1-\chi(u))b(\sqrt{\hbar}u)$에 대해서는 $u\neq0$에서

$$L=\frac{1}{2i\lvert u\rvert^2}\sum_{j=1}^n\epsilon_ju_j\frac{\partial}{\partial u_j},\qquad L\bigl(e^{iq}\bigr)=e^{iq}$$

임을 이용하여 부분적분을 $n+1$번 반복한다. 그럼 $\int e^{iq}g\dd{u}=\int e^{iq}(L^\top)^{n+1}g\dd{u}$이고, 여기서 $L^\top g=-\sum_j\partial_{u_j}\bigl(\epsilon_ju_jg/(2i\lvert u\rvert^2)\bigr)$이다. $g$의 모든 도함수는 $0<\hbar\leq1$에 대해 uniform하게 bounded이고, $u_j/\lvert u\rvert^2$의 모든 도함수는 $\lvert u\rvert\geq1$에서 $O(\lvert u\rvert^{-1})$이므로, $L^\top$를 한 번 적용할 때마다 $g$의 도함수들에 대한 bound는 $\lvert u\rvert^{-1}$배가 된다. 따라서 $\lvert(L^\top)^{n+1}g\rvert$는 $\hbar$와 무관한 상수와 $\lvert u\rvert^{-n-1}$의 곱 이하이고, 이는 $\lvert u\rvert\geq1$에서 적분가능하므로 (1)을 얻는다.

이제 $r(y)=\tilde{a}(y)-\tilde{a}(0)e^{-\lvert y\rvert^2}$이라 하자. $r$은 Schwartz function이고 $r(0)=0$이므로, [정리 6](#thm6){: data-lid="ppdkk" }의 증명에서와 같이 smooth function $r_j$들에 대하여 $r=\sum_jy_jr_j$로 쓸 수 있다. $b_j=\chi r_j+(1-\chi)y_jr/\lvert y\rvert^2$로 두면 $b_j$는 Schwartz function이고 $r=\sum_jy_jb_j$이다. $y_je^{iq/\hbar}=\frac{\hbar\epsilon_j}{2i}\partial_{y_j}(e^{iq/\hbar})$이므로, 부분적분을 한 번 한 뒤 (1)을 $\partial_{y_j}b_j$에 적용하면

$$\int_{\mathbb{R}^n}e^{iq(y)/\hbar}r(y)\dd{y}=-\frac{\hbar}{2i}\sum_{j=1}^n\epsilon_j\int_{\mathbb{R}^n}e^{iq(y)/\hbar}\frac{\partial b_j}{\partial y_j}(y)\dd{y}=O(\hbar^{n/2+1})$$

이다. 따라서

$$K(\hbar) = \tilde{a}(0)\prod_{i=1}^n \int_{-\infty}^\infty e^{i\epsilon_i y_i^2/\hbar-y_i^2}\dd{y_i}+O(\hbar^{n/2+1})$$

이다. $\operatorname{Re}(c)>0$이면 $\int_{-\infty}^\infty e^{-cs^2}\dd{s}=\sqrt{\pi/c}$이다. 여기서 square root는 $c>0$에서 양수인 branch이고, 양변이 $c$의 holomorphic function이며 $c>0$에서 일치하므로 이 식이 성립한다. $\epsilon\in\{-1,+1\}$에 대하여 $c=1-i\epsilon/\hbar$를 대입하면 $1/c=i\epsilon\hbar(1+i\epsilon\hbar)^{-1}$이므로

$$\int_{-\infty}^\infty e^{i\epsilon s^2/\hbar-s^2}\dd{s} = \sqrt{\pi\hbar}e^{i\epsilon\pi/4}(1+i\epsilon\hbar)^{-1/2} = (\pi\hbar)^{1/2}e^{i\operatorname{sgn}(\epsilon)\pi/4}\bigl(1+O(\hbar)\bigr)$$

이다. 이 식의 leading term은 1차원 Fresnel 적분 $\int_{-\infty}^\infty e^{i\epsilon s^2/\hbar}\dd{s}$의 값과 같다. 이를 모든 $i$에 대해 곱하면

$$K(\hbar) = \tilde{a}(0)(\pi\hbar)^{n/2}e^{i\pi\sum_i\operatorname{sgn}(\epsilon_i)/4}+O(\hbar^{n/2+1}) = \tilde{a}(0)(\pi\hbar)^{n/2}e^{i\pi\sigma_p/4}+O(\hbar^{n/2+1})$$

이 된다. 여기서 마지막 등호는 $\sum_i\operatorname{sgn}(\epsilon_i)$이 정확히 $Q$, 즉 $\operatorname{Hess}_p(\phi)$의 signature $\sigma_p$라는 사실을 사용한다.

한편 Morse lemma의 좌표에서 Hessian은 $\operatorname{diag}(2\epsilon_i)$이고 $\dd{x}(\partial_{y_1},\ldots,\partial_{y_n})=J(0)$이므로, volume form의 값이 $1$인 basis로 옮기면 $\det\operatorname{Hess}_p(\phi) = J(0)^{-2}\cdot\det[\operatorname{diag}(2\epsilon_i)]$이다. 따라서 $\tilde{a}(0) = a(p)\lvert\det\operatorname{Hess}_p(\phi)\rvert^{-1/2}\cdot 2^{n/2}$가 성립한다. 이를 위 식과 결합하고 $(\pi\hbar)^{n/2}\cdot 2^{n/2}=(2\pi\hbar)^{n/2}$임을 사용하면

$$I(\hbar) = (2\pi\hbar)^{n/2}\,\frac{e^{i\phi(p)/\hbar}\,e^{i\pi\sigma_p/4}}{\sqrt{\lvert\det\operatorname{Hess}_p(\phi)\rvert}}\,a(p) + O(\hbar^{n/2+1})$$

을 얻는다. 1단계의 partition of unity에 의해 여러 critical point가 있는 일반적인 경우 위 leading term이 각 점에서 합산되어 원하는 공식이 성립한다.
:::

[정리 10](#thm10){: data-lid="tqxu9" }의 본질은 다음과 같이 요약된다. Oscillating integral의 $\hbar\rightarrow 0$ 점근은 *critical point의 국소 데이터*인 (1) critical value $\phi(p)$, (2) Hessian의 determinant modulus, (3) Hessian의 signature, 그리고 (4) amplitude의 critical point에서의 값으로 완전히 결정된다. Signature가 위상 인자 $e^{i\pi\sigma_p/4}$로 나타나는 것은 Fresnel 적분의 부호별 위상회전이 누적된 결과이며, 이는 Lagrangian subspace들의 loop에 정수를 대응시키는 *Maslov index*가 등장하는 가장 단순한 정황이기도 하다.

::: 참고 11
위 정리는 leading order만을 진술하였으나, 동일한 방법은 모든 차수의 점근전개를 제공한다. 즉

$$I(\hbar) \sim (2\pi\hbar)^{n/2}\sum_p e^{i\phi(p)/\hbar}\,e^{i\pi\sigma_p/4}\,\lvert\det\operatorname{Hess}_p(\phi)\rvert^{-1/2}\sum_{k\ge 0}\hbar^k\,c_k(p)$$

의 형태로 적힌다. 여기서 $c_0(p)=a(p)$이며, volume form이 $\dd{x_1}\wedge\cdots\wedge\dd{x_n}$이 되는 좌표를 잡으면 $c_k(p)$는 $p$에서의 $a$의 $2k$차 이하 derivative, $\phi$의 $2k+2$차 이하 derivative와 $\operatorname{Hess}_p(\phi)^{-1}$의 성분의 polynomial로 구체적으로 계산된다. Hörmander **[Hör]** Theorem 7.7.5 또는 그 미세화된 형태들이 이 전개의 표준 참고문헌이다.
:::

간단한 예시 두 개를 본다.

::: 예시 12
$M=\mathbb{R}$ 위에서 $\phi(x)=x^2/2$, $a\in C_c^\infty(\mathbb{R})$이라 하자. 유일한 critical point는 $0$이며 $\phi(0)=0$, $\operatorname{Hess}_0(\phi)=1$, $\sigma_0=+1$이다. [정리 10](#thm10){: data-lid="k1tga" }에 의해

$$\int_{\mathbb{R}} e^{ix^2/(2\hbar)}\,a(x)\dd{x} = \sqrt{2\pi\hbar}\,e^{i\pi/4}\,a(0) + O(\hbar^{3/2})$$

가 성립하며, 이는 1차원 Fresnel 적분의 표준 공식과 정확히 일치한다.
:::

::: 예시 13
$M=\mathbb{R}^2$ 위의 $\phi(x,y)=xy$를 생각하자. $\dd{\phi}=(y,x)$이므로 유일한 critical point는 원점이고, Hessian은

$$\operatorname{Hess}_0(\phi) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$

이며 eigenvalue가 $\pm 1$이므로 nondegenerate하고 $\sigma_0=0$, $\lvert\det\operatorname{Hess}_0(\phi)\rvert=1$이다. 따라서 [정리 10](#thm10){: data-lid="tpgoh" }에 의해

$$\int_{\mathbb{R}^2} e^{ixy/\hbar}\,a(x,y)\dd{x}\dd{y} = 2\pi\hbar\,a(0,0) + O(\hbar^2)$$

가 성립한다. 이 식은 Fourier 변환과 inverse Fourier 변환을 연결하는 *Fourier inversion* 정형과 동등하며, $a$의 Fourier 변환을 적당히 재배열하면 직접 검증할 수 있다.
:::

[예시 13](#ex13){: data-lid="8t7w0" }에서 보듯이 signature가 $0$인 경우 위상 인자가 자명하므로 stationary phase formula는 Fourier 해석에서 친숙한 형태로 환원된다. 일반적으로 signature가 0이 아닐 때 등장하는 위상 인자가 Morse 이론에서 *index*가 가지는 의미와 결합하여 Maslov class, half-density bundle 등 보다 정교한 구조로 발전한다.

## Lefschetz thimble

지금까지 우리는 phase function이 *실가*라고 가정하였다. 그러나 응용에서 마주치는 phase는 holomorphic function인 경우가 많고 (가령 singularity theory의 versal family 등), 이 경우 적분 contour 자체를 신중하게 선택해야 한다. 이 선택을 Morse 이론으로부터 자연스럽게 얻어내는 구성이 *Lefschetz thimble*이다.

$X$가 complex manifold이고 $W:X\rightarrow\mathbb{C}$가 holomorphic function이라 하자. 형식적으로 우리는 oscillating integral

$$\int_\Gamma e^{W(x)/\hbar}\,\omega$$

를 정의하고 싶지만, $\operatorname{Re}(W)$가 $X$ 위에서 bounded above가 아니므로 임의의 cycle $\Gamma$에 대해 적분이 수렴할 보장이 없다. 이를 해결하기 위해 적분 경로를 $\operatorname{Re}(W/\hbar)\rightarrow-\infty$인 영역으로 빨려들어가는 경로로 잡아야 한다. 이를 위해 다음 함수에 주목한다. $h:X\rightarrow\mathbb{R}$을

$$h(x) = -\operatorname{Re}(W(x)/\hbar)$$

라 하면, $h$는 smooth real-valued function이며, $W$의 holomorphic critical point $p$ (즉 $\dd{W}(p)=0$) 가 정확히 $h$의 critical point에 대응한다. 또한 $W$가 $p$에서 non-degenerate, 즉 complex Hessian이 가역이라는 조건은 $h$가 $p$에서 nondegenerate critical point를 가짐과 동치이다. 단 그 *Morse index*는 항상 $n$ (= 절반 차원)이며, 이는 아래 [명제 15](#prop15){: data-lid="hrkmo" }에서 정식으로 보인다.

$X$ 위에 Hermitian metric을 고정하고 $h$의 gradient flow를 생각하자. 이는 complex 구조 $J$가 각 tangent space에서 isometry인 Riemannian metric이며 ([\[복소기하학\] §Kähler manifold, ⁋정의 1](/ko/math/complex_geometry/kahler_manifolds#def1){: data-lid="qprzn" }), Riemannian metric이므로 [\[리만기하학\] §리만 계량](/ko/math/riemannian_geometry/Riemannian_metric){: data-lid="w04ks" }의 일반론에 따라 gradient vector field가 정의된다. $J$가 isometry라는 조건은 $h$의 gradient flow가 $\operatorname{Im}(W/\hbar)$를 보존하도록 한다. $W/\hbar=u+iv$로 쓰면 $W$가 holomorphic이므로 $\dd{v}=-\dd{u}\circ J$이고, 임의의 tangent vector $Y$에 대하여

$$\langle\nabla v,Y\rangle=-\dd{u}(JY)=-\langle\nabla u,JY\rangle=\langle J\nabla u,Y\rangle$$

이므로 $\nabla v=J\nabla u$이다. $J$가 isometry이고 $J^2=-\id$이므로 $\langle J\nabla u,\nabla u\rangle=0$이고, 따라서 $v$는 $\nabla h=-\nabla u$ 방향으로 일정하다.

::: 정의 14
$W$의 nondegenerate critical point $p$에 대하여, $h=-\operatorname{Re}(W/\hbar)$의 *Lefschetz thimble<sub>렙셰츠 팀블</sub>* $\Gamma_p$는 $h$의 negative gradient flow

$$\frac{\dd{x}}{\dd{t}} = -\nabla h(x)$$

의 $p$에서의 stable manifold, 즉 $t\rightarrow+\infty$일 때 $p$로 수렴하는 점들의 집합이다.
:::

{% diagram Math/Symplectic_Geometry/Morse_Theory_and_Stationary_Phase-3.svg width="15.25em" alt="W(z)=z^2/2의 Lefschetz thimble: h=−Re(W/ħ)의 등위선과 수렴 영역 Re(W/ħ)<0(음영), 그리고 −∇h의 흐름을 따라 critical point p로 들어가는 Γ_p" %}

이 thimble의 차원이 항상 $\dim_\mathbb{C} X$임은 holomorphic이라는 가정의 직접적 결과이며, 다음 명제로 정리한다.

::: 명제 15
Holomorphic function $W: U \rightarrow \mathbb{C}$ ($U \subseteq \mathbb{C}^n$ open)의 non-degenerate critical point $p$와 $\hbar \in \mathbb{C}^\ast$에 대해, real-valued function $h = -\operatorname{Re}(W/\hbar): U \rightarrow \mathbb{R}$의 $p$에서의 Morse index $\lambda_p$는 항상 $n$이다. 즉 $\operatorname{Hess}_p(h)$의 양·음 eigenvalue 개수가 정확히 $n$씩으로 split된다.
:::

::: 증명
1차원 ($n=1$) 경우 직접 계산. $W(x) = W(p) + a(x-p)^2/2 + O(\lvert x-p\rvert^3)$ ($a \in \mathbb{C}^\ast$가 complex Hessian)으로 쓰고, $b := a/\hbar = b_1 + i b_2$, $x - p = u + iv$ ($u, v \in \mathbb{R}$)로 두면

$$\operatorname{Re}\!\left(\frac{W(x) - W(p)}{\hbar}\right) = \frac{1}{2}\bigl[b_1(u^2 - v^2) - 2 b_2 uv\bigr] + O(\lvert x - p\rvert^3).$$

따라서 $h = -\operatorname{Re}(W/\hbar)$의 $(u, v)$-좌표에서의 real Hessian은

$$\operatorname{Hess}_p(h) = -\begin{pmatrix} b_1 & -b_2 \\ -b_2 & -b_1 \end{pmatrix}$$

이고, determinant $= -(b_1^2 + b_2^2) = -\lvert b\rvert^2 < 0$. 음의 determinant는 signature $(1, 1)$, 즉 Morse index $1 = n$을 의미한다.

$n$차원의 경우 [정리 6](#thm6){: data-lid="ibcy7" }의 복소 버전 (holomorphic Morse lemma)에 의해 적당한 좌표에서 $W = W(p) + \left(\sum_{i=1}^n z_i^2\right)/2$로 쓸 수 있고, 위 1차원 계산이 각 $z_i$-direction에 독립적으로 적용되어 signature $(n, n)$, Morse index $n$.
:::

기하적으로는 complex 구조 $J$ (즉 $i$를 곱하는 operator)가 $\operatorname{Hess}_p(h)$의 양·음 eigenspace를 서로 swap한다는 사실 ($HJ = -JH$, anti-$J$-invariance)로 해석할 수 있으며, 이는 두 eigenspace의 차원이 자동으로 $n$씩 split됨을 강제한다. Holomorphic이라는 가정이 real-valued Morse function이 항상 *saddle* (index $n$)만 갖도록 만들어, real Morse 이론의 극대점 (index $2n$)이나 극소점 (index $0$) 타입은 holomorphic setting에서 존재할 수 없다.

[명제 15](#prop15){: data-lid="5tlb1" }로부터, $\Gamma_p$는 $X$의 실차원의 절반에 해당하는 real submanifold이다. 이를 보기 위해 $p$ 근방에서 holomorphic Morse lemma의 좌표 $z_j=x_j+iy_j$를 $W/\hbar=W(p)/\hbar+\frac{1}{2}\sum_jz_j^2$이도록 잡자. Hermitian metric들을 partition of unity로 이어 붙인 것은 다시 Hermitian metric이므로, $X$의 metric은 $p$ 근방에서 이 좌표의 표준적인 metric이라 해도 된다. 그럼 이 근방에서

$$h=h(p)-\frac{1}{2}\sum_j(x_j^2-y_j^2),\qquad-\nabla h=\sum_j\left(x_j\frac{\partial}{\partial x_j}-y_j\frac{\partial}{\partial y_j}\right)$$

이다. [\[미분다양체\] §Morse homology, ⁋명제 4](/ko/math/manifolds/morse_homology#prop4){: data-lid="ud1io" }의 증명에서와 같이, 충분히 작은 $\delta>0$에 대해 상자 $B=\{\lvert x\rvert\leq\delta,\lvert y\rvert\leq\delta\}$에서 $\Gamma_p\cap B=\{x=0\}$이다. $\Gamma_p$의 임의의 점은 flow를 따라 유한한 시간 뒤 $B$의 interior에 도달하므로, 그 점의 근방에서 $\Gamma_p$는 $\{x=0\}$의 flow에 의한 inverse image이다. 따라서 $\Gamma_p$는 $n$차원 embedded submanifold이다. 이하에서 metric은 각 critical point의 근방에서 이와 같이 택한 것이라 하자.

정의에 의해 $h$는 $\Gamma_p$ 위에서 $p$에서 최소를 가지므로 $\operatorname{Re}(W/\hbar)$는 $p$에서 최대를 가지며, $\Gamma_p$의 flow line을 $p$에서부터 거슬러 올라가면 $\operatorname{Re}(W/\hbar)$는 계속 감소한다. 그러나 이 값이 반드시 $-\infty$로 가는 것은 아니다. 가령 $W(z)=z^3/3-z$, $\hbar=1$이면 $\Gamma_{-1}$은 실구간 $(-\infty,1)$이고, 그 오른쪽 끝은 $\operatorname{Re}(W)=-2/3$인 다른 critical point $z=1$이다. 이하에서는 $W$에 대하여 다음 두 가지를 가정한다.

1. $W$의 critical point는 모두 nondegenerate이고, 서로 다른 critical point에서 $\operatorname{Im}(W/\hbar)$의 값은 서로 다르다.
2. $W$는 *tame*하다. 즉 $X$의 Hermitian metric이 complete이고, 적당한 compact set 밖에서 $\lvert\nabla h\rvert$가 어떤 양의 상수 이상이다.

둘째 가정에 의해 critical point들은 어떤 compact set에 속하고, [따름정리 7](#cor7){: data-lid="2t1n6" }에 의해 고립되어 있으므로 유한 개이다. 따라서 critical point들의 근방에서 metric을 위와 같이 택하는 것은 metric을 compact set 위에서만 바꾸는 것이고, 둘째 가정은 그대로 유지된다. 앞에서 본 것과 같이 $\operatorname{Im}(W/\hbar)$는 $h$의 gradient flow를 따라 일정하다. $\Gamma_p\setminus\{p\}$의 어떤 flow line $x(t)$를 거슬러 올라갈 때 $h$가 bounded로 남는다고 하자. $\frac{d}{\dd{t}}h(x(t))=-\lvert\nabla h(x(t))\rvert^2$이므로 이 flow line 위에서 $\int\lvert\nabla h\rvert^2\dd{t}$는 유한하다. 만일 $x(t)$가 어떤 유한한 시각 $-T$까지만 거슬러 정의된다면, Cauchy–Schwarz 부등식에 의해 그 길이는 $\sqrt{T}\bigl(\int\lvert\nabla h\rvert^2\dd{t}\bigr)^{1/2}$ 이하이고, metric이 complete이므로 $t\rightarrow-T$일 때 $x(t)$는 $X$의 한 점으로 수렴한다. 그럼 [\[미분다양체\] §벡터장, ⁋정리 6](/ko/math/manifolds/vector_fields#thm6){: data-lid="lzsnu" }의 4번에 의해 이 flow line은 $-T$를 넘어 연장되므로 모순이다. 따라서 $x(t)$는 모든 $t\leq0$에서 정의되고, 위의 적분이 유한하므로 $\lvert\nabla h(x(t_j))\rvert\rightarrow0$이고 $t_j\rightarrow-\infty$인 수열이 존재한다. 둘째 가정에 의해 충분히 큰 $j$에서 $x(t_j)$는 고정된 compact set에 속하므로, 그 부분수열은 어떤 critical point $q$로 수렴한다. $h$는 flow line을 거슬러 올라가며 증가하므로 $h(q)>h(p)$이고, $\operatorname{Im}(W(q)/\hbar)=\operatorname{Im}(W(p)/\hbar)$이므로 이는 첫째 가정에 모순이다. 따라서 $p$가 아닌 $\Gamma_p$의 점에서 flow line을 거슬러 올라가면 $\operatorname{Re}(W/\hbar)\rightarrow-\infty$이고, $\Gamma_p$ 위에서 $\omega$의 증가가 이로 인한 $e^{W/\hbar}$의 감소보다 충분히 느리면 적분

$$\mathcal{I}_p(\hbar) = \int_{\Gamma_p} e^{W(x)/\hbar}\,\omega$$

가 absolutely convergent이다. 이하에서 $\omega$는 $\lvert\hbar\rvert$가 충분히 작을 때 이 적분들이 absolutely convergent이도록 하는 것이라 하자.

이 적분들의 contour를 다루기 위해, $C>0$에 대한 relative homology

$$H_n(X,\{\operatorname{Re}(W/\hbar)<-C\};\mathbb{Z})$$

를 생각하자. ([\[대수적 위상수학\] §호몰로지의 계산, ⁋정의 1](/ko/math/algebraic_topology/computation_of_homology#def1){: data-lid="nrt7y" }) 위의 두 가정 아래에서 $C$가 충분히 크면 이는 $C$의 선택과 무관하며, 이를 *rapid decay homology*라 부르고 $H_n(X,\{\operatorname{Re}(W/\hbar)\ll0\};\mathbb{Z})$로 적는다. $p$가 아닌 $\Gamma_p$의 모든 점에서 flow line을 거슬러 올라가면 $\operatorname{Re}(W/\hbar)\rightarrow-\infty$이므로, orientation을 준 $\Gamma_p$는 이 homology의 원소를 정의한다. 아래 [명제 17](#prop17){: data-lid="82lce" }에서 보듯 thimble들 $\{\Gamma_p\}_{p\in\operatorname{Crit}(W)}$는 rapid decay homology의 basis를 이루며, 따라서 이 homology의 원소를 정의하는 임의의 적분 contour를 thimble들의 정수계수 선형결합으로 분해할 수 있다. 이는 *Picard–Lefschetz 공식*의 출발점이다.

각 thimble $\Gamma_p$ 위에서 $\hbar\rightarrow 0$ 점근을 계산하면 [정리 10](#thm10){: data-lid="phzid" }을 holomorphic 세팅으로 확장한 다음의 진술을 얻는다.

::: 명제 16
$W$와 $\omega$가 위의 가정을 만족한다고 하자. $W$의 critical point $p$에 대하여, $\hbar\rightarrow 0^+$에서

$$\int_{\Gamma_p} e^{W(x)/\hbar}\,\omega = (2\pi\hbar)^{n/2}\,\frac{e^{W(p)/\hbar}}{\sqrt{\det(-\operatorname{Hess}_p(W))}}\bigl(\alpha(p) + O(\hbar)\bigr)$$

가 성립한다. 여기서 $n=\dim_{\mathbb{C}}X$이고, $\alpha(p)$는 holomorphic volume form $\omega$의 $p$에서의 값에 해당하는 계수이며, square root의 branch는 $\Gamma_p$의 orientation에 의해 결정된다.
:::

::: 증명
$p$ 근방에서 holomorphic Morse lemma (즉 [정리 6](#thm6){: data-lid="11nqh" }의 복소 버전)에 의해 holomorphic coordinate $z=(z_1,\ldots,z_n)$이 존재하여

$$W(z) = W(p) + \frac{1}{2}\sum_{i=1}^n z_i^2$$

이라 할 수 있다. $z_i=u_i+iv_i$로 쓰면 $\operatorname{Re}\sum_i z_i^2=\lvert u\rvert^2-\lvert v\rvert^2$이다. $T_p\Gamma_p$ 위에서 $\operatorname{Hess}_p(h)$가 positive definite이므로 $0$이 아닌 $T_p\Gamma_p$의 벡터에서 이 값은 음수이고, 따라서 적당한 $r>0$과 $0<c<1$에 대하여 $p$ 근방에서 $\Gamma_p$는

$$\{(u,v)\mid u=g(v),\lvert v\rvert\leq r\},\qquad \lvert g(v)\rvert\leq c\lvert v\rvert$$

의 꼴이다. 이제 $s\in[0,1]$에 대해 $\{(u,v)\mid u=sg(v),\lvert v\rvert\leq r\}$를 생각하면, $s$가 $1$에서 $0$으로 가면서 $\Gamma_p$의 이 조각은 $z_i=it_i$ ($t_i\in\mathbb{R}$)로 주어지는 조각 $\lvert t\rvert\leq r$로 변형되고, 변형하는 동안 $\operatorname{Re}\sum_i z_i^2\leq-(1-c^2)\lvert v\rvert^2$이 유지된다. $e^{W/\hbar}\omega$는 holomorphic $n$-form이므로 closed이고, 따라서 [\[미분다양체\] §스토크스 정리, ⁋정리 1](/ko/math/manifolds/stokes_theorem#thm1){: data-lid="1g1us" }에 의해 두 조각 위에서의 적분의 차이는 $\lvert v\rvert=r$인 점들이 지나간 자취 위에서의 적분이다. 이 자취와 $\Gamma_p$의 나머지 부분에서는 적당한 $\delta>0$에 대하여 $\operatorname{Re}(W)\leq\operatorname{Re}(W(p))-\delta$이므로, 그 위에서의 적분은 $e^{W(p)/\hbar}$에 비해 지수적으로 작다.

이제 $\tilde{\alpha}$를 $z$-좌표에서의 $\omega$의 계수라 하자. 조각 $z_i=it_i$ 위에서 $\dd{z_i}=i\dd{t_i}$이므로, 적분의 leading term은 Gaussian integral

$$e^{W(p)/\hbar}\tilde{\alpha}(0)\prod_{i=1}^n \int_{\mathbb{R}} e^{-t_i^2/(2\hbar)}i\dd{t_i}=e^{W(p)/\hbar}\tilde{\alpha}(0)i^n(2\pi\hbar)^{n/2}$$

이고, $\tilde{\alpha}$의 일차항은 홀함수여서 적분이 $0$이므로 다음 항은 이에 비해 $O(\hbar)$이다. $i^n(2\pi\hbar)^{n/2}$의 제곱은 $(2\pi\hbar)^n/\det(-I)$이므로 이 값은 $(2\pi\hbar)^{n/2}/\sqrt{\det(-I)}$이고, square root의 branch는 $t_1,\ldots,t_n$의 순서와 방향, 즉 thimble의 orientation에 의해 결정된다. 한편 $z$-좌표에서 $W$의 Hessian은 $I$이므로, 원래의 좌표에서 $z$로 옮기는 Jacobian을 $J=\det(\partial x/\partial z)(p)$라 하면 $\tilde{\alpha}(0)=J\alpha(p)$이고 $\det(-I)=J^2\det(-\operatorname{Hess}_p(W))$이다. 이를 대입하면 $J$가 소거되어 원하는 식을 얻는다.
:::

[명제 16](#prop16){: data-lid="pq0ot" }는 위의 [정리 10](#thm10){: data-lid="k8pk3" }을 holomorphic 세팅으로 확장한 것이며, holomorphic superpotential에 대한 oscillating integral의 thimble별 점근 분해의 표준적인 출발점이다. 일반적으로 critical point가 매개변수에 따라 이동할 때, thimble들의 monodromy는 Picard–Lefschetz 변환을 통해 적분의 분해를 통제한다.

끝으로 thimble들이 rapid decay homology의 basis를 이룬다는 것을 증명한다.

::: 명제 17
$W$가 [명제 16](#prop16){: data-lid="2xpv7" } 앞의 두 가정을 만족한다고 하고, $u=\operatorname{Re}(W/\hbar)=-h$라 하자. $C$가 $W$의 모든 critical point $p$에 대하여 $u(p)>-C$를 만족한다고 하자.

1. $C'>C$이면 inclusion이 유도하는 homomorphism $H_k(X,\{u<-C'\};\mathbb{Z})\rightarrow H_k(X,\{u<-C\};\mathbb{Z})$은 모든 $k$에 대하여 isomorphism이다.
2. $k\neq n$이면 $H_k(X,\{u<-C\};\mathbb{Z})=0$이다. $H_n(X,\{u<-C\};\mathbb{Z})$은 free abelian group이고, 각각의 critical point $p$마다 $\Gamma_p\cap\{u\geq-C-1\}$이 정의하는 원소 $[\Gamma_p]$를 하나씩 모은 것이 그 basis이다.
:::

::: 증명
$X$의 subset $\{u\leq a\}$를 $X^a$로 적자.

**1단계 (critical value가 없는 구간).** $a<b$이고 $[a,b]$가 $u$의 critical value를 포함하지 않으면 $X^a$는 $X^b$의 strong deformation retract임을 보인다. 둘째 가정에 의해 $\lvert\nabla u\rvert$는 어떤 compact set 밖에서 양의 상수 이상이고, 이 compact set과 $\{a\leq u\leq b\}$의 교집합은 critical point를 포함하지 않는 compact set이다. 따라서 적당한 $\delta>0$에 대하여 $\{a\leq u\leq b\}$에서 $\lvert\nabla u\rvert\geq\delta$이다. 벡터장 $Y=-\nabla u/\lvert\nabla u\rvert^2$의 flow를 $\varphi^t$라 하자. $Yu=-1$이고 $\{a\leq u\leq b\}$에서 $\lvert Y\rvert\leq1/\delta$이므로, 이 집합의 점 $x$에서 시작하는 integral curve는 $u\geq a$인 동안 길이가 $(u(x)-a)/\delta$ 이하이다. Metric이 complete이므로 이 integral curve는 시각 $u(x)-a$까지 정의되고, 그 때 $u=a$에 도달한다. 이제 $0\leq t\leq1$에 대하여 $X^a$에서 $r_t(x)=x$이고 $a\leq u(x)\leq b$에서 $r_t(x)=\varphi^{t(u(x)-a)}(x)$로 정의하면 원하는 strong deformation retraction을 얻는다. 이 논증은 $u$와 compact set 밖에서 일치하고 $\{a\leq F\leq b\}$에 critical point를 갖지 않는 smooth function $F$에 대해서도 그대로 성립한다. 또 $a$가 모든 critical value보다 크면, $b=\infty$로 두어 $X^a$가 $X$의 strong deformation retract임을 같은 방법으로 얻는다.

$X$의 모든 critical value는 $-C$보다 크므로, $a=-C'-1$, $b=-C$에 대한 위의 $r_t$는 $\{u<-C\}$와 $\{u<-C'\}$을 각각 보존하고 이들을 모두 $X^a$로 retract한다. 따라서 $\{u<-C'\}\hookrightarrow\{u<-C\}$는 homotopy equivalence이고, relative homology의 long exact sequence로부터 첫째 주장을 얻는다. 같은 이유로 $A=X^{-C-1}$이라 하면 $H_k(X,\{u<-C\})$은 $H_k(X,A)$와 같다. 이하에서는 $H_k(X,A)$를 계산하며, 계수 $\mathbb{Z}$는 생략한다.

**2단계 (thimble이 정의하는 원소).** 앞에서 택한 metric과 좌표에서, $p$ 근방의 $\Gamma_p$는 $\{x=0\}$이고 그 위에서 $u=u(p)-\lvert y\rvert^2/2$이다. 작은 $\eta>0$에 대하여 $\Sigma=\{x=0,\lvert y\rvert=\eta\}$라 하자. $\Gamma_p\setminus\{p\}$는 critical point를 포함하지 않고, 그 위의 flow line은 모두 $\Sigma$와 정확히 한 번 만나며 $Y$의 방향으로 갈 때 $u\rightarrow-\infty$이다. 따라서 $\Sigma$의 점에서 $Y$의 integral curve는 $u=-C-1$이 될 때까지 정의되고, $\Gamma_p\cap\{u\geq-C-1\}$은 $n$차원 disk $\{x=0,\lvert y\rvert\leq\eta\}$에 $\Sigma$와 구간의 곱을 이어 붙인 것이므로 closed $n$-disk이다. 그 boundary는 $A$에 속하므로, orientation을 정하면 원소 $[\Gamma_p]\in H_n(X,A)$가 정의된다.

**3단계 (critical value 하나를 지날 때).** $c$가 $u$의 critical value이고 $\varepsilon>0$이 충분히 작다 하자. $u(p)=c$인 critical point들에 대하여 $D_p=\Gamma_p\cap\{u\geq c-\varepsilon\}$이라 하면, $H_k(X^{c+\varepsilon},X^{c-\varepsilon})$은 $k\neq n$일 때 $0$이고 $k=n$일 때 $D_p$들이 정의하는 원소들을 basis로 갖는 free abelian group임을 보인다. $u=c-\frac{1}{2}\lvert y\rvert^2+\frac{1}{2}\lvert x\rvert^2$이므로 $u$의 $p$에서의 index는 $n$이다. [\[미분다양체\] §Handle 분해, ⁋정리 7](/ko/math/manifolds/handle_decompositions#thm7){: data-lid="rv9bp" }의 증명은 $p$ 근방의 compact set에서만 $u$를 줄여 $\{F\leq c+\varepsilon\}=X^{c+\varepsilon}$이고 $\{c-\varepsilon\leq F\leq c+\varepsilon\}$에 critical point가 없는 함수 $F$를 만들고, $\{F\leq c-\varepsilon\}$이 $X^{c-\varepsilon}$에 $n$-handle을 붙인 것임을 보인다. 이 증명에서 inverse image가 compact라는 가정은 $\{F\leq c-\varepsilon\}$과 $\{F\leq c+\varepsilon\}$을 비교하는 데에만 쓰이며, 우리의 경우 이 비교는 1단계가 준다. $u(p)=c$인 critical point가 여러 개이면 서로소인 근방들에서 동시에 $u$를 줄이면 된다. 따라서 $\{F\leq c-\varepsilon\}$은 $X^{c+\varepsilon}$의 strong deformation retract이고, [\[미분다양체\] §Handle 분해, ⁋따름정리 8](/ko/math/manifolds/handle_decompositions#cor8){: data-lid="mjtye" }의 증명에서와 같이 각각의 handle을 그 core로 retract하면 $X^{c-\varepsilon}\cup\bigcup_pD_p$는 $\{F\leq c-\varepsilon\}$의 strong deformation retract이다. 여기서 core는 $\{x=0,\lvert y\rvert^2\leq2\varepsilon\}$이고 이는 정확히 $D_p$이다. $X^{c-\varepsilon}\cup\bigcup_pD_p$를 $X^{c-\varepsilon}$으로 나눈 공간은 $n$차원 구면들의 wedge sum이므로, [\[대수적 위상수학\] §호몰로지의 계산, ⁋명제 4](/ko/math/algebraic_topology/computation_of_homology#prop4){: data-lid="y8n1z" }에 의해 원하는 결과를 얻는다.

**4단계 (귀납법).** $u$의 critical value들을 $c_1<\cdots<c_m$이라 하고, $-C-1=b_0<c_1<b_1<c_2<\cdots<c_m<b_m$이라 하자. $X^{b_0}=A$이다. $k\neq n$이면 $H_k(X^{b_i},A)=0$이고, $H_n(X^{b_i},A)$는 $u(p)\leq c_i$인 $[\Gamma_p]$들을 basis로 갖는 free abelian group임을 $i$에 대한 귀납법으로 보인다. $i=0$이면 자명하다. $\Gamma_p$ 위에서 $u\leq u(p)$이므로 $u(p)\leq c_i$이면 $[\Gamma_p]$는 실제로 $H_n(X^{b_i},A)$의 원소이다. Chain complex들의 short exact sequence

$$0\rightarrow C_\bullet(X^{b_{i-1}},A)\rightarrow C_\bullet(X^{b_i},A)\rightarrow C_\bullet(X^{b_i},X^{b_{i-1}})\rightarrow0$$

이 주는 long exact sequence를 생각하자. 1단계에 의해 $H_k(X^{b_i},X^{b_{i-1}})$은 3단계의 $H_k(X^{c_i+\varepsilon},X^{c_i-\varepsilon})$과 같으므로 $k\neq n$이면 $0$이다. 따라서 귀납적 가정에 의해 $k\neq n$이면 $H_k(X^{b_i},A)=0$이고,

$$0\rightarrow H_n(X^{b_{i-1}},A)\rightarrow H_n(X^{b_i},A)\rightarrow H_n(X^{b_i},X^{b_{i-1}})\rightarrow0$$

은 exact이다. $u(p)=c_i$이면 $\Gamma_p\cap\{u\geq-C-1\}$에서 $D_p$를 제외한 부분은 $X^{c_i-\varepsilon}$에 속하므로, $[\Gamma_p]$의 $H_n(X^{b_i},X^{b_{i-1}})$에서의 image는 $D_p$가 정의하는 basis의 원소이다. 그러므로 $H_n(X^{b_{i-1}},A)$의 basis에 $u(p)=c_i$인 $[\Gamma_p]$들을 더한 것은 $H_n(X^{b_i},A)$의 basis이다. 마지막으로 1단계에 의해 $X^{b_m}$은 $X$의 strong deformation retract이므로 $H_k(X^{b_m},A)\cong H_k(X,A)$이고, 둘째 주장을 얻는다.
:::

위의 증명은 $\mathbb{Z}$ 대신 임의의 계수에 대해서도 성립하므로, 가령 $\mathbb{C}$-계수의 rapid decay homology는 thimble들을 basis로 갖는 $\mathbb{C}$-벡터공간이다. 첫째 가정은 $\Gamma_p$가 실제로 이 homology의 원소를 정의하도록 하는 데에 쓰였다. 앞에서 본 $W(z)=z^3/3-z$, $\hbar=1$의 경우 $\Gamma_{-1}$의 한쪽 끝은 critical point $z=1$이므로, $\Gamma_{-1}$은 rapid decay homology의 원소를 정의하지 않는다.

---

**참고문헌**

**[Mil]** J. Milnor, *Morse theory*, Annals of Mathematics Studies **51**, Princeton University Press, 1963.  
**[AD]** M. Audin and M. Damian, *Morse theory and Floer homology*, Universitext, Springer, 2014.  
**[Hör]** L. Hörmander, *The analysis of linear partial differential operators I*, Grundlehren der Mathematischen Wissenschaften **256**, Springer, 1983.  
**[AGV]** V. I. Arnold, S. M. Gusein-Zade, and A. N. Varchenko, *Singularities of differentiable maps, Volume II*, Monographs in Mathematics **83**, Birkhäuser, 1988.  
**[Pha]** F. Pham, *Vanishing homologies and the $n$ variable saddlepoint method*, Proc. Sympos. Pure Math. **40** (1983), 319--333.
