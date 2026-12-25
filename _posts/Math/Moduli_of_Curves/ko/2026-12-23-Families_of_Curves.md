---
title: "곡선의 family"
description: "Smooth curve의 family를 정의하고 genus 0과 1의 family를 살펴본다. Genus가 2 이상인 곡선의 automorphism group이 임의의 표수에서 유한함을 증명하고, 3g-3을 여러 방법으로 계산한 뒤, fine moduli space가 존재하지 않음을 보인다."
excerpt: "Genus가 2 이상인 곡선의 automorphism과 3g-3개의 parameter"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/families_of_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 1

published: false
---

[\[스택\] §모듈라이 공간](/ko/math/stacks/moduli_spaces){: data-lid="ogmvl" }에서 우리는 기하학적 대상들의 family를 담는 moduli functor를 정의하고, 타원곡선의 경우에 이를 coarse moduli space와 moduli stack으로 실현하였다. 타원곡선은 방정식을 직접 적을 수 있었기 때문에 이 과정을 모두 손으로 계산할 수 있었으나, 일반적인 genus $g$의 곡선에는 그러한 방정식이 없다. 이 카테고리의 목표는 genus $g$의 곡선들의 moduli space를 구성하고 그 기하를 살펴보는 것이다. 

이번 글에서는 smooth curve의 경우에 분류하려는 대상, 곧 곡선의 family를 정하고, 그로부터 바로 알 수 있는 것들을 정리한다. 핵심적인 것은 두 가지로, genus가 $2$ 이상인 곡선의 automorphism group이 유한하다는 것과, 이러한 곡선이 $3g-3$개의 parameter에 의존한다는 것이다. 

이 카테고리에서 $\mathbb{K}$는 algebraically closed field이고, 그 표수는 따로 적지 않는 한 임의이다. 모든 scheme은 $\mathbb{K}$ 위의 scheme이며, family의 base는 locally Noetherian이라 가정한다. 

## Smooth curve의 family

이 글에서 *곡선*이란 smooth connected projective scheme $C$로서 차원이 $1$인 것을 뜻하며, 그 genus는 $g=h^1(C,\mathcal{O}_C)=h^0(C,\omega_C)$이다. 곡선들이 움직이는 것은 다음과 같이 적는다. 

::: 정의 1
Scheme $T$ 위의 genus $g$의 *smooth curve의 family*란, smooth proper morphism $\pi:\mathcal{C}\rightarrow T$로서 $T$의 모든 geometric point $\bar{t}$ 위의 fiber $\mathcal{C}_{\bar{t}}$가 genus $g$의 곡선인 것이다. 두 family $\mathcal{C}\rightarrow T$와 $\mathcal{C}'\rightarrow T$ 사이의 isomorphism은 $T$-scheme으로서의 isomorphism이다. 
:::

Smooth morphism과 proper morphism은 모두 base change에 대하여 닫혀 있고 geometric fiber는 base change로 바뀌지 않으므로, $u:T'\rightarrow T$에 대하여 $\mathcal{C}\times_TT'\rightarrow T'$은 다시 family이다. 따라서 각각의 $T$에 $T$ 위의 family들과 이들 사이의 isomorphism들이 이루는 groupoid를 대응시키는 moduli functor를 얻으며 ([\[스택\] §모듈라이 공간, ⁋정의 1](/ko/math/stacks/moduli_spaces#def1){: data-lid="vjbkm" }), 이를 $\mathcal{M}_g$로 적는다. 

가장 많은 family를 주는 방법은 방정식의 계수를 움직이는 것이다. $d\geq1$에 대하여 $d$차 homogeneous polynomial $F\in\mathbb{K}[\x_0,\x_1,\x_2]_d$들의 projective space를 $\mathbb{P}^N$이라 하면 $N=d(d+3)/2$이다. 짝 $(F,p)$ 가운데 $F$와 그 partial derivative가 모두 $p$에서 소멸하는 것들은 $\mathbb{P}^N\times\mathbb{P}^2$의 closed subset을 이루고, 그 $\mathbb{P}^N$에서의 image 또한 closed이다. 이 image의 complement를 $U$라 하면

$$\mathcal{C}=\{(F,p)\in U\times\mathbb{P}^2\mid F(p)=0\}\rightarrow U$$

