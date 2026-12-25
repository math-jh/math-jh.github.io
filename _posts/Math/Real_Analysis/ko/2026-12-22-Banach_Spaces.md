---
title: "Banach 공간"
description: "Banach space 사이의 bounded linear map을 정의하고, Baire category theorem으로부터 uniform boundedness principle, open mapping theorem, closed graph theorem을 증명한다. 그 응용으로 Fourier series가 발산하는 점을 갖는 연속함수의 존재를 보인다."
excerpt: "Uniform boundedness principle, open mapping theorem, closed graph theorem과 발산하는 Fourier series"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/banach_spaces
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 9

published: false

---

[§Hilbert 공간](/ko/math/real_analysis/hilbert_spaces){: data-lid="wgeyp" }과 [§정규직교기저와 푸리에 급수](/ko/math/real_analysis/orthonormal_bases){: data-lid="3ayrv" }에서 완비성은 극한으로 얻어지는 벡터가 실제로 존재함을 보장하기 위해 쓰였다. Banach space에는 내적이 없으므로 정사영이나 orthonormal basis를 쓸 수 없지만, 완비 거리공간에 대한 Baire category theorem은 여전히 성립한다. 이 정리를 벡터공간의 구조와 결합하면, 각 점에서 확인한 성질로부터 모든 점에서 균등한 부등식을 얻을 수 있다. 이 글에서는 이러한 형태의 정리 세 개를 증명하고, 이를 Fourier series에 적용한다. 글 전체에서 벡터공간은 $\mathbb{C}$ 위의 것이지만, 일반적인 정리들은 $\mathbb{R}$ 위의 벡터공간에 대해서도 같은 증명으로 성립한다.

## Bounded linear map

::: 정의 1
Normed space $V,W$ 사이의 선형사상 $\Lambda:V\rightarrow W$에 대하여

$$\lVert\Lambda\rVert=\sup\{\lVert\Lambda x\rVert\mid x\in V, \lVert x\rVert\leq 1\}$$

로 정의한다. $\lVert\Lambda\rVert<\infty$일 때 $\Lambda$를 *bounded linear map*이라 하고, $\lVert\Lambda\rVert$를 $\Lambda$의 *operator norm<sub>연산자 노름</sub>*이라 부른다. $V$에서 $W$로의 bounded linear map들의 모임을 $\mathcal{B}(V,W)$로 적는다.
:::

