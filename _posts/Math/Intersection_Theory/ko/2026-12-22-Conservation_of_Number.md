---
title: "수의 보존"
description: "Smooth closed point의 refined Gysin homomorphism을 이용하여 family 위의 cycle class를 각각의 fiber로 specialize하고, 이것이 pushforward, pullback, intersection product와 교환함을 보인다. 이로부터 proper family에서 intersection number가 parameter에 의존하지 않는다는 것을 증명하고, 가정이 빠졌을 때 이것이 실패하는 예를 계산한다."
excerpt: "Family 위의 cycle class의 specialization, proper family에서의 intersection number의 보존과 그 반례"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/conservation_of_number
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 20

published: false
---

고전적인 enumerative geometry에서는 주어진 조건을 만족하는 도형의 수를 세기 위해 그 조건을 계산하기 쉬운 특수한 경우로 옮기고, 이 과정에서 중복도를 고려한 답이 변하지 않는다고 가정하였다. 이 가정은 언제나 옳은 것은 아니며, 이를 정리로 만들기 위해서는 조건들이 움직이는 family와 그 family에서 변하지 않는 것이 무엇인지를 정확히 적어야 한다. 앞선 글들에서 정의한 refined Gysin homomorphism은 cycle class를 family의 각 fiber로 제한하는 연산을 주고, 이것이 다른 연산들과 교환한다는 사실로부터 우리는 원하는 정리를 얻는다. 

## Family 위의 cycle class

$T$를 $m$차원 variety라 하자. $T$의 smooth closed point $t$에 대하여 $\mathcal{O}_{T,t}$는 $m$차원 regular local ring이므로, embedding $\iota_t:\{t\}\rightarrow T$는 codimension $m$의 regular embedding이다. Scheme $\mathcal{Y}$와 morphism $\mathcal{Y}\rightarrow T$에 대하여 $t$ 위의 fiber를 $\mathcal{Y}_t$로 적는다. 

::: 정의 1
위의 상황에서 $\alpha\in A_{k+m}(\mathcal{Y})$에 대하여 

$$\alpha_t=\iota_t^!\alpha\in A_k(\mathcal{Y}_t)$$

로 정의한다. 
:::

즉 $T$ 위의 family $\mathcal{Y}$의 class 하나가 각각의 fiber 위의 class들의 family를 정의한다. $\alpha$가 subvariety $\mathcal{V}\subseteq\mathcal{Y}$의 class이고 $\mathcal{V}\rightarrow T$가 flat이면, $\iota_t$를 정의하는 regular sequence의 $\mathcal{V}$로의 pullback도 regular sequence이다. 따라서 $\mathcal{V}_t\rightarrow\mathcal{V}$는 codimension $m$의 regular embedding이고, [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="put6a" }의 첫째 결과에 의하여 $[\mathcal{V}]_t=[\mathcal{V}_t]$이다. 

::: 명제 2
$\mathcal{Y}\rightarrow T$와 $T$의 smooth closed point $t$에 대하여 다음이 성립한다. 

