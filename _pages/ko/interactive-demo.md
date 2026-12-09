---
title: "인터랙티브 그림 시험장"
layout: single
permalink: /ko/interactive-demo/
published: false
sitemap: false
breadcrumbs: false
---

<!-- dev 서버(--unpublished) 전용. 프로덕션에는 나가지 않는다 (published: false).
     interactive 태그가 문단·목록·인용·::: 상자 안에서 깨지지 않는지 보는 자리. -->

## 문단 사이

테일러 다항식 $T_n(x)=\sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k$ 이 $n$ 이 커질수록 $\sin x$ 에 붙는다. 수식 $\lvert x\rvert$ 와 밑줄_이 섞인 문장 바로 뒤.

{% interactive Math/Calculus/Taylor_Theorem-1 width="30em" alt="sin 함수와 그 테일러 다항식 근사" %}

그림 다음 문단.

## 목록 안

1. 첫 항목 $a_1$
2. 둘째 항목 안의 그림:

   {% interactive Math/Calculus/Taylor_Theorem-1 width="24em" alt="목록 안의 그림" %}

3. 셋째 항목 $\lvert y\rvert < 1$

## 인용 안

> 인용 문단 $x_1 * y_2$.
>
> {% interactive Math/Calculus/Taylor_Theorem-1 width="24em" alt="인용 안의 그림" %}
>
> 인용 끝.

## ::: 상자 안

::: 정의 1

상자 안 문단 $\mathbb{R}$.

{% interactive Math/Calculus/Taylor_Theorem-1 width="24em" alt="상자 안의 그림" %}

:::

## 새 어휘 시험 (2026-12-09)

엔진 기능 시험용 그림이다. 실제 글의 그림이 아니다.

평면 끌기, geom 도형, 그림 속 글자, fill 띠, 매개곡선:

{% interactive _demo/geom width="26em" alt="평면 위 점 z 를 끄는 시험 그림" %}

고르기 단추, 리만 합, 수치 적분:

{% interactive _demo/riemann width="26em" alt="리만 합 시험 그림" %}

등위선, for·if 점열, 원 위 끌기:

{% interactive _demo/implicit width="26em" alt="단위근과 등위선 시험 그림" %}

복소수, 두 판 (축 끄기와 항목별 clip):

{% interactive _demo/complex width="30em" alt="z 와 z 제곱 시험 그림" %}
