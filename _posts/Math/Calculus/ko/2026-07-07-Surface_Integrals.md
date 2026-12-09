---
title: "면적분과 선속"
description: "두 매개변수로 곡면을 기술하는 매개곡면과 접벡터의 교차곱인 법선벡터를 도입해 곡면넓이와 스칼라 면적분을 정의한다. 곡면의 방향과 벡터장의 선속을 정의하여 구 위에서 계산한다."
excerpt: "매개곡면과 법선벡터, 곡면넓이, 스칼라 면적분, 선속"

categories: [Math / Calculus]
permalink: /ko/math/calculus/surface_integrals
sidebar: 
    nav: "calculus-ko"

date: 2026-07-07
weight: 19
drift_needed: true
---

이제 우리는 선적분에서 변수를 하나 추가하여 곡면의 적분을 정의한다. 

## 매개곡면

::: 정의 1
평면 영역 $D$에서 정의된 $C^1$ 사상 

$$\mathbf{r}\colon D \rightarrow \mathbb{R}^3;\qquad \mathbf{r}(u, v)=(x(u,v), y(u,v), z(u,v))$$

를 *매개곡면<sub>parametrized surface</sub>*이라 한다. 
:::

$u$를 고정하고 $v$만 움직이면 곡면 위의 곡선이 그려지고 그 접선이 $\mathbf{r}_v$이며, 마찬가지로 $\mathbf{r}_u$도 곡면 위의 한 곡선의 접선이다. 두 접벡터가 펼치는 평면이 접평면이고, 그에 수직인 $\mathbf{r}_u \times \mathbf{r}_v$가 법선 방향을 준다. 즉, 편도함수 벡터 $\mathbf{r}_u=\partial \mathbf{r}/\partial u$와 $\mathbf{r}_v=\partial \mathbf{r}/\partial v$는 곡면에 접하며, 그 외적

$$\mathbf{N}=\mathbf{r}_u \times \mathbf{r}_v$$

가 곡면의 법선벡터이다. 우리는 모든 $(u,v) \in D$에 대하여 $\mathbf{N}(u,v) \neq \mathbf{0}$인 매개곡면을 *regular<sub>정칙</sub>*이라 한다.

## 곡면넓이

위의 과정을 통해 곡면을 매개변수 영역의 작은 직사각형들로 쪼개면, 각 조각은 접평면 위의 작은 평행사변형, 더 구체적으로는 $\mathbf{r}_u\Delta u$와 $\mathbf{r}_v\Delta v$가 만드는 평행사변형으로 근사된다. 이 넓이가 $\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert\Delta u\Delta v$이므로, 이를 모아 극한을 취하면 곡면의 넓이를 계산할 수 있다. 

{% diagram Math/Calculus/Surface_Integrals-1.svg width="31.47em" alt="매개변수 영역의 작은 직사각형과 곡면 위의 조각, 접평면 위의 평행사변형" %}

::: 정의 2
정칙인 매개곡면 $\mathbf{r}\colon D \rightarrow \mathbb{R}^3$의 *곡면넓이<sub>surface area</sub>*는

$$\iint_D \lVert \mathbf{r}_u \times \mathbf{r}_v\rVert \dd{u}\dd{v}$$

이고, *면적원소*를 $\dd{S}=\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert \dd{u}\dd{v}$로 적는다.
:::

특히 곡면이 $C^1$ 함수의 그래프 $z=g(x,y)$로 주어지면 $\mathbf{r}(x,y)=(x, y, g(x,y))$로 매개화할 수 있고, 이때 $\mathbf{r}_x=(1, 0, g_x)$, $\mathbf{r}_y=(0, 1, g_y)$이므로 위쪽 법선벡터는

$$\mathbf{N}=\mathbf{r}_x\times\mathbf{r}_y=(-g_x, -g_y, 1)$$

이고 면적원소는 $\dd{S}=\sqrt{1+g_x^2+g_y^2}\dd{x}\dd{y}$가 된다.

면적원소 $\dd{S}$는 다중적분의 야코비 행렬식과 같은 역할을 하는 것으로, 이렇게 정의한 면적원소 $\dd{S}$로 곡면 위에 분포한 스칼라량을 적분할 수 있다.

::: 정의 3
정칙인 매개곡면 $\mathbf{r}\colon D \rightarrow \mathbb{R}^3$의 image $S=\mathbf{r}(D)$ 위에서 연속인 scalar field $f$의 *면적분<sub>surface integral</sub>*은

$$\iint_S f\dd{S}=\iint_D f(\mathbf{r}(u,v))\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert \dd{u}\dd{v}$$

이다.
:::

