---
title: "Grassmann bundle과 flag bundle"
description: "Vector bundle의 flag bundle과 Grassmann bundle의 Chow group을 symmetric polynomial의 ring을 이용하여 기술한다. Grassmann bundle의 Chow group의 basis를 universal quotient bundle의 Chern class의 Schur determinant로 나타내고, 두 bundle의 projection을 따른 pushforward의 공식을 증명한다."
excerpt: "Flag bundle과 Grassmann bundle의 Chow group, Schur determinant, Gysin pushforward 공식"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/grassmann_bundles
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 6

published: false
---

앞선 글에서 우리는 vector bundle의 fiber 안의 직선들이 이루는 projective bundle의 Chow group을 계산하였다. ([§사영다발과 벡터다발의 Chow group, ⁋정리 2](/ko/math/intersection_theory/projective_bundles#thm2){: data-lid="fgg0g" }) 이번 글에서는 같은 계산을 $k$차원 부분공간들이 이루는 Grassmann bundle로 확장한다. Grassmann bundle에서는 projective bundle에서와 같이 하나의 line bundle로 모든 것을 나타낼 수 없으므로, 우리는 우선 projective bundle을 반복하여 얻는 flag bundle을 살펴보고 Grassmann bundle에 대한 결과를 이로부터 얻는다. 이 과정에서 필요한 것은 symmetric polynomial들의 ring에 대한 대수적인 사실들이다. 

Scheme $X$ 위의 rank $n$ vector bundle $\mathcal{E}$를 고정하자. 변수가 $n$개인 polynomial ring을 $\mathbb{Z}[\x]=\mathbb{Z}[\x_1,\ldots,\x_n]$이라 하고, symmetric group $S_n$이 변수들의 index를 옮겨 작용할 때의 invariant들의 ring을 $\Lambda_n=\mathbb{Z}[\x]^{S_n}$이라 하자. $\Lambda_n$은 elementary symmetric polynomial $e_1,\ldots,e_n$들의 polynomial ring이므로 ([\[대수적 조합론\] §대칭함수, ⁋정리 5](/ko/math/algebraic_combinatorics/symmetric_functions#thm5){: data-lid="xas2m" }) $e_i$가 $c_i(\mathcal{E}^\vee)=(-1)^ic_i(\mathcal{E})$로 작용하도록 하여 $A_\ast(X)$를 $\Lambda_n$-module로 볼 수 있다. $f\in\Lambda_n$의 이 action을 $f\cap\alpha$로 적자. Complete symmetric polynomial $h_i$들은 $\sum_ih_i\t^i=\prod_i(1-\x_i\t)^{-1}$으로 정의되므로 

$$h_i\cap\alpha=s_i(\mathcal{E})\cap\alpha\tag{1}$$

이다. 즉 이 글에서 변수 $\x_i$들은 $\mathcal{E}^\vee$의 Chern root의 역할을 한다. 

## Flag bundle

$X_0=X$에서 시작하여, $\mathcal{E}$의 $X_{i-1}$로의 pullback의 rank $i-1$ subbundle $\mathcal{S}_{i-1}$이 주어졌을 때 

$$X_i=\mathbb{P}(\mathcal{E}/\mathcal{S}_{i-1})\rightarrow X_{i-1}$$

이라 하고, $X_i$ 위의 tautological line bundle $\mathcal{O}(-1)\subseteq\mathcal{E}/\mathcal{S}_{i-1}$의 $\mathcal{E}$에서의 preimage를 $\mathcal{S}_i$라 하자. 여기서 $\mathcal{E}$와 $\mathcal{S}_{i-1}$의 pullback은 같은 기호로 적었다. 이를 $n$번 반복하여 얻는 $\varphi:\Fl(\mathcal{E})=X_n\rightarrow X$를 $\mathcal{E}$의 *flag bundle*이라 부른다. $\Fl(\mathcal{E})$ 위에는 universal flag 

$$0=\mathcal{S}_0\subseteq\mathcal{S}_1\subseteq\cdots\subseteq\mathcal{S}_n=\varphi^\ast\mathcal{E}$$

이 있고, $\varphi$는 proper이고 relative dimension $n(n-1)/2$인 flat morphism이다. 이제 

$$\zeta_i=c_1\bigl((\mathcal{S}_i/\mathcal{S}_{i-1})^\vee\bigr),\qquad1\leq i\leq n$$

이라 하자. $\zeta_i$는 $\mathbb{P}(\mathcal{E}/\mathcal{S}_{i-1})$ 위의 $c_1(\mathcal{O}(1))$이고, $\zeta_1,\ldots,\zeta_n$은 $\varphi^\ast\mathcal{E}^\vee$의 filtration의 quotient들의 first Chern class이다. 따라서 $f\in\mathbb{Z}[\x]$는 $f(\zeta)=f(\zeta_1,\ldots,\zeta_n)$으로 $A_\ast(\Fl(\mathcal{E}))$에 작용하고, $f\in\Lambda_n$이면 [§Segre class와 Chern class, ⁋정리 7](/ko/math/intersection_theory/chern_classes#thm7){: data-lid="w9hda" }에 의하여 

$$f(\zeta)\cap\varphi^\ast\alpha=\varphi^\ast(f\cap\alpha)\tag{2}$$

이다. 

::: 보조정리 1
$\mathbb{Z}[\x]$는 free $\Lambda_n$-module이고, $0\leq a_i\leq n-i$를 만족하는 $n!$개의 monomial $\x^a=\x_1^{a_1}\cdots\x_n^{a_n}$들이 그 basis이다. 
:::
::: 증명
각각의 $i$에 대하여 $\x_i$는 polynomial 

$$\prod_{j=i}^n(\t-\x_j)=\prod_{j=1}^n(\t-\x_j)\Big/\prod_{j=1}^{i-1}(\t-\x_j)$$

의 해이다. 우변은 $\Lambda_n[\x_1,\ldots,\x_{i-1}]$을 계수로 갖는 polynomial을 같은 ring을 계수로 갖는 monic polynomial로 나눈 것이므로, 이는 $\Lambda_n[\x_1,\ldots,\x_{i-1}]$을 계수로 갖는 degree $n-i+1$의 monic polynomial이다. 따라서 $\Lambda_n[\x_1,\ldots,\x_i]$는 $\Lambda_n[\x_1,\ldots,\x_{i-1}]$-module로서 $1,\x_i,\ldots,\x_i^{n-i}$로 생성되고, 이를 반복하면 주어진 monomial들은 $\mathbb{Z}[\x]$를 $\Lambda_n$-module로서 생성한다. 

$\Lambda_n$의 fraction field를 $K$라 하면 $\mathbb{Z}[\x]$는 $\Lambda_n$ 위에서 integral이므로 $\mathbb{Z}[\x]\otimes_{\Lambda_n}K$는 $\mathbb{Q}(\x_1,\ldots,\x_n)$이고, 이는 $K$ 위의 $n!$차원 벡터공간이다. $n!$개의 monomial은 이 벡터공간을 span하므로 $K$ 위에서 일차독립이고, 따라서 $\Lambda_n$ 위에서도 일차독립이다. 
:::

::: 정리 2
Rank $n$ vector bundle $\mathcal{E}$의 flag bundle $\varphi:\Fl(\mathcal{E})\rightarrow X$에 대하여 다음이 성립한다. 

1. 임의의 $\beta\in A_m(\Fl(\mathcal{E}))$는 $\beta=\sum_a\zeta^a\cap\varphi^\ast\alpha_a$의 꼴로 유일하게 나타난다. 여기서 $a$는 $0\leq a_i\leq n-i$인 $(a_1,\ldots,a_n)$ 전체를 움직이고, $\alpha_a\in A_{m-n(n-1)/2+\lvert a\rvert}(X)$이다. 
2. $f\otimes\alpha\mapsto f(\zeta)\cap\varphi^\ast\alpha$는 $\mathbb{Z}[\x]$-module들의 isomorphism $\mathbb{Z}[\x]\otimes_{\Lambda_n}A_\ast(X)\cong A_\ast(\Fl(\mathcal{E}))$를 정의한다. 
:::
::: 증명
1. $X_i\rightarrow X_{i-1}$은 rank $n-i+1$ vector bundle의 projective bundle이므로 [§사영다발과 벡터다발의 Chow group, ⁋정리 2](/ko/math/intersection_theory/projective_bundles#thm2){: data-lid="epglp" }에 의하여 $A_\ast(X_i)$의 원소는 $\sum_{l=0}^{n-i}\zeta_i^l\cap\gamma_l$의 꼴로 유일하게 나타난다. 여기서 $\gamma_l$은 $X_{i-1}$ 위의 class의 pullback이다. 이를 $i=n,n-1,\ldots,1$에 대하여 반복하면 된다. 
2. 식 (2)에 의하여 이 homomorphism은 잘 정의된다. [보조정리 1](#lem1){: data-lid="lwb2i" }에 의하여 좌변의 원소는 $\sum_a\x^a\otimes\alpha_a$의 꼴로 유일하게 나타나므로 주장은 첫째 결과와 같다. 
:::

$X$가 smooth quasi-projective variety라 하자. $\varphi$는 projective bundle들의 합성이므로, 앞선 글에서 확인한 것과 같이 $\Fl(\mathcal{E})$ 또한 smooth quasi-projective variety이고 $\varphi^\ast$는 ring homomorphism이며, $\zeta_i$와 $c_i(\mathcal{E})$를 적용하는 것은 각각 $\zeta_i\cap[\Fl(\mathcal{E})]$와 $c_i(\mathcal{E})\cap[X]$를 곱하는 것이다. 따라서 둘째 결과는 ring isomorphism 

$$A^\ast(\Fl(\mathcal{E}))\cong A^\ast(X)[\zeta_1,\ldots,\zeta_n]\big/\bigl(e_i(\zeta_1,\ldots,\zeta_n)-(-1)^ic_i(\mathcal{E})\bigr)_{1\leq i\leq n}$$

이다. 특히 $X=\Spec\mathbb{C}$이면 이는 [\[대수적 조합론\] §Flag variety와 Schubert polynomial, ⁋정리 1](/ko/math/algebraic_combinatorics/schubert_polynomials#thm1){: data-lid="hgt3a" }의 Chow ring에 대한 형태이다. 

이제 $\varphi_\ast$를 계산하자. Polynomial $f\in\mathbb{Z}[\x]$에 대하여 

$$\partial f=\sum_{w\in S_n}w\cdot\Biggl(\frac{f}{\prod_{i<j}(\x_i-\x_j)}\Biggr)=\frac{1}{\prod_{i<j}(\x_i-\x_j)}\sum_{w\in S_n}\sgn(w)(w\cdot f)$$

으로 정의하자. 우변의 합은 두 변수를 바꾸면 부호가 바뀌는 polynomial이므로 $\prod_{i<j}(\x_i-\x_j)$로 나누어떨어지고, 따라서 $\partial f\in\Lambda_n$이다. 또 $\partial$은 $\Lambda_n$-linear이다. 

::: 정리 3
임의의 $f\in\mathbb{Z}[\x]$와 $\alpha\in A_\ast(X)$에 대하여 $\varphi_\ast(f(\zeta)\cap\varphi^\ast\alpha)=\partial f\cap\alpha$이다. 
:::
::: 증명
식 (2)와 projection formula에 의하여 양변은 모두 $f$에 대하여 $\Lambda_n$-linear이므로, [보조정리 1](#lem1){: data-lid="n4yqo" }에 의하여 $f=\x^a$, $0\leq a_i\leq n-i$인 경우만 보이면 된다. 

$X_i\rightarrow X_{i-1}$을 $\pi_i$라 하면, $X_{i-1}$ 위의 class $\gamma$에 대하여 Segre class의 정의로부터 

$$\pi_{i\ast}(\zeta_i^{a_i}\cap\pi_i^\ast\gamma)=s_{a_i-(n-i)}(\mathcal{E}/\mathcal{S}_{i-1})\cap\gamma$$

이고, 이는 $a_i=n-i$이면 $\gamma$, $a_i<n-i$이면 $0$이다. $i=n$부터 차례로 이를 적용하면 좌변은 $a=(n-1,n-2,\ldots,0)$일 때 $\alpha$이고 그렇지 않으면 $0$이다. 

$a_i=a_j$인 $i\neq j$가 존재하면 $\sum_w\sgn(w)(w\cdot\x^a)=0$이므로 $\partial\x^a=0$이다. $a_1,\ldots,a_n$이 모두 다르면 $a_n=0$, $a_{n-1}\leq1$, $\ldots$로부터 차례로 $a_i=n-i$이고, 이 때 $\sum_w\sgn(w)(w\cdot\x^a)$는 Vandermonde 행렬식 $\prod_{i<j}(\x_i-\x_j)$이므로 $\partial\x^a=1$이다. 따라서 우변도 같은 값을 갖는다. 
:::

## Grassmann bundle

$1\leq k\leq n-1$이라 하자. $\mathcal{E}$가 trivial인 open subset $U\subseteq X$에 대하여 $U\times\Gr(k,n)$을 생각하면, 두 trivialization 사이의 transition function은 $\GL_n$에 값을 갖고 $\GL_n$은 $\Gr(k,n)$에 작용하므로 이들을 붙일 수 있다. 이렇게 얻은 

$$\rho:\Gr(k,\mathcal{E})\rightarrow X$$

를 $\mathcal{E}$의 *Grassmann bundle*이라 부른다. $\Gr(k,n)$은 $k(n-k)$차원 variety이므로 ([\[대수다양체\] §그라스만 다양체, ⁋명제 4](/ko/math/algebraic_varieties/grassmannians#prop4){: data-lid="37tfe" }) $\rho$는 relative dimension $k(n-k)$의 flat morphism이다. 또 $\Gr(k,\mathcal{E})$ 위에는 universal subbundle과 quotient bundle의 exact sequence 

$$0\rightarrow\mathcal{S}\rightarrow\rho^\ast\mathcal{E}\rightarrow\mathcal{Q}\rightarrow0$$

이 존재하고, $\mathcal{S}$의 rank는 $k$, $\mathcal{Q}$의 rank는 $n-k$이다. $k=1$이면 이는 $\mathbb{P}(\mathcal{E})$와 그 universal quotient bundle이다. 

$X$ 위의 scheme $T$에 대하여, $X$ 위의 morphism $T\rightarrow\Gr(k,\mathcal{E})$를 주는 것은 $\mathcal{E}$의 $T$로의 pullback $\mathcal{E}_T$의 rank $k$ subbundle을 주는 것과 같다. 이 대응은 morphism에 $\mathcal{S}$의 pullback을 대응시키는 것이다. 실제로 이 주장은 국소적이므로 $\mathcal{E}_T=\mathcal{O}_T^{\oplus n}$이라 해도 된다. Rank $k$ subbundle이 주어졌을 때, 크기가 $k$인 $I\subseteq\{1,\ldots,n\}$마다 projection $\mathcal{O}_T^{\oplus n}\rightarrow\mathcal{O}_T^I$의 이 subbundle로의 restriction이 isomorphism이 되는 open subset을 생각하면 이들은 $T$를 덮는다. 이러한 open subset에서 subbundle은 $\mathcal{O}_T^I$에서 나머지 성분들로 가는 homomorphism의 graph로 유일하게 나타나고, 이는 affine open subset $U_I\cong\mathbb{A}^{k(n-k)}\subseteq\Gr(k,n)$으로의 morphism과 같은 데이터이다. $k=1$인 경우를 반복하면, $X$ 위의 morphism $T\rightarrow\Fl(\mathcal{E})$는 $\mathcal{E}_T$의 rank가 $1,\ldots,n$인 subbundle들로 이루어진 flag와 일대일로 대응된다. 

이 대응으로부터 $\rho$가 proper라는 것도 얻는다. $\mathcal{E}$가 trivial이라 하고 valuation ring $A$와 그 fraction field $K$를 생각하자. $K^n$의 $k$차원 부분공간 $S_K$에 대하여 $S=S_K\cap A^n$이라 하면, $A^n/S$는 $K^n/S_K$의 submodule이므로 torsion-free이고 finitely generated이다. Valuation ring $A$ 위의 finitely generated torsion-free module $M$은 free이다. 실제로 $M$의 generator $m_1,\ldots,m_r$을 그 개수가 최소가 되도록 잡고, 모두 $0$은 아닌 $a_i\in A$에 대하여 $\sum_ia_im_i=0$이라 하자. Valuation이 가장 작은 $a_j$는 다른 모든 $a_i$를 나누고 $M$은 torsion-free이므로 $\sum_i(a_i/a_j)m_i=0$이고, 따라서 $m_j$는 나머지 $m_i$들의 일차결합이 되어 모순이다. 이로부터 $A^n/S$는 free이고 $S$는 $S\otimes_AK=S_K$인 $A^n$의 rank $k$ subbundle이다. 또 이러한 subbundle $S'$은 $S$에 포함되고 $A^n/S'$이 torsion-free이므로 $S'=S$이다. 즉 $\Spec K\rightarrow\Gr(k,\mathcal{E})$는 $\Spec A$로 유일하게 확장되므로 $\rho$는 proper이다. ([\[스킴\] §값매김환, ⁋정리 11](/ko/math/scheme_theory/valuative_criteria#thm11){: data-lid="poj11" }) 

이제 $\Gr(k,\mathcal{E})$ 위에서 $\mathcal{S}$의 flag bundle과 $\mathcal{Q}$의 flag bundle을 생각하자. $\mathcal{E}_T$의 flag를 주는 것은 rank $k$ subbundle $\mathcal{S}_T$와, $\mathcal{S}_T$의 flag, $\mathcal{E}_T/\mathcal{S}_T$의 flag를 주는 것과 같으므로 

$$\Fl(\mathcal{E})\cong\Fl(\mathcal{S})\times_{\Gr(k,\mathcal{E})}\Fl(\mathcal{Q})\tag{3}$$

이다. 즉 $\varphi$는 $\psi:\Fl(\mathcal{E})\rightarrow\Gr(k,\mathcal{E})$와 $\rho$의 합성이고, $\psi$는 두 번의 flag bundle로 이루어진다. 이 때 $\zeta_1,\ldots,\zeta_k$는 $\mathcal{S}$의 flag에서, $\zeta_{k+1},\ldots,\zeta_n$은 $\mathcal{Q}$의 flag에서 얻은 것이다. 

이에 대응되는 ring은 $S_k\times S_{n-k}$가 처음 $k$개의 변수와 나머지 $n-k$개의 변수의 index를 옮길 때의 invariant들의 ring $\mathbb{Z}[\x]^{S_k\times S_{n-k}}=\Lambda_k\otimes\Lambda_{n-k}$이다. $\Lambda_k$의 $e_i$가 $c_i(\mathcal{S}^\vee)$로, $\Lambda_{n-k}$의 $e_i$가 $c_i(\mathcal{Q}^\vee)$로 작용하도록 하면 $A_\ast(\Gr(k,\mathcal{E}))$는 $\Lambda_k\otimes\Lambda_{n-k}$-module이고, 이 action을 다시 $f\cap\beta$로 적는다. $c(\rho^\ast\mathcal{E}^\vee)=c(\mathcal{S}^\vee)c(\mathcal{Q}^\vee)$이므로 $f\in\Lambda_n$에 대해서는 $f\cap\rho^\ast\alpha=\rho^\ast(f\cap\alpha)$이다. 

::: 정리 4
$f\otimes\alpha\mapsto f\cap\rho^\ast\alpha$는 $\Lambda_k\otimes\Lambda_{n-k}$-module들의 isomorphism 

$$(\Lambda_k\otimes\Lambda_{n-k})\otimes_{\Lambda_n}A_\ast(X)\cong A_\ast(\Gr(k,\mathcal{E}))$$

을 정의한다. 
:::
::: 증명
$\Lambda'=\Lambda_k\otimes\Lambda_{n-k}$라 하고 주어진 homomorphism을 $\theta$라 하자. 식 (3)에 의하여 $\Fl(\mathcal{E})$는 $\Fl(\mathcal{S})$ 위에서 $\mathcal{Q}$의 pullback의 flag bundle이므로, [정리 2](#thm2){: data-lid="tw7qo" }를 두 번 적용하면 $f\otimes\beta\mapsto f(\zeta)\cap\psi^\ast\beta$는 isomorphism $\mathbb{Z}[\x]\otimes_{\Lambda'}A_\ast(\Gr(k,\mathcal{E}))\cong A_\ast(\Fl(\mathcal{E}))$이다. 이제 다음의 합성 

$$\mathbb{Z}[\x]\otimes_{\Lambda_n}A_\ast(X)=\mathbb{Z}[\x]\otimes_{\Lambda'}\bigl(\Lambda'\otimes_{\Lambda_n}A_\ast(X)\bigr)\overset{\id\otimes\theta}{\rightarrow}\mathbb{Z}[\x]\otimes_{\Lambda'}A_\ast(\Gr(k,\mathcal{E}))\cong A_\ast(\Fl(\mathcal{E}))$$

은 $f\otimes\alpha$를 $f(\zeta)\cap\varphi^\ast\alpha$로 옮기므로 [정리 2](#thm2){: data-lid="6je2v" }의 isomorphism이다. 따라서 $\id\otimes\theta$는 isomorphism이다. [보조정리 1](#lem1){: data-lid="38rxy" }을 $\Lambda_k$와 $\Lambda_{n-k}$에 적용하면 $\mathbb{Z}[\x]$는 $0$이 아닌 free $\Lambda'$-module이므로, $\id\otimes\theta$는 $\theta$의 direct sum이고 $\theta$ 또한 isomorphism이다. 
:::

## Schur determinant와 basis

$\Lambda_k\otimes\Lambda_{n-k}$의 $\Lambda_n$-basis를 찾으면 [정리 4](#thm4){: data-lid="k05k0" }로부터 $\Gr(k,\mathcal{E})$의 Chow group을 더 구체적으로 나타낼 수 있다. 

::: 정의 5
$c_0=1$이고 $i<0$일 때 $c_i=0$인, 서로 commute하는 원소들의 sequence $c=(c_i)_{i\in\mathbb{Z}}$와 정수들의 sequence $\lambda=(\lambda_1,\ldots,\lambda_r)$에 대하여 

$$\Delta_\lambda(c)=\det(c_{\lambda_i+j-i})_{1\leq i,j\leq r}$$

를 $c$의 *Schur determinant*라 부른다. 
:::

$\lambda$의 끝에 $0$을 추가하면 행렬의 마지막 행은 $(0,\ldots,0,1)$이 되므로 $\Delta_\lambda(c)$는 변하지 않는다. $c$가 complete symmetric polynomial들의 sequence $h=(h_i)$이고 $\lambda$가 partition이면 $\Delta_\lambda(h)$는 Schur polynomial $s_\lambda$이다. ([\[대수적 조합론\] §Schur function, ⁋정리 6](/ko/math/algebraic_combinatorics/schur_functions#thm6){: data-lid="9fn6a" }) Vector bundle의 Chern class와 Segre class에 대해서는 $\Delta_\lambda(c(\mathcal{E}))$, $\Delta_\lambda(s(\mathcal{E}))$로 적는다. 특히 식 (1)을 $\mathcal{S}$에 적용하면, $\Delta_\lambda(s(\mathcal{S}))$는 $s_\lambda(\x_1,\ldots,\x_k)\in\Lambda_k$의 action이다. 또 $q_i=(-1)^ie_i(\x_{k+1},\ldots,\x_n)$은 $(-1)^ic_i(\mathcal{Q}^\vee)=c_i(\mathcal{Q})$로 작용하므로 $\Delta_\lambda(c(\mathcal{Q}))$는 $\Delta_\lambda(q)$의 action이다. 

$\ell(\lambda)\leq k$이고 $\lambda_1\leq n-k$인 partition $\lambda$를 $\lambda\subseteq((n-k)^k)$로 적자. 이러한 $\lambda$는 $\binom{n}{k}$개이다. 

::: 보조정리 6
$\lambda\subseteq((n-k)^k)$에 대한 $s_\lambda(\x_1,\ldots,\x_k)$들은 free $\Lambda_n$-module $\Lambda_k\otimes\Lambda_{n-k}$의 basis이다. $\Delta_\lambda(q)$들도 그러하다. 
:::
::: 증명
$\Lambda'=\Lambda_k\otimes\Lambda_{n-k}$라 하고, $\Lambda_n$의 degree가 양수인 homogeneous element들이 생성하는 $\Lambda'$의 ideal을 $J$라 하자. 우선 주어진 원소들이 $\Lambda'/J$를 $\mathbb{Z}$-module로서 생성한다는 것을 보인다. $\Lambda'/J$에서 $\prod_{i=1}^n(1-\x_i\t)=1$이므로 

$$\prod_{i=k+1}^n(1-\x_i\t)=\prod_{i=1}^k(1-\x_i\t)^{-1}$$

이고, 양변의 $\t^i$의 계수를 비교하면 $q_i=h_i(\x_1,\ldots,\x_k)$이다. 따라서 $\Lambda'/J$는 $\Lambda_k$의 image와 같고, $\ell(\lambda)\leq k$인 $s_\lambda(\x_1,\ldots,\x_k)$들로 생성된다. ([\[대수적 조합론\] §Schur function, ⁋명제 3](/ko/math/algebraic_combinatorics/schur_functions#prop3){: data-lid="5dlfg" }) 또 $i>n-k$이면 $q_i=0$이므로 $h_i(\x_1,\ldots,\x_k)=0$이다. $\lambda_1>n-k$이면 $\Delta_\lambda(h)$의 첫째 행의 성분은 모두 index가 $n-k$보다 큰 $h_i$이므로 $s_\lambda(\x_1,\ldots,\x_k)=0$이다. 즉 $\Lambda'/J$는 $\lambda\subseteq((n-k)^k)$에 대한 $s_\lambda(\x_1,\ldots,\x_k)$들로 생성되고, $\Lambda'/J$에서 $\Delta_\lambda(q)=s_\lambda(\x_1,\ldots,\x_k)$이므로 $\Delta_\lambda(q)$들에 대해서도 같다. 

두 경우 가운데 하나를 택하여 이 원소들이 생성하는 $\Lambda'$의 $\Lambda_n$-submodule을 $N$이라 하자. 앞의 결과에 의하여 $\Lambda'=N+J$이다. $\Lambda'$의 homogeneous element는 $N$의 원소와, $\Lambda_n$의 degree가 양수인 원소와 degree가 더 작은 $\Lambda'$의 원소의 곱들의 합으로 나타나므로, degree에 대한 귀납법에 의하여 $\Lambda'=N$이다. 마지막으로 $\Lambda_n$의 fraction field를 $K$라 하면 $\Lambda'\otimes_{\Lambda_n}K$는 field $\mathbb{Q}(\x_1,\ldots,\x_n)$의 $S_k\times S_{n-k}$에 대한 fixed field이고, 이는 $K$ 위에서 $n!/(k!(n-k)!)=\binom{n}{k}$차원이다. 따라서 $\binom{n}{k}$개의 generator는 일차독립이다. 
:::

::: 정리 7
Rank $n$ vector bundle $\mathcal{E}$의 Grassmann bundle $\rho:\Gr(k,\mathcal{E})\rightarrow X$에 대하여, 임의의 $\beta\in A_m(\Gr(k,\mathcal{E}))$는 

$$\beta=\sum_{\lambda\subseteq((n-k)^k)}\Delta_\lambda(c(\mathcal{Q}))\cap\rho^\ast\alpha_\lambda,\qquad\alpha_\lambda\in A_{m-k(n-k)+\lvert\lambda\rvert}(X)$$

의 꼴로 유일하게 나타난다. $\Delta_\lambda(c(\mathcal{Q}))$를 $\Delta_\lambda(s(\mathcal{S}))$로 바꾸어도 같은 결과가 성립한다. 
:::
::: 증명
[정리 4](#thm4){: data-lid="msspi" }와 [보조정리 6](#lem6){: data-lid="w68fh" }으로부터 바로 얻어진다. 
:::

$k=1$이면 $\lambda=(l)$, $0\leq l\leq n-1$이고 $\Delta_{(l)}(s(\mathcal{S}))=s_l(\mathcal{O}(-1))=\zeta^l$이므로 이는 projective bundle formula이다. $X=\Spec\mathbb{K}$이면 $A_\ast(\Gr(k,n))$은 $\Delta_\lambda(c(\mathcal{Q}))\cap[\Gr(k,n)]$들을 basis로 갖는 free abelian group이다. $\mathbb{K}=\mathbb{C}$일 때 이는 Schubert class들로 이루어진 basis와 같다. 실제로 $c_i(\mathcal{Q})=\sigma_i$이고 ([\[대수적 조합론\] §Schubert calculus, ⁋정리 9](/ko/math/algebraic_combinatorics/schubert_calculus#thm9){: data-lid="k5gqq" }) [\[대수적 조합론\] §Schubert calculus, ⁋따름정리 8](/ko/math/algebraic_combinatorics/schubert_calculus#cor8){: data-lid="b47tx" }은 $\sigma_\lambda=\Delta_\lambda(c(\mathcal{Q}))$라는 것이다. 

## Pushforward 공식

[정리 3](#thm3){: data-lid="jc3tq" }에 의하여 $\varphi_\ast$를 알고 있으므로, $\rho_\ast$는 $\psi_\ast$를 통해 계산할 수 있다. $f\in\Lambda_k\otimes\Lambda_{n-k}$와 크기가 $k$인 $I\subseteq\{1,\ldots,n\}$에 대하여, $f$의 처음 $k$개의 변수에 $i\in I$인 $\x_i$들을, 나머지 변수에 $j\not\in I$인 $\x_j$들을 대입한 것을 $f(\x_I;\x_{I^c})$로 적자. $f$는 두 묶음 각각에 대하여 symmetric이므로 이는 대입하는 순서에 의존하지 않는다. 

::: 정리 8
Grassmann bundle $\rho:\Gr(k,\mathcal{E})\rightarrow X$와 $\alpha\in A_\ast(X)$에 대하여 다음이 성립한다. 

1. $f\in\Lambda_k\otimes\Lambda_{n-k}$에 대하여 

    $$\rho_\ast(f\cap\rho^\ast\alpha)=\Biggl(\sum_{\lvert I\rvert=k}\frac{f(\x_I;\x_{I^c})}{\prod_{i\in I,j\not\in I}(\x_i-\x_j)}\Biggr)\cap\alpha$$

    이다. 여기서 괄호 안의 합은 $\Lambda_n$의 원소이다. 
2. $\ell(\lambda)\leq k$인 partition $\lambda$에 대하여 

    $$\rho_\ast\bigl(\Delta_\lambda(s(\mathcal{S}))\cap\rho^\ast\alpha\bigr)=\Delta_\mu(s(\mathcal{E}))\cap\alpha,\qquad\mu=(\lambda_1-(n-k),\ldots,\lambda_k-(n-k))$$

    이다. 특히 $\lambda\subseteq((n-k)^k)$이면 좌변은 $\lambda=((n-k)^k)$일 때 $\alpha$이고 그렇지 않으면 $0$이다. 
:::
::: 증명
$\Lambda_k$와 $\Lambda_{n-k}$에 대하여 [정리 3](#thm3){: data-lid="65e3s" }의 앞에서와 같이 정의한 연산자를 차례로 적용한 것을 $\partial'$이라 하자. 즉 

$$\partial'g=\sum_{u\in S_k\times S_{n-k}}u\cdot\Biggl(\frac{g}{\prod_{i<j\leq k}(\x_i-\x_j)\prod_{k<i<j}(\x_i-\x_j)}\Biggr)$$

이다. 식 (3)에 의하여 $\psi$는 두 flag bundle의 projection의 합성이므로, [정리 3](#thm3){: data-lid="e4agw" }을 두 번 적용하면 $\beta\in A_\ast(\Gr(k,\mathcal{E}))$에 대하여 $\psi_\ast(g(\zeta)\cap\psi^\ast\beta)=\partial'g\cap\beta$이다. 따라서 임의의 $g\in\mathbb{Z}[\x]$에 대하여 

$$\rho_\ast(\partial'g\cap\rho^\ast\alpha)=\rho_\ast\psi_\ast(g(\zeta)\cap\varphi^\ast\alpha)=\partial g\cap\alpha\tag{4}$$

이다. 

1. $g_0=\prod_{i=1}^k\x_i^{k-i}\prod_{i=k+1}^n\x_i^{n-i}$이라 하면 [정리 3](#thm3){: data-lid="3mm83" }의 증명에 의하여 $\partial'g_0=1$이고, $\partial'$은 $\Lambda_k\otimes\Lambda_{n-k}$-linear이므로 $\partial'(fg_0)=f$이다. 따라서 식 (4)에 의하여 $\rho_\ast(f\cap\rho^\ast\alpha)=\partial(fg_0)\cap\alpha$이다. $S_n$의 $S_k\times S_{n-k}$에 대한 left coset마다 원소 $v$를 하나씩 택하고 $\prod_{i<j}(\x_i-\x_j)$를 두 index가 모두 $k$ 이하인 인수, 모두 $k$보다 큰 인수, 나머지 인수로 나누면 

    $$\partial(fg_0)=\sum_vv\cdot\Biggl(\frac{\partial'(fg_0)}{\prod_{i\leq k<j}(\x_i-\x_j)}\Biggr)=\sum_vv\cdot\Biggl(\frac{f}{\prod_{i\leq k<j}(\x_i-\x_j)}\Biggr)$$

    이다. $v$를 $I=v(\{1,\ldots,k\})$에 대응시키면 원하는 식을 얻는다. 
2. $\lambda_i=0$인 것까지 포함하여 $\lambda=(\lambda_1,\ldots,\lambda_k)$로 적고, $g=\prod_{i=1}^k\x_i^{\lambda_i+k-i}\prod_{i=k+1}^n\x_i^{n-i}$이라 하자. [\[대수적 조합론\] §Schur function, ⁋정리 9](/ko/math/algebraic_combinatorics/schur_functions#thm9){: data-lid="mz5kw" }에 의하여 $\partial'g=s_\lambda(\x_1,\ldots,\x_k)$이고, 이는 $\Delta_\lambda(s(\mathcal{S}))$로 작용한다. 따라서 식 (4)에 의하여 $\partial g=\Delta_\mu(h)$임을 보이면 된다. $g=\x_1^{a_1}\cdots\x_n^{a_n}$이라 하면 같은 정리의 증명에서 얻은 식 $\det(\x_i^{a_l})=\det(h_{a_l-n+j})\prod_{i<j}(\x_i-\x_j)$에 의하여 

    $$\partial g=\det(h_{a_l-n+j})_{1\leq l,j\leq n}$$

    이다. $l>k$이면 $a_l=n-l$이므로 $l$번째 행은 $(h_{j-l})_j$이다. 즉 이 행은 $j<l$일 때 $0$이고 $j=l$일 때 $1$이다. 따라서 이 행렬식은 처음 $k$개의 행과 열로 이루어진 행렬의 행렬식과 같고, $l\leq k$이면 $a_l-n+j=\lambda_l-(n-k)+j-l=\mu_l+j-l$이므로 이는 $\Delta_\mu(h)$이다. 

    $\lambda\subseteq((n-k)^k)$이면 $\mu_k\leq0$이다. $\mu_k<0$이면 $\Delta_\mu(h)$의 마지막 행의 성분 $h_{\mu_k+j-k}$들은 index가 모두 음수이므로 $\Delta_\mu(h)=0$이다. $\mu_k=0$이면 $\lambda=((n-k)^k)$이고 $\Delta_\mu(h)=1$이다. 
:::

$k=1$이면 둘째 결과는 $\rho_\ast(\zeta^l\cap\rho^\ast\alpha)=s_{l-(n-1)}(\mathcal{E})\cap\alpha$이므로 Segre class의 정의이다. 일반적으로 $\ell(\mu)\leq k$인 partition $\mu$에 대하여 $\lambda_i=\mu_i+(n-k)$로 두면, $\Delta_\mu(s(\mathcal{E}))$는 $\Gr(k,\mathcal{E})$에서의 $\Delta_\lambda(s(\mathcal{S}))$의 pushforward로 나타난다. 

::: 예시 9
Rank $4$ vector bundle $\mathcal{E}$에 대하여 $\rho:\Gr(2,\mathcal{E})\rightarrow X$를 생각하자. $\rho$의 relative dimension은 $4$이다. $c_1(\mathcal{S}^\vee)$는 $s_{(1)}(\x_1,\x_2)=\x_1+\x_2$로 작용하고, Pieri의 공식에 의하여 ([\[대수적 조합론\] §Littlewood–Richardson 규칙, ⁋정리 3](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#thm3){: data-lid="ilysy" }) 변수가 두 개일 때 

$$s_{(1)}^4=s_{(4)}+3s_{(3,1)}+2s_{(2,2)},\qquad s_{(1)}^5=s_{(5)}+4s_{(4,1)}+5s_{(3,2)}$$

이다. [정리 8](#thm8){: data-lid="5j37w" }에 의하여 $s_\lambda$의 pushforward는 $\Delta_{(\lambda_1-2,\lambda_2-2)}(s(\mathcal{E}))$이고, 이는 $\lambda_2<2$이면 $0$이므로 

$$\rho_\ast(c_1(\mathcal{S}^\vee)^4\cap\rho^\ast\alpha)=2\alpha,\qquad\rho_\ast(c_1(\mathcal{S}^\vee)^5\cap\rho^\ast\alpha)=5s_1(\mathcal{E})\cap\alpha$$

이다. 첫째 식의 $2$는 $\Gr(2,4)$의 Plücker embedding의 degree이다. 

둘째 식을 $X=\mathbb{P}^1$과 $\mathcal{E}=\mathcal{O}(-1)\oplus\mathcal{O}^{\oplus3}$에 적용하자. $c_1(\mathcal{E})\cap[\mathbb{P}^1]$의 degree는 $-1$이므로 $s_1(\mathcal{E})\cap[\mathbb{P}^1]$의 degree는 $1$이고, 따라서 

$$\deg\bigl(c_1(\mathcal{S}^\vee)^5\cap[\Gr(2,\mathcal{E})]\bigr)=5$$

이다. 이를 기하적으로 확인하자. Tautological embedding $\mathcal{O}(-1)\subseteq\mathcal{O}^{\oplus2}$에 의하여 $\mathcal{E}$는 $\mathcal{O}^{\oplus5}$의 subbundle이므로, $\mathcal{S}\subseteq\rho^\ast\mathcal{E}\subseteq\mathcal{O}^{\oplus5}$는 proper morphism $\tau:\Gr(2,\mathcal{E})\rightarrow\Gr(2,5)$를 정의한다. $\mathbb{K}^2$의 직선 $\ell$에 대응되는 $\mathbb{P}^1$의 점에서 $\mathcal{E}$의 fiber는 $\ell\oplus\mathbb{K}^3$이므로, $\tau$의 image는 $W+\mathbb{K}^3\neq\mathbb{K}^5$인, 즉 $W\cap\mathbb{K}^3\neq0$인 $2$차원 부분공간 $W\subseteq\mathbb{K}^5$들로 이루어진 Schubert divisor $D$이다. $W\not\subseteq\mathbb{K}^3$인 $W$들로 이루어진 $D$의 open subset에서, $W$를 $\mathbb{K}^5/\mathbb{K}^3=\mathbb{K}^2$에서의 image $\ell$과 $W$의 쌍으로 옮기는 것은 $\tau$의 inverse인 morphism이다. 즉 $\tau:\Gr(2,\mathcal{E})\rightarrow D$는 birational이다. 따라서 projection formula에 의하여 위의 degree는 Plücker embedding에 대한 $D$의 degree이다. $D$는 $\Gr(2,5)$의 hyperplane section이므로 이는 $\Gr(2,5)$의 degree와 같고, 이 값은 실제로 $5$이다. ([\[대수적 조합론\] §Schubert calculus, ⁋예시 13](/ko/math/algebraic_combinatorics/schubert_calculus#ex13){: data-lid="0qe2h" })
:::

::: 예시 10
Rank $3$ vector bundle $\mathcal{E}$의 flag bundle $\varphi:\Fl(\mathcal{E})\rightarrow X$에서, $\mathcal{S}_1^\vee$의 first Chern class는 $\zeta_1$이고 $\bigwedge^2\mathcal{S}_2^\vee$의 first Chern class는 $\zeta_1+\zeta_2$이다. [정리 3](#thm3){: data-lid="qjzmw" }을 $f=(2\x_1+\x_2)^3$에 적용하자. $\partial$은 두 변수의 exponent가 같은 monomial을 $0$으로 보내고 $\partial(\x_1^2\x_2)=1$, $\partial(\x_1\x_2^2)=-1$이므로, 전개식 $8\x_1^3+12\x_1^2\x_2+6\x_1\x_2^2+\x_2^3$에서 

$$\varphi_\ast\bigl((2\zeta_1+\zeta_2)^3\cap\varphi^\ast\alpha\bigr)=(12-6)\alpha=6\alpha$$

를 얻는다. 여기서 $\partial\x_1^3=0$인 것은 $\x_2$와 $\x_3$의 exponent가 모두 $0$이기 때문이고, $\x_2^3$도 마찬가지이다. 

$X=\Spec\mathbb{K}$이면 $\Fl(\mathcal{E})$는 $\mathbb{P}^2$의 점 $x$와 이를 지나는 직선 $l$의 쌍들의 공간으로, $\mathbb{P}^2\times(\mathbb{P}^2)^\vee$에서 하나의 $(1,1)$-form으로 정의되는 hypersurface이다. $\zeta_1$과 $\zeta_1+\zeta_2$는 각각 두 factor의 hyperplane class의 pullback이므로, 이들을 $h$, $h'$이라 하면 $2\zeta_1+\zeta_2=h+h'$이다. 따라서 위의 값은 $\mathbb{P}^2\times(\mathbb{P}^2)^\vee$에서의 $(h+h')^4$의 degree $\binom{4}{2}=6$과 같다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
