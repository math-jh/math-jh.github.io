---
title: "Distribution"
description: "다양체 위의 분포와 적분다양체의 개념을 정의한다. 이어서 프로베니우스 정리를 이용하여 적분가능 분포를 대합적 조건으로 특성짓는 방법을 다룬다."
excerpt: "분포의 정의와 프로베니우스 정리"

categories: [Math / Manifolds]
permalink: /ko/math/manifolds/distribution
sidebar: 
    nav: "manifolds-ko"

date: 2023-01-12
weight: 14

---

## Distribution과 integral flow

앞서 [§벡터장](/ko/math/manifolds/vector_fields){: data-lid="njw4z" }에서 우리는 주어진 manifold $M$ 위에 정의된 임의의 $C^\infty$ 벡터장 $X$에 대하여, 충분히 작은 $\epsilon>0$이 존재하여 다음의 식

$$\sigma'(t)=X(\sigma(t)),\qquad \sigma(0)=p\tag{1}$$

을 만족하는 곡선 $\sigma:(-\epsilon,\epsilon)\rightarrow M$이 존재한다는 것을 보았다. $X_p\neq 0$이라 하면, 이렇게 정의된 곡선 $\sigma$의 $M$에서의 image $S$는 점 $p$를 포함하는 $M$의 submanifold로 볼 수 있다. 

한편, 위의 식 (1)은 $\sigma$의 image 뿐만 아니라, 이를 매개화하는 방법도 강제한다. 반면 submanifold $S$는 $\sigma$의 매개화와는 무관하게 결정되므로, 이는 벡터 $X_p$가 아니라 $T_pM$의 1차원 부분공간 $\span(X_p)$에 의해서만 결정된다.

::: 정의 1
$m$차원 manifold $M$이 주어졌다 하고, $1\leq k\leq m$인 정수 $k$가 주어졌다 하자. 각각의 $p\in M$마다 $T_pM$의 $k$차원 부분공간 $\mathcal{D}(p)$를 대응시키는 함수 $p\mapsto\mathcal{D}(p)$를 *$k$차원 distribution*이라 부른다. 

$k$차원 distribution $\mathcal{D}$가 $C^\infty$인 것은 각각의 $p\in M$마다 적당한 열린근방 $U$와, 이 위에서 정의된 $C^\infty$ 벡터장들 $X_1,\ldots, X_k$가 존재하여, 각각의 $x\in U$마다 다음의 식

$$\mathcal{D}(x)=\span\{(X_1)_x,\ldots, (X_k)_x\}$$

이 성립하는 것이다.
:::

어디에서도 영이 되지 않는 벡터장 $X$는 위에서 살펴본 것과 같이 다음의 식 $p\mapsto\span(X_p)\subseteq T_pM$을 통해 1차원 distribution을 정의한다. 그럼 submanifold $S$는 다음의 식

$$T_xS=\mathcal{D}(x)\qquad\text{for all $x$}$$

을 만족하도록 결정된다. 따라서 다음과 같이 정의한다.

::: 정의 2
$M$ 위에 정의된 $k$차원 distribution $\mathcal{D}$에 대하여, 다음의 식

$$T_xS=\mathcal{D}(x)\qquad\text{for all $x$}$$

을 만족하는 manifold $S$를 $\mathcal{D}$의 *integral manifold*라 부른다.
:::

만약 각각의 $p\in M$마다, $p$를 포함하는 integral manifold가 존재한다면 이를 *integrable* distribution이라 부른다. 

## 프로베니우스 정리

다음의 정리가 잘 알려져 있다. 

::: 정리 3 (Frobenius)
Manifold $M$ 위에 정의된 $k$차원 $C^\infty$ distribution $\mathcal{D}$를 생각하자. 그럼 $\mathcal{D}$가 integrable인 것과, 임의의 $X,Y\in\mathcal{D}$에 대하여 $[X,Y]\in\mathcal{D}$가 성립하는 것이 동치이다. 

뿐만 아니라, 임의의 $k$차원 involutive distribution에 대하여 다음이 성립한다. 

1. 각각의 $p\in M$에 대하여, $p$를 포함하는 $\mathcal{D}$의 integral manifold가 존재한다. 
2. 뿐만 아니라, $p$를 중심으로 하는 coordinate system $(U,\varphi)$를 잘 택하여, 다음 식들
    
    $$x^i=\text{constant},\qquad i>k$$

   로 정의된 slice들이 $\mathcal{D}$의 integral manifold이도록 할 수 있다.
