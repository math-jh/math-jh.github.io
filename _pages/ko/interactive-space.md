---
title: "3차원 그림 견본"
layout: single
permalink: /ko/interactive-space/
published: false
sitemap: false
breadcrumbs: false
---

<!-- dev 서버(--unpublished) 전용. space 모듈(assets/js/interactive/modules/space.js)의 견본을 사용자가 보고 고르는 자리다. -->

그림의 빈 곳을 끌면 돌아간다. 초점을 주면 화살표 키로도 돌릴 수 있다.

## 일엽쌍곡면과 두 ruling

$t$ 는 원기둥의 두 밑면을 엇갈리게 돌린 각이다. 두 ruling을 다른 색으로 그렸고, $s$ 는 그중 하나에 속한 굵은 직선을 옮긴다.

{% interactive _demo/space_ruled width="24em" alt="일엽쌍곡면과 그 위의 두 ruling" %}

## Clebsch 삼차곡면과 직선 27개

$\sum x_i=\sum x_i^3=0$의 실수점을 아핀 차트에서 공으로 자른 것이다. $M_\sigma$ 12개는 double six를 이루고, $\sigma$ 의 부호에 따라 두 색으로 나누었다. 가는 선은 $R_{ab,cd}$ 15개, 점은 Eckardt point 가운데 이 차트에 놓이는 7개이다.

{% interactive Math/Algebraic_Surfaces/Del_Pezzo_Surfaces-2 width="30em" alt="Clebsch 삼차곡면의 실수점과 그 위의 실수 직선 27개" %}

## Hopf fibration

왼쪽은 $S^2$ 의 위도원 위의 점 12개, 오른쪽은 이들의 fiber를 stereographic projection으로 $\mathbb{R}^3$에 옮긴 것이다. 굵은 원은 왼쪽 큰 점의 fiber이고, 세로 직선은 남극의 fiber이다.

{% interactive _demo/space_hopf width="34em" alt="S^2의 위도원 위의 점들과 그 Hopf fiber" %}