선적분이 곡선의 매개화에 무관했듯, 면적분도 면적원소로 적분하여 곡면의 매개화에 무관하다. 실제로 두 매개곡면 $\mathbf{r}(u,v)$와 $\tilde{\mathbf{r}}(s,t)$가 같은 image를 주고, 이들이 $C^1$ 변수변환 $(u,v) \mapsto (s,t)$로 이어져 있으면, 연쇄법칙에서 

$$\mathbf{r}_u \times \mathbf{r}_v=\frac{\partial(s,t)}{\partial(u,v)}(\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t)$$

이므로 크기를 취해 [§다중적분, ⁋정리 4](/ko/math/calculus/multiple_integrals#thm4){: data-lid="b0fw2" }를 적용하면 두 매개화가 주는 이중적분이 서로 같다. 

## 선속

한편 우리는 스칼라함수가 아니라 벡터함수를 곡면을 따라 적분하는 상황 또한 생각할 수 있다. 이를 위해서는 앞선 글과 마찬가지로 곡면의 어느 쪽이 <em-ko>바깥</em-ko>인지를 정해야 한다. 곡면의 경우, 각 점에서 두 단위법선 $\pm \mathbf{N}/\lVert \mathbf{N}\rVert$ 중 하나를 연속적으로 고르는 것을 곡면의 *방향<sub>orientation</sub>*이라 한다.

::: 정의 4
단위법선 $\mathbf{n}$으로 방향이 주어진 곡면 $S$ 위의 연속 벡터장 $\mathbf{F}$의 *선속<sub>flux</sub>*은

$$\iint_S \mathbf{F} \cdot d\mathbf{S}=\iint_S \mathbf{F} \cdot \mathbf{n}\dd{S}=\iint_D \mathbf{F}(\mathbf{r}(u,v)) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\dd{u}\dd{v}$$

이다. 여기서 $\mathbf{n}=(\mathbf{r}_u \times \mathbf{r}_v)/\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert$가 곡면의 방향과 맞는다고 본다.
:::

선속은 단위시간에 곡면을 가로질러 흐르는 양이다. 가령 $\mathbf{F}$가 유체의 속도이면 $\iint_S \mathbf{F}\cdot d\mathbf{S}$는 곡면을 통과하는 유체의 양으로 생각할 수 있다. 그럼 법선방향 성분 $\mathbf{F}\cdot \mathbf{n}$만이 흐름에 기여하며 곡면에 접하는 성분은 이 양에 기여하지 않는다는 것이 직관적으로 자명하며, 방향을 반대로 잡으면 $\mathbf{n}$이 뒤집혀 선속의 부호가 바뀐다는 것 또한 쉽게 확인할 수 있다.

다음은 면적분의 두 예시들이다.

::: 예시 5 (구의 겉넓이)
반지름 $R$인 구를 구면좌표

$$\mathbf{r}(\phi, \theta)=(R\sin\phi\cos\theta, R\sin\phi\sin\theta, R\cos\phi),\qquad 0 \leq \phi \leq \pi,\quad 0 \leq \theta \leq 2\pi$$

로 매개화하자. 접벡터의 외적을 계산하면 그 크기는 

$$\lVert \mathbf{r}_\phi \times \mathbf{r}_\theta\rVert=R^2\sin\phi$$

이며, 따라서 곡면의 넓이는

$$\iint_S \dd{S}=\int_0^{2\pi} \int_0^\pi R^2\sin\phi \dd{\phi} \dd{\theta}=R^2 \cdot 2\pi \cdot 2=4\pi R^2$$

으로 익숙한 값이 나온다.
:::

다음은 벡터함수의 적분의 예시이다. 

::: 예시 6
[예시 5](#ex5){: data-lid="o78pm" }의 구에, 바깥 방향을 주자. 이 예시에서 우리의 목표는 

$$\mathbf{F}(x,y,z)=(x,y,z)$$

의 선속을 구하는 것이다. 마찬가지로 구면 매개화에서 

$$\mathbf{r}_\phi \times \mathbf{r}_\theta=R(\sin\phi) \mathbf{r}$$

이고 $\mathbf{F}(\mathbf{r})=\mathbf{r}$이므로 

$$\mathbf{F}\cdot(\mathbf{r}_\phi\times \mathbf{r}_\theta)=\mathbf{r} \cdot R\sin\phi \mathbf{r}=R\sin\phi\lVert \mathbf{r}\rVert^2=R^3\sin\phi$$

이다. 그러므로

$$\iint_S \mathbf{F}\cdot d\mathbf{S}=\int_0^{2\pi} \int_0^\pi R^3\sin\phi \dd{\phi} \dd{\theta}=4\pi R^3$$

이다.
:::

---

**참고문헌**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
