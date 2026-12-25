---
title: "Flag variety와 Schubert polynomial"
description: "Flag variety의 cohomology ring의 Borel presentation을 증명하고, divided difference operator로 Schubert polynomial을 정의한다. Schubert polynomial이 Schubert class를 나타낸다는 것과 Monk 공식을 증명하고, Grassmannian의 경우 Schur polynomial을 얻는다는 것을 확인한다."
excerpt: "Borel presentation, divided difference operator, Schubert polynomial과 Monk 공식"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/schubert_polynomials
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 8

published: false

---

[§Schubert calculus](/ko/math/algebraic_combinatorics/schubert_calculus){: data-lid="x12lk" }에서 우리는 Grassmannian의 Schubert class를 Schur polynomial로 나타냈다. 이 글에서는 Grassmannian 대신 모든 차원의 부분공간을 함께 생각하는 flag variety를 다룬다. 이 때 Schubert class들은 partition이 아니라 permutation으로 매겨지고, 이들을 나타내는 polynomial은 더 이상 symmetric이 아니다.

바탕이 되는 field는 $\mathbb{C}$이고, $V$는 $v_1,\ldots,v_n$을 basis로 갖는 $n$차원 벡터공간이다. $V$의 flag $V_\bullet$들의 공간을 $\Fl_n$으로 적는다. 또 permutation $w\in S_n$은 $w(1)w(2)\cdots w(n)$으로 나타내고, $s_i$는 $i$와 $i+1$을 바꾸는 transposition, $w_0=n(n-1)\cdots 1$이라 한다. $\ell(w)$는 $w$의 inversion의 개수, 즉 $a<b$이고 $w(a)>w(b)$인 쌍 $(a,b)$의 개수이다. ([\[리 이론\] §Bruhat decomposition, ⁋예시 4](/ko/math/lie_theory/bruhat_decomposition#ex4){: data-lid="lfhv1" })

## Borel presentation

$\Fl_n$ 위에는 점 $V_\bullet$에서의 fiber가 $V_i$인 tautological bundle들

$$0=\mathcal{V}_0\subset\mathcal{V}_1\subset\cdots\subset\mathcal{V}_n=V\otimes\mathcal{O}$$

이 있다. 각각의 $1\leq i\leq n$에 대하여

$$x_i=c_1((\mathcal{V}_i/\mathcal{V}_{i-1})^\vee)=-c_1(\mathcal{V}_i/\mathcal{V}_{i-1})\in H^2(\Fl_n)$$

으로 정의하자. 함수 $\Fl_n\rightarrow\Gr(k,n)$; $V_\bullet\mapsto V_k$에 의한 $\mathcal{S}$의 pullback은 $\mathcal{V}_k$이므로, $x_1,\ldots,x_k$는 $\mathcal{S}^\vee$의 pullback의 Chern root들이다. 따라서 이 부호는 [§Schubert calculus, ⁋정리 9](/ko/math/algebraic_combinatorics/schubert_calculus#thm9){: data-lid="nxugy" }의 관례와 같다.

::: 정리 1 (Borel)
$\x_i\mapsto x_i$는 ring isomorphism

$$\mathbb{Z}[\x_1,\ldots,\x_n]/(e_1,\ldots,e_n)\cong H^\ast(\Fl_n)$$

을 정의한다. 여기서 $e_i$는 $\x_1,\ldots,\x_n$에 대한 elementary symmetric polynomial이다. 또 $0\leq\alpha_i\leq n-i$를 만족하는 $x^\alpha=x_1^{\alpha_1}\cdots x_n^{\alpha_n}$들은 $H^\ast(\Fl_n)$의 $\mathbb{Z}$-basis이다.
:::
::: 증명
$V_1\subset\cdots\subset V_i$들의 공간을 $Y^{(i)}$라 하자. $Y^{(i)}\rightarrow Y^{(i-1)}$은 rank $n-i+1$ vector bundle $V/\mathcal{V}_{i-1}$의 projective bundle이고, 그 tautological line bundle은 $\mathcal{V}_i/\mathcal{V}_{i-1}$이다. 따라서 [\[대수다양체\] §천 특성류, ⁋명제 4](/ko/math/algebraic_varieties/chern_classes#prop4){: data-lid="8g1kt" }에 의하여, $H^\ast(Y^{(i)})$는 $x_i$에 의하여 생성되는 $H^\ast(Y^{(i-1)})$-algebra이고 유일한 관계식은

$$\sum_{j=0}^{n-i+1}c_j(V/\mathcal{V}_{i-1})x_i^{n-i+1-j}=0$$

이며, $1,x_i,\ldots,x_i^{n-i}$는 $H^\ast(Y^{(i-1)})$ 위의 basis이다. 이를 $i=1,\ldots,n$에 대하여 반복하면 둘째 주장을 얻는다. 한편

$$c(V/\mathcal{V}_{i-1})=c(\mathcal{V}_{i-1})^{-1}=\prod_{j<i}(1-x_j)^{-1}$$

이므로 $c_j(V/\mathcal{V}_{i-1})=h_j(x_1,\ldots,x_{i-1})$이고, 위의 관계식은 $h_{n-i+1}(x_1,\ldots,x_i)=0$이다. 따라서

$$J=(h_{n-i+1}(\x_1,\ldots,\x_i)\mid 1\leq i\leq n)$$

이라 하면 $H^\ast(\Fl_n)\cong\mathbb{Z}[\x_1,\ldots,\x_n]/J$이다.

이제 $J=(e_1,\ldots,e_n)$임을 보이자. $\prod_i(1-x_i)=c(V\otimes\mathcal{O})=1$이므로 모든 $1\leq i\leq n$에 대하여 $e_i(x_1,\ldots,x_n)=0$이고, 따라서 $(e_1,\ldots,e_n)\subseteq J$이다. 거꾸로, $(e_1,\ldots,e_n)$을 법으로 하면 $\prod_{j=1}^n(1-\x_j\t)\equiv 1$이므로

$$\sum_mh_m(\x_1,\ldots,\x_i)\t^m=\prod_{j\leq i}\frac{1}{1-\x_j\t}\equiv\prod_{j>i}(1-\x_j\t)$$

이다. 우변은 $\t$에 대한 degree가 $n-i$ 이하이므로 $h_{n-i+1}(\x_1,\ldots,\x_i)\equiv 0$이고, $J\subseteq(e_1,\ldots,e_n)$이다.
:::

$\delta=(n-1,n-2,\ldots,0)$이라 하면 $x^\delta$는 [정리 1](#thm1){: data-lid="fs9rs" }의 basis 중 유일한 top degree 원소이다. 이는 한 점의 class와 같다. $\mathbb{P}(V)$에서 $x_1$은 hyperplane class이므로 $x_1^{n-1}$은 $V_1$을 고정한 flag들의 class이고, 이 위에서 $x_2$는 다시 $\mathbb{P}(V/V_1)$의 hyperplane class의 pullback이므로 같은 논증을 반복할 수 있기 때문이다. 즉 $\int_{\Fl_n}x^\delta=1$이다.

## Schubert class

$V$의 flag $F_\bullet$을 고정하자. 임의의 $V_\bullet\in\Fl_n$에 대하여, 모든 $p,q$에 대하여 다음의 식

$$\dim(V_p\cap F_q)=\lvert\{a\leq p\mid w(a)>n-q\}\rvert\tag{1}$$

을 만족하는 $w\in S_n$이 유일하게 존재한다. 이는 $\GL_n(\mathbb{C})$의 Bruhat decomposition을 flag로 옮긴 것으로 ([\[리 이론\] §Bruhat decomposition, ⁋정리 5](/ko/math/lie_theory/bruhat_decomposition#thm5){: data-lid="2dix5" }), 거기서 두 flag의 상대적인 위치를 나타내는 permutation에 $w_0$을 왼쪽에서 곱한 것이 식 (1)의 $w$이다. 

::: 정의 2
식 (1)을 만족하는 flag $V_\bullet$들의 집합을 $\Omega_w^\circ(F_\bullet)$, 그 closure를 $\Omega_w(F_\bullet)$로 적는다. 또

$$\sigma_w=[\Omega_w(F_\bullet)]\in H^{2\ell(w)}(\Fl_n)$$

이라 한다.
:::

이 관례는 [\[리 이론\] §Bruhat decomposition, ⁋정의 16](/ko/math/lie_theory/bruhat_decomposition#def16){: data-lid="ipgle" }과 방향이 반대이므로, 둘의 관계를 정확히 적어두자. $E_i=\span(v_1,\ldots,v_i)$라 하고 $\GL_n(\mathbb{C})/B$의 원소 $gB$를 $V_i=\span(gv_1,\ldots,gv_i)$로 주어진 flag와 동일시하자. Schubert cell $X_w^\circ=BwB/B$는 조건 $\dim(V_p\cap E_q)=\lvert\{a\leq p\mid w(a)\leq q\}\rvert$로 주어지고 그 차원이 $\ell(w)$이다. $(w_0w)(a)=n+1-w(a)$이므로 $(w_0w)(a)\leq q$인 것은 $w(a)>n-q$인 것과 같고, 따라서

$$\Omega_w(E_\bullet)=X_{w_0w}$$

이다. $\ell(w_0w)=n(n-1)/2-\ell(w)$이므로 $\Omega_w$의 codimension은 $\ell(w)$이다. 한편 $E_\bullet$과 반대 방향인 flag $E'_i=\span(v_n,\ldots,v_{n-i+1})$는 $E_\bullet$을 $w_0$으로 옮긴 것이므로, opposite Schubert variety $X^w=\overline{B^-wB/B}=w_0X_{w_0w}$는 $\Omega_w(E'_\bullet)$과 같다. $\GL_n(\mathbb{C})$는 connected이므로 $\sigma_w$는 $F_\bullet$의 선택에 의존하지 않고, 정리하면

$$\sigma_w=[X_{w_0w}]=[X^w]$$

이다. 가령 $\sigma_{w_0}$은 한 점의 class이고, 항등원 $e$에 대하여 $\sigma_e=1$이다.

::: 명제 3
$\sigma_w$들은 $H^\ast(\Fl_n)$의 $\mathbb{Z}$-basis이다. 또 $\ell(u)+\ell(w)=n(n-1)/2$이면

$$\int_{\Fl_n}\sigma_u\sigma_w=\begin{cases}1&u=w_0w\\0&u\neq w_0w\end{cases}$$

이다.
:::
::: 증명
$\sigma_u=[X_{w_0u}]$이고 $\sigma_w=[X^w]$이므로 둘째 주장은 [\[리 이론\] §Richardson variety와 Peterson variety, ⁋명제 3](/ko/math/lie_theory/richardson_peterson_variety#prop3){: data-lid="uamk7" }이다. Schubert cell들의 실수차원은 모두 짝수이므로, 첫째 주장은 둘째 주장으로부터 [§Schubert calculus, ⁋정리 3](/ko/math/algebraic_combinatorics/schubert_calculus#thm3){: data-lid="qhxdl" }의 증명과 같은 방법으로 얻어진다.
:::

이제 [정리 1](#thm1){: data-lid="fp2ok" }과 [명제 3](#prop3){: data-lid="1bnij" }은 $H^\ast(\Fl_n)$의 서로 다른 두 basis를 준다. 우리의 목표는 $\sigma_w$를 $x_1,\ldots,x_n$에 대한 polynomial로 나타내는 것이다. $H^\ast(\Fl_n)$에서 이러한 polynomial은 유일하지 않지만, 다음 절의 연산자를 사용하면 $n$에도 의존하지 않는 polynomial을 얻는다.

## Divided difference operator

$S_n$은 $w\cdot\x_i=\x_{w(i)}$에 의하여 $\mathbb{Z}[\x_1,\ldots,\x_n]$에 작용한다.

::: 정의 4
Polynomial $f$에 대하여

$$\partial_if=\frac{f-s_i\cdot f}{\x_i-\x_{i+1}}$$

으로 정의된 연산자 $\partial_i$를 *divided difference operator*라 부른다.
:::

분자는 $\x_i=\x_{i+1}$을 대입하면 $0$이므로 $\partial_if$는 정수계수 polynomial이다. 또 $f$가 degree $d$인 homogeneous polynomial이면 $\partial_if$는 $0$이거나 degree $d-1$인 homogeneous polynomial이다. 가령 $\partial_1\x_1=1$, $\partial_1\x_2=-1$, $\partial_1(\x_1^2)=\x_1+\x_2$, $\partial_1(\x_1\x_2)=0$이다.

::: 명제 5
다음이 성립한다.

1. $\partial_if$는 $s_i$에 의하여 고정된다. 또 $\partial_if=0$인 것은 $s_i\cdot f=f$인 것과 동치이고, 따라서 $\partial_i^2=0$이다.
2. $\partial_i(fg)=\partial_i(f)g+(s_i\cdot f)\partial_i(g)$이다. 특히 $s_i\cdot f=f$이면 $\partial_i(fg)=f\partial_i(g)$이다.
3. $\lvert i-j\rvert\geq 2$이면 $\partial_i\partial_j=\partial_j\partial_i$이고, $\partial_i\partial_{i+1}\partial_i=\partial_{i+1}\partial_i\partial_{i+1}$이다.
:::
::: 증명
첫째 결과는 분자와 분모가 모두 $s_i$에 의하여 부호가 바뀌는 것으로부터 얻어지고, 둘째 결과는 다음의 식

$$fg-(s_i\cdot f)(s_i\cdot g)=(f-s_i\cdot f)g+(s_i\cdot f)(g-s_i\cdot g)$$

을 $\x_i-\x_{i+1}$로 나눈 것이다. $\lvert i-j\rvert\geq 2$이면 $s_i,s_j$는 서로 commute하고 서로의 분모를 고정하므로 셋째 결과의 앞부분이 성립한다.

뒷부분에서는 $i=1$이라 해도 되고, 변수 $\x_4,\x_5,\ldots$는 상수로 취급할 수 있으므로 $\mathbb{Z}[\x_1,\x_2,\x_3]$에서 보이면 된다. 둘째 결과에 의하여 양변의 연산자는 모두 $\Lambda_3$-linear이다. [정리 1](#thm1){: data-lid="qlui7" }에 의하여 $\mathbb{Z}[\x_1,\x_2,\x_3]/(e_1,e_2,e_3)$은 $\alpha_1\leq 2$, $\alpha_2\leq 1$인 $\x_1^{\alpha_1}\x_2^{\alpha_2}$들이 span하므로, degree에 대한 귀납법에 의하여 $\mathbb{Z}[\x_1,\x_2,\x_3]$은 $\Lambda_3$-module로서 이 $6$개의 monomial로 생성된다. 양변의 연산자는 모두 degree를 $3$만큼 낮추므로 $\x_1^2\x_2$를 제외한 다섯 개를 $0$으로 보낸다. 마지막으로

$$\x_1^2\x_2\overset{\partial_1}{\mapsto}\x_1\x_2\overset{\partial_2}{\mapsto}\x_1\overset{\partial_1}{\mapsto}1,\qquad\x_1^2\x_2\overset{\partial_2}{\mapsto}\x_1^2\overset{\partial_1}{\mapsto}\x_1+\x_2\overset{\partial_2}{\mapsto}1$$

이므로 두 연산자는 같다.
:::

셋째 결과는 $S_n$의 simple transposition들이 만족하는 braid relation과 같다. 이로부터 임의의 permutation에 대한 연산자를 정의할 수 있다.

::: 명제 6
$w=s_{i_1}\cdots s_{i_l}$이 reduced expression이면, 연산자 $\partial_w=\partial_{i_1}\cdots\partial_{i_l}$은 reduced expression의 선택에 의존하지 않는다. 또

$$\partial_u\partial_w=\begin{cases}\partial_{uw}&\ell(uw)=\ell(u)+\ell(w)\\0&\ell(uw)<\ell(u)+\ell(w)\end{cases}$$

이다.
:::
::: 증명
$\ell(w)$에 대한 귀납법을 사용한다. $w$의 두 reduced expression이 각각 $s_i$와 $s_j$로 시작한다 하자. $i=j$이면 $s_iw$에 귀납적 가정을 적용하면 된다. $i\neq j$라 하자. $\ell(s_iw)<\ell(w)$인 것은 $w(1)\cdots w(n)$에서 $i+1$이 $i$보다 앞에 나타나는 것과 같다. 

$\lvert i-j\rvert\geq 2$이면, $w(1)\cdots w(n)$에서 $i,i+1$과 $j,j+1$이 각각 놓인 순서를 바꾸어 얻는 permutation을 $z$라 하자. 그럼 $w=s_is_jz=s_js_iz$이고 $\ell(w)=\ell(z)+2$이다. $j=i+1$이면 $i+2,i+1,i$가 이 순서로 나타나므로, 이들을 증가하는 순서로 바꾸어 얻는 permutation을 $z$라 하면 $w=s_is_{i+1}s_iz=s_{i+1}s_is_{i+1}z$이고 $\ell(w)=\ell(z)+3$이다. 두 경우 모두 $z$의 reduced expression을 이어 붙이면 $s_i$로 시작하는 것과 $s_j$로 시작하는 $w$의 reduced expression을 하나씩 얻고, [명제 5](#prop5){: data-lid="wofky" }에 의하여 이 둘이 정의하는 연산자는 같다. 처음의 두 표현은 각각 이들과 첫 원소가 같으므로 앞의 경우에 의하여 같은 연산자를 정의한다. $j=i-1$인 경우도 같다.

둘째 주장에서 길이가 더해지는 경우는 정의로부터 분명하다. 나머지 경우를 보이기 위해, $u$의 reduced expression의 원소들을 오른쪽부터 하나씩 $w$에 곱하자. 길이가 더해지지 않으므로 어느 단계에서 처음으로 길이가 감소하는데, 이 때의 permutation을 $w'$, 곱하는 원소를 $s_i$라 하면 $w'$는 $s_i$로 시작하는 reduced expression을 갖는다. 따라서 $\partial_i\partial_{w'}=\partial_i\partial_i\partial_{s_iw'}=0$이다.
:::

## Schubert polynomial

[정리 1](#thm1){: data-lid="x6xev" } 뒤에서 본 것과 같이 $\sigma_{w_0}$은 한 점의 class이고 $x^\delta$와 같다. 한편 flag에서 $V_i$를 잊는 함수 $\pi_i$에 대하여 $\pi_i^\ast\pi_{i\ast}$를 생각하면, 이는 $w(i)>w(i+1)$일 때 $\sigma_w$를 $\sigma_{ws_i}$로 옮기고, polynomial에 대해서는 $\partial_i$와 같다. 이 두 사실은 [정리 10](#thm10){: data-lid="9a5zg" }의 증명에서 보일 것이다. 따라서 $\x^\delta=\x_1^{n-1}\x_2^{n-2}\cdots\x_{n-1}$에서 시작하여 divided difference operator들을 적용하면 모든 $\sigma_w$를 나타내는 polynomial을 얻을 수 있다.

::: 정의 7
$w\in S_n$에 대하여

$$\mathfrak{S}_w=\partial_{w^{-1}w_0}(\x^\delta)\in\mathbb{Z}[\x_1,\ldots,\x_n]$$

을 *Schubert polynomial*이라 부른다.
:::

특히 $\mathfrak{S}_{w_0}=\x^\delta$이다. 이 정의를 직접 다루기보다는, 이를 하나씩의 divided difference operator에 대한 식으로 바꾼 다음 명제의 첫째 결과를 사용하는 것이 편리하다.

::: 명제 8
$w\in S_n$에 대하여 다음이 성립한다.

1. $1\leq i<n$에 대하여

    $$\partial_i\mathfrak{S}_w=\begin{cases}\mathfrak{S}_{ws_i}&w(i)>w(i+1)\\0&w(i)<w(i+1)\end{cases}$$

    이다.
2. $\mathfrak{S}_w$는 degree $\ell(w)$인 homogeneous polynomial이고, $\alpha_i\leq n-i$인 monomial $\x^\alpha$들의 일차결합이다. 
3. $S_n$을 $n+1$을 고정하는 원소들의 subgroup으로 보아 $w$를 $S_{n+1}$의 원소로 생각해도 $\mathfrak{S}_w$는 변하지 않는다.
4. $\mathfrak{S}_{s_i}=\x_1+\cdots+\x_i$이다.
:::
::: 증명
우선 $S_n$과 $S_{n+1}$에서의 계산을 비교하자. $S_{n+1}$의 가장 긴 원소를 $w_0'$, $c=w_0w_0'$이라 하면, $c(1)=n+1$이고 $a\geq 2$일 때 $c(a)=a-1$이므로 $c=s_ns_{n-1}\cdots s_1$이고 $\ell(c)=n$이다. $\x^{\delta'}=\x_1^n\x_2^{n-1}\cdots\x_n$에 $\partial_1,\ldots,\partial_n$을 차례로 적용하면, $\partial_i$를 적용할 때 $\x_i$와 $\x_{i+1}$의 지수는 각각 $n+1-i$와 $n-i$이고

$$\partial_i(\x_i^{n+1-i}\x_{i+1}^{n-i})=\x_i^{n-i}\x_{i+1}^{n-i}$$

이므로 매 단계에서 $\x_i$의 지수만 $1$씩 낮아진다. 따라서 $\partial_c(\x^{\delta'})=\partial_n\cdots\partial_1(\x^{\delta'})=\x^\delta$이다. 또 $w_0'=w_0c$이고 $\ell(w_0')=\ell(w_0)+n$이므로 $\partial_{w_0'}(\x^{\delta'})=\partial_{w_0}\partial_c(\x^{\delta'})=\partial_{w_0}(\x^\delta)$이고, $n$에 대한 귀납법에 의하여 $\partial_{w_0}(\x^\delta)=1$이다.

1. $\partial_i\mathfrak{S}_w=\partial_i\partial_{w^{-1}w_0}(\x^\delta)$이고 $s_iw^{-1}w_0=(ws_i)^{-1}w_0$이다. $\ell(w^{-1}w_0)=n(n-1)/2-\ell(w)$이므로 곱의 길이가 더해지는 것은 $\ell(ws_i)<\ell(w)$, 즉 $w(i)>w(i+1)$인 것과 같다. 따라서 [명제 6](#prop6){: data-lid="wni0m" }으로부터 원하는 식을 얻는다.

2. $\partial_{w^{-1}w_0}$은 degree를 $n(n-1)/2-\ell(w)$만큼 낮추므로 $\mathfrak{S}_w$의 degree는 $\ell(w)$이다. 또 [명제 6](#prop6){: data-lid="0fajs" }에 의하여 $\partial_w\mathfrak{S}_w=\partial_{w_0}(\x^\delta)=1$이므로 $\mathfrak{S}_w\neq 0$이다. $\x^\delta$는 둘째 조건을 만족하므로, 이 조건이 $\partial_i$에 의하여 보존되는 것을 보이면 된다. $\partial_i(\x_i^a\x_{i+1}^b)$는 $c+d=a+b-1$이고 $c,d\leq\max(a,b)-1$인 $\x_i^c\x_{i+1}^d$들의 일차결합이다. $a\leq n-i$이고 $b\leq n-i-1$이면 $c,d\leq n-i-1$이므로 조건은 보존된다.

3. $w^{-1}w_0'=(w^{-1}w_0)c$이고 길이를 비교하면 $\ell(w^{-1}w_0')=\ell(w^{-1}w_0)+\ell(c)$이다. 따라서 $\partial_{w^{-1}w_0'}(\x^{\delta'})=\partial_{w^{-1}w_0}\partial_c(\x^{\delta'})=\partial_{w^{-1}w_0}(\x^\delta)$이고, 좌변은 $w$를 $S_{n+1}$의 원소로 생각하여 얻은 $\mathfrak{S}_w$이다.

4. $\mathfrak{S}_{s_i}=\sum_jc_j\x_j$는 linear form이다. 셋째 결과에 의하여 첫째 결과는 모든 $j\geq 1$에 대하여 성립하므로 $c_j-c_{j+1}=\partial_j\mathfrak{S}_{s_i}$는 $j=i$일 때 $1$이고 나머지 경우 $0$이다. 충분히 큰 $j$에 대하여 $c_j=0$이므로 원하는 식을 얻는다.
:::

셋째 결과에 의하여, 유한 개를 제외한 모든 자연수를 고정하는 permutation들의 group $S_\infty=\bigcup_nS_n$의 원소 $w$에 대하여 $\mathfrak{S}_w$가 잘 정의된다. 또한 첫째 결과를 반복하면 $\ell(v)=\ell(w)$인 $v,w\in S_\infty$에 대하여

$$\partial_v\mathfrak{S}_w=\begin{cases}1&v=w\\0&v\neq w\end{cases}\tag{2}$$

를 얻는다. 우변이 $0$이 아니려면 매 단계에서 길이가 $1$씩 줄어 $wv^{-1}=e$에 도달해야 하기 때문이다.

::: 명제 9
$\{\mathfrak{S}_w\mid w\in S_\infty\}$는 $\mathbb{Z}[\x_1,\x_2,\ldots]$의 $\mathbb{Z}$-basis이다. 또 degree $d$인 임의의 homogeneous polynomial $f$에 대하여

$$f=\sum_{\ell(v)=d}\partial_v(f)\mathfrak{S}_v$$

이다.
:::
::: 증명
$\alpha_i\leq n-i$인 $\x^\alpha$들이 span하는 free $\mathbb{Z}$-module을 $P_n$이라 하면 그 rank는 $n!$이다. [명제 8](#prop8){: data-lid="uxpak" }에 의하여 $w\in S_n$이면 $\mathfrak{S}_w\in P_n$이고, 식 (2)에 의하여 이들 $n!$개의 원소는 일차독립이다. 따라서 degree $d$인 $f\in P_n$에 대하여 $mf=\sum_{v\in S_n}c_v\mathfrak{S}_v$인 $m\geq 1$과 정수 $c_v$들이 존재하고, 양변에 $\partial_v$를 취하면 $c_v=m\partial_v(f)$이다. $P_n$에는 torsion이 없으므로 $f=\sum_{v\in S_n}\partial_v(f)\mathfrak{S}_v$이다. $\bigcup_nP_n=\mathbb{Z}[\x_1,\x_2,\ldots]$이므로 원하는 결과를 얻는다.
:::

이제 이 polynomial들이 Schubert class를 나타내는 것을 보인다.

::: 정리 10
임의의 $w\in S_n$에 대하여, $H^\ast(\Fl_n)$에서

$$\sigma_w=\mathfrak{S}_w(x_1,\ldots,x_n)$$

이다.
:::
::: 증명
$1\leq i<n$에 대하여, flag $V_\bullet$에서 $V_i$를 잊은 것들의 공간을 $Y_i$, 이에 해당하는 함수를 $\pi_i:\Fl_n\rightarrow Y_i$라 하자. $\pi_i$는 rank $2$ vector bundle $\mathcal{V}_{i+1}/\mathcal{V}_{i-1}$의 projective bundle이고, 그 tautological line bundle은 $\mathcal{V}_i/\mathcal{V}_{i-1}$이다. $D_i=\pi_i^\ast\pi_{i\ast}:H^\ast(\Fl_n)\rightarrow H^{\ast-2}(\Fl_n)$이라 하자.

우선 $D_i$가 $\partial_i$와 같음을 보이자. $\partial_i$는 symmetric polynomial을 곱하는 것과 commute하므로 [정리 1](#thm1){: data-lid="5ei9z" }의 ideal을 보존하고, 따라서 $H^\ast(\Fl_n)$에서 잘 정의된다. 임의의 polynomial $f$에 대하여 $b=\partial_if$, $a=f-\x_ib$라 하면 $s_i\cdot f=f-(\x_i-\x_{i+1})b$이므로

$$s_i\cdot a=f-(\x_i-\x_{i+1})b-\x_{i+1}b=f-\x_ib=a$$

이다. 즉 $f=a+b\x_i$이고 $a,b$는 $s_i$에 의하여 고정된다. $s_i$에 의하여 고정되는 polynomial은 $j\neq i,i+1$인 $\x_j$들과 $\x_i+\x_{i+1}$, $\x_i\x_{i+1}$에 대한 polynomial이고, 이들에 해당하는 class는 부호를 제외하면 $\mathcal{V}_j/\mathcal{V}_{j-1}$과 $\mathcal{V}_{i+1}/\mathcal{V}_{i-1}$의 Chern class이므로 $Y_i$에서 온다. $\pi_{i\ast}(1)=0$이고 $x_i$는 $\pi_i$의 fiber $\mathbb{P}^1$의 hyperplane class이므로 $\pi_{i\ast}(x_i)=1$이다. 따라서 projection formula에 의하여 $D_i(a+bx_i)=b=\partial_if$이다.

다음으로

$$D_i\sigma_w=\begin{cases}\sigma_{ws_i}&w(i)>w(i+1)\\0&w(i)<w(i+1)\end{cases}$$

임을 보이자. $w(i)>w(i+1)$이라 하고 $V_\bullet\in\Omega_w^\circ(F_\bullet)$이라 하자. $q=n+1-w(i)$라 하면 식 (1)에 의하여 $V_i\cap F_q$와 $V_{i+1}\cap F_q$의 차원은 같고, 이는 $V_{i-1}\cap F_q$의 차원보다 $1$만큼 크다. 따라서

$$V_i=V_{i-1}+(V_{i+1}\cap F_q)$$

이고, $V_i$는 $\pi_i(V_\bullet)$에 의하여 결정된다. 즉 $\pi_i$는 $\Omega_w^\circ(F_\bullet)$에서 단사이고 $\pi_{i\ast}\sigma_w=[\pi_i(\Omega_w(F_\bullet))]$이다. 

이제 $\pi_i(V_\bullet)$은 그대로 두고 $V_i$를 다른 $V_i'$으로 바꾸자. $V_{i+1}\cap F_{q'}$이 $V_{i+1}/V_{i-1}$에서 갖는 image는 $q'<n+1-w(i)$이면 $0$, $q'\geq n+1-w(i+1)$이면 전체이고, 그 사이의 $q'$에서는 직선 $V_i/V_{i-1}$이다. $V_i'/V_{i-1}$은 이와 다른 직선이므로, $\dim(V_i'\cap F_{q'})$이 $\dim(V_{i-1}\cap F_{q'})$보다 $1$만큼 큰 것은 $q'\geq n+1-w(i+1)$인 것과 같다. 이는 $V_i'$으로 바꾼 flag가 $ws_i$에 대하여 식 (1)을 만족한다는 뜻이다. 거꾸로 $\Omega_{ws_i}^\circ(F_\bullet)$의 원소에서 $V_i$를 $V_{i-1}+(V_{i+1}\cap F_q)$로 바꾸면 같은 이유로 $\Omega_w^\circ(F_\bullet)$의 원소를 얻으므로

$$\pi_i^{-1}(\pi_i(\Omega_w^\circ(F_\bullet)))=\Omega_w^\circ(F_\bullet)\sqcup\Omega_{ws_i}^\circ(F_\bullet)$$

이다. $\pi_i$는 fiber가 $\mathbb{P}^1$인 fiber bundle이므로 $\pi_i^{-1}(\pi_i(\Omega_w(F_\bullet)))$은 이 집합의 closure이고, irreducible이며 그 차원은 $\Omega_w(F_\bullet)$의 차원보다 $1$만큼 크다. 이는 $\Omega_{ws_i}(F_\bullet)$의 차원과 같으므로 이 closure는 $\Omega_{ws_i}(F_\bullet)$이다. 따라서 $D_i\sigma_w=\sigma_{ws_i}$이다. $w(i)<w(i+1)$이면 $ws_i$에 위의 결과를 적용하여 $\pi_i(\Omega_w(F_\bullet))=\pi_i(\Omega_{ws_i}(F_\bullet))$을 얻는다. 이 집합의 차원은 $\Omega_w(F_\bullet)$의 차원보다 작으므로 $\pi_{i\ast}\sigma_w=0$이다.

이제 $\sigma_{w_0}$은 한 점의 class이므로 $\sigma_{w_0}=x^\delta=\mathfrak{S}_{w_0}(x)$이다. $\sigma_w$와 $\mathfrak{S}_w(x)$는 모두 $w_0$에서 시작하여 같은 규칙으로 $\partial_i$를 적용해 얻어지므로 ([명제 8](#prop8){: data-lid="2xfpo" }) 임의의 $w$에 대하여 이 둘은 같다.
:::

Schubert polynomial들의 곱은 이로부터 intersection number로 해석된다.

::: 따름정리 11
다음이 성립한다.

1. $w\in S_\infty\setminus S_n$이면, $\mathfrak{S}_w$에 $i\leq n$일 때 $\x_i=x_i$, $i>n$일 때 $\x_i=0$을 대입한 것은 $H^\ast(\Fl_n)$에서 $0$이다.
2. $u,v\in S_\infty$에 대하여 $\mathfrak{S}_u\mathfrak{S}_v=\sum_wc_{uv}^w\mathfrak{S}_w$라 하면 모든 $c_{uv}^w$는 음이 아닌 정수이다. 또 $u,v,w\in S_n$이면

    $$c_{uv}^w=\int_{\Fl_n}\sigma_u\sigma_v\sigma_{w_0w}$$

    이다.
:::
::: 증명
1. $\ell(w)=d$라 하고 대입하여 얻은 class를 $\sum_{v\in S_n}c_v\sigma_v$라 하자. [정리 10](#thm10){: data-lid="ucmnf" }의 증명에 의하여 $\partial_v$는 $H^\ast(\Fl_n)$에서 정의되고, 식 (2)에 의하여 $c_v=\partial_v(\sum_{v'}c_{v'}\sigma_{v'})$이다. $v\in S_n$이면 $\partial_v$는 $i>n$인 $\x_i$에 $0$을 대입하는 것과 commute하므로, 식 (2)에 의하여 $c_v=\partial_v\mathfrak{S}_w=0$이다.

2. 첫째 결과와 [정리 10](#thm10){: data-lid="ncrfy" }에 의하여, $u,v\in S_n$이면 $H^\ast(\Fl_n)$에서 $\sigma_u\sigma_v=\sum_{w\in S_n}c_{uv}^w\sigma_w$이다. 따라서 둘째 식은 [명제 3](#prop3){: data-lid="gs05q" }으로부터 얻어진다. 주어진 $u,v,w$에 대하여 이들을 모두 포함하는 $S_n$을 택하자. [§Schubert calculus, ⁋정리 4](/ko/math/algebraic_combinatorics/schubert_calculus#thm4){: data-lid="57yxm" }는 $\GL_n(\mathbb{C})$가 transitive하게 작용하는 $\Fl_n$에서도 성립하므로, [§Schubert calculus, ⁋따름정리 5](/ko/math/algebraic_combinatorics/schubert_calculus#cor5){: data-lid="85pca" }의 증명을 그대로 사용하면 $c_{uv}^w$는 일반의 세 flag에 대한 세 Schubert variety의 교점의 개수이다.
:::

Littlewood–Richardson 수의 경우와 같이 $c_{uv}^w$를 어떤 조합론적인 대상의 개수로 나타내는 규칙을 찾는 것은 오랫동안 미해결 문제였다. 한쪽이 $s_r$인 경우는 뒤에서 살펴볼 Monk 공식이 답을 주고, 이 밖에도 여러 특수한 경우의 규칙이 알려져 있다. 가령 [KZ]는 $u(i)>u(i+1)$인 $i$가 모두 어떤 $k$ 이상이고 $v(i)>v(i+1)$인 $i$가 모두 $k$ 이하인 경우를 다룬다. 일반적인 $u,v,w$에 대해서는 2026년 12월에 공개된 preprint [Lam]이 이러한 규칙을 제시하였다.

## Grassmannian permutation

$w\in S_n$이 *Grassmannian permutation*이라는 것은 $w(i)>w(i+1)$인 $i$가 많아야 하나인 것이다. 이러한 $i$가 $k$이면 $\mathfrak{S}_w$는 $k$가 아닌 모든 $\partial_i$에 의하여 $0$이 되므로 $\x_1,\ldots,\x_k$에 대하여 symmetric이다. 또 [명제 8](#prop8){: data-lid="o5s3b" }의 셋째 결과에 의하여 $w$를 $S_\infty$의 원소로 보면 $i>k$인 모든 $\partial_i$가 $\mathfrak{S}_w$를 $0$으로 보내므로, $\mathfrak{S}_w$는 $\x_{k+1},\x_{k+2},\ldots$를 서로 바꾸어도 변하지 않는다. Polynomial에는 유한 개의 변수만 나타나므로 이 변수들은 $\mathfrak{S}_w$에 나타나지 않는다. 즉 $\mathfrak{S}_w$는 $\x_1,\ldots,\x_k$에 대한 symmetric polynomial이다. 이 polynomial은 Schur polynomial이다. 이를 보이기 위해 $1\leq k\leq n-1$이라 하고, $\lambda\subseteq((n-k)^k)$에 대하여

$$w(\lambda)(i)=i+\lambda_{k+1-i}\quad(1\leq i\leq k)$$

이고 $w(\lambda)(k+1)<\cdots<w(\lambda)(n)$인 permutation $w(\lambda)\in S_n$을 생각하자. $w(\lambda)(1)<\cdots<w(\lambda)(k)$이므로 이는 Grassmannian permutation이고, $k$가 아닌 곳에서 항상 증가하는 $S_n$의 permutation은 모두 이렇게 얻어진다. $i\leq k$에 대하여 $i<b$이고 $w(\lambda)(b)<w(\lambda)(i)$인 $b$의 개수는 $w(\lambda)(i)-i$이므로 $\ell(w(\lambda))=\lvert\lambda\rvert$이다. 가령 $k=3$, $n=7$, $\lambda=(3,1)$일 때 다음 그림과 같이 $\lambda$의 boundary를 왼쪽 아래에서 오른쪽 위로 따라가며 $1,\ldots,7$을 적으면, 세로 변의 $1,3,6$과 가로 변의 $2,4,5,7$을 차례로 나열한 $1362457$이 $w(\lambda)$이다.

{% diagram Math/Algebraic_Combinatorics/Schubert_Polynomials-1.svg width="9.64em" alt="(3,1)의 경계를 따르는 path의 일곱 변에 적은 번호" %}

::: 명제 12
$\pi:\Fl_n\rightarrow\Gr(k,n)$이 $V_\bullet\mapsto V_k$로 정의된 함수라 하자. $\lambda\subseteq((n-k)^k)$에 대하여 $\pi^{-1}(\Omega_\lambda(F_\bullet))=\Omega_{w(\lambda)}(F_\bullet)$이고

$$\mathfrak{S}_{w(\lambda)}=s_\lambda(\x_1,\ldots,\x_k)$$

이다.
:::
::: 증명
$V_\bullet\in\Omega_{w(\lambda)}^\circ(F_\bullet)$이라 하자. $a=k+1-i$에 대하여 $w(\lambda)(a)=k+1-i+\lambda_i$이므로 $w(\lambda)(a)>n-q$인 것은 $n-k+i-\lambda_i\leq q$인 것과 같다. 따라서 식 (1)에 의하여

$$\dim(V_k\cap F_q)=\lvert\{1\leq i\leq k\mid n-k+i-\lambda_i\leq q\}\rvert$$

이고, 이는 $V_k\in\Omega_\lambda^\circ(F_\bullet)$이라는 뜻이다. 즉 $\Omega_{w(\lambda)}(F_\bullet)\subseteq\pi^{-1}(\Omega_\lambda(F_\bullet))$이다. $\pi$는 irreducible fiber를 갖는 fiber bundle이므로 우변은 irreducible이고, 양변의 codimension은 모두 $\lvert\lambda\rvert$이므로 둘은 같다.

이로부터 $\pi^\ast\sigma_\lambda=\sigma_{w(\lambda)}$이다. $\pi^\ast\mathcal{S}^\vee$의 Chern root는 $x_1,\ldots,x_k$이므로, [§Schubert calculus, ⁋정리 9](/ko/math/algebraic_combinatorics/schubert_calculus#thm9){: data-lid="08m5c" }와 [정리 10](#thm10){: data-lid="v1t4i" }에 의하여 $H^\ast(\Fl_n)$에서

$$s_\lambda(x_1,\ldots,x_k)=\sigma_{w(\lambda)}=\mathfrak{S}_{w(\lambda)}(x_1,\ldots,x_n)$$

이다. $s_\lambda(\x_1,\ldots,\x_k)$의 각각의 monomial에서 $\x_i$의 지수는 $\lambda_1\leq n-k\leq n-i$ 이하이고, [명제 8](#prop8){: data-lid="7p161" }에 의하여 $\mathfrak{S}_{w(\lambda)}$도 같은 조건을 만족한다. [정리 1](#thm1){: data-lid="a40pr" }에 의하여 이러한 monomial들은 $H^\ast(\Fl_n)$에서 일차독립이므로 위의 등식은 polynomial의 등식이다.
:::

따라서 $\{\mathfrak{S}_w\}$는 $k$개의 변수에 대한 Schur polynomial들을 모든 $k$에 대하여 포함하는 basis이고, $c_{w(\lambda)w(\mu)}^{w(\nu)}=c_{\lambda\mu}^\nu$이다. 한편 $\Gr(k,n)$의 Schubert variety를 [\[리 이론\] §Bruhat decomposition, ⁋명제 14](/ko/math/lie_theory/bruhat_decomposition#prop14){: data-lid="kh5b3" }의 $(k,n-k)$-shuffle $u$로 매길 때에는 다시 차원을 기준으로 한다. $\Omega_\lambda(E_\bullet)=X_u$인 $u$는

$$u(i)=n-k+i-\lambda_i\quad(1\leq i\leq k)$$

로 주어지는 shuffle이고 $\ell(u)=k(n-k)-\lvert\lambda\rvert$이다. $S_k\times S_{n-k}$의 가장 긴 원소를 $w_{0,k}$라 하면 이 둘 사이의 관계는 $w(\lambda)=w_0uw_{0,k}$이다.

## Monk 공식

$a<b$에 대하여 $a$와 $b$를 바꾸는 transposition을 $t_{ab}$로 적자. $wt_{ab}$는 $w(1)w(2)\cdots$에서 $a$번째와 $b$번째에 있는 숫자를 바꾼 것이다. 따라서 $\ell(wt_{ab})=\ell(w)+1$인 것은 $w(a)<w(b)$이고, $a<c<b$이면서 $w(a)<w(c)<w(b)$인 $c$가 존재하지 않는 것과 같다.

::: 정리 13 (Monk)
$w\in S_\infty$라 하자. Linear form $f=\sum_jc_j\x_j$에 대하여

$$f\mathfrak{S}_w=\sum_{\substack{a<b\\\ell(wt_{ab})=\ell(w)+1}}(c_a-c_b)\mathfrak{S}_{wt_{ab}}$$

이다. 특히

$$\mathfrak{S}_{s_r}\mathfrak{S}_w=\sum_{\substack{a\leq r<b\\\ell(wt_{ab})=\ell(w)+1}}\mathfrak{S}_{wt_{ab}}$$

이다.
:::
::: 증명
$d=\ell(w)+1$이라 하면 [명제 9](#prop9){: data-lid="etm0h" }에 의하여 $f\mathfrak{S}_w=\sum_{\ell(v)=d}\partial_v(f\mathfrak{S}_w)\mathfrak{S}_v$이다. $\ell(v)=d$인 $v$의 reduced expression $v=s_{i_1}\cdots s_{i_d}$를 고정하고 $\partial_v(f\mathfrak{S}_w)$를 계산하자. [명제 5](#prop5){: data-lid="8q6ym" }의 둘째 결과를 반복하여 적용하면, $\partial_{i_1}\cdots\partial_{i_d}(f\mathfrak{S}_w)$는 $\partial_{i_j}$ 중 하나가 $f$에 적용되고 나머지가 모두 $\mathfrak{S}_w$에 적용되는 항들과, 모두 $\mathfrak{S}_w$에 적용되는 항의 합이다. Linear form에 $\partial_i$를 두 번 적용하면 $0$이기 때문이다. $\ell(w)<d$이므로 마지막 항은 $0$이다. 따라서 $u_j=s_{i_{j+1}}\cdots s_{i_d}$라 하면

$$\partial_v(f\mathfrak{S}_w)=\sum_{j=1}^d\partial_{i_j}(u_j\cdot f)\partial_{i_1}\cdots\widehat{\partial_{i_j}}\cdots\partial_{i_d}\mathfrak{S}_w\tag{3}$$

이다. $a_j=u_j^{-1}(i_j)$, $b_j=u_j^{-1}(i_j+1)$이라 하면 $u_j\cdot f$에서 $\x_{i_j}$와 $\x_{i_j+1}$의 계수는 각각 $c_{a_j}$와 $c_{b_j}$이므로 $\partial_{i_j}(u_j\cdot f)=c_{a_j}-c_{b_j}$이다. 또 $s_{i_j}u_j=u_jt_{a_jb_j}$이므로

$$s_{i_1}\cdots\widehat{s_{i_j}}\cdots s_{i_d}=vt_{a_jb_j}$$

이다. [명제 6](#prop6){: data-lid="9b1jy" }과 식 (2)에 의하여, 식 (3)의 $j$번째 항은 $vt_{a_jb_j}=w$이면 $c_{a_j}-c_{b_j}$이고 아니면 $0$이다. 

이제 $(a_1,b_1),\ldots,(a_d,b_d)$가 $v$의 inversion 전체임을 보이면 된다. $\ell(s_{i_j}u_j)>\ell(u_j)$이므로 $a_j<b_j$이고, $p_j=s_{i_1}\cdots s_{i_{j-1}}$이라 하면 $v(a_j)=p_j(i_j+1)$, $v(b_j)=p_j(i_j)$이다. $\ell(p_js_{i_j})>\ell(p_j)$이므로 $v(a_j)>v(b_j)$이고, $(a_j,b_j)$는 $v$의 inversion이다. 만일 $j<j'$에 대하여 $t_{a_jb_j}=t_{a_{j'}b_{j'}}$이면 $v=vt_{a_jb_j}t_{a_{j'}b_{j'}}$는 $s_{i_j}$와 $s_{i_{j'}}$를 모두 지운 표현을 가지므로 $\ell(v)=d$에 모순이다. 따라서 이들은 서로 다른 $d$개의 inversion이고, $v$의 inversion은 정확히 $d$개이므로 전체이다. 

$v=wt_{ab}$이고 $\ell(v)=\ell(w)+1$이면 $(a,b)$는 $v$의 inversion이므로, 식 (3)의 값은 이러한 $a<b$가 존재하면 $c_a-c_b$이고 존재하지 않으면 $0$이다. 이로부터 첫째 식을 얻는다. 둘째 식은 $\mathfrak{S}_{s_r}=\x_1+\cdots+\x_r$에 첫째 식을 적용한 것이다.
:::

$f=\x_r$을 대입하면

$$\x_r\mathfrak{S}_w=\sum_{b>r}\mathfrak{S}_{wt_{rb}}-\sum_{a<r}\mathfrak{S}_{wt_{ar}}$$

을 얻는다. 여기서 두 합은 모두 길이가 $1$만큼 증가하는 항만을 더한 것이다. [따름정리 11](#cor11){: data-lid="rxvh4" }에 의하여, $H^\ast(\Fl_n)$에서 $\sigma_{s_r}\sigma_w$를 계산할 때에는 둘째 식에서 $b\leq n$인 항만 남기면 된다. $\sigma_{s_r}=x_1+\cdots+x_r$이고 $x_1+\cdots+x_n=0$이므로 $H^\ast(\Fl_n)$은 ring으로서 $\sigma_{s_1},\ldots,\sigma_{s_{n-1}}$로 생성되고, 따라서 Monk 공식은 $H^\ast(\Fl_n)$의 곱을 모두 결정한다.

## 작은 경우의 계산

::: 예시 14
$S_3$의 경우 $\x^\delta=\x_1^2\x_2$에서 시작하여 [명제 8](#prop8){: data-lid="623em" }의 첫째 결과를 적용하면 모든 Schubert polynomial은 다음과 같다.

{% diagram Math/Algebraic_Combinatorics/Schubert_Polynomials-2.svg width="16.97em" alt="S_3의 원소들의 Schubert polynomial과 이들을 잇는 divided difference operator" %}

이들은 [정리 1](#thm1){: data-lid="6vapt" }의 monomial들과 $132$에서만 다르다. $\mathfrak{S}_{132}=\x_1+\x_2=s_{(1)}(\x_1,\x_2)$, $\mathfrak{S}_{231}=\x_1\x_2=s_{(1,1)}(\x_1,\x_2)$, $\mathfrak{S}_{312}=\x_1^2=s_{(2)}(\x_1)$과 같이, $321$을 제외한 모든 원소는 Grassmannian permutation이다.

$\Fl_3$은 $\mathbb{P}^2$의 점 $p$와 이를 지나는 직선 $l$의 쌍 $(p,l)$들의 공간이다. 식 (1)로부터 $\sigma_{213}$은 $p$가 고정된 직선 위에 있는 쌍들의 class이고, $\sigma_{132}$는 $l$이 고정된 점을 지나는 쌍들의 class이다. [정리 13](#thm13){: data-lid="2s5ew" }에 의하여

$$\sigma_{213}^2=\sigma_{312},\qquad\sigma_{213}\sigma_{132}=\sigma_{231}+\sigma_{312},\qquad\sigma_{132}^2=\sigma_{231}$$

이다. 가령 $\sigma_{132}^2$의 경우 $132$에서 $a\leq 2<b$이고 길이를 $1$만큼 늘리는 transposition은 $t_{13}$과 $t_{24}$이므로

$$\mathfrak{S}_{132}^2=\mathfrak{S}_{231}+\mathfrak{S}_{1423}$$

이고, $1423\not\in S_3$이므로 둘째 항은 $H^\ast(\Fl_3)$에서 $0$이다. 또 $\sigma_{213}^2\sigma_{132}=\sigma_{312}\sigma_{132}$이고 $w_0\cdot 132=312$이므로 $\int_{\Fl_3}\sigma_{213}^2\sigma_{132}=1$이다. 이는 $p$가 일반의 두 직선 위에 동시에 있고 $l$이 일반의 한 점을 지나는 쌍 $(p,l)$이 하나뿐이라는 것과 같다.
:::

$S_3$에서는 Schur polynomial이 아닌 것이 $\mathfrak{S}_{321}$ 하나이고 이는 monomial이다. $S_4$에서는 어느 쪽도 아닌 것들이 나타난다.

::: 예시 15
$S_4$에서 $w=1432$라 하면 $w^{-1}w_0=2341=s_1s_2s_3$이므로

$$\begin{aligned}\mathfrak{S}_{1432}&=\partial_1\partial_2\partial_3(\x_1^3\x_2^2\x_3)=\partial_1\partial_2(\x_1^3\x_2^2)=\partial_1(\x_1^3\x_2+\x_1^3\x_3)\\&=\x_1^2\x_2+\x_1\x_2^2+\x_1^2\x_3+\x_1\x_2\x_3+\x_2^2\x_3\end{aligned}$$

이다. $w(2)>w(3)>w(4)$이므로 $w$는 Grassmannian permutation이 아니다. $w(1)<w(2)$이므로 이는 $\x_1,\x_2$에 대하여 symmetric이지만, $w(2)>w(3)$이므로 $\x_2,\x_3$에 대해서는 symmetric이 아니다.

$w=2143$의 경우에는 [정리 13](#thm13){: data-lid="jsj6t" }을 사용할 수 있다. $2134=s_1$에서 $a\leq 3<b$이고 길이를 $1$만큼 늘리는 transposition은 $t_{34}$뿐이므로

$$\mathfrak{S}_{2143}=\mathfrak{S}_{s_1}\mathfrak{S}_{s_3}=\x_1(\x_1+\x_2+\x_3)=\x_1^2+\x_1\x_2+\x_1\x_3$$

이다. 마지막으로 $\mathfrak{S}_{s_2}\mathfrak{S}_{1432}$를 계산하자. $1432$에서 $a\leq 2<b$이고 길이를 $1$만큼 늘리는 transposition은 $t_{13},t_{14},t_{25}$이므로

$$\mathfrak{S}_{1324}\mathfrak{S}_{1432}=\mathfrak{S}_{3412}+\mathfrak{S}_{2431}+\mathfrak{S}_{15324}$$

이고, $H^\ast(\Fl_4)$에서는 $\sigma_{1324}\sigma_{1432}=\sigma_{3412}+\sigma_{2431}$이다. 
:::

위의 모든 예에서 Schubert polynomial의 계수는 음이 아닌 정수이다. Divided difference operator의 정의에는 뺄셈이 포함되어 있으므로 이는 [정의 7](#def7){: data-lid="9wlzr" }에서 분명하지 않지만, 모든 Schubert polynomial에 대하여 성립하는 사실이다. 

---

**참고문헌**

**[BGG]** I. N. Bernstein, I. M. Gelfand, S. I. Gelfand, *Schubert cells and cohomology of the spaces $G/P$*, Russian Mathematical Surveys 28 (1973), 1–26.  
**[Ful]** W. Fulton, *Young tableaux*, London Mathematical Society Student Texts 35, Cambridge University Press, 1997.  
**[KZ]** A. Knutson, P. Zinn-Justin, *Schubert puzzles and integrability III: separated descents*, Electronic Journal of Combinatorics 33 (2026), no. 4, P4.39.  
**[Lam]** T. Lam, *A combinatorial rule for Schubert multiplication*, arXiv:2612.22673, 2026.  
**[LS]** A. Lascoux, M.-P. Schützenberger, *Polynômes de Schubert*, C. R. Acad. Sci. Paris 294 (1982), 447–450.  
**[Mac]** I. G. Macdonald, *Notes on Schubert polynomials*, Publications du LaCIM 6, Université du Québec à Montréal, 1991.  
**[Man]** L. Manivel, *Symmetric functions, Schubert polynomials and degeneracy loci*, SMF/AMS Texts and Monographs 6, American Mathematical Society, 2001.  
**[Mon]** D. Monk, *The geometry of flag manifolds*, Proceedings of the London Mathematical Society (3) 9 (1959), 253–286.