는 Jacobian criterion에 의하여 smooth이고 ([\[스킴\] §매끄러운 사상과 에탈 사상, ⁋정리 4](/ko/math/scheme_theory/smooth_and_etale_morphisms#thm4){: data-lid="m0ifv" }), 그 fiber들은 genus $(d-1)(d-2)/2$의 smooth plane curve이다. 이 family에는 $U$의 서로 다른 점 위에 isomorphic한 곡선이 무수히 많이 놓인다. $\PGL_3$의 원소로 좌표를 바꾸어 얻어지는 곡선들이 모두 isomorphic하기 때문이다. 

비슷하게, $\operatorname{char}\mathbb{K}\neq2$일 때 계수 $a=(a_0,\ldots,a_{2g+2})$를 움직이는 식

$$\y^2=h_a(\x)=a_0+a_1\x+\cdots+a_{2g+2}\x^{2g+2}$$

은 hyperelliptic curve들의 family를 준다. $h_a$를 $2g+2$차 binary form으로 보았을 때 $\mathbb{P}^1$에서 서로 다른 $2g+2$개의 해를 갖는 $a$들의 open subset을 $U\subseteq\mathbb{A}^{2g+3}$이라 하고, $U$ 위에서 $\y^2=h_a(\x)$와 $\w^2=\z^{2g+2}h_a(1/\z)$를 $\z=1/\x$, $\w=\y/\x^{g+1}$로 붙이자. 이렇게 얻어진 $\mathcal{C}$는 $\mathbb{P}^1_U$ 위에서 finite이므로 $U$ 위에서 proper이고, $2\y$와 $h_a'$이 동시에 소멸하는 점이 없으므로 $U$ 위에서 smooth이다. 또 $p:\mathcal{C}\rightarrow\mathbb{P}^1_U$에 대하여 $p_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}\oplus\mathcal{O}(-g-1)\y$이므로, 각 fiber에서 $h^0(\mathcal{O})=1$이고 $h^1(\mathcal{O})=h^1(\mathbb{P}^1,\mathcal{O}(-g-1))=g$이다. 

## Genus 0과 1

Genus가 낮은 경우에는 fiber를 모두 적을 수 있다. Genus $0$의 곡선 $C$와 점 $p\in C$에 대하여 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋명제 3](/ko/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="iy6py" }을 적용하면 $\ell(p)=2$이므로 $p$에서만 simple pole을 갖는 rational function이 존재하고, 이는 degree $1$의 morphism $C\rightarrow\mathbb{P}^1$, 곧 isomorphism을 정의한다. 따라서 genus $0$의 family의 geometric fiber는 모두 $\mathbb{P}^1$이다. 그러나 이로부터 family가 $\mathbb{P}^1\times T$라는 결론이 나오지는 않는다. Rank $2$의 vector bundle $\mathcal{E}$의 projectivization $\mathbb{P}(\mathcal{E})\rightarrow T$는 모두 genus $0$의 family이고, Hirzebruch surface $\mathbb{P}(\mathcal{O}\oplus\mathcal{O}(1))\rightarrow\mathbb{P}^1$은 $\mathbb{P}^1\times\mathbb{P}^1$과 isomorphic하지 않다. 이 family들은 적어도 $T$에서 Zariski-local하게는 trivial하지만, 일반적으로는 이마저도 성립하지 않는다. 

::: 예시 2
$\operatorname{char}\mathbb{K}\neq2$라 하고, $T=\Spec\mathbb{K}[s,s^{-1},t,t^{-1}]$ 위의 family

$$\mathcal{C}=\{\x^2=s\y^2+t\z^2\}\subseteq\mathbb{P}^2\times T\rightarrow T$$

를 생각하자. $s$와 $t$가 가역이므로 모든 fiber는 smooth conic이다. $\mathcal{C}$의 generic fiber는 $\mathbb{K}(s,t)$-point를 갖지 않는다. 만일 이러한 점이 있다면 분모와 공약수를 없애 $x^2=sy^2+tz^2$을 만족하고 모두 $t$로 나누어지지는 않는 $x,y,z\in\mathbb{K}(s)[t]$를 얻는다. 여기에 $t=0$을 대입하면 $\mathbb{K}(s)$에서 $x(0)^2=sy(0)^2$인데, $s$는 $\mathbb{K}(s)$의 제곱이 아니므로 $x(0)=y(0)=0$이다. 그럼 $x$와 $y$는 $t$로 나누어지고 $tz^2=x^2-sy^2$은 $t^2$으로 나누어지므로, $z$ 또한 $t$로 나누어져 모순이다. 

따라서 $\mathcal{C}$의 generic fiber는 $\mathbb{P}^1_{\mathbb{K}(s,t)}$와 isomorphic하지 않고, $\mathcal{C}$는 $T$의 어떠한 nonempty open subset 위에서도 $\mathbb{P}^1$과의 곱이 아니다. 한편 étale cover $S=T[\sqrt{s}]\rightarrow T$로 당기면 방정식은 $(\x-\sqrt{s}\y)(\x+\sqrt{s}\y)=t\z^2$이 되므로, 

$$[u:v]\mapsto\bigl(\x-\sqrt{s}\y,\x+\sqrt{s}\y,\z\bigr)=(tu^2,v^2,uv)$$

이 isomorphism $\mathbb{P}^1\times S\cong\mathcal{C}\times_TS$를 정의한다. 
:::

즉 이 family의 모든 geometric fiber는 서로 isomorphic하고 étale cover 위에서는 constant family이지만, 그 자체는 constant family가 아니다. [\[스택\] §모듈라이 공간, ⁋명제 4](/ko/math/stacks/moduli_spaces#prop4){: data-lid="cqj48" }에 의하여 $\mathcal{M}_0$은 fine moduli space를 갖지 않으며, 그 원인은 $\Aut(\mathbb{P}^1)=\PGL_2$에 있다. 

Genus $1$의 경우, 곡선 $C$에 점 $p$를 하나 정하면 타원곡선 $(C,p)$가 되고, 이들의 family는 [\[스택\] §모듈라이 공간, §§타원곡선](/ko/math/stacks/moduli_spaces#타원곡선){: data-lid="q3zwt" }에서 살펴보았다. 점을 정하지 않은 $C$는 group structure의 translation들을 automorphism으로 가지므로, $\Aut(C)$는 $\mathbb{P}^1$의 경우와 같이 양의 차원의 algebraic group이다. 이를 infinitesimal하게 보면, $\mathcal{T}_C=\omega_C^\vee$의 degree가 $2-2g$이므로

$$h^0(\mathbb{P}^1,\mathcal{T}_{\mathbb{P}^1})=h^0(\mathbb{P}^1,\mathcal{O}(2))=3,\qquad h^0(C,\mathcal{T}_C)=h^0(C,\mathcal{O}_C)=1\quad(g=1)$$

이다. Genus가 $2$ 이상이면 $\mathcal{T}_C$의 degree가 음수이므로 상황이 달라진다. 

## Automorphism group의 유한성

$g\geq2$이면 $\deg\mathcal{T}_C=2-2g<0$이므로

$$H^0(C,\mathcal{T}_C)=0$$

이다. $\mathcal{T}_C$의 global section은 infinitesimal automorphism이므로, 이 식은 $\Aut(C)$의 tangent space가 $0$이라는 말이다. 이로부터 $\Aut(C)$가 유한하다는 것을 얻으려면 $\Aut(C)$가 finite type의 algebraic group이라는 것을 알아야 하며, 이를 위해 $C$를 canonical하게 projective space에 넣는다. 우선 다음이 필요하다. 

::: 보조정리 3
Genus $g$의 곡선 $C$와 그 위의 line bundle $\mathcal{L}$에 대하여 다음이 성립한다. 

1. $\deg\mathcal{L}\geq2g-1$이면 $H^1(C,\mathcal{L})=0$이고 $h^0(C,\mathcal{L})=\deg\mathcal{L}+1-g$이다. 
2. $\deg\mathcal{L}\geq2g$이면 $\mathcal{L}$은 globally generated이다. 
3. $\deg\mathcal{L}\geq2g+1$이면 $\mathcal{L}$은 very ample이다. 
:::
::: 증명
$\deg\mathcal{L}\geq2g-1$이면 $\omega_C\otimes\mathcal{L}^\vee$의 degree가 음수이므로 $H^1(C,\mathcal{L})\cong H^0(C,\omega_C\otimes\mathcal{L}^\vee)^\ast=0$이고, 첫째 주장은 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋명제 3](/ko/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="t3vru" }에서 나온다. 이제 $E$를 $C$ 위의 effective divisor로서 $\deg\mathcal{L}-\deg E\geq2g-1$인 것이라 하면, $H^1(C,\mathcal{L}(-E))=0$이므로 restriction

$$H^0(C,\mathcal{L})\rightarrow H^0(E,\mathcal{L}\vert_E)$$

는 전사이다. 둘째 주장은 $E=p$인 경우이다. 셋째 주장의 경우 $E=p+q$를 택하면, $p\neq q$일 때에는 $H^0(C,\mathcal{L})$이 두 점을 분리하고 $p=q$일 때에는 $p$에서의 tangent vector를 분리한다는 것을 얻으므로 [\[대수다양체\] §고다이라 소멸정리, ⁋명제 5](/ko/math/algebraic_varieties/kodaira_vanishing#prop5){: data-lid="nk6ny" }에 의하여 $\mathcal{L}$은 very ample이다. 
:::

$g\geq2$이면 $\deg\omega_C^{\otimes3}=6g-6\geq2g+1$이므로 $\omega_C^{\otimes3}$은 very ample이다. $\omega_C$는 $C$만으로 정해지므로 $C$의 automorphism은 이 embedding에 act한다. 

::: 정리 4
$g\geq2$인 곡선 $C$의 automorphism group $\Aut(C)$는 유한하다. 
:::
::: 증명
$V=H^0(C,\omega_C^{\otimes3})$이라 하고, $\omega_C^{\otimes3}$이 정의하는 closed embedding을 통해 $C$를 $P=\mathbb{P}(V^\ast)$의 closed subvariety로 보자. $C$는 $P$의 어떠한 hyperplane에도 포함되지 않는다. $V$의 $0$이 아닌 원소는 $C$ 위에서 항등적으로 $0$이 아니기 때문이다. 이로부터 다음을 얻는다. 

> 선형사상 $B:V^\ast\rightarrow V^\ast$에 대하여, $C$의 모든 점이 $B$의 eigenvector로 나타내어진다면 $B$는 스칼라이다. 

실제로 이 경우 $C$는 $B$의 유한히 많은 eigenspace들의 projectivization의 합집합에 포함되고, $C$가 irreducible이므로 그 가운데 하나에 포함된다. 이 eigenspace가 $V^\ast$ 전체가 아니면 $C$를 포함하는 hyperplane이 존재하므로 모순이다. 

$\sigma\in\Aut(C)$는 $\omega_C$의 section을 pullback하므로 $V$에 act하고, 이로부터 $\sigma$를 $P$의 automorphism으로 연장하는 $\rho(\sigma)\in\PGL(V^\ast)$를 얻는다. 거꾸로 $A\in\PGL(V^\ast)$가 $A(C)=C$를 만족한다면, $\sigma=A\vert_C$에 대하여 $A^{-1}\rho(\sigma)$는 $C$의 모든 점을 고정하므로 위의 관찰에 의하여 $A=\rho(\sigma)$이다. 따라서 $\rho$는 $\Aut(C)$와 

$$G=\{A\in\PGL(V^\ast)\mid A(C)=C\}$$

사이의 group isomorphism이다. $C$가 irreducible이고 $1$차원이므로 $A(C)=C$는 $A(C)\subseteq C$와 같고, 이는 $C$의 homogeneous ideal의 generator $f_1,\ldots,f_r$에 대하여 $f_i\circ A$가 다시 $C$ 위에서 $0$이라는 조건이다. 이는 $A$의 성분들에 대한 polynomial들로 주어지므로 $G$는 $\PGL(V^\ast)$의 closed subgroup이다. 따라서 $\dim G=0$임을 보이면 충분하다. 

$\dim G>0$이라 가정하고 $G$를 reduced scheme으로 보자. $G\times C$는 reduced이고 그 closed point들은 action $G\times C\rightarrow P$에 의하여 $C$로 옮겨지므로, 이 action은 $G\times C\rightarrow C$를 정의한다. $T_eG$의 $0$이 아닌 원소를 morphism $v:\Spec\mathbb{K}[\epsilon]\rightarrow G$로 보면, $v$는 $1+\epsilon B$로 나타내어지고 $B\in\End(V^\ast)$는 스칼라가 아니다. $v$를 따라 action을 당기면 $C[\epsilon]=C\times\Spec\mathbb{K}[\epsilon]$의 $\mathbb{K}[\epsilon]$ 위의 automorphism $\theta$를 얻고, $\theta$는 $\epsilon=0$에서 identity이다. 그럼 $\theta$는 $f\mapsto f+\epsilon\delta(f)$의 꼴이고, 곱을 보존한다는 조건은 $\delta$가 derivation이라는 것이므로 $\delta\in H^0(C,\mathcal{T}_C)=0$이다. 즉 $\theta$는 identity이다. 

이제 open subset $W\subseteq C$ 위에서 포함사상 $C\rightarrow P$를 morphism $\widetilde{x}:W\rightarrow V^\ast\setminus\{0\}$으로 lift하자. $\theta$가 identity라는 것은 $W[\epsilon]$ 위의 가역함수 $a+\epsilon c$가 존재하여 $(1+\epsilon B)\widetilde{x}=(a+\epsilon c)\widetilde{x}$라는 것이고, 이로부터 $a=1$이고 $B\widetilde{x}=c\widetilde{x}$이다. 즉 $C$의 모든 점은 $B$의 eigenvector로 나타내어지므로, 앞의 관찰에 의하여 $B$는 스칼라가 되어 모순이다. 
:::

이 증명은 표수에 대한 가정을 쓰지 않는다. $\mathbb{K}=\mathbb{C}$인 경우에는 Riemann–Hurwitz 공식으로부터 더 강한 결과인 $\lvert\Aut(C)\rvert\leq84(g-1)$을 얻으나 ([\[리만 곡면\] §Canonical map, ⁋따름정리 11](/ko/math/riemann_surfaces/canonical_maps#cor11){: data-lid="8x8o4" }), 양의 표수에서는 wild ramification 때문에 이 부등식이 일반적으로는 성립하지 않는다. 

::: 예시 5
$p\geq5$를 소수라 하고 $\operatorname{char}\mathbb{K}=p$라 하자. $\x^p-\x$는 multiple root를 갖지 않으므로 $\y^2=\x^p-\x$는 genus $g=(p-1)/2$의 곡선 $C$를 정의한다. $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\GL_2(\mathbb{F}_p)$와 $e^2=\det A$인 $e\in\mathbb{K}$에 대하여

$$(x,y)\mapsto\left(\frac{ax+b}{cx+d},\frac{ey}{(cx+d)^{(p+1)/2}}\right)$$

를 생각하자. $a,b,c,d\in\mathbb{F}_p$이므로 $(ax+b)^p=ax^p+b$이고 $(cx+d)^p=cx^p+d$이다. 따라서

$$\left(\frac{ax+b}{cx+d}\right)^p-\frac{ax+b}{cx+d}=\frac{(ax^p+b)(cx+d)-(ax+b)(cx^p+d)}{(cx+d)^{p+1}}=\frac{(ad-bc)(x^p-x)}{(cx+d)^{p+1}}$$

이고, 위의 식은 $C$의 automorphism을 정의한다. 이러한 짝 $(A,e)$는 $2\lvert\GL_2(\mathbb{F}_p)\rvert$개이다. $(A,e)$가 identity를 정의하는 것은 $A$가 스칼라 $\lambda\in\mathbb{F}_p^\times$이고 $e=\lambda^{(p+1)/2}$인 것과 같고, $\lambda^{p+1}=\lambda^2=\det A$이므로 이러한 짝은 정확히 $p-1$개이다. 따라서 $\Aut(C)$는 order가

$$\frac{2(p^2-1)(p^2-p)}{p-1}=2p(p^2-1)$$

인 subgroup을 갖는다. $p=5$이면 $g=2$이고 이 값은 $240$이며, $p=7$이면 $g=3$이고 $672$이다. 이들은 각각 $84(g-1)=84$와 $168$보다 크다. 일반적으로 $2p(p^2-1)$은 $g=(p-1)/2$에 대한 삼차식이므로 $84(g-1)$과 같은 일차식으로는 bound되지 않는다. 
:::

[정리 4](#thm4){: data-lid="dlytw" }의 증명에서 쓴 논증은 family에서도 의미를 갖는다. $H^0(C,\mathcal{T}_C)=0$은 automorphism이 연속적으로 움직이지 못한다는 뜻이므로, family의 automorphism은 fiber 하나에서의 값으로 결정되어야 한다. 

::: 명제 6
$g\geq2$이고 $T$가 connected라 하자. $\pi:\mathcal{C}\rightarrow T$를 genus $g$의 smooth curve의 family, $\alpha$를 그 $T$-automorphism이라 하자. 만일 어떤 점 $t\in T$에 대하여 $\alpha$의 fiber $\mathcal{C}_t$로의 restriction이 identity이면 $\alpha=\id_\mathcal{C}$이다. 
:::
::: 증명
$\pi$가 separated이므로 $\alpha$와 $\id_\mathcal{C}$가 일치하는 가장 큰 subscheme $Z\subseteq\mathcal{C}$는 closed이다. $\alpha$의 $\mathcal{C}_t$로의 restriction이 identity인 점 $t$들의 집합을 $E$라 하자. 

우선 $E$는 closed이다. $\mathcal{C}_t$가 reduced이므로 $t\in E$인 것은 집합으로서 $\mathcal{C}_t\subseteq Z$인 것과 같고, 따라서 $T\setminus E=\pi(\mathcal{C}\setminus Z)$이다. $\pi$는 flat이고 finite type이므로 이는 open이다. ([\[스킴\] §평탄사상, ⁋명제 18](/ko/math/scheme_theory/flat_morphisms#prop18){: data-lid="fu4af" }) 

다음으로 $E$가 open임을 보이자. $t\in E$라 하고 $A=\mathcal{O}_{T,t}$의 maximal ideal을 $\mathfrak{m}$, $A_n=A/\mathfrak{m}^{n+1}$, $\mathcal{C}_n=\mathcal{C}\times_T\Spec A_n$이라 하자. $\alpha$의 $\mathcal{C}_n$으로의 restriction $\alpha_n$이 identity임을 $n$에 대한 귀납법으로 보인다. $n=0$이면 가정이다. $\alpha_{n-1}$이 identity라 하고 $I=\mathfrak{m}^n/\mathfrak{m}^{n+1}$이라 하면, $\mathcal{C}_n$이 $A_n$ 위에서 flat이므로 $\mathcal{C}_{n-1}\subseteq\mathcal{C}_n$의 ideal은 $I\otimes_{\kappa(t)}\mathcal{O}_{\mathcal{C}_t}$이다. $f\mapsto\alpha_n^\sharp(f)-f$는 이 ideal에 값을 갖고, $I^2=0$과 $\mathfrak{m}I=0$으로부터 derivation $\mathcal{O}_{\mathcal{C}_t}\rightarrow I\otimes_{\kappa(t)}\mathcal{O}_{\mathcal{C}_t}$를 정의한다. 이는 $H^0(\mathcal{C}_t,\mathcal{T}_{\mathcal{C}_t})\otimes_{\kappa(t)}I$의 원소이며, 이 공간은 $\kappa(t)$의 algebraic closure로 base change하였을 때 $0$이므로 $0$이다. 따라서 $\alpha_n$은 identity이다. 

이로부터 모든 $n$에 대하여 $\mathcal{C}_n\subseteq Z$이다. $Z$의 ideal sheaf를 $\mathcal{J}$라 하고 $x\in\mathcal{C}_t$라 하면 $\mathcal{J}_x\subseteq\bigcap_n\mathfrak{m}^n\mathcal{O}_{\mathcal{C},x}=0$이다. ([\[가환대수학\] §부풀림 대수, ⁋따름정리 8](/ko/math/commutative_algebra/blowup_algebra#cor8){: data-lid="dn7vo" }) $\mathcal{J}$가 coherent이므로 $\mathcal{C}_t$의 어떤 open neighborhood에서 $\mathcal{J}=0$이고, $\pi$가 closed map이므로 이 neighborhood는 $t$의 어떤 open neighborhood $U$에 대한 $\pi^{-1}(U)$를 포함한다. 따라서 $U\subseteq E$이다. 

$T$가 connected이고 $E\neq\emptyset$이므로 $E=T$이다. 그럼 위의 논의에 의하여 $\mathcal{C}$ 전체에서 $\mathcal{J}=0$이고, $\alpha=\id_\mathcal{C}$이다. 
:::

특히 $T$가 $\mathbb{K}$-point $t$를 갖는 connected scheme이면, constant family $C\times T$의 $T$-automorphism은 모두 $\Aut(C)$의 원소에서 온다. $t$에서의 값 $a\in\Aut(C)$에 대하여 $\alpha\circ(a\times\id_T)^{-1}$에 [명제 6](#prop6){: data-lid="txdwy" }을 적용하면 된다. $g\leq1$인 경우에는 이것이 성립하지 않는다. 가령 $T=\mathbb{G}_m$ 위의 $\mathbb{P}^1\times T$는 automorphism $([\x_0:\x_1],t)\mapsto([\x_0:t\x_1],t)$를 갖는다. 

## 3g-3의 계산

이제 genus $g$의 곡선이 몇 개의 parameter에 의존하는지 세어보자. Moduli space가 존재한다면 그 차원에 해당하는 수이다. 아직 moduli space를 구성하지 않았으므로 아래의 계산들 가운데 엄밀한 의미를 갖는 것은 첫째 것뿐이지만, 서로 다른 방법으로 센 수들이 일치하는 것은 이 수가 곡선의 고유한 양임을 보여준다. 

첫째 방법은 deformation을 보는 것이다. 곡선 $C$의 first-order deformation, 즉 $\mathbb{K}[\epsilon]$ 위의 flat family 가운데 central fiber가 $C$와 identify된 것들은 $H^1(C,\mathcal{T}_C)$로 분류되고, deformation을 연장하는 데 대한 obstruction은 $H^2(C,\mathcal{T}_C)$에 놓인다. ([\[스킴\] §변형이론과 여접 복합체, ⁋따름정리 14](/ko/math/scheme_theory/deformation_theory#cor14){: data-lid="k8oaz" }) 

::: 명제 7
Genus $g$의 곡선 $C$에 대하여 $H^2(C,\mathcal{T}_C)=0$이고 

$$h^1(C,\mathcal{T}_C)-h^0(C,\mathcal{T}_C)=3g-3$$

이다. 특히 $g\geq2$이면 $H^1(C,\mathcal{T}_C)\cong H^0(C,\omega_C^{\otimes2})^\ast$의 차원은 $3g-3$이고, $g=1$이면 $h^1(C,\mathcal{T}_C)=1$, $g=0$이면 $h^1(C,\mathcal{T}_C)=0$이다. 
:::
::: 증명
$C$는 $1$차원이므로 $H^2(C,\mathcal{T}_C)=0$이다. ([\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋보조정리 2](/ko/math/algebraic_varieties/riemann_roch_theorem#lem2){: data-lid="nm33w" }) $\mathcal{T}_C$의 degree가 $2-2g$이므로 $\rchi(\mathcal{T}_C)=(2-2g)+1-g=3-3g$이고, 이로부터 위의 식을 얻는다. 나머지 주장은 $h^0(C,\mathcal{T}_C)$가 $g\geq2$, $g=1$, $g=0$인 경우에 각각 $0$, $1$, $3$이라는 것과 Serre duality에서 나온다. 
:::

이 계산은 모든 genus와 모든 표수에서 성립한다. $g\leq1$이면 parameter의 수에서 $\Aut(C)$의 차원을 뺀 값이 $3g-3$이므로, 곡선들의 moduli는 stack으로 볼 때 언제나 $3g-3$차원이 될 것이다. 

Family $\pi:\mathcal{C}\rightarrow T$와 $\mathbb{K}$-point $t\in T$가 주어지면, tangent vector $\Spec\mathbb{K}[\epsilon]\rightarrow T$를 따라 $\mathcal{C}$를 당겨 $\mathcal{C}_t$의 first-order deformation을 얻는다. 이렇게 정의되는 선형사상

$$\operatorname{KS}_t:T_tT\rightarrow H^1(\mathcal{C}_t,\mathcal{T}_{\mathcal{C}_t})$$

을 family의 *Kodaira–Spencer map*이라 부른다. 이는 $T$의 각각의 방향으로 곡선이 실제로 얼마나 변하는지를 재는 것으로, constant family의 Kodaira–Spencer map은 $0$이다. 

둘째 방법은 Riemann의 원래 계산이다. $\mathbb{K}=\mathbb{C}$라 하고 $d\geq2g+1$을 고정하자. 곡선 $C$와 degree $d$의 morphism $f:C\rightarrow\mathbb{P}^1$의 짝을 두 가지로 센다. 일반적인 $f$의 branch point는 모두 simple이고, 이 경우 그 개수는 Riemann–Hurwitz 공식에 의하여 $2g-2+2d$이고, branch point들을 고정하면 이러한 $f$는 유한개이다. ([\[리만 곡면\] §Monodromy와 분기 덮개, ⁋정리 5](/ko/math/riemann_surfaces/monodromy#thm5){: data-lid="57c3x" }) 따라서 짝 $(C,f)$는 $2g-2+2d$개의 parameter에 의존한다. 한편 $C$를 고정하면, $f$를 주는 것은 degree $d$의 line bundle $\mathcal{L}$과 공통된 zero를 갖지 않는 두 section을 스칼라배를 제외하고 주는 것과 같다. $\mathcal{L}$은 $g$차원의 Jacobian만큼 움직이고 $h^0(C,\mathcal{L})=d+1-g$이므로, $f$는 

$$g+2(d+1-g)-1=2d+1-g$$

개의 parameter에 의존한다. 따라서 $C$ 자체의 parameter의 개수는 $(2g-2+2d)-(2d+1-g)=3g-3$이다. 

셋째 방법은 방정식을 세는 것으로, genus가 낮은 경우에만 가능하다. $g\geq3$이고 $C$가 hyperelliptic이 아니라 하자. 임의의 $p,q\in C$에 대하여 $\ell(p+q)=1$이므로 $\ell(K_C-p-q)=g-2$이고, [보조정리 3](#lem3){: data-lid="l985x" }에서와 같이 $\omega_C$는 very ample이 되어 canonical embedding $C\subseteq\mathbb{P}^{g-1}$을 준다. 이 embedding은 $\PGL_g$의 원소를 제외하고 유일하므로, canonical curve의 방정식들을 센 뒤 $\dim\PGL_g=g^2-1$을 빼면 된다. $g=3$이면 canonical curve는 smooth plane quartic이고, 거꾸로 smooth plane quartic은 $\omega_C\cong\mathcal{O}_C(1)$이므로 canonical curve이다. ([\[대수다양체\] §표준선다발, ⁋예시 10](/ko/math/algebraic_varieties/canonical_bundle#ex10){: data-lid="613r8" }) Quartic들은 $14$차원의 projective space를 이루므로 parameter의 개수는 $14-8=6$이다. $g=4$이면 canonical curve는 $\mathbb{P}^3$의 quadric 하나와 cubic 하나의 complete intersection이다. Quadric은 $9$차원의 projective space에서, cubic은 이 quadric의 배수들을 제외한 $20-4-1=15$차원의 projective space에서 고르므로 parameter의 개수는 $9+15-15=9$이다. $g=5$이면 $\mathbb{P}^4$의 세 quadric의 complete intersection을 생각한다. $\mathbb{P}^4$의 quadric들은 $15$차원의 벡터공간을 이루고 세 quadric이 생성하는 부분공간은 $\Gr(3,15)$의 점이므로, parameter의 개수는 $3\cdot12-24=12$이다. 세 경우 모두 $3g-3$과 일치한다. 

이 방법은 $g\geq6$에서는 작동하지 않는다. Degree $d_1,\ldots,d_{g-2}\geq2$인 hypersurface들의 complete intersection $C\subseteq\mathbb{P}^{g-1}$에 대하여 $\omega_C\cong\mathcal{O}_C(\sum d_i-g)$이므로, 이것이 canonical curve이려면 $\sum d_i=g+1$이어야 한다. 그런데 $\sum d_i\geq2(g-2)$이므로 $g\leq5$이다. 비슷하게 smooth plane curve들의 parameter의 개수 $d(d+3)/2-8$은 $d=5$이면 $g=6$에서 $12<15$이고 $d=6$이면 $g=10$에서 $19<27$이므로, 일반적인 곡선은 이러한 방정식을 갖지 않는다. 

특수한 곡선들의 parameter의 개수 또한 deformation으로부터 읽어낼 수 있다. 

::: 예시 8
$\operatorname{char}\mathbb{K}\neq2$라 하고, $\y^2=h(\x)$가 정의하는 genus $g\geq2$의 hyperelliptic curve $C$와 그 involution $\iota:(x,y)\mapsto(x,-y)$를 생각하자. 여기서 $h$는 multiple root를 갖지 않는 $2g+2$차 polynomial이다. $\dd{x}/y$는 유한한 점들에서 zero와 pole을 갖지 않는 1-form이고, 무한대의 두 점 $\infty_+,\infty_-$에서 각각 order $g-1$의 zero를 갖는다. $\omega_C^{\otimes2}$의 rational section을 $(f_0(x)+f_1(x)y)(\dd{x}/y)^2$으로 적으면, 이것이 regular한 것은 $\iota$에 대하여 invariant인 부분 $f_0(\dd{x}/y)^2$과 anti-invariant인 부분 $f_1y(\dd{x}/y)^2$이 모두 regular한 것과 같다. 유한한 점들에서 이는 $f_0$과 $f_1$이 polynomial이라는 것이다. $f_1y$의 경우, $h$의 해에 해당하는 점에서 $y$의 order는 $1$이고 $f_1$의 order는 짝수이므로 $f_1$은 pole을 가질 수 없다. 무한대에서 $x$와 $y$는 각각 order $1$과 $g+1$의 pole을 가지므로 조건은 

$$\deg f_0\leq2g-2,\qquad\deg f_1\leq(2g-2)-(g+1)=g-3$$

이다. 따라서 $H^0(C,\omega_C^{\otimes2})$는 $2g-1$차원의 invariant subspace와 $g-2$차원의 anti-invariant subspace의 합이고, 이들의 합은 $3g-3$이다. 

Serre duality에 의하여 $H^1(C,\mathcal{T}_C)$의 $\iota$에 대한 invariant subspace는 $2g-1$차원이다. $H^0(C,\mathcal{T}_C)=0$이므로 이는 $\iota$가 연장되는 first-order deformation들의 공간이며, 그 차원은 $\mathbb{P}^1$의 branch point $2g+2$개를 $\PGL_2$를 제외하고 고르는 parameter의 개수 $(2g+2)-3$과 같다. $g=2$이면 이는 $H^1(C,\mathcal{T}_C)$ 전체이고, $g\geq3$이면 $\iota$가 연장되지 않는 deformation이 존재한다. 
:::

## Fine moduli space의 부재

$g\geq2$이면 곡선의 automorphism group은 유한하지만 항상 trivial한 것은 아니다. 가령 hyperelliptic curve는 hyperelliptic involution을 갖는다. 표수가 $2$인 경우에도 $\y^2+\y=\x^{2g+1}$이 정의하는 곡선은 automorphism $(x,y)\mapsto(x,y+1)$을 가지며, 앞에서와 같이 $\z=1/\x$, $\w=\y/\x^{g+1}$로 붙이면 $\w^2+\z^{g+1}\w=\z$이므로 smooth이고 $h^1(\mathcal{O})=h^1(\mathbb{P}^1,\mathcal{O}(-g-1))=g$이다. 이제 nontrivial automorphism을 갖는 곡선 하나로부터 언제나 [\[스택\] §모듈라이 공간, ⁋명제 4](/ko/math/stacks/moduli_spaces#prop4){: data-lid="svwm4" }의 가정을 만족하는 family가 만들어짐을 보인다. 

::: 정리 9
Genus $g\geq2$의 곡선 $C$가 nontrivial automorphism을 갖는다 하자. 그럼 $1$차원 smooth connected affine scheme $T$와 $T$ 위의 genus $g$의 smooth curve의 family $\pi:\mathcal{C}\rightarrow T$, 그리고 finite étale surjection $q:S\rightarrow T$가 존재하여, $\mathcal{C}\times_TS\cong C\times S$이지만 $\mathcal{C}\not\cong C\times T$이다. 특히 모든 $g\geq2$에 대하여 moduli functor $\mathcal{M}_g$는 fine moduli space를 갖지 않는다. 
:::
::: 증명
[정리 4](#thm4){: data-lid="mubfz" }에 의하여 $\Aut(C)$는 유한하므로, 소수 order $m$을 갖는 원소 $\gamma\in\Aut(C)$를 택할 수 있다. $G=\langle\gamma\rangle\cong\mathbb{Z}/m$이라 하자. $m\neq\operatorname{char}\mathbb{K}$이면 $S=T=\mathbb{G}_m$과 $q(s)=s^m$을 택하고, primitive $m$-th root of unity $\zeta$에 대하여 $\gamma$가 $S$에 $s\mapsto\zeta s$로 act하도록 하자. $m=\operatorname{char}\mathbb{K}$이면 $S=T=\mathbb{A}^1$과 $q(s)=s^m-s$를 택하고 $\gamma$가 $s\mapsto s+1$로 act하도록 하자. 두 경우 모두 $q$는 finite étale이고, $(\gamma^k,s)\mapsto(s,\gamma^ks)$는 isomorphism $G\times S\cong S\times_TS$를 정의한다. 

$G$가 $S\times C$에 $\gamma(s,x)=(\gamma s,\gamma x)$로 act하도록 하자. $C$의 임의의 $G$-orbit은 유한집합이고 $C$가 projective이므로, 이 orbit을 포함하는 affine open subset $V\subseteq C$가 존재한다. 그럼 $\bigcap_{k}\gamma^k(V)$는 이 orbit을 포함하는 $G$-invariant affine open subset이므로, $C$는 $G$-invariant affine open subset들 $V_i$로 덮인다. $S\times_TS\cong G\times S$이므로 $S\times V_i$ 위의 $G$-action은 affine morphism $S\times V_i\rightarrow S$에 대한 $q$를 따른 descent datum이고, [\[스킴\] §충실평탄하강, ⁋정리 12](/ko/math/scheme_theory/faithfully_flat_descent#thm12){: data-lid="mlrfo" }에 의하여 이는 affine morphism $\mathcal{C}_i\rightarrow T$로 내려온다. $V_i\cap V_j$ 또한 $G$-invariant affine open subset이므로 유일성에 의하여 $\mathcal{C}_i$들이 붙어 cartesian diagram

{% diagram Math/Moduli_of_Curves/Families_of_Curves-1.svg width="7.89em" alt="isotrivial family as a quotient of the constant family" %}

을 준다. $\pi$를 faithfully flat morphism $q$를 따라 당긴 것이 smooth proper이므로 $\pi$ 또한 smooth proper이고, 그 geometric fiber는 모두 $C$를 base change한 것이다. 즉 $\pi$는 genus $g$의 smooth curve의 family이고 $\mathcal{C}\times_TS\cong C\times S$이다. 

이제 $T$ 위의 isomorphism $\mathcal{C}\cong C\times T$가 존재한다고 가정하자. 이를 $S$로 당기면 $S$ 위의 automorphism $\Psi:S\times C\rightarrow S\times C$로서, 위의 $G$-action과 $S$에만 act하는 $G$-action $\gamma(s,x)=(\gamma s,x)$를 호환되게 하는 것을 얻는다. $\Psi(s,x)=(s,a_s(x))$라 적으면 이 조건은 모든 $s\in S$에 대하여 $a_{\gamma s}\circ\gamma=a_s$라는 것이다. $S$의 $\mathbb{K}$-point $s_0$을 고정하면 $\Psi\circ(\id_S\times a_{s_0})^{-1}$은 $s_0$ 위의 fiber에서 identity이고 $S$는 connected이므로, [명제 6](#prop6){: data-lid="aswcp" }에 의하여 모든 $s$에 대하여 $a_s=a_{s_0}$이다. 따라서 $a_{s_0}\circ\gamma=a_{s_0}$에서 $\gamma=\id_C$가 되어 모순이다. 

마지막 주장은 위에서 본 것과 같이 모든 $g\geq2$와 모든 표수에서 nontrivial automorphism을 갖는 genus $g$의 곡선이 존재하므로 [\[스택\] §모듈라이 공간, ⁋명제 4](/ko/math/stacks/moduli_spaces#prop4){: data-lid="gksjp" }에서 나온다. 
:::

$C$가 $\y^2=h(\x)$로 주어진 hyperelliptic curve이고 $\operatorname{char}\mathbb{K}\neq2$, $\gamma=\iota$인 경우 위의 family는 $T=\mathbb{G}_m$ 위의 식

$$t\y^2=h(\x)$$

으로 적힌다. 실제로 $t=s^2$으로 당기고 $\y$를 $s^{-1}\y$로 바꾸면 constant family가 되며, 이 좌표 변환이 $s\mapsto-s$에 대하여 $\iota$만큼 비틀려 있다. 이 family의 fiber들은 모두 $C$와 isomorphic하므로, $\mathcal{M}_g$의 fine moduli space $M$이 있었다면 이에 해당하는 morphism $T\rightarrow M$은 $\mathbb{K}$-point들 위에서 constant이고 $T$가 reduced이므로 constant이어야 했다. 즉 moduli space로 가는 morphism은 이 family와 constant family를 구별하지 못한다. 

따라서 genus $g$의 곡선들의 moduli를 다루는 데에는 두 가지 방법이 있다. 하나는 isomorphism class들만을 기록하는 coarse moduli space $M_g$에 만족하는 것이고, 다른 하나는 $\mathcal{M}_g$ 자체를 stack으로 다루는 것이다. [정리 4](#thm4){: data-lid="ewp4y" }는 이 stack의 stabilizer들이 유한하다는 것을, [명제 6](#prop6){: data-lid="67f5k" }의 증명에서 쓴 $H^0(C,\mathcal{T}_C)=0$은 이들이 양의 표수에서도 reduced라는 것을 말한다. 어느 쪽이든 구성을 위해서는 [정리 4](#thm4){: data-lid="jvznd" }의 증명에서 한 곡선에 대해 한 일, 곧 $\omega_C^{\otimes3}$의 section들을 써서 곡선을 projective space에 넣는 일을 family에서 해야 하며, 이는 $H^0(\mathcal{C}_t,\omega_{\mathcal{C}_t}^{\otimes3})$들이 $t$에 따라 어떻게 변하는지를 묻는 것이다. 다음 글에서 이를 다룬다. 

---

**참고문헌**

**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Springer, 1977.