1. $\varphi:\mathcal{Y}'\rightarrow\mathcal{Y}$가 proper이고 $\varphi_t:\mathcal{Y}'_t\rightarrow\mathcal{Y}_t$가 $\varphi$의 restriction이면, $\alpha\in A_{k+m}(\mathcal{Y}')$에 대하여 $(\varphi_\ast\alpha)_t=\varphi_{t\ast}\alpha_t$이다. 
2. $\varphi:\mathcal{Y}'\rightarrow\mathcal{Y}$가 relative dimension $n$의 flat morphism이면, $\alpha\in A_{k+m}(\mathcal{Y})$에 대하여 $(\varphi^\ast\alpha)_t=\varphi_t^\ast\alpha_t$이다. 
3. $\mathcal{Y}$ 위의 vector bundle $\mathcal{E}$와 $\alpha\in A_{k+m}(\mathcal{Y})$에 대하여 $(c_l(\mathcal{E})\cap\alpha)_t=c_l(\mathcal{E}\vert_{\mathcal{Y}_t})\cap\alpha_t$이다. 
4. $i:\mathcal{X}\rightarrow\mathcal{Y}$와 $i_t:\mathcal{X}_t\rightarrow\mathcal{Y}_t$가 모두 codimension $d$의 regular embedding이라 하자. 그럼 morphism $\mathcal{Y}'\rightarrow\mathcal{Y}$와 $\alpha\in A_{k+m}(\mathcal{Y}')$에 대하여 $A_{k-d}(\mathcal{X}_t\times_{\mathcal{Y}_t}\mathcal{Y}'_t)$에서 $(i^!\alpha)_t=i_t^!\alpha_t$이다. 
5. $T$와 $\mathcal{Y}$가 smooth variety이고 $\mathcal{Y}\rightarrow T$가 smooth이며 $\mathcal{Y}_t$가 connected라 하자. 그럼 closed subscheme $\mathcal{V},\mathcal{W}\subseteq\mathcal{Y}$와 $\alpha\in A_\ast(\mathcal{V})$, $\beta\in A_\ast(\mathcal{W})$에 대하여 $A_\ast(\mathcal{V}_t\cap\mathcal{W}_t)$에서 $(\alpha\cdot\beta)_t=\alpha_t\cdot\beta_t$이다. 
:::
::: 증명
처음의 세 결과는 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="lw5y5" }을 $\iota_t$에 적용한 것이다. 

