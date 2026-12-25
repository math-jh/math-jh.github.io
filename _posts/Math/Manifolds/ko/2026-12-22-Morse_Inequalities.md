---
title: "Morse 부등식"
description: "Morse function의 critical point의 개수와 Betti number를 비교하는 weak, strong Morse inequality를 증명한다. 이로부터 Euler characteristic, lacunary principle, complex projective space의 homology를 얻고, critical point가 두 개뿐인 compact manifold가 sphere와 homeomorphic함을 증명한다."
excerpt: "Weak, strong Morse inequality와 lacunary principle, critical point가 두 개뿐인 manifold에 대한 Reeb의 정리"

categories: [Math / Manifolds]
permalink: /ko/math/manifolds/morse_inequalities
sidebar: 
    nav: "manifolds-ko"

date: 2026-12-22
weight: 23
published: false

---

[§Handle 분해, ⁋정리 11](/ko/math/manifolds/handle_decompositions#thm11){: data-lid="qazr0" }에 의해, compact manifold $M$ 위의 Morse function은 $M$과 homotopically equivalent하고 index $\lambda$인 critical point마다 $\lambda$-cell을 하나씩 갖는 CW complex를 준다. Cell의 attaching map은 critical point와 index만으로 정해지지 않지만, cell의 개수만으로도 $M$의 homology의 크기는 제한된다. 이번 글에서는 이 제한을 부등식으로 나타내고, 거꾸로 critical point의 개수로부터 $M$을 결정할 수 있는 경우를 살펴본다.

이 글에서 $\mathbb{K}$는 field이고, $M$은 $m$차원 manifold이다. Critical point가 유한 개인 Morse function $f:M\rightarrow\mathbb{R}$에 대하여 index가 $k$인 critical point의 개수를 $\mu_k(f)$로, $H_k(M;\mathbb{K})$의 차원을 $b_k(M;\mathbb{K})$로 적는다. $b_k(M;\mathbb{Q})$는 $M$의 *$k$번째 Betti number*이고, $M$의 Euler characteristic은 $\chi(M)=\sum_k(-1)^kb_k(M;\mathbb{Q})$이다.

## Morse 부등식

우선 chain complex의 차원과 그 homology의 차원 사이의 관계를 적어 둔다.

::: 보조정리 1
유한차원 $\mathbb{K}$-벡터공간들의 chain complex

$$\cdots\rightarrow C_{k+1}\overset{d_{k+1}}{\rightarrow}C_k\overset{d_k}{\rightarrow}C_{k-1}\rightarrow\cdots\rightarrow C_0\rightarrow 0$$

에 대하여 $c_k=\dim C_k$, $h_k=\dim H_k(C)$, $r_k=\rank d_{k+1}$이라 하면, 모든 $k$에 대하여 $c_k=h_k+r_k+r_{k-1}$이다. 여기서 $r_{-1}=0$이다.
:::
::: 증명
$\dim\ker d_k=c_k-r_{k-1}$이고 $\dim\im d_{k+1}=r_k$이므로 $h_k=c_k-r_{k-1}-r_k$이다.
:::

::: 정리 2 (Morse inequality)
Morse function $f:M\rightarrow\mathbb{R}$의 모든 sublevel set $M^a$가 compact이고 critical point가 유한 개라 하자. $\mu_k=\mu_k(f)$, $b_k=b_k(M;\mathbb{K})$라 하면 정수 $r_0,r_1,\ldots\geq 0$이 존재하여 모든 $k\geq 0$에 대하여

$$\mu_k=b_k+r_k+r_{k-1}\qquad(r_{-1}=0)\tag{1}$$

이다. 특히 다음이 성립한다.

1. (Weak Morse inequality) 모든 $k$에 대하여 $\mu_k\geq b_k$이다.
2. (Strong Morse inequality) 모든 $k$에 대하여

    $$\mu_k-\mu_{k-1}+\cdots+(-1)^k\mu_0\geq b_k-b_{k-1}+\cdots+(-1)^kb_0$$

    이다.
3. $\sum_k(-1)^k\mu_k=\chi(M)$이다.
:::
::: 증명
[§Handle 분해, ⁋정리 11](/ko/math/manifolds/handle_decompositions#thm11){: data-lid="mqnix" }에 의해 $M$은 $k$-cell을 $\mu_k$개 갖는 finite CW complex $X$와 homotopically equivalent하다. $C^{\mathrm{cell}}_\bullet(X)$는 rank가 $\mu_k$인 free abelian group들의 chain complex이고, 그 homology는 $H_\bullet(X)$와 isomorphic하다. ([\[대수적 위상수학\] §CW 복체, ⁋정리 4](/ko/math/algebraic_topology/cw_complexes#thm4){: data-lid="0db4i" }) $X$의 singular chain complex도 free abelian group들로 이루어져 있으므로, 두 complex에 [\[대수적 위상수학\] §코호몰로지, ⁋정리 4](/ko/math/algebraic_topology/cohomology#thm4){: data-lid="9o87y" }를 적용하면

$$H_k(M;\mathbb{K})\cong H_k(C^{\mathrm{cell}}_\bullet(X)\otimes_\mathbb{Z}\mathbb{K})$$

이다. 우변의 complex의 $k$번째 항의 차원은 $\mu_k$이므로 [보조정리 1](#lem1){: data-lid="ah9o6" }에 의해 (1)을 얻는다.

첫째 결과는 (1)에서 바로 나온다. (1)의 교대합을 취하면

$$\sum_{i=0}^k(-1)^{k-i}\mu_i=\sum_{i=0}^k(-1)^{k-i}b_i+r_k$$

이므로 둘째 결과를 얻는다. 충분히 큰 $k$에 대해서는 $\mu_{k+1}=0$이고 따라서 $r_k=0$이므로, $\sum_k(-1)^k\mu_k=\sum_k(-1)^kb_k(M;\mathbb{K})$이다. 좌변은 $\mathbb{K}$와 무관하므로 $\mathbb{K}=\mathbb{Q}$로 두면 셋째 결과를 얻는다.
:::

$M$이 compact이면 정리의 가정은 항상 성립한다. (1)은 두 polynomial 사이의 등식

$$\sum_k\mu_k\t^k=\sum_kb_k\t^k+(1+\t)\sum_kr_k\t^k$$

으로 쓸 수 있다. 연속한 두 $k$에 대한 strong Morse inequality를 더하면 weak Morse inequality를 얻으므로 strong Morse inequality가 더 강한 결과이고, 위의 증명에서와 같이 이는 $r_k\geq 0$이라는 것과 같다. 또 셋째 결과의 증명으로부터 $\sum_k(-1)^kb_k(M;\mathbb{K})=\chi(M)$이 임의의 $\mathbb{K}$에 대하여 성립한다.

$r_k$의 의미는 critical point를 하나씩 지나며 볼 수 있다.

::: 명제 3
$f\in C^\infty(M)$과 $c=f(p)$가 [§Handle 분해, ⁋정리 7](/ko/math/manifolds/handle_decompositions#thm7){: data-lid="7f555" }의 가정을 만족한다 하고, $p$의 index를 $\lambda$라 하자. 충분히 작은 $\varepsilon>0$에 대하여 $H_\bullet(M^{c-\varepsilon};\mathbb{K})$가 유한차원이라 하자. 그럼 다음 둘 중 정확히 하나가 성립하고, 그 식에 나타나지 않는 $k$에 대해서는 $b_k(M^{c+\varepsilon};\mathbb{K})=b_k(M^{c-\varepsilon};\mathbb{K})$이다.

1. $b_\lambda(M^{c+\varepsilon};\mathbb{K})=b_\lambda(M^{c-\varepsilon};\mathbb{K})+1$
2. $b_{\lambda-1}(M^{c+\varepsilon};\mathbb{K})=b_{\lambda-1}(M^{c-\varepsilon};\mathbb{K})-1$
:::
::: 증명
$X=M^{c-\varepsilon}$이라 하자. [§Handle 분해, ⁋따름정리 8](/ko/math/manifolds/handle_decompositions#cor8){: data-lid="o9i7v" }에 의해 $M^{c+\varepsilon}$은 $X$에 $\lambda$-cell을 하나 붙인 공간 $Y$와 homotopically equivalent하다. $(Y,X)$는 cell을 하나 갖는 relative CW complex이므로 $H_k(Y,X;\mathbb{K})$는 $k=\lambda$일 때 $\mathbb{K}$이고 그 밖의 $k$에 대하여 $0$이다. 따라서 $k\neq\lambda,\lambda-1$이면 $H_k(X;\mathbb{K})\cong H_k(Y;\mathbb{K})$이고, long exact sequence의 나머지 부분은

$$0\rightarrow H_\lambda(X;\mathbb{K})\rightarrow H_\lambda(Y;\mathbb{K})\rightarrow\mathbb{K}\overset{\partial}{\rightarrow}H_{\lambda-1}(X;\mathbb{K})\rightarrow H_{\lambda-1}(Y;\mathbb{K})\rightarrow 0$$

이다. $\partial=0$이면 첫째 경우이고, $\partial\neq 0$이면 $\partial$은 단사이므로 둘째 경우이다.
:::

$M$이 compact이고 $f$의 critical value들이 모두 다르다 하자. $M^a$는 $\emptyset$에서 시작하여 critical point를 하나씩 지나 $M$이 되므로, index가 $k$인 critical point 중 [명제 3](#prop3){: data-lid="pgc5t" }의 첫째 경우에 해당하는 것의 개수를 $\mu_k^+$, 둘째 경우에 해당하는 것의 개수를 $\mu_k^-$라 하면

$$\mu_k=\mu_k^++\mu_k^-,\qquad b_k(M;\mathbb{K})=\mu_k^+-\mu_{k+1}^-$$

이다. 따라서 $\mu_k=b_k+\mu_{k+1}^-+\mu_k^-$이고, 이를 (1)과 $k=0$에서부터 비교하면 $r_k=\mu_{k+1}^-$이다. 즉 $r_k$는 index가 $k+1$인 critical point 중 이미 있던 $k$차원 homology class를 없애는 것의 개수이다. 가령 [§Morse function, ⁋예시 5](/ko/math/manifolds/morse_functions#ex5){: data-lid="j1stp" }의 타원에서 $q$가 evolute의 안쪽에 있으면 $\mu_0=\mu_1=2$이고 $b_0=b_1=1$이므로 $r_0=1$이다. 두 극소점 근방의 두 component는 index가 $1$인 두 critical point 중 함숫값이 작은 것을 지날 때 연결된다. $q$가 evolute를 가로질러 critical point 한 쌍이 사라지면 $\mu_k=b_k$가 된다. 다음은 이 예시의 그림의 $q$와 $q'$에 대한 $L_q$, $L_{q'}$의 그래프이고, 각각의 critical point에 이것이 세어지는 $\mu_k^\pm$를 적었다.

{% diagram Math/Manifolds/Morse_Inequalities-1.svg width="40.12em" alt="타원 위의 L_q와 L_q'의 그래프: L_q에서는 두 component가 낮은 극대점을 지날 때 연결되고, L_q'에서는 critical point 한 쌍이 사라졌다" %}

모든 $k$에 대하여 $\mu_k(f)=b_k(M;\mathbb{K})$인 Morse function $f$를 $\mathbb{K}$에 대하여 *perfect*하다고 부른다. 이는 모든 $r_k$가 $0$이라는 것과 같다.

## Euler characteristic과 lacunary principle

$f$가 Morse function이면 $-f$도 Morse function이고 $\mu_k(-f)=\mu_{m-k}(f)$이다. 따라서 다음을 얻는다.

::: 따름정리 4
$M$이 홀수차원 compact manifold이면 $\chi(M)=0$이다.
:::
::: 증명
$M$ 위의 Morse function $f$를 택하자. ([§Morse function, ⁋따름정리 4](/ko/math/manifolds/morse_functions#cor4){: data-lid="uewmp" }) [정리 2](#thm2){: data-lid="jr26p" }를 $f$와 $-f$에 적용하면

$$\chi(M)=\sum_k(-1)^k\mu_{m-k}(f)=(-1)^m\sum_k(-1)^k\mu_k(f)=(-1)^m\chi(M)$$

이고 $m$은 홀수이다.
:::

이 증명은 $M$의 orientability를 사용하지 않는다.

Morse inequality만으로는 일반적으로 homology가 정해지지 않지만, index들이 떨어져 있으면 $r_k$가 $0$일 수밖에 없다.

::: 따름정리 5 (Lacunary principle)
[정리 2](#thm2){: data-lid="x1cun" }의 상황에서 모든 $k$에 대하여 $\mu_k=0$이거나 $\mu_{k+1}=0$이라 하자. 그럼 모든 $k$에 대하여 $H_k(M)\cong\mathbb{Z}^{\mu_k}$이다. 특히 $f$는 임의의 $\mathbb{K}$에 대하여 perfect하다.
:::
::: 증명
[정리 2](#thm2){: data-lid="b6et3" }의 증명의 CW complex $X$에 대하여, $C^{\mathrm{cell}}_{k+1}(X)$와 $C^{\mathrm{cell}}_k(X)$ 중 하나는 항상 $0$이므로 모든 differential이 $0$이다. 따라서 $H_k(M)\cong C_k^{\mathrm{cell}}(X)\cong\mathbb{Z}^{\mu_k}$이고, 여기에 $\mathbb{K}$를 텐서하여 얻는 complex의 differential도 모두 $0$이다.
:::

::: 예시 6
[§Morse function, ⁋예시 7](/ko/math/manifolds/morse_functions#ex7){: data-lid="obmbc" }의 $\CP^n$ 위의 Morse function은 index가 $0,2,\ldots,2n$인 critical point를 하나씩 갖는다. 따라서 [따름정리 5](#cor5){: data-lid="yrc8m" }에 의해

$$H_k(\CP^n)\cong\begin{cases}\mathbb{Z}&\text{if $k=0,2,\ldots,2n$}\\0&\text{otherwise}\end{cases}$$

이고 $\chi(\CP^n)=n+1$이다. 여기에서 attaching map에 대한 정보는 사용하지 않았다.

Compact manifold $M,N$ 위의 Morse function $f,g$에 대하여 $M\times N$ 위의 함수 $(p,q)\mapsto f(p)+g(q)$는 Morse function이고, critical point는 $(p,q)\in\Crit(f)\times\Crit(g)$이며 그 index는 $\lambda_p+\lambda_q$이다. 특히 $\chi(M\times N)=\chi(M)\chi(N)$이다. $\CP^a\times\CP^b$ 위에서는 index가 모두 짝수이므로 $H_{2k}(\CP^a\times\CP^b)$는 $i+j=k$, $0\leq i\leq a$, $0\leq j\leq b$인 $(i,j)$의 개수를 rank로 갖는 free abelian group이고, 홀수차 homology는 $0$이다.
:::

[따름정리 5](#cor5){: data-lid="omkrs" }의 조건은 perfect하기 위한 충분조건일 뿐이다. [§Morse function, ⁋예시 6](/ko/math/manifolds/morse_functions#ex6){: data-lid="wceho" }의 torus의 height function은 $\mu_0=1$, $\mu_1=2$, $\mu_2=1$이고, 이는 torus의 Betti number와 같다.

## 등호가 성립하지 않는 경우

타원의 예에서는 함수를 바꾸어 등호를 얻을 수 있었다. 그러나 등호가 성립하는지는 $\mathbb{K}$에 따라 다를 수 있고, 어떤 $\mathbb{K}$에 대해서도 등호가 성립하는 함수가 존재하지 않는 manifold도 있다.

::: 예시 7
$\RP^n$ 위의 함수

$$f([x_0:\cdots:x_n])=\frac{\sum_{j=0}^njx_j^2}{\sum_{j=0}^nx_j^2}$$

에 [§Morse function, ⁋예시 7](/ko/math/manifolds/morse_functions#ex7){: data-lid="0ekou" }의 계산을 실수에 대하여 반복하면, $f$는 Morse function이고 critical point는 $j$번째 좌표만 $0$이 아닌 점 $p_j$ ($j=0,\ldots,n$)이며 그 index는 $j$이다. 즉 $0\leq k\leq n$일 때 $\mu_k(f)=1$이다.

[\[대수적 위상수학\] §CW 복체, ⁋예시 5](/ko/math/algebraic_topology/cw_complexes#ex5){: data-lid="45xwo" }의 cellular chain complex의 differential들은 $0$이거나 $\pm 2$를 곱하는 것이므로 $\mathbb{Z}/2$를 텐서하면 모두 $0$이고, 따라서 $0\leq k\leq n$일 때 $b_k(\RP^n;\mathbb{Z}/2)=1$이다. 즉 $f$는 $\mathbb{Z}/2$에 대하여 perfect하고, $\RP^n$ 위의 임의의 Morse function은 $0$부터 $n$까지의 모든 index의 critical point를 적어도 하나씩 갖는다.

반면 $b_k(\RP^n;\mathbb{Q})$는 $k=0$일 때, 그리고 $n$이 홀수이고 $k=n$일 때 $1$이고, 나머지 경우 $0$이다. 따라서 $n\geq 2$이면 $\RP^n$ 위에는 $\mathbb{Q}$에 대하여 perfect한 Morse function이 존재하지 않는다. $\mathbb{Q}$에 대하여 $f$의 $r_k$는 $k$가 홀수이고 $k<n$일 때 $1$, 나머지 경우 $0$이다.
:::

이처럼 여러 field에 대한 [정리 2](#thm2){: data-lid="d00n7" }를 함께 사용하면 $H_\bullet(M)$의 torsion도 critical point의 개수를 제한한다. Fundamental group은 homology만으로는 볼 수 없는 제한을 준다.

::: 명제 8
$M$이 connected compact manifold이고 $f:M\rightarrow\mathbb{R}$이 Morse function이라 하자. 그럼 $\pi_1(M)$은 $\mu_1(f)-\mu_0(f)+1$개의 원소로 생성된다.
:::
::: 증명
[§Handle 분해, ⁋정리 11](/ko/math/manifolds/handle_decompositions#thm11){: data-lid="w833j" }의 CW complex $X$는 connected이고, 따라서 $1$-skeleton $X^1$도 connected graph이다. $X^1$의 모든 vertex를 포함하는 tree $T$를 택하면 $T$는 contractible이고 edge를 $\mu_0-1$개 갖는다. [\[대수적 위상수학\] §CW 복체, ⁋따름정리 8](/ko/math/algebraic_topology/cw_complexes#cor8){: data-lid="3fd7m" }에 의해 $X$는 $X/T$와 homotopically equivalent하고, $X/T$의 $1$-skeleton은 한 점에서 만나는 $\mu_1-\mu_0+1$개의 원이다. [\[대수적 위상수학\] §피복공간, ⁋따름정리 14](/ko/math/algebraic_topology/covering_spaces#cor14){: data-lid="gij3b" }를 반복하면 이 $1$-skeleton의 fundamental group은 각각의 원이 정의하는 원소들로 생성되고, [\[대수적 위상수학\] §CW 복체, ⁋따름정리 19](/ko/math/algebraic_topology/cw_complexes#cor19){: data-lid="tf0iq" }에 의해 이는 $\pi_1(X/T)$로 전사이다.
:::

::: 예시 9
$S^3$을 크기가 $1$인 quaternion들의 group으로 보자. $S^3$의 원소는 크기가 $1$인 순허수 quaternion $u$에 대하여 $\cos\theta+u\sin\theta$의 꼴이고, 이에 의한 conjugation은 순허수 quaternion들의 공간 $\mathbb{R}^3$에서 $u$를 축으로 하는 각도 $2\theta$의 회전이다. 따라서 conjugation은 kernel이 $\{\pm 1\}$인 전사 group homomorphism $S^3\rightarrow\mathrm{SO}(3)$을 준다. 한편 정이십면체를 보존하는 회전은 $60$개이고, identity가 아닌 것들은 마주 보는 두 모서리의 중점, 두 면의 중심, 두 꼭짓점을 지나는 축에 대한 order $2,3,5$의 회전이다. 정이십면체의 모서리의 중점 $30$개는 서로 수직인 세 직선 위에 놓인 여섯 개씩 다섯 묶음으로 나누어지고, 위의 회전들은 이 다섯 묶음에 차례대로 서로소인 두 transposition의 곱, $3$-cycle, $5$-cycle로 작용한다. 따라서 정이십면체를 보존하는 회전들의 group은 alternating group $A_5$와 isomorphic하다. 이 group의 $S^3$에서의 preimage를 $\Gamma$라 하자. $\Gamma$는 원소가 $120$개인 group이다.

우선 $\Gamma$의 commutator subgroup $\Gamma'$이 $\Gamma$ 자신임을 보이자. $A_5$는 non-abelian simple group이므로 ([\[군론\] §대칭군, ⁋예시 13](/ko/math/group_theory/symmetric_groups#ex13){: data-lid="cimqz" }) 그 commutator subgroup은 $A_5$이고, 따라서 $\Gamma'\rightarrow A_5$는 전사이다. 만일 $\Gamma'\neq\Gamma$라면 $\Gamma'$은 $-1$을 포함하지 않고 $\Gamma'\cong A_5$이다. 그런데 $A_5$는 order가 $2$인 원소를 갖지만, $x^2=1$이면 $(x-1)(x+1)=0$이므로 $S^3$에서 order가 $2$인 원소는 $-1$뿐이다. 이는 모순이다.

$\Gamma$는 $S^3$에 왼쪽 곱으로 free하게 작용하므로, $M=S^3/\Gamma$는 compact manifold이고 $S^3$은 $M$의 universal cover이며 $\pi_1(M)\cong\Gamma$이다. $S^3$은 connected이므로 왼쪽 곱은 모두 identity와 homotopic하고, 따라서 $S^3$의 orientation을 보존하므로 $M$은 orientable이다. [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 2](/ko/math/algebraic_topology/fibrations#thm2){: data-lid="ygerf" }에 의해 $H_1(M)\cong\Gamma/\Gamma'=0$이고, [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 11](/ko/math/algebraic_topology/Poincare_duality#thm11){: data-lid="lk9cy" }과 [\[대수적 위상수학\] §코호몰로지, ⁋명제 3](/ko/math/algebraic_topology/cohomology#prop3){: data-lid="ralty" }에 의해

$$H_2(M)\cong H^1(M)\cong\Hom_\mathbb{Z}(H_1(M),\mathbb{Z})=0,\qquad H_3(M)\cong H^0(M)\cong\mathbb{Z}$$

이다. 즉 $M$의 homology는 $S^3$의 homology와 같고, 임의의 $\mathbb{K}$에 대하여 $b_0=b_3=1$, $b_1=b_2=0$이다. 이 $M$을 *Poincaré homology sphere*라 부른다.

$M$ 위의 임의의 Morse function $f$에 대하여, $\Gamma$는 cyclic group이 아니므로 [명제 8](#prop8){: data-lid="qjapw" }에 의해 $\mu_1(f)-\mu_0(f)+1\geq 2$이다. $\mu_0(f)\geq 1$이므로 $\mu_1(f)\geq 2$이고, 이를 $-f$에 적용하면 $\mu_3(f)\geq 1$이고 $\mu_2(f)\geq 2$이다. 즉 $f$는 적어도 여섯 개의 critical point를 가지며, 어떠한 $\mathbb{K}$에 대해서도 perfect하지 않다.
:::

## Critical point가 두 개인 manifold

[예시 9](#ex9){: data-lid="xs4fe" }에 의해 homology가 sphere와 같은 manifold가 반드시 sphere인 것은 아니다. 반면 critical point의 개수가 가장 적은 경우에는 manifold의 위상이 완전히 정해진다.

::: 정리 10 (Reeb)
$m$차원 compact manifold $M$ 위에 critical point가 정확히 두 개인 Morse function이 존재하면, $M$은 $S^m$과 homeomorphic하다.
:::
::: 증명
$m=0$이면 모든 점이 critical point이므로 $M$은 두 점이고, 이는 $S^0$이다. $m\geq 1$이라 하자. $f$가 상수함수이면 모든 점이 critical point이므로 모순이고, 따라서 $f$는 서로 다른 두 점에서 최솟값과 최댓값을 가지며 이 두 점이 $f$의 critical point의 전부이다. 상수를 더하고 양수를 곱하여 최솟값이 $0$, 최댓값이 $1$이라 하고, $f(p)=0$, $f(q)=1$이라 하자.

$p$는 극소점이므로 index가 $0$이고, [\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋정리 6](/ko/math/symplectic_geometry/morse_stationary_phase#thm6){: data-lid="90mqw" }에 의해 $p$의 열린근방에서 $p$를 원점으로 보내고 $f=\lvert x\rvert^2$인 coordinate system $x$가 존재한다. 원점을 중심으로 하는 반지름 $\sqrt{\varepsilon_0}$인 닫힌 공이 이 coordinate system의 image에 포함된다 하자. $\{\lvert x\rvert<\sqrt{\varepsilon_0}\}$의 $M$에서의 여집합은 compact이고 여기에서 $f$는 양의 최솟값을 가지므로, 충분히 작은 $\varepsilon>0$에 대하여 $M^\varepsilon$은 정확히 $\{\lvert x\rvert^2\leq\varepsilon\}$이다. 즉 $M^\varepsilon$은 $D^m$과 diffeomorphic하다. 같은 논증을 $1-f$와 $q$에 적용하면, 충분히 작은 $\varepsilon<1/2$에 대하여 $N=f^{-1}([1-\varepsilon,1])$도 $D^m$과 diffeomorphic하다.

$f^{-1}([\varepsilon,1-\varepsilon])$은 compact이고 critical point를 포함하지 않으므로, [§Handle 분해, ⁋정리 4](/ko/math/manifolds/handle_decompositions#thm4){: data-lid="s4zld" }에 의해 $M^{1-\varepsilon}$은 $M^\varepsilon$과, 따라서 $D^m$과 diffeomorphic하다. Diffeomorphism

$$\varphi_1:D^m\rightarrow M^{1-\varepsilon},\qquad\varphi_2:D^m\rightarrow N$$

을 택하자. $M^{1-\varepsilon}$과 $N$의 합집합은 $M$이고 교집합은 공통의 boundary $f^{-1}(1-\varepsilon)$이므로, $h=\varphi_1^{-1}\circ\varphi_2$는 $S^{m-1}$에서 $S^{m-1}$로의 homeomorphism을 정의한다. 이를

$$\hat{h}:D^m\rightarrow D^m,\qquad\hat{h}(tu)=th(u)\qquad(0\leq t\leq 1, u\in S^{m-1})$$

로 확장하면, $\hat{h}$는 $h^{-1}$로부터 같은 방식으로 얻은 함수를 역함수로 갖는 homeomorphism이다.

{% diagram Math/Manifolds/Morse_Inequalities-2.svg width="27.86em" alt="M을 이루는 두 원판 M^{1-ε}, N과 그 boundary를 붙이는 h" %}

$S^m$은 $D^m$ 두 개를 boundary의 identity로 붙인 공간이다. 첫째 $D^m$에서 $\varphi_1\circ\hat{h}$, 둘째 $D^m$에서 $\varphi_2$인 함수는 $u\in S^{m-1}$에서 $\varphi_1(h(u))=\varphi_2(u)$이므로 잘 정의된 연속함수 $S^m\rightarrow M$을 준다. 이는 전단사이고, $S^m$이 compact이고 $M$이 Hausdorff이므로 homeomorphism이다. ([\[위상수학\] §옹골공간, ⁋명제 9](/ko/math/topology/compact_spaces#prop9){: data-lid="is1vc" })
:::

증명의 $\varphi_1,\varphi_2,h$는 모두 diffeomorphism이지만, $\hat{h}$는 일반적으로 원점에서 $C^\infty$가 아니다. 만일 $\hat{h}$가 원점에서 미분가능하다면 그 미분은 각각의 $u$를 $h(u)$로 보내야 하므로 $h$가 선형사상의 제한이어야 한다. 따라서 이 증명은 diffeomorphism $S^m\rightarrow M$을 주지 않으며, 실제로 [정리 10](#thm10){: data-lid="lcm8r" }의 결론을 diffeomorphic으로 바꿀 수는 없다.

::: 예시 11
$\mathbb{R}^4$를 quaternion들의 공간, $S^3$을 크기가 $1$인 quaternion들의 집합으로 보고, $h+j=1$인 정수 $h,j$를 택하자. $\mathbb{R}^4\times S^3$ 두 개를 $u\neq 0$에서

$$(u,v)\mapsto(u',v')=\left(\frac{u}{\lvert u\rvert^2},\frac{u^hvu^j}{\lvert u\rvert}\right)$$

로 붙인 $7$차원 compact manifold를 $M_{h,j}$라 하자. $\lvert u^hvu^j\rvert=\lvert u\rvert$이므로 우변의 둘째 성분은 $S^3$에 속하고, $M_{h,j}$는 $S^4$ 위의 $S^3$-bundle이다. 둘째 조각에서 $v'$은 그대로 두고 $u'$을 $u''=u'(v')^{-1}$로 바꾼 $(u'',v')$도 $\mathbb{R}^4\times S^3$으로의 diffeomorphism을 정의한다. 이제

$$f=\frac{\operatorname{Re}v}{\sqrt{1+\lvert u\rvert^2}}=\frac{\operatorname{Re}u''}{\sqrt{1+\lvert u''\rvert^2}}$$

로 정의하자. 두 식이 $u\neq 0$에서 일치함을 확인하자. $1-j=h$이므로

$$u''=\frac{u}{\lvert u\rvert^2}\lvert u\rvert u^{-j}v^{-1}u^{-h}=\frac{1}{\lvert u\rvert}u^hv^{-1}u^{-h}$$

이다. Conjugation은 실수부를 보존하고 $\lvert v\rvert=1$이므로 $\operatorname{Re}u''=\operatorname{Re}v/\lvert u\rvert$, $\lvert u''\rvert=1/\lvert u\rvert$이고, 이를 대입하면 된다.

둘째 조각에서 $u''$의 실수부를 $a$, 나머지 부분의 크기를 $b$라 하면

$$\frac{\partial f}{\partial a}=\frac{1+b^2}{(1+a^2+b^2)^{3/2}}>0$$

이므로 critical point가 없다. 첫째 조각에서 $f$가 critical point를 가지려면 $S^3$ 위의 함수 $\operatorname{Re}v$의 critical point에서 $v=\pm 1$이고, 이 때 $\operatorname{Re}v\neq 0$이므로 $u=0$이어야 한다. $v=\pm 1$의 근방에서 $v$의 순허수부 $w$를 좌표로 사용하면

$$f=\pm\frac{\sqrt{1-\lvert w\rvert^2}}{\sqrt{1+\lvert u\rvert^2}}$$

이고 그 이차항까지의 전개는 $\pm(1-\lvert w\rvert^2/2-\lvert u\rvert^2/2)$이므로, 두 점 $(0,\pm 1)$은 nondegenerate critical point이고 index는 차례대로 $7$과 $0$이다. 따라서 [정리 10](#thm10){: data-lid="dm5di" }에 의해 $M_{h,j}$는 $S^7$과 homeomorphic하다.

Milnor는 $(h-j)^2\not\equiv 1\pmod 7$이면 $M_{h,j}$가 $S^7$과 diffeomorphic하지 않음을 보였다. 가령 $(h,j)=(2,-1)$이면 $(h-j)^2=9\equiv 2\pmod 7$이므로, $M_{2,-1}$은 critical point가 두 개인 Morse function을 갖지만 $S^7$과 diffeomorphic하지 않다.
:::

$m\leq 6$인 경우에는 $S^{m-1}$의 모든 diffeomorphism이 $D^m$의 diffeomorphism으로 확장된다는 것이 알려져 있고, 이로부터 critical point가 두 개인 Morse function을 갖는 $m$차원 compact manifold는 $S^m$과 diffeomorphic하다. 즉 $7$은 [예시 11](#ex11){: data-lid="c8eqc" }과 같은 예가 나타나는 가장 작은 차원이다. 이는 critical point가 두 개인 Morse function의 존재를 가정한 결과이고, $m=4$일 때 $S^4$와 homeomorphic한 임의의 manifold가 $S^4$와 diffeomorphic한지는 알려져 있지 않다.

---

**참고문헌**

**[Mil]** J. Milnor, *Morse Theory*, Annals of Mathematics Studies **51**, Princeton University Press, 1963.  
**[Mil2]** J. Milnor, *On manifolds homeomorphic to the 7-sphere*, Annals of Mathematics **64** (1956), 399--405.  
**[AD]** M. Audin and M. Damian, *Morse Theory and Floer Homology*, Universitext, Springer, 2014.  
**[Hir]** M. W. Hirsch, *Differential Topology*, Graduate Texts in Mathematics **33**, Springer, 1976.

---