3. 마지막으로, 만일 $\Phi:N\rightarrow M$이 connected integral manifold이고, $\Phi(N)\subseteq U$라면 $\Phi(N)$은 2번의 slice들 중 단 하나의 slice에만 포함된다.
:::

후자의 조건을 만족하는 distribution을 *involutive*라 부른다. 따라서 Frobenius 정리는 distribution $\mathcal{D}$가 integrable한 것과 involutive인 것이 동치라고 줄여 쓸 수 있다.

$[X,Y]$는 $X$ 방향으로 움직인 후 $Y$ 방향으로 움직인 것과 $Y$ 방향으로 움직인 후 $X$ 방향으로 움직인 것이 어긋나는 정도를 재고, involutive라는 조건은 이 어긋남이 $\mathcal{D}$ 안에 있다는 것이다. 가령 $\mathbb{R}^3$에서 $\partial/\partial x$, $\partial/\partial y$가 생성하는 distribution과 $X=\partial/\partial x+y\partial/\partial z$, $Y=\partial/\partial y$가 생성하는 distribution 각각에서, 한 점 $p$로부터 $X$를 따라 시간 $t$, $Y$를 따라 시간 $s$만큼 순서를 바꾸어 움직이면

{% diagram Math/Manifolds/Distribution-1.svg width="34.18em" alt="flow_commutator" %}

과 같다. 앞의 것은 평면 $z=\text{constant}$들을 integral manifold로 갖고 두 path가 같은 점에서 끝나지만, 뒤의 것에서는 두 끝점이 $z$ 방향으로 $st$만큼 어긋나며 실제로 $[X,Y]=-\partial/\partial z$는 이 distribution에 속하지 않는다.

이 정리의 한쪽 방향은 꽤 쉽게 증명할 수 있다.

::: 보조정리 4
Manifold $M$ 위에 정의된 smooth distribution $\mathcal{D}$이 integrable이라 하자. 그럼 $\mathcal{D}$는 involutive distribution이다.
:::
::: 증명
$X,Y\in\mathcal{D}$라 하고, 한 점 $p\in M$을 택하자. $[X,Y]_p\in\mathcal{D}(p)$임을 보여야 한다. 

$\mathcal{D}$는 integrable distribution이므로, 점 $p$를 포함하는 $\mathcal{D}$의 integral submanifold $\Phi:S\rightarrow M$이 존재한다. 점 $s\in S$가 $\Phi(s)=p$를 만족한다 하자. 임의의 $x\in S$에 대하여 

$$\dd{\Phi_x}:T_xS\rightarrow\mathcal{D}(\Phi(x))$$

이 isomorphism이므로, 우리는 모든 $x\in S$에 대하여

$$\dd{\Phi_x}(\tilde{X}_x)=X_{\Phi(x)},\qquad \dd{\Phi_x}(\tilde{Y}_x)=Y_{\Phi(x)}$$