넷째 결과를 보이자. [§Refined Gysin homomorphism의 성질, §§교환성과 functoriality](/ko/math/intersection_theory/refined_gysin_homomorphisms#교환성과-functoriality){: data-lid="thdwj" }의 식 (2)에 의하여 $\iota_t^!i^!\alpha=i^!\iota_t^!\alpha$이다. $i_t$는 $\mathcal{Y}_t\rightarrow\mathcal{Y}$를 따른 $i$의 base change이고 codimension이 $i$와 같으므로, [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="htrw1" }에 의하여 $\mathcal{Y}_t$ 위의 scheme에서 $i^!=i_t^!$이다. 따라서 우변은 $i_t^!\alpha_t$이다. 

다섯째 결과를 보이자. $\mathcal{Y}\rightarrow T$는 flat이므로 embedding $j:\mathcal{Y}_t\rightarrow\mathcal{Y}$는 codimension $m$의 regular embedding이고, 같은 명제에 의하여 $\mathcal{Y}$ 위의 scheme에서 $\iota_t^!=j^!$이다. 또 $\mathcal{Y}_t$는 smooth이고 connected이므로 smooth variety이다. $\mathcal{Y}$와 $\mathcal{Y}_t$의 diagonal을 각각 $\Delta$, $\Delta_t$라 하면 $\Delta\circ j=(j\times j)\circ\Delta_t$이므로, [§Refined Gysin homomorphism의 성질, ⁋정리 5](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm5){: data-lid="9c1sj" }와 [§Refined Gysin homomorphism의 성질, ⁋명제 6](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop6){: data-lid="kcbss" }에 의하여 

$$j^!\Delta^!(\alpha\times\beta)=\Delta_t^!(j\times j)^!(\alpha\times\beta)=\Delta_t^!(j^!\alpha\times j^!\beta)$$

이다. 좌변은 $(\alpha\cdot\beta)_t$이고 우변은 $\alpha_t\cdot\beta_t$이다. ([§Smooth variety의 Chow ring, ⁋정의 1](/ko/math/intersection_theory/chow_rings#def1){: data-lid="4z7jk" }) 
:::

$T$가 smooth curve이면 $\alpha_t$를 극한으로 이해할 수 있다. 

::: 명제 3
$T$가 smooth curve이고 $t\in T$가 closed point라 하자. $\mathcal{Y}\rightarrow T$와 $\alpha\in A_{k+1}(\mathcal{Y})$에 대하여, $\alpha_t$는 $\alpha$의 $\mathcal{Y}\setminus\mathcal{Y}_t$로의 restriction에만 의존한다. 이 restriction이 $k+1$차원 subvariety들의 일차결합 $\sum_ln_l[\mathcal{V}_l^\circ]$로 나타내어지면, $\mathcal{V}_l^\circ$의 $\mathcal{Y}$에서의 closure $\mathcal{V}_l$에 대하여 $\alpha_t=\sum_ln_l[(\mathcal{V}_l)_t]$이다. 
:::
::: 증명
$\alpha$의 $\mathcal{Y}\setminus\mathcal{Y}_t$로의 restriction이 $0$이면, [§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="nrtzg" }에 의하여 $\alpha$는 $A_{k+1}(\mathcal{Y}_t)$의 원소 $\beta$의 pushforward이다. $\iota_t^!$은 pushforward와 교환하고 $\mathcal{Y}_t$ 위에서 $\iota_t^!\beta$는 trivial line bundle $N_{\{t\}/T}$의 pullback의 $c_1$을 $\beta$에 적용한 것이므로 ([§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="gdagw" }) $\alpha_t=0$이다. 이로부터 첫째 주장을 얻는다. 특히 $\alpha=\sum_ln_l[\mathcal{V}_l]$이라 해도 된다. $\mathcal{V}_l$은 $\mathcal{Y}_t$에 포함되지 않는 variety이므로 $t$의 local equation의 $\mathcal{V}_l$로의 pullback은 $0$이 아니고, 따라서 $(\mathcal{V}_l)_t$는 $\mathcal{V}_l$의 effective Cartier divisor이거나 공집합이다. 그럼 같은 명제의 첫째 결과에 의하여 $[\mathcal{V}_l]_t=[(\mathcal{V}_l)_t]$이다. 
:::

가령 $\mathbb{P}^2$의 직선 $L=\{\x=0\}$의 자기 자신과의 교차를 생각하자. $T=\mathbb{A}^1$ 위의 family $\mathcal{Y}=\mathbb{P}^2\times\mathbb{A}^1$에서 $L\times\mathbb{A}^1$과 $\mathcal{L}=\{\x=t(\y-c\z)\}$, $c\in\mathbb{K}$를 택하면, $t\neq0$에서의 fiber는 $L$과 직선 $\x=t(\y-c\z)$이고 이들은 $P_c=[0:c:1]$에서 transversal하게 만난다. 따라서 [명제 2](#prop2){: data-lid="x017u" }와 [명제 3](#prop3){: data-lid="k4mvm" }에 의하여 $t=0$에서의 class는 $L\cdot L=[P_c]\in A_0(L)$이다. 즉 두 번째 직선을 움직이는 방법마다 $L$ 위의 점 $P_c$가 하나씩 정해지고, $c$에 의존하지 않는 것은 그 class뿐이다. 이 class는 $c_1(\mathcal{O}(1)\vert_L)\cap[L]$이다. 

## 수의 보존

Fiber가 proper이면 $0$차원 class의 degree를 취할 수 있고, 이 때 다음이 성립한다. 

::: 정리 4 (Conservation of number)
$T$가 $m$차원 variety이고 $p:\mathcal{Y}\rightarrow T$가 proper morphism이라 하자. $\alpha\in A_m(\mathcal{Y})$에 대하여 $\alpha_t\in A_0(\mathcal{Y}_t)$의 degree는 $T$의 smooth closed point $t$의 선택에 의존하지 않는다. 
:::
::: 증명
$T$는 $m$차원 variety이므로 $A_m(T)=\mathbb{Z}[T]$이고, $p_\ast\alpha=N[T]$를 만족하는 $N\in\mathbb{Z}$가 존재한다. $p$의 $\mathcal{Y}_t$로의 restriction을 $p_t:\mathcal{Y}_t\rightarrow\{t\}$라 하면 [명제 2](#prop2){: data-lid="hrrp3" }의 첫째 결과에 의하여 

$$p_{t\ast}\alpha_t=\iota_t^!(p_\ast\alpha)=N\cdot\iota_t^![T]=N[t]$$

이다. 즉 임의의 $t$에 대하여 $\deg\alpha_t=N$이다. 
:::

이를 intersection product에 적용할 때 proper여야 하는 것은 ambient family가 아니라 교차가 놓이는 곳이다. 

::: 따름정리 5
$m$차원 smooth variety $T$와 smooth variety $\mathcal{Y}$, relative dimension $n$의 smooth morphism $\mathcal{Y}\rightarrow T$가 주어졌고 모든 fiber $\mathcal{Y}_t$가 connected라 하자. Closed subscheme $\mathcal{V}^{(1)},\ldots,\mathcal{V}^{(r)}\subseteq\mathcal{Y}$와 $\alpha^{(j)}\in A_{k_j+m}(\mathcal{V}^{(j)})$에 대하여 $\sum_j(n-k_j)=n$이고 $\mathcal{W}=\bigcap_j\mathcal{V}^{(j)}$가 $T$ 위에서 proper라 하자. 그럼 

$$\deg\bigl(\alpha^{(1)}_t\cdot\ldots\cdot\alpha^{(r)}_t\bigr),\qquad\alpha^{(1)}_t\cdot\ldots\cdot\alpha^{(r)}_t\in A_0(\mathcal{W}_t)$$

는 closed point $t\in T$에 의존하지 않는다. 또 $\mathcal{W}'$이 $\mathcal{W}$의 open이고 closed인 subset이면, 이 class의 $\mathcal{W}'_t$로의 restriction의 degree도 $t$에 의존하지 않는다. 
:::
::: 증명
$\gamma=\alpha^{(1)}\cdot\ldots\cdot\alpha^{(r)}$은 $\mathcal{W}$ 위의 class이고, 그 차원은 $\sum_j(k_j+m)-(r-1)(n+m)=m+\sum_jk_j-(r-1)n=m$이다. [명제 2](#prop2){: data-lid="0ncnk" }의 다섯째 결과를 반복하면 $\gamma_t=\alpha^{(1)}_t\cdot\ldots\cdot\alpha^{(r)}_t$이므로 [정리 4](#thm4){: data-lid="edaoh" }를 $\mathcal{W}\rightarrow T$와 $\gamma$에 적용하면 첫째 주장을 얻는다. $\mathcal{W}'\rightarrow T$도 proper이고 $\gamma_t$의 $\mathcal{W}'_t$로의 restriction은 $(\gamma\vert_{\mathcal{W}'})_t$이므로 둘째 주장도 마찬가지이다. 
:::

이 수를 $N$이라 하고, $\mathcal{V}^{(j)}$가 $T$ 위에서 flat인 variety이며 $\alpha^{(j)}=[\mathcal{V}^{(j)}]$라 하자. 그럼 $\alpha^{(j)}_t=[\mathcal{V}^{(j)}_t]$이다. $\mathcal{W}_t$가 유한집합이면 각각의 교점에서의 intersection multiplicity는 $1$ 이상이므로 ([§Intersection multiplicity, ⁋명제 2](/ko/math/intersection_theory/intersection_multiplicities#prop2){: data-lid="7l1x2" }) $\mathcal{W}_t$의 점의 수는 $N$ 이하이고, 이것이 $N$과 같은 것은 모든 교점의 중복도가 $1$인 것과 동치이다. $\mathcal{W}_t$의 차원이 $1$ 이상이면 점의 수는 의미를 잃지만, 그 component들의 기여까지 더한 값은 여전히 $N$이다. 둘째 주장은 이러한 특수한 fiber를 분석할 때 쓰인다. $\mathcal{W}_t$의 connected component 가운데 하나가 $\mathcal{W}'_t$로 분리되면, 그 기여는 다른 fiber에서 $\mathcal{W}'$에 속하는 교점들을 중복도까지 고려하여 센 것과 같다. 

::: 예시 6
$\mathbb{P}^n$의 degree $d_1,\ldots,d_n$의 hypersurface들의 교차를 생각하자. $d_j$차 homogeneous polynomial들의 projective space를 $T_j$, $T=T_1\times\cdots\times T_n$이라 하고 $\mathcal{Y}=\mathbb{P}^n\times T$ 안의 effective Cartier divisor

$$\mathcal{D}_j=\{(x,[F_1],\ldots,[F_n])\mid F_j(x)=0\}$$

를 택하자. 모든 $t=([F_1],\ldots,[F_n])$에 대하여 $F_j\neq0$이므로 $(\mathcal{D}_j)_t=Z(F_j)$ 또한 $\mathbb{P}^n$의 effective Cartier divisor이고, [명제 2](#prop2){: data-lid="gvanv" }의 넷째 결과를 $\mathcal{D}_j\rightarrow\mathcal{Y}$와 $[\mathcal{Y}]$에 적용하면 $[\mathcal{D}_j]_t=[Z(F_j)]$이다. $\bigcap_j\mathcal{D}_j$는 $\mathbb{P}^n\times T$의 closed subscheme이므로 $T$ 위에서 proper이다. 따라서 [따름정리 5](#cor5){: data-lid="m85y1" }에 의하여 $\deg(Z(F_1)\cdot\ldots\cdot Z(F_n))$은 $F_1,\ldots,F_n$에 의존하지 않는다. 

$F_j$를 $d_j$개의 일차식의 곱으로 택하고, 이렇게 얻은 $\sum_jd_j$개의 hyperplane 가운데 어느 $n$개도 한 점에서만 만나고 어느 $n+1$개도 공통점을 갖지 않게 하자. 그럼 $F_1=\cdots=F_n=0$의 해는 각각의 $j$에 대하여 hyperplane을 하나씩 고른 것의 교점이고, 서로 다른 선택은 서로 다른 점을 준다. 각각의 점의 근방에서 $F_j$는 하나의 일차식에 unit을 곱한 것이므로 교차는 transversal하다. 따라서 intersection number는 $d_1\cdots d_n$이고, 이는 임의의 $F_1,\ldots,F_n$에 대해서도 그러하다. $\bigcap_jZ(F_j)$가 유한집합인 경우가 [\[대수다양체\] §베주 정리, ⁋명제 1](/ko/math/algebraic_varieties/bezout_theorem#prop1){: data-lid="svrez" }이다. 
:::

## 보존이 실패하는 경우

[따름정리 5](#cor5){: data-lid="nml8e" }의 가정 가운데 $\mathcal{W}\rightarrow T$가 proper라는 것은 교점이 family를 따라 사라지지 않는다는 조건이다. 가령 $\mathbb{A}^2$의 직선 $\y=0$과 $\y=t\x-1$은 $t\neq0$이면 한 점 $(1/t,0)$에서 만나지만 $t=0$이면 만나지 않는다. 여기서 $\mathcal{W}=\{t\x=1\}\subseteq\mathbb{A}^1\times\mathbb{A}^1$은 $T=\mathbb{A}^1$ 위에서 proper가 아니다. $\mathbb{A}^2$를 $\mathbb{P}^2$로 바꾸면 $t=0$에서 교점 $[1:0:0]$이 나타나고 수는 $1$로 보존된다. 

한편 모든 것이 proper여도, 교차가 regular embedding으로부터 정의되지 않으면 보존을 기대할 수 없다. 

::: 예시 7
Quadric threefold $Y=\{\x_1\x_4=\x_2\x_3\}\subseteq\mathbb{P}^4$는 $\mathbb{P}^1\times\mathbb{P}^1$ 위의 cone이고, 꼭짓점 $v=[1:0:0:0:0]$에서만 singular이다. $Y$에 포함된 세 평면 

$$P_1=\{\x_1=\x_2=0\},\qquad P_2=\{\x_3=\x_4=0\},\qquad R=\{\x_2=\x_4=0\}$$

과 직선 $\ell=P_2\cap R=\{\x_2=\x_3=\x_4=0\}$을 생각하자. $\ell$과 $P_1$은 차원이 각각 $1$과 $2$이고 $Y$는 $3$차원이므로, 이들의 교차의 기대한 차원은 $0$이다. 실제로 $\ell\cap P_1=\{v\}$이다. $\ell$은 다음 두 family의 $t=0$에서의 fiber이다. 

1. $\ell_t=\{\x_3=\x_4=0,\x_2=t\x_0\}\subseteq P_2$. $t\neq0$이면 $\ell_t\cap P_1=\emptyset$이다. 
2. $\ell'_t=\{\x_2=\x_4=0,\x_3=t\x_0\}\subseteq R$. $t\neq0$이면 $\ell'_t\cap P_1$은 한 점 $[1:0:0:t:0]$이다. $\x_0=1$로 두면 이 점의 근방에서 $\x_1,\x_3,\x_4$는 $Y$의 local coordinate이고, $P_1$은 $\x_1=0$으로, $\ell'_t$은 $\x_4=0$, $\x_3=t$로 정의되므로 교차는 transversal하다. 

따라서 $t\neq0$에서 교점의 수는 첫째 family에서 $0$이고 둘째 family에서 $1$이다. 두 family에서 모두 보존되는 수를 $\ell$과 $P_1$의 교차에 부여하는 것은 불가능하다. $P_1$은 $v$를 제외한 곳에서는 $Y$의 effective Cartier divisor이지만 $v$에서는 그렇지 않고, 따라서 $P_1\rightarrow Y$의 Gysin homomorphism이 정의되지 않는다. 
:::

마지막으로, 세고자 하는 도형들의 공간이 proper가 아닌 경우를 살펴보자. 이 때 보존되는 것은 그 공간의 적당한 compactification 위에서 계산한 수이고, 이는 원래 세려던 도형의 수와 다를 수 있다. 

::: 예시 8
$\operatorname{char}\mathbb{K}\neq2$라 하고, 네 직선 $\pm\x\pm\y+\z=0$에 모두 접하는 $\mathbb{P}^2$의 conic을 생각하자. Symmetric matrix $A$가 정의하는 smooth conic이 직선 $\xi_0\x+\xi_1\y+\xi_2\z=0$에 접하는 것은 $\xi=(\xi_0,\xi_1,\xi_2)$에 대하여 $\xi^{\mathsf{T}}A^{-1}\xi=0$인 것과 동치이다. $\xi=(\pm1,\pm1,1)$에서 모두 $0$이 되는 quadratic form은 $\lambda\xi_0^2+\mu\xi_1^2-(\lambda+\mu)\xi_2^2$뿐이므로, 구하는 conic은 그 inverse matrix가 정의하는 

$$C_{[\lambda:\mu]}:\qquad\mu(\lambda+\mu)\x^2+\lambda(\lambda+\mu)\y^2-\lambda\mu\z^2=0,\qquad\lambda\mu(\lambda+\mu)\neq0$$

이다. $\lambda\mu(\lambda+\mu)=0$이면 이 식은 세 직선 $\x=0$, $\y=0$, $\z=0$ 가운데 하나를 두 번 센 것을 정의한다. 이 직선들은 네 직선의 여섯 교점을 두 개씩 잇는 대각선이다. 

이제 점 $P=[a:b:c]$를 지나는 것을 세자. $C_{[\lambda:\mu]}$가 $P$를 지날 조건은 

$$b^2\lambda^2+(a^2+b^2-c^2)\lambda\mu+a^2\mu^2=0$$

이다. 이 식의 세 계수가 동시에 $0$이 되는 $P$는 없으므로, 이는 $\mathbb{P}^1\times\mathbb{P}^2$에서 $\mathbb{P}^2$ 위의 proper family $\mathcal{W}$를 정의하고 그 fiber는 중복도까지 고려하여 언제나 두 점이다. 일반적인 $P$에 대하여 두 해는 서로 다르고 모두 smooth conic을 주므로 답은 $2$이다. 

{% diagram Math/Intersection_Theory/Conservation_of_Number-1.svg width="17.18em" alt="네 직선에 접하고 P를 지나는 두 conic" %}

$P$가 대각선 $\x=0$ 위로 움직이면 $a=0$이고 식은 $\lambda(b^2\lambda+(b^2-c^2)\mu)=0$이 된다. $\lambda=0$인 해는 $\x^2=0$을 주므로, $bc(b^2-c^2)\neq0$이면 $P$를 지나는 smooth conic은 하나뿐이다. 그림의 두 conic 가운데 하나는 $P$가 대각선에 가까워짐에 따라 이 대각선으로 납작해진다. $P$가 두 대각선의 교점 $[0:0:1]$이면 식은 $\lambda\mu=0$이고 smooth conic인 해는 없다. 즉 smooth conic의 수는 $2$에서 $1$, $0$으로 변한다. $\mathcal{W}$에서 smooth conic에 대응되는 부분은 $\mathbb{P}^2$ 위에서 proper가 아니다. 
:::

이 예시에서 사라진 해는 smooth conic들의 극한인 double line이다. 다음 글에서는 smooth conic 전체의 공간의 compactification 가운데, 일반적인 조건에 대해서는 이러한 극한이 해로 나타나지 않는 것을 구성한다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.