$x\neq 0$이면 $x/\lVert x\rVert$에 정의를 적용하여 $\lVert\Lambda x\rVert\leq\lVert\Lambda\rVert\lVert x\rVert$를 얻고, $\lVert\Lambda\rVert$는 모든 $x$에 대하여 이러한 부등식을 만족하는 가장 작은 상수이다. [§Hilbert 공간, ⁋보조정리 8](/ko/math/real_analysis/hilbert_spaces#lem8){: data-lid="pvssg" }의 증명에서 절댓값 $\lvert Lx\rvert$를 $\lVert\Lambda x\rVert$로 바꾸면, $\Lambda$가 bounded linear map인 것은 $\Lambda$가 연속인 것과도, $0$에서 연속인 것과도 동치임을 안다. 특히 $\mathcal{B}(V,\mathbb{C})$는 dual space $V^\ast$이고, 그 operator norm은 [§Hilbert 공간, §§Linear functional의 표현](/ko/math/real_analysis/hilbert_spaces#linear-functional의-표현){: data-lid="1mu4l" }에서 정의한 $V^\ast$의 norm이다.

::: 명제 2
Normed space $V,W$에 대하여 $\mathcal{B}(V,W)$는 operator norm에 대하여 normed space이고, $W$가 Banach space이면 $\mathcal{B}(V,W)$도 Banach space이다. 특히 임의의 normed space $V$에 대하여 $V^\ast$는 Banach space이다.
:::
::: 증명
$\lVert(\Lambda+\Lambda')x\rVert\leq\lVert\Lambda x\rVert+\lVert\Lambda'x\rVert$로부터 삼각부등식을 얻고, norm의 나머지 조건은 자명하다. $W$가 완비라 하고 $(\Lambda_n)$을 $\mathcal{B}(V,W)$의 Cauchy sequence라 하자. $\lVert\Lambda_nx-\Lambda_mx\rVert\leq\lVert\Lambda_n-\Lambda_m\rVert\lVert x\rVert$이므로 각각의 $x$에 대하여 $(\Lambda_nx)$는 $W$의 Cauchy sequence이고, 그 극한을 $\Lambda x$라 하면 $\Lambda$는 선형사상이다. $\varepsilon>0$에 대하여 $m,n\geq N$이면 $\lVert\Lambda_n-\Lambda_m\rVert<\varepsilon$인 $N$을 택하고 위의 부등식에서 $m\rightarrow\infty$로 보내면, $n\geq N$일 때 모든 $x$에 대하여 $\lVert\Lambda_nx-\Lambda x\rVert\leq\varepsilon\lVert x\rVert$이다. 따라서 $\Lambda_n-\Lambda$는 bounded linear map이고, $\Lambda\in\mathcal{B}(V,W)$이며 $\lVert\Lambda_n-\Lambda\rVert\leq\varepsilon$이다.
:::

## Uniform boundedness principle

앞으로 반복하여 쓸 것은 [\[해석학\] §완비 거리공간과 축소사상 정리, ⁋정리 9](/ko/math/analysis/contraction_mapping#thm9){: data-lid="o0nnh" }이다. 이에 의하면 공집합이 아닌 완비 거리공간에서 countable개의 dense open subset들의 교집합은 dense이고, 여집합을 취하면 공집합이 아닌 완비 거리공간은 interior가 공집합인 닫힌집합들의 countable한 합집합이 아니다. 또 $G_\delta$ set은 countable개의 열린집합의 교집합이므로, countable개의 dense $G_\delta$ set들의 교집합도 dense $G_\delta$ set이다.

Bounded linear map들의 모임이 각 점 $x$에서 bounded일 때, 그 bound가 $x$에 따라 얼마나 커질 수 있는지는 알 수 없다. 정의역이 완비이면 다음 정리에 의해 이들은 단위벡터들 위에서 균등하게 bounded이다.

::: 정리 3 (Uniform boundedness principle)
$V$가 Banach space이고 $W$가 normed space이며 $\{\Lambda_\alpha\mid\alpha\in A\}\subseteq\mathcal{B}(V,W)$라 하자. 그럼 $\sup_{\alpha\in A}\lVert\Lambda_\alpha\rVert<\infty$이거나, 집합

$$\left\{x\in V\mid\sup_{\alpha\in A}\lVert\Lambda_\alpha x\rVert=\infty\right\}$$

가 $V$의 dense $G_\delta$ set이다. 특히 모든 $x\in V$에 대하여 $\sup_{\alpha\in A}\lVert\Lambda_\alpha x\rVert<\infty$이면 $\sup_{\alpha\in A}\lVert\Lambda_\alpha\rVert<\infty$이다.
:::
::: 증명
자연수 $n$에 대하여

$$V_n=\left\{x\in V\mid\sup_{\alpha\in A}\lVert\Lambda_\alpha x\rVert>n\right\}=\bigcup_{\alpha\in A}\{x\in V\mid\lVert\Lambda_\alpha x\rVert>n\}$$

이라 하자. 각각의 $x\mapsto\lVert\Lambda_\alpha x\rVert$는 연속이므로 $V_n$은 열린집합이고, 문제의 집합은 $\bigcap_nV_n$이다. 모든 $V_n$이 dense이면 이 집합은 Baire category theorem에 의해 dense $G_\delta$ set이다.

어떤 $V_N$이 dense가 아니라면, $x_0\in V$와 $r>0$이 존재하여 $\lVert x\rVert\leq r$인 모든 $x$에 대하여 $x_0+x\notin V_N$이다. 이는 모든 $\alpha$에 대하여 $\lVert\Lambda_\alpha(x_0+x)\rVert\leq N$이라는 뜻이다. $x=(x_0+x)-x_0$이므로

$$\lVert\Lambda_\alpha x\rVert\leq\lVert\Lambda_\alpha(x_0+x)\rVert+\lVert\Lambda_\alpha x_0\rVert\leq 2N\qquad(\lVert x\rVert\leq r)$$

이고, 따라서 모든 $\alpha$에 대하여 $\lVert\Lambda_\alpha\rVert\leq 2N/r$이다.
:::

[정리 3](#thm3){: data-lid="4ob68" }은 Banach–Steinhaus theorem이라고도 부른다. 연속함수들의 점별극한은 일반적으로 연속이 아니지만, Banach space 위의 bounded linear map들에 대해서는 그러한 일이 일어나지 않는다.

::: 따름정리 4
$V$가 Banach space이고 $W$가 normed space라 하자. $\Lambda_1,\Lambda_2,\ldots\in\mathcal{B}(V,W)$이고 모든 $x\in V$에 대하여 극한 $\Lambda x=\lim_{n\rightarrow\infty}\Lambda_nx$가 존재하면, $\Lambda\in\mathcal{B}(V,W)$이고 $\lVert\Lambda\rVert\leq\liminf_{n\rightarrow\infty}\lVert\Lambda_n\rVert<\infty$이다.
:::
::: 증명
$\Lambda$가 선형사상인 것은 자명하다. 수렴하는 수열은 bounded이므로 [정리 3](#thm3){: data-lid="148m5" }에 의해 $\sup_n\lVert\Lambda_n\rVert<\infty$이다. $\lVert x\rVert\leq 1$이면 $\lVert\Lambda x\rVert=\lim_{n\rightarrow\infty}\lVert\Lambda_nx\rVert\leq\liminf_{n\rightarrow\infty}\lVert\Lambda_n\rVert$이다.
:::

::: 예시 5
$\ell^2$에서 유한개의 항만이 $0$이 아닌 수열들의 부분공간을 $M$이라 하고, $x=(x_1,x_2,\ldots)\in M$에 대하여 $\Lambda_nx=nx_n$이라 하자. 각각의 $x\in M$에 대하여 $n$이 충분히 크면 $\Lambda_nx=0$이므로 $\sup_n\lvert\Lambda_nx\rvert<\infty$이고 $\Lambda_nx\rightarrow 0$이지만, $\lVert\Lambda_n\rVert=n$이다. 따라서 [정리 3](#thm3){: data-lid="7g4ip" }에서 $V$가 완비라는 가정은 빠질 수 없다.

같은 $M$에서 $\Lambda'_nx=\sum_{k=1}^nkx_k$라 하면 $\Lambda'_n\in M^\ast$이고 각각의 $x$에 대하여 $\Lambda'_nx$는 $\Lambda'x=\sum_kkx_k$로 수렴한다. $k$번째 항만이 $1$이고 나머지가 $0$인 $e_k$에 대하여 $\Lambda'e_k=k$이므로 $\Lambda'$은 연속이 아니다. 즉 [따름정리 4](#cor4){: data-lid="ytukq" }도 $M$에서는 성립하지 않는다.
:::

## Open mapping theorem

방정식 $\Lambda x=y$가 모든 $y$에 대하여 해를 갖는다고 하자. 다음 정리는 $V$와 $W$가 모두 완비이면, 해 $x$를 $\lVert x\rVert$가 $\lVert y\rVert$의 상수배를 넘지 않도록 택할 수 있다는 것이다. Normed space $V$의 열린공을 $B_V(x,r)=\{x'\in V\mid\lVert x'-x\rVert<r\}$로 적자.

::: 정리 6 (Open mapping theorem)
Banach space $V,W$ 사이의 bounded linear map $\Lambda:V\rightarrow W$가 전사이면, $B_W(0,\delta)\subseteq\Lambda(B_V(0,1))$인 $\delta>0$이 존재한다. 특히 $\Lambda$는 open map이다.
:::
::: 증명
$\Lambda$가 전사이므로 $W=\bigcup_{k=1}^\infty\cl(\Lambda(B_V(0,k)))$이다. $W$가 완비이므로 Baire category theorem에 의해 어떤 $k$에 대하여 $\cl(\Lambda(B_V(0,k)))$의 interior는 공집합이 아니다. 즉 $B_W(y_0,2\eta)\subseteq\cl(\Lambda(B_V(0,k)))$인 $y_0\in W$와 $\eta>0$이 존재한다.

$\delta=\eta/2k$라 하고, 임의의 $y\in W$와 $\varepsilon>0$에 대하여

$$\lVert x\rVert\leq\delta^{-1}\lVert y\rVert,\qquad\lVert y-\Lambda x\rVert<\varepsilon\tag{1}$$

인 $x\in V$가 존재함을 먼저 보이자. $y=0$이면 $x=0$으로 두면 되고, $y\neq 0$이면 $y$와 $\varepsilon$에 같은 양수를 곱하여 $\lVert y\rVert=\eta$라 가정하여도 된다. $y_0$과 $y_0+y$는 모두 $\cl(\Lambda(B_V(0,k)))$에 속하므로, $\lVert y_0-\Lambda x'\rVert<\varepsilon/2$이고 $\lVert y_0+y-\Lambda x''\rVert<\varepsilon/2$인 $x',x''\in B_V(0,k)$가 존재한다. $x=x''-x'$이라 하면 $\lVert y-\Lambda x\rVert<\varepsilon$이고 $\lVert x\rVert<2k=\delta^{-1}\lVert y\rVert$이다.

이제 $\lVert y\rVert<\delta$인 $y\in W$를 고정하고, $\delta^{-1}\lVert y\rVert+\varepsilon<1$인 $\varepsilon>0$을 택하자. (1)에 의해 $\lVert x_1\rVert\leq\delta^{-1}\lVert y\rVert$이고 $\lVert y-\Lambda x_1\rVert<2^{-1}\delta\varepsilon$인 $x_1$이 존재한다. $x_1,\ldots,x_n$이 $\lVert y-\Lambda(x_1+\cdots+x_n)\rVert<2^{-n}\delta\varepsilon$을 만족하도록 택해졌으면, (1)을 $y-\Lambda(x_1+\cdots+x_n)$에 적용하여

$$\lVert x_{n+1}\rVert<2^{-n}\varepsilon,\qquad\lVert y-\Lambda(x_1+\cdots+x_{n+1})\rVert<2^{-n-1}\delta\varepsilon$$

인 $x_{n+1}$을 택한다. $\sum\lVert x_n\rVert<\infty$이므로 부분합 $x_1+\cdots+x_n$은 Cauchy sequence이고, $V$가 완비이므로 어떤 $x\in V$로 수렴한다. $\Lambda$는 연속이므로 $\Lambda x=y$이고,

$$\lVert x\rVert\leq\lVert x_1\rVert+\sum_{n=1}^\infty 2^{-n}\varepsilon\leq\delta^{-1}\lVert y\rVert+\varepsilon<1$$

이다. 따라서 $y\in\Lambda(B_V(0,1))$이다.

마지막으로 $U$가 $V$의 열린집합이고 $x\in U$이면 $B_V(x,r)\subseteq U$인 $r>0$이 존재하고, $\Lambda(U)\supseteq\Lambda x+r\Lambda(B_V(0,1))\supseteq B_W(\Lambda x,r\delta)$이다. 따라서 $\Lambda(U)$는 열린집합이다. ([\[위상수학\] §열린사상과 닫힌사상, ⁋정의 1](/ko/math/topology/open_mappings_and_closed_mappings#def1){: data-lid="f5b2b" })
:::

$W$의 완비성은 Baire category theorem을 적용하여 (1)을 얻는 데 쓰였고, $V$의 완비성은 근사적인 해들의 급수를 수렴시켜 정확한 해를 얻는 데 쓰였다.

::: 따름정리 7
$V,W$가 Banach space이고 $\Lambda\in\mathcal{B}(V,W)$가 전단사이면 $\Lambda^{-1}\in\mathcal{B}(W,V)$이다. 즉 모든 $x\in V$에 대하여 $\lVert x\rVert\leq C\lVert\Lambda x\rVert$인 상수 $C$가 존재한다.
:::
::: 증명
$\Lambda^{-1}$는 선형사상이다. [정리 6](#thm6){: data-lid="f88eb" }의 $\delta$에 대하여, $\lVert x\rVert\geq 1$이면 $\Lambda$가 단사이므로 $\Lambda x\notin\Lambda(B_V(0,1))$이고 따라서 $\lVert\Lambda x\rVert\geq\delta$이다. $x\neq 0$이면 이를 $x/\lVert x\rVert$에 적용하여 $\lVert x\rVert\leq\delta^{-1}\lVert\Lambda x\rVert$를 얻는다.
:::

가령 벡터공간 $V$가 두 norm $\lVert-\rVert$와 $\lVert-\rVert'$ 각각에 대하여 Banach space이고 $\lVert x\rVert\leq C\lVert x\rVert'$인 상수 $C$가 존재하면, [따름정리 7](#cor7){: data-lid="u3yn3" }을 항등함수에 적용하여 $\lVert x\rVert'\leq C'\lVert x\rVert$인 상수 $C'$도 존재함을 안다.

선형사상의 연속성을 정의에 따라 확인하려면 $x_n\rightarrow x$일 때 $(\Lambda x_n)$이 수렴한다는 것과 그 극한이 $\Lambda x$라는 것을 보여야 한다. Banach space 사이에서는 $(\Lambda x_n)$이 수렴한다는 것을 가정하고 둘째 것만을 확인하면 된다.

::: 따름정리 8 (Closed graph theorem)
Banach space $V,W$ 사이의 선형사상 $\Lambda:V\rightarrow W$가, $V$에서 $x_n\rightarrow x$이고 $W$에서 $\Lambda x_n\rightarrow y$이면 항상 $y=\Lambda x$라는 조건을 만족한다 하자. 그럼 $\Lambda$는 bounded linear map이다.
:::
::: 증명
$V\times W$에 norm $\lVert(x,y)\rVert=\lVert x\rVert+\lVert y\rVert$를 주면 $V\times W$는 Banach space이다. 주어진 조건은 $\Lambda$의 그래프 $G=\{(x,\Lambda x)\mid x\in V\}$가 $V\times W$의 닫힌집합이라는 것이다. ([\[해석학\] §거리공간과 열린집합·닫힌집합, ⁋명제 12](/ko/math/analysis/metric_spaces#prop12){: data-lid="kn9n7" }) $\Lambda$가 선형사상이므로 $G$는 부분공간이고, 완비 거리공간의 닫힌 부분공간이므로 Banach space이다. $\pr_1:G\rightarrow V$, $(x,\Lambda x)\mapsto x$는 bounded linear map이고 전단사이므로 [따름정리 7](#cor7){: data-lid="o0v59" }에 의해 $\lVert x\rVert+\lVert\Lambda x\rVert\leq C\lVert x\rVert$인 상수 $C$가 존재한다.
:::

[따름정리 8](#cor8){: data-lid="rwwri" }의 조건은 많은 경우에 바로 확인된다. 가령 Hilbert space $H$에서 선형사상 $T:H\rightarrow H$가 모든 $x,z\in H$에 대하여 $\langle Tx,z\rangle=\langle x,Tz\rangle$를 만족한다 하자. $x_n\rightarrow x$이고 $Tx_n\rightarrow y$이면 모든 $z$에 대하여

$$\langle y,z\rangle=\lim_{n\rightarrow\infty}\langle Tx_n,z\rangle=\lim_{n\rightarrow\infty}\langle x_n,Tz\rangle=\langle x,Tz\rangle=\langle Tx,z\rangle$$

이므로 $y=Tx$이다. 따라서 $T$는 연속성을 가정하지 않았음에도 bounded linear map이다.

::: 예시 9
$[0,1]$에서 연속미분가능한 복소함수들의 공간 $C^1([0,1])$과 연속인 복소함수들의 공간 $C([0,1])$에 모두 상한노름을 주고 $\Lambda f=f'$이라 하자. $f_n\rightarrow f$이고 $f_n'\rightarrow g$가 균등수렴이면 $g=f'$이므로 ([\[해석학\] §균등수렴, ⁋정리 9](/ko/math/analysis/uniform_convergence#thm9){: data-lid="9008k" }) $\Lambda$는 [따름정리 8](#cor8){: data-lid="1hrip" }의 조건을 만족한다. 그러나 $f_n(x)=x^n$이면 $\lVert f_n\rVert=1$이고 $\lVert f_n'\rVert=n$이므로 $\Lambda$는 bounded linear map이 아니다. 따라서 $C^1([0,1])$은 상한노름에 대하여 완비가 아니고, [따름정리 8](#cor8){: data-lid="dgepe" }에서 $V$가 완비라는 가정은 빠질 수 없다.

한편 $C^1([0,1])$은 norm $\lVert f\rVert'=\lVert f\rVert+\lVert f'\rVert$에 대해서는 같은 정리에 의해 Banach space이다. 항등함수 $(C^1([0,1]),\lVert-\rVert')\rightarrow(C^1([0,1]),\lVert-\rVert)$은 bounded linear map이고 전단사이지만 그 역함수는 bounded linear map이 아니다. 즉 [따름정리 7](#cor7){: data-lid="c7fvs" }에서 $W$가 완비라는 가정도 빠질 수 없다.
:::

## 발산하는 푸리에 급수

$f\in C(\mathbb{T})$의 Fourier series의 부분합 $s_n(f;x)$가 모든 점 $x$에서 $f(x)$로 수렴하는지를 생각하자. $\hat{f}(k)$의 정의를 대입하면

$$s_n(f;x)=\sum_{k=-n}^n\left(\frac{1}{2\pi}\int_{-\pi}^\pi f(t)e^{-ikt}\dd{t}\right)e^{ikx}=\frac{1}{2\pi}\int_{-\pi}^\pi f(t)D_n(x-t)\dd{t}\tag{2}$$

이다. 여기에서

$$D_n(t)=\sum_{k=-n}^ne^{ikt}=\frac{\sin(n+\frac{1}{2})t}{\sin\frac{t}{2}}$$

이고, 이를 *Dirichlet kernel*이라 부른다. 둘째 등호는 합에 $e^{it/2}-e^{-it/2}$를 곱하면 $e^{i(n+1/2)t}-e^{-i(n+1/2)t}$만이 남는다는 것에서 나오고, $t\in 2\pi\mathbb{Z}$에서 $D_n$의 값은 $2n+1$이다.

{% diagram Math/Real_Analysis/Banach_Spaces-1.svg width="29.96em" alt="Dirichlet kernel D_8의 그래프와 n에 의존하지 않는 곡선 ±1/sin(t/2)" %}

$D_n$은 우함수이고 $(2\pi)^{-1}\int_{-\pi}^\pi D_n(t)\dd{t}=1$이지만, 위의 그림과 같이 부호를 바꾸며 진동한다. 진동의 폭을 정하는 $1/\lvert\sin(t/2)\rvert$은 $n$에 의존하지 않고 $0$ 근처에서 적분가능하지 않다. $n$이 커질수록 $D_n$은 $0$에 더 가까운 곳까지 이 폭으로 진동하므로, $D_n$의 절댓값의 적분은 다음과 같이 커진다.

::: 보조정리 10
$n\rightarrow\infty$일 때 $\lVert D_n\rVert_1=\frac{1}{2\pi}\int_{-\pi}^\pi\lvert D_n(t)\rvert\dd{t}\rightarrow\infty$이다.
:::
::: 증명
$\lvert\sin(t/2)\rvert\leq\lvert t\rvert/2$이고 $\lvert D_n\rvert$은 우함수이므로

$$\begin{aligned}
\lVert D_n\rVert_1&\geq\frac{2}{\pi}\int_0^\pi\left\lvert\sin\left(n+\frac{1}{2}\right)t\right\rvert\frac{\dd{t}}{t}=\frac{2}{\pi}\int_0^{(n+1/2)\pi}\lvert\sin t\rvert\frac{\dd{t}}{t}\\
&\geq\frac{2}{\pi}\sum_{k=1}^n\frac{1}{k\pi}\int_{(k-1)\pi}^{k\pi}\lvert\sin t\rvert\dd{t}=\frac{4}{\pi^2}\sum_{k=1}^n\frac{1}{k}
\end{aligned}$$

이고, 우변은 $n\rightarrow\infty$일 때 $\infty$로 발산한다.
:::

$C(\mathbb{T})$는 상한노름에 대하여 Banach space이다. $x$를 고정하면 $f\mapsto s_n(f;x)$는 $C(\mathbb{T})$ 위의 linear functional이므로, [정리 3](#thm3){: data-lid="2d06e" }을 적용하려면 이들의 operator norm을 알면 된다.

::: 정리 11
$f\in C(\mathbb{T})$에 대하여 $Q_f=\{x\in\mathbb{R}\mid\sup_n\lvert s_n(f;x)\rvert=\infty\}$라 하자.

1. 임의의 $x\in\mathbb{R}$에 대하여, $x\in Q_f$인 $f$들의 집합은 $C(\mathbb{T})$의 dense $G_\delta$ set이다.
2. $C(\mathbb{T})$의 dense $G_\delta$ set $E$가 존재하여, 모든 $f\in E$에 대하여 $Q_f$는 $\mathbb{R}$의 dense $G_\delta$ set이다.
:::
::: 증명
1. $\Lambda_nf=s_n(f;x)$라 하자. 식 (2)와 $D_n$의 주기성에 의해 $\lvert\Lambda_nf\rvert\leq\lVert f\rVert\lVert D_n\rVert_1$이므로 $\Lambda_n\in C(\mathbb{T})^\ast$이고 $\lVert\Lambda_n\rVert\leq\lVert D_n\rVert_1$이다. 실은 등호가 성립한다. $D_n$은 실수값을 가지므로

    $$f_j(t)=\frac{jD_n(x-t)}{1+j\lvert D_n(x-t)\rvert}\qquad(j=1,2,\ldots)$$

    은 $\lVert f_j\rVert\leq 1$인 $C(\mathbb{T})$의 원소이고, $f_j(t)D_n(x-t)$는 $j\rightarrow\infty$일 때 모든 $t$에서 $\lvert D_n(x-t)\rvert$로 수렴한다. $\lvert f_j(t)D_n(x-t)\rvert\leq\lvert D_n(x-t)\rvert$이므로 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="a6ofh" }에 의해 $\Lambda_nf_j\rightarrow\lVert D_n\rVert_1$이고, $\lVert\Lambda_n\rVert\geq\lVert D_n\rVert_1$이다. [보조정리 10](#lem10){: data-lid="1a1gb" }에 의해 $\sup_n\lVert\Lambda_n\rVert=\infty$이므로 [정리 3](#thm3){: data-lid="zdjej" }에서 결론을 얻는다.
2. 첫째 결과의 집합을 $E_x$라 하고 $E=\bigcap_{x\in\mathbb{Q}}E_x$라 하자. $\mathbb{Q}$는 countable set이므로 $E$는 dense $G_\delta$ set이다. $f\in E$이면 $\mathbb{Q}\subseteq Q_f$이므로 $Q_f$는 $\mathbb{R}$에서 dense이고, $x\mapsto s_n(f;x)$는 연속이므로

    $$Q_f=\bigcap_{N=1}^\infty\bigcup_{n=1}^\infty\{x\in\mathbb{R}\mid\lvert s_n(f;x)\rvert>N\}$$

    은 $G_\delta$ set이다.
:::

[정리 11](#thm11){: data-lid="u1c1l" }의 $Q_f$는 uncountable set이다. $\mathbb{R}$의 dense $G_\delta$ set $Q=\bigcap_kU_k$가 countable set이라면 dense open subset $U_k$들과 $\mathbb{R}\setminus\{q\}$ ($q\in Q$)들의 교집합이 공집합이 되어 Baire category theorem에 모순이기 때문이다.

한편 [§정규직교기저와 푸리에 급수, ⁋명제 12](/ko/math/real_analysis/orthonormal_bases#prop12){: data-lid="u5mni" }에 의해 연속미분가능한 함수의 Fourier series는 균등수렴하므로, 이러한 함수들은 모두 $E$에 속하지 않는다. $Q_f$가 dense $G_\delta$ set이라는 것이 $Q_f$의 measure가 크다는 뜻도 아니다. $f\in L^2(\mathbb{T})$이면 $s_n(f;x)$가 a.e. $x$에서 $f(x)$로 수렴한다는 Carleson의 정리에 의해, 모든 $f\in C(\mathbb{T})$에 대하여 $m(Q_f)=0$이다.

[정리 6](#thm6){: data-lid="tupgn" }도 Fourier coefficient에 대한 결과를 준다. $\mathbb{Z}$에 discrete topology를 주면 $C_0(\mathbb{Z})$는 $\lvert n\rvert\rightarrow\infty$일 때 $c_n\rightarrow 0$인 함수 $n\mapsto c_n$들의 공간이고, [§수렴의 종류, ⁋명제 4](/ko/math/real_analysis/modes_of_convergence#prop4){: data-lid="05jx7" }에 의해 상한노름에 대하여 Banach space이다. [§정규직교기저와 푸리에 급수, ⁋명제 13](/ko/math/real_analysis/orthonormal_bases#prop13){: data-lid="elyy7" }의 첫째 결과에 의해 $f\in L^1(\mathbb{T})$이면 $\hat{f}\in C_0(\mathbb{Z})$이다.

::: 정리 12
$f\mapsto\hat{f}$는 $L^1(\mathbb{T})$에서 $C_0(\mathbb{Z})$로의 bounded linear map이고, 단사이지만 전사가 아니다.
:::
::: 증명
$\lvert\hat{f}(n)\rvert\leq\lVert f\rVert_1$이므로 이는 bounded linear map이고, 단사인 것은 [§정규직교기저와 푸리에 급수, ⁋명제 13](/ko/math/real_analysis/orthonormal_bases#prop13){: data-lid="4vjpn" }의 둘째 결과이다. 전사라면 [따름정리 7](#cor7){: data-lid="vtyzp" }에 의해 모든 $f\in L^1(\mathbb{T})$에 대하여 $\lVert f\rVert_1\leq C\sup_n\lvert\hat{f}(n)\rvert$인 상수 $C$가 존재한다. 그런데 $\widehat{D_n}(k)$는 $\lvert k\rvert\leq n$이면 $1$, 그렇지 않으면 $0$이므로 $\lVert D_n\rVert_1\leq C$가 모든 $n$에 대하여 성립하고, 이는 [보조정리 10](#lem10){: data-lid="odt9s" }에 모순이다.
:::

이 글의 정리들은 bounded linear map이 이미 주어졌을 때 그 성질을 알려주지만, 일반적인 normed space 위에 $0$이 아닌 continuous linear functional이 존재한다는 것은 이로부터 나오지 않는다. 다음 글에서는 부분공간에서 정의된 linear functional을 확장하여 이를 얻는다.

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