을 만족하는 두 벡터장 $\tilde{X},\tilde{Y}$를 찾을 수 있다. 그럼 이들은 각각 $X,Y$와 $\Phi$-related인 벡터장들이므로, [§리 미분, ⁋명제 9](/ko/math/manifolds/Lie_derivative#prop9){: data-lid="ikjb9" }에 의하여 $[\tilde{X},\tilde{Y}]$는 $[X,Y]$와 $\Phi$-related이다. 따라서

$$[X,Y]_p=\dd{\Phi_s}([\tilde{X},\tilde{Y}]_s)\in\mathcal{D}(p)$$

이 성립한다. 
:::

따라서 [정리 3](#thm3){: data-lid="th7n7" }의 증명에서 어려운 부분은 반대방향이라 할 수 있다. 이는 distribution의 차원 $k$에 대한 귀납법으로 진행한다. 

::: 보조정리 5
$m$차원 manifold $M$과 한 점 $p\in M$, 그리고 $X_p\neq 0$을 만족하는 벡터장 $X$가 주어졌다 하자. 그럼 $p$를 포함하는 적당한 coordinate system $(U,\varphi), \varphi=(x^1,\ldots, x^m)$가 존재하여

$$X\vert_U=\frac{\partial}{\partial x^1}\bigg\vert_U$$

이도록 할 수 있다.
:::
::: 증명
점 $p$를 중심으로 하는 coordinate system $(V,\tau), \tau=(y^1,\ldots, y^m)$을 택하여

$$X_p=\frac{\partial}{\partial y^1}\bigg\vert_p$$

이도록 하자. 일반성을 잃지 않고, $V$가 충분히 작아서 적당한 $\epsilon>0$에 대하여 다음의 함수

$$(-\epsilon,\epsilon)\times V\rightarrow M;\qquad(t,q)\mapsto \phi^t(q)$$

가 잘 정의된 $C^\infty$라고 가정할 수 있다. ([§벡터장, ⁋정리 6](/ko/math/manifolds/vector_fields#thm6){: data-lid="672vd" }) 뿐만 아니라, $\epsilon>0$과 $W$를 다음 포함관계

$$\phi^t(\tau^{-1}(\{0\}\times W))\subseteq V\quad(\lvert t\rvert<\epsilon),\qquad \text{$W$ is an open neighborhood of the origin in $\mathbb{R}^{m-1}$}$$

가 성립할만큼 작게 잡으면 다음의 함수

$$\sigma: (-\epsilon,\epsilon)\times W\rightarrow M;\qquad (t,a^2,\ldots, a^m)\mapsto \phi^t(\tau^{-1}(0,a^2,\ldots, a^m))$$

가 잘 정의된다. 그런데

$$\dd{\sigma}\left(\frac{\partial}{\partial r^1}\bigg\vert_0\right)=\frac{\partial}{\partial y^1}\bigg\vert_p=X_p\neq 0,\qquad \dd{\sigma}\left(\frac{\partial}{\partial r^i}\bigg\vert_0\right)=\frac{\partial}{\partial y^i}\bigg\vert_p$$

이므로 $\sigma$는 원점에서 nonsingular이고, 따라서 $\sigma^{-1}$이 coordinate map을 정의한다.
:::

::: 증명 (정리 3)
정리가 모든 $k-1$차원 distribution에 대해 성립한다고 가정하고, $\mathcal{D}$가 $k$차원 distribution이라 하자. 한 점 $p\in M$에 대하여, $\mathcal{D}$가 $p$ 근방에서는 $k$개의 벡터장 $X_1,\ldots, X_k$에 의해 span된다고 가정할 수 있다. 이제 [보조정리 5](#lem5){: data-lid="p5zb1" }를 적용하여

$$X_1\vert_V=\frac{\partial}{\partial y^1}$$

이도록 하는, $p$를 중심으로 하는 coordinate system $(V,\tau),\tau=(y^1,\ldots, y^m)$을 찾을 수 있다. 

이제 $k$개의 벡터장 $Y_1,\ldots, Y_k$를 다음의 식

$$Y_1=X_1,\qquad Y_i=X_i-(X_i(y^1))X_1\quad(i\geq 2)$$

으로 정의하자. $X_i$들은 서로 independent하므로 $Y_i$들도 그러하다. 

이제 $S$를 $y^1=0$에 의해 정의된 slice라 하자. 그럼 $Y_2,\ldots, Y_k$들을 $S$로 제한하여 벡터장들

$$Z_i=Y_i\vert_S \qquad (i\geq 2)$$

을 얻을 수 있다. 이 때, 다음의 식

$$Z_i(y^1)=Y_i(y^1)=0$$

이 성립하므로 $Z_i$들은 $S$의 tangent space에 포함되는 independent한 벡터장들임을 안다. 따라서 이들이 $S$ 위에 $k-1$차원 distribution을 span한다.

이제 귀납적 가정을 사용하기 위해 이 distribution이 involutive임을 보이자. 즉, 임의의 $i,j$에 대하여 $[Z_i,Z_j]\in\span(Z_2,\ldots, Z_k)$가 성립한다는 것을 보여야 한다.

Inclusion $\iota:S\rightarrow M$을 생각하자. 그럼 $Z_i$들은 $Y_i$와 $\iota$-related이므로, $[Y_i,Y_j]\in\span(Y_2,\ldots, Y_k)$임을 보이면 충분하다. 그런데 

$$Y_i(y^1)=X_i(y^1)-X_i(y^1)X_1(y^1)=X_i(y^1)-X_i(y^1)=0$$

이 모든 $i\geq 2$에 대하여 성립하고, 따라서 $[Y_i,Y_j]y^1=0$이다. 한편 $\mathcal{D}$가 involutive이므로 $[Y_i,Y_j]=\sum_{l=1}^kc_lY_l$로 적을 수 있고, 여기에 $y^1$을 적용하면 $Y_1(y^1)=1$로부터 $c_1=0$을 얻는다. 이로부터 $[Y_i,Y_j]$들은 실제로 $\span(Y_2,\ldots, Y_k)$에 속한다는 것을 안다. 

이제 $S$ 위에 정의된 involutive distribution $\span(Z_2,\ldots, Z_k)$에 정리의 둘째 주장을 적용하면, $p\in S$를 중심으로 하는 coordinate system $(w^2,\ldots, w^m)$를 잘 택하여 식들

$$w^i=\text{constant},\qquad i>k$$

로 얻어지는 slice들이 $\span(Z_2,\ldots, Z_k)$의 integral submanifold가 되도록 할 수 있다. 

첫 번째와 두 번째 주장의 증명을 마무리하기 위해, $m$개의 함수들

$$x^1=y^1,\quad x^j=w^j\circ\pi$$

를 정의하자. 여기에서 $\pi:V\rightarrow S$는 $y^1$ 성분을 없애주는 projection이다. 그럼 이제 $(x^i)$는 independent인 함수들이므로, 우리는 이들을 성분함수로 갖는 coordinate system $(U,\varphi)$가 존재함을 안다. 그럼 이렇게 정의한 coordinate system은 둘째 주장을 만족한다. 즉, 다음의 식들

$$x^i=\text{constant},\qquad i>k$$

으로 정의된 slice들이 $\mathcal{D}$의 integral manifold가 된다. 이를 보이기 위해서는 각각의 $x^{k+1},\ldots, x^m$에 대하여 $Y_i(x^{k+j})$가 모두 $0$임을 보이면 충분하다.

우선 $x^i$들의 정의에 의하여, $\partial x^j/\partial y^1=\delta_{j1}$이 성립함을 알고, 따라서 $U$에서는 

$$Y_1=\frac{\partial}{\partial x^1}$$

이 성립한다. 나머지 $Y_2,\ldots, Y_k$에 대해서는 우선 다음의 식

$$\frac{\partial}{\partial x^1}Y_i(x^{k+j})=Y_1(Y_i(x^{k+j}))=[Y_1,Y_i]x^{k+j}$$

을 사용하면, $\mathcal{D}$가 involutive라는 조건으로부터 

$$[Y_1,Y_i]=\sum_{l=1}^k c_{il}Y_l$$

을 우변에 적용하면

$$\frac{\partial}{\partial x^1}(Y_i(x^{k+j}))=\sum_{l=2}^k c_{il}Y_l(x^{k+j})$$

임을 안다. 이제 $x^2,\ldots,x^m$을 모두 상수로 고정하여 얻어지는 1차원 slice $W$에 대하여, $Y_i(x^{k+j})$들은 $x^1$에 대한 일변수함수이고, 따라서 위의 식은 $k-1$개의 linear homogeneous ODE가 되므로, 그 해는 초기값에 의하여 유일하게 결정된다. 

이러한 slice $W$들은 $S\cap U$와 단 하나의 점에서만 만나고, 여기에서는

$$Y_i(x^{k+j})=Z_i(w^{k+j})=0$$

이 성립하므로, 첫째 주장과 둘째 주장에 대한 증명이 완료되었다. 

마지막으로 세 번째 주장을 보여야 한다. 이번에는 $\pi$를 $\mathbb{R}^m$에서, 나중 $m-k$개의 좌표로의 projection이라 하자. 그럼 $\mathcal{D}$의 $\dd{(\pi\circ\varphi)}$에 의한 image가 $0$이므로, 

$$\dd{(\pi\circ\varphi\circ\Phi)}\equiv 0$$

이 임의의 $y\in N$에 대해 성립한다. 그런데 $N$은 connected이므로, $\pi\circ\varphi\circ\Phi$가 상수함수이고, 따라서 $\Phi(N)$은 하나의 slice에 포함된다.
:::

---

**참고문헌**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---