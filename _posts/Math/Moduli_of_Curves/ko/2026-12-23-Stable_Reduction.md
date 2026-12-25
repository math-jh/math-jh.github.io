---
title: "Stable reduction 정리"
description: "Discrete valuation ring의 fraction field 위의 stable curve가, finite extension을 거치면 stable curve의 family로 유일하게 연장됨을 증명한다. Fiber의 component들의 intersection number에 대한 Zariski 보조정리, normal crossing fiber의 base change와 normalization, stable model의 구성, stable limit의 유일성을 차례로 다룬다."
excerpt: "Base change와 normalization에 의한 stable model의 구성과 유일성"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/stable_reduction
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 8

published: false
---

Smooth curve의 family가 punctured disk 위에서 주어졌을 때, 중심에 넣을 fiber를 smooth curve 가운데에서 찾는 것은 일반적으로 불가능하다. 이번 글에서는 [§Stable curve, ⁋정의 1](/ko/math/moduli_of_curves/stable_curves#def1){: data-lid="l6b8g" }의 stable curve까지 허용하고 base를 finite cover로 바꾸면 이것이 항상 가능하며, 이렇게 얻는 fiber가 유일함을 보인다. 

$R$은 field $\mathbb{K}$를 포함하는 discrete valuation ring이고, $t$는 그 uniformizer, $K$는 fraction field이다. 따로 언급하지 않으면 $\mathbb{K}\rightarrow R/(t)$가 isomorphism이라 가정한다. 이 경우 $K$의 finite extension $K'$에 대하여 $R$의 $K'$에서의 integral closure를 maximal ideal에서 localize한 것도 같은 조건을 만족하는 discrete valuation ring이다. $R$-scheme $X$에 대하여 $X_0=X\times_{\Spec R}\Spec\mathbb{K}$와 $X_K$는 각각 special fiber와 generic fiber이다. 

## Fiber의 intersection number

$X$를 integral scheme이라 하고, $X\rightarrow\Spec R$가 flat projective morphism이며 $X_K$가 smooth하고 geometrically connected인 curve라 하자. 우선 $X_0$이 connected임을 보인다. 

::: 보조정리 1
위의 상황에서 $H^0(X,\mathcal{O}_X)=R$이고, $X_0$은 connected이다. 
:::
::: 증명
$X$가 integral이고 $X_K$가 geometrically connected, reduced이므로 $H^0(X,\mathcal{O}_X)$는 $H^0(X_K,\mathcal{O}_{X_K})=K$에 포함되는 finitely generated $R$-module이고, 따라서 $R$ 위에서 integral인 $K$의 subring이다. $R$이 integrally closed이므로 첫째 주장을 얻는다. 

$K^\bullet$을 $\mathcal{O}_X$에 대한 [§Cohomology와 base change, ⁋정리 3](/ko/math/moduli_of_curves/cohomology_and_base_change#thm3){: data-lid="dgwdb" }의 complex라 하고 $d:K^0\rightarrow K^1$을 그 differential이라 하자. $\ker d=R$이다. $K^1/\im d$의 torsion이 $t^N$에 의해 소멸된다고 하자. $x\in K^0$이 $dx\in t^mK^1$을 만족하고 $m\geq N$이면 $dx=t^my$라 할 때 $t^Ny\in\im d$이므로 $dx=t^{m-N}dy'$인 $y'\in K^0$이 존재하고, $x\in R+t^{m-N}K^0$이다. 따라서 $X_n=X\times_{\Spec R}\Spec R/(t^{n+1})$라 하면, 충분히 큰 $m$에 대하여 $H^0(X_m,\mathcal{O}_{X_m})\rightarrow H^0(X_n,\mathcal{O}_{X_n})$의 image는 $R/(t^{n+1})$이다. 

$X_0$이 connected가 아니면 $0$과 $1$이 아닌 idempotent $e_0\in H^0(X_0,\mathcal{O}_{X_0})$이 존재한다. $X_m$들은 모두 같은 underlying space를 가지므로 $e_0$은 모든 $m$에 대하여 $H^0(X_m,\mathcal{O}_{X_m})$의 idempotent로 lift되고, 위의 결과로부터 $e_0\in R/(t)=\mathbb{K}$이다. 이는 모순이다. 
:::

이제 $X$가 regular라 하고 $X_0$의 irreducible component들을 $C_1,\ldots,C_c$, 그 multiplicity를 $m_1,\ldots,m_c$라 하자. $X$가 regular이므로 [\[스킴\] §인자와 선형계, ⁋명제 5](/ko/math/scheme_theory/divisors_and_linear_systems#prop5){: data-lid="bhgo4" }에 의하여 각 $C_i$는 effective Cartier divisor이고, Cartier divisor로서 $X_0=\sum_im_iC_i$이다. $C_i$들의 일차결합 $D$에 대하여

$$D\cdot C_i=\deg\bigl(\mathcal{O}_X(D)\vert_{C_i}\bigr)$$

로 정의하고 이를 bilinear하게 확장한다. $i\neq j$이면 $\mathcal{O}_X(C_j)\vert_{C_i}$의 canonical section의 zero scheme이 $C_i\cap C_j$이므로 $C_i\cdot C_j$는 scheme $C_i\cap C_j$의 length이다. 따라서 이는 symmetric이고, $C_i\cap C_j\neq\emptyset$일 때 양수이다. 또 $X_0$은 $t$의 divisor이므로 $\mathcal{O}_X(X_0)\cong\mathcal{O}_X$이고, 모든 $i$에 대하여 

$$X_0\cdot C_i=0\tag{1}$$

이다. Projective surface 위의 intersection number와 달리 이 pairing은 $X_0$에 놓인 divisor들 사이에서만 정의되지만, 식 (1) 덕분에 그 부호를 바로 알 수 있다. 

::: 명제 2 (Zariski)
$a_1,\ldots,a_c\in\mathbb{Q}$이고 $D=\sum_ia_iC_i$이면 

$$D\cdot D=-\frac{1}{2}\sum_{i\neq j}m_im_j(C_i\cdot C_j)\left(\frac{a_i}{m_i}-\frac{a_j}{m_j}\right)^2$$

이다. 특히 $D\cdot D\leq0$이고, 등호는 $D$가 $X_0$의 유리수배일 때에만 성립한다. 
:::
::: 증명
$b_i=a_i/m_i$, $C_i'=m_iC_i$라 하면 $D=\sum_ib_iC_i'$이고 식 (1)에 의하여 모든 $i$에 대하여 $\sum_jC_i'\cdot C_j'=0$이다. 따라서 

$$-\frac{1}{2}\sum_{i,j}(b_i-b_j)^2(C_i'\cdot C_j')=-\sum_ib_i^2\sum_jC_i'\cdot C_j'+\sum_{i,j}b_ib_j(C_i'\cdot C_j')=D\cdot D$$

이다. 등호가 성립하면 $C_i\cap C_j\neq\emptyset$일 때마다 $b_i=b_j$이고, [보조정리 1](#lem1){: data-lid="iwg7p" }에 의하여 $X_0$이 connected이므로 모든 $b_i$가 같다. 
:::

$X_0$이 reduced nodal curve이면 $X_0=\sum_iC_i$이므로 식 (1)로부터 $C_i\cdot C_i=-k_i$이다. 여기에서 $k_i$는 $C_i$가 다른 component들과 만나는 점의 개수이다. 가령 $X_0$의 나머지와 한 점에서 만나는 component의 self-intersection은 $-1$이고, 두 점에서 만나는 것은 $-2$이다. 

## Normal crossing fiber의 base change

$X_0$이 reduced가 아니면 $X\rightarrow\Spec R$는 smooth point를 갖지 않는 component를 가지며, $R$ 위에서 $X$를 어떻게 바꾸더라도 special fiber를 nodal curve로 만들 수 없는 경우가 있다. $R$을 ramified extension으로 바꾸면 이 장애물이 사라진다. 이를 위해 우선 $X_0$의 singularity를 단순하게 만든다. $X$가 regular일 때, $(X_0)_\mathrm{red}$의 모든 component가 smooth이고 이들이 transversal하게 만나며 세 component가 한 점에서 만나지 않으면 $X_0$이 *normal crossing*이라 하자. 이는 $X$의 임의의 closed point에서 regular system of parameters $x,y$와 unit $u$가 존재하여 $t=ux^a$이거나 $t=ux^ay^b$라는 것이다. 여기에서 $a$와 $b$는 그 점을 지나는 component의 multiplicity이다. 다음은 $2$차원 scheme의 resolution of singularities이며, 우리는 이를 증명 없이 사용한다. 

::: 정리 3 (Abhyankar, Lipman)
$X$를 integral scheme이라 하고, $X\rightarrow\Spec R$가 flat projective morphism으로서 $X_K$가 smooth curve라 하자. 그럼 regular integral scheme $X'$과 projective morphism $X'\rightarrow X$로서 $X'_K\rightarrow X_K$가 isomorphism이고 $X'_0$이 normal crossing인 것이 존재한다. 
:::

이제 fiber의 multiplicity를 없애는 base change를 계산하자. 양의 정수 $m$에 대하여 $R[t^{1/m}]=R[s]/(s^m-t)$는 $s$를 uniformizer로 갖는 discrete valuation ring이고 그 residue field는 $\mathbb{K}$이다. 

::: 정리 4
$X$가 regular integral scheme이고 $X\rightarrow\Spec R$가 flat projective morphism이며, $X_K$가 smooth하고 geometrically connected인 curve이고 $X_0$이 normal crossing이라 하자. $X_0$의 모든 component의 multiplicity의 공배수 $m$이 $\mathbb{K}$에서 가역이라 하고, $R'=R[t^{1/m}]$, $K'=\Frac(R')$이라 하자. $Y$를 $X\times_{\Spec R}\Spec R'$의 normalization이라 하면 다음이 성립한다. 

1. $Y\rightarrow\Spec R'$은 flat projective morphism이고 $Y_{K'}=X_{K'}$이며, $Y_0$은 connected nodal curve이다. 
2. $X$의 점 $q$를 지나는 component가 $C_i$ 하나이면 $q$의 $Y$에서의 preimage는 $m_i$개의 점이고, $Y$는 이 점들에서 $R'$ 위에서 smooth하다. 
3. $q\in C_i\cap C_j$이고 $d=\gcd(m_i,m_j)$이면 $q$의 $Y$에서의 preimage는 $d$개의 점이고 이들은 $Y_0$의 node이다. 이 점들에서 $Y$는 étale-local하게 $zw=s^k$, $k=md/(m_im_j)$로 주어진다. 
:::
::: 증명
$X\times_{\Spec R}\Spec R'$은 $R'$ 위에서 flat이고 generic fiber가 integral이므로 integral이다. Normalization은 étale base change와 교환되므로 $X$에서 étale-local하게 계산하면 충분하다. 

$q$를 지나는 component가 하나인 경우 $a=m_i$라 하자. $a$는 $\mathbb{K}$에서 가역이므로 $t=ux^a$의 unit $u$는 $q$의 étale neighborhood에서 $a$제곱근을 갖고, 이를 $x$에 곱하면 $t=x^a$이다. 그럼 $q$의 étale neighborhood에서 $\Spec R[x,y]/(x^a-t)$로 가는 morphism은 residue field가 $\mathbb{K}$인 $2$차원 regular local ring들 사이에서 regular system of parameters를 regular system of parameters로 보내므로 étale이다. 따라서 $A=R'[x,y]/(x^a-s^m)$의 normalization을 구하면 된다. $m=ac$라 하면 

$$x^a-s^m=\prod_{\zeta^a=1}(x-\zeta s^c)$$

이고, $s$를 invert하면 서로 다른 $\zeta$에 대한 factor들은 서로 comaximal이다. 따라서 $A\rightarrow\prod_\zeta R'[x,y]/(x-\zeta s^c)=\prod_\zeta R'[y]$는 finite이고 $s$를 invert하면 isomorphism이다. $A$는 $s$-torsion-free이고 target은 normal이므로 이것이 $A$의 normalization이다. 

$q$를 지나는 component가 둘인 경우 $a=m_i$, $b=m_j$라 하고 $a=da'$, $b=db'$으로 적자. 마찬가지로 unit을 $x$에 흡수시키면 $X$는 étale-local하게 $\Spec R[x,y]/(x^ay^b-t)$이고, $A=R'[x,y]/(x^ay^b-s^m)$의 normalization을 구하면 된다. $m$은 $da'b'$의 배수이고 $k=m/(da'b')$이다. $\eta^d=1$인 각 $\eta\in\mathbb{K}$에 대하여 $\zeta^{a'b'}=\eta$인 $\zeta$를 하나씩 택하고, $B_\eta=R'[z,w]/(zw-\zeta s^k)$라 하자. $x\mapsto z^{b'}$, $y\mapsto w^{a'}$이면

$$x^ay^b\mapsto(zw)^{da'b'}=\zeta^{da'b'}s^{kda'b'}=s^m$$

이므로 $A\rightarrow\prod_\eta B_\eta$를 얻고, 이는 finite이다. $B_\eta$는 $R'$ 위에서 flat이고 generic fiber가 smooth, special fiber가 reduced이므로 [\[가환대수학\] §정칙국소환, ⁋정리 10](/ko/math/commutative_algebra/regular_local_rings#thm10){: data-lid="q5ad4" }에 의하여 normal이다. 이제 $s$를 invert하면 $x$와 $y$는 unit이 되고 

$$A[s^{-1}]=\prod_{\eta^d=1}K'[x,y]/(x^{a'}y^{b'}-\eta s^{m/d}),\qquad B_\eta[s^{-1}]=K'[z,z^{-1}]$$

이다. $\gcd(a',b')=1$이므로 왼쪽의 각 factor는 $1$차원 domain이고, $x\mapsto z^{b'}$, $y\mapsto(\zeta s^kz^{-1})^{a'}$에 의한 image는 $z$와 $z^{-1}$에 $K'$의 원소를 곱한 것을 포함한다. 따라서 $A[s^{-1}]\rightarrow\prod_\eta B_\eta[s^{-1}]$은 factor마다 전사이고, $1$차원 domain들 사이의 전사이므로 isomorphism이다. $A$가 $s$-torsion-free이므로 $\prod_\eta B_\eta$가 $A$의 normalization이다. 

이로부터 둘째와 셋째 결과를 얻고, $Y_0$은 reduced nodal curve이다. $Y$는 $X\times_{\Spec R}\Spec R'$ 위에서 finite이므로 $\Spec R'$ 위에서 projective이고, integral이므로 flat이다. $X_{K'}$은 smooth이므로 normalization에서 바뀌지 않는다. 마지막으로 [보조정리 1](#lem1){: data-lid="zim18" }을 $Y$에 적용하면 $Y_0$은 connected이다. 
:::

일반적으로 $\Spec R$ 위의 prestable curve $\mathcal{C}$의 generic fiber가 smooth이면, [§Nodal curve와 dualizing sheaf, ⁋보조정리 11](/ko/math/moduli_of_curves/nodal_curves#lem11){: data-lid="za31r" }에 의하여 $\mathcal{C}_0$의 각 node에서 $\mathcal{C}$는 étale-local하게 $zw=t^k$, $k\geq1$로 주어진다. $k$는 $\Spec R$ 위에서 $\mathcal{C}$의 singular locus의 이 점에서의 length이므로 étale neighborhood의 선택과 무관하다. 이를 node의 *thickness*라 하자. $\mathcal{C}$는 thickness가 $1$인 node에서 regular이고, $R$을 $R[t^{1/m}]$으로 바꾸면 thickness는 $m$배가 된다. 

::: 명제 5
$\mathcal{C}\rightarrow\Spec R$가 prestable curve이고 $\mathcal{C}_K$가 smooth이며, $p_1,\ldots,p_n\in\mathcal{C}_K(K)$가 서로 다른 점들이라 하자. 그럼 $\Spec R$ 위의 prestable curve $Y$와 projective morphism $Y\rightarrow\mathcal{C}$로서, $Y$가 regular이고 $Y_K\rightarrow\mathcal{C}_K$가 isomorphism이며 $p_1,\ldots,p_n$이 $Y$의 smooth locus에 놓인 서로 만나지 않는 section $\sigma_1,\ldots,\sigma_n$으로 연장되는 것이 존재한다. 
:::
::: 증명
Thickness가 $k\geq2$인 node를 blowup하자. Blowup은 étale base change와 교환되므로 $A=R[z,w]/(zw-t^k)$를 $(z,w,t)$에서 blowup하면 된다. $w=zw'$, $t=zt'$인 chart에서는 $w'=z^{k-2}t'^k$이므로 이 chart는 $R[z,t']/(zt'-t)$이고, $z$와 $w$를 바꾼 chart도 같다. $z=tz'$, $w=tw'$인 chart는 $R[z',w']/(z'w'-t^{k-2})$이다. 따라서 blowup은 다시 prestable curve이고, thickness가 $k$인 node는 thickness가 $1$인 두 node와 $k\geq3$일 때 thickness가 $k-2$인 하나의 node로 바뀐다. 이를 반복하면 $\mathcal{C}$를 regular인 prestable curve로 바꿀 수 있다. 

$\mathcal{C}$가 regular라 하자. $\mathcal{C}$가 proper이므로 각 $p_i$는 section $\sigma_i:\Spec R\rightarrow\mathcal{C}$로 연장된다. $\sigma_i(0)$이 node이면 그 점에서 $t=zw$는 maximal ideal의 제곱에 속하고, $\sigma_i^\ast t=t$는 $R$의 maximal ideal의 제곱에 속하게 되어 모순이다. 따라서 $\sigma_i$는 smooth locus에 놓인다. $i\neq j$에 대하여 $\sigma_i(0)=\sigma_j(0)=q$라 하자. $q$에서 étale coordinate $y:U\rightarrow\mathbb{A}^1_R$를 택하면 $\sigma_i^\ast y-\sigma_j^\ast y$는 $0$이 아니고, 그 valuation은 $1$ 이상이다. $y(q)=0$이라 하고 $q$를 blowup하면 $y=ty'$인 chart는 $R$ 위에서 smooth이고 나머지 chart는 $R[y,t']/(yt'-t)$이므로, 결과는 다시 regular인 prestable curve이다. $\sigma_i$와 $\sigma_j$의 연장은 첫 chart에 놓이고 $\sigma_i^\ast y'-\sigma_j^\ast y'=t^{-1}(\sigma_i^\ast y-\sigma_j^\ast y)$의 valuation은 $1$만큼 작다. 따라서 유한 번의 blowup 뒤에 모든 section이 서로 만나지 않게 된다. 
:::

증명의 첫 부분에서 thickness가 $k$인 node는 $k-1$개의 $\mathbb{P}^1$이 이루는 chain으로 바뀐다. $k=2$이면 새로 생기는 곡선은 $z'w'=1$의 closure 하나이고, $k\geq3$이면 $z'w'=t^{k-2}$의 두 branch에 해당하는 두 $\mathbb{P}^1$이 생기고 그 사이의 node의 thickness가 $k-2$이기 때문이다. 이들은 각각 나머지와 두 점에서 만나므로 self-intersection이 $-2$이다. 

## Stable model의 구성

$\Spec R$ 위의 prestable curve $Y$가 주어지면, $\omega_\pi(\Sigma)$가 ample이 되는 것을 방해하는 component들을 한 점으로 보내 stable curve의 family를 얻을 수 있다. 이 과정은 표수와 무관하다. 

::: 정리 6
$2g-2+n>0$이라 하자. $(\pi:Y\rightarrow\Spec R,\sigma_1,\ldots,\sigma_n)$이 $n$개의 marked point를 갖는 genus $g$의 prestable curve이고, $Y$가 regular이며 $Y_K$가 smooth라 하자. 그럼 stable curve의 family $(\mathcal{C},\overline{\sigma}_1,\ldots,\overline{\sigma}_n)\rightarrow\Spec R$와, $\sigma_i$를 $\overline{\sigma}_i$로 보내고 generic fiber에서 isomorphism인 $R$-morphism $Y\rightarrow\mathcal{C}$가 존재한다. 
:::
::: 증명
첫째 단계에서는 degree가 음수인 component들을 제거한다. $Z=Y_0$으로 시작하여, $Z$의 component $E$ 가운데 $E\cong\mathbb{P}^1$이고 marked point를 갖지 않으며 $Z$의 나머지와 한 점에서만 만나는 것이 있으면 $E$를 제거하는 것을 반복한다. 이 과정에서 $Z$는 connected이고 genus가 $g$이며 모든 marked point를 포함하므로, 유한 번 뒤에 위와 같은 component를 갖지 않는 subcurve $Z\subseteq Y_0$을 얻는다. 그럼 $(Z,\sigma_\bullet(0))$은 prestable curve로서 모든 component $v$에서 $\ell_v=2g_v-2+n_v\geq0$을 만족한다. 실제로 $\ell_v<0$이면 $g_v=0$이고 $n_v\leq1$이므로, $v$는 위와 같은 component이거나 $Z=\mathbb{P}^1$이고 $n\leq1$이다. 전자는 $Z$의 선택에 모순이고 후자는 $2g-2+n>0$에 모순이다. 

제거된 component들은 각각 그 다음 단계의 subcurve와 한 점에서 만난다. 이 점을 포함하는 component를 $E$의 parent라 하면, 각 $E$로부터 parent를 따라가면 $Z$에 이른다. 그 횟수를 $d(E)\geq1$로 적고 $Z$의 component $F$에 대해서는 $d(F)=0$이라 하자. $Y$가 regular이므로 $A=\sum_Ed(E)E$는 Cartier divisor이다. $\Sigma=\sum_i\sigma_i(\Spec R)$라 하고 

$$\mathcal{L}=\omega_\pi(\Sigma)\otimes\mathcal{O}_Y(-A)$$

라 하자. 제거된 component $E$가 다른 component들과 만나는 점의 개수를 $n_E$라 하면 이들 가운데 하나는 $d=d(E)-1$인 parent와 만나고 나머지 $n_E-1$개는 $d=d(E)+1$인 component와 만난다. $E\cdot E=-n_E$이므로 

$$A\cdot E=-d(E)n_E+(d(E)-1)+(n_E-1)(d(E)+1)=n_E-2=\deg\omega_\pi(\Sigma)\vert_E$$

이고, $\deg\mathcal{L}\vert_E=0$이다. 한편 $Z$와 만나는 제거된 component는 모두 $d(E)=1$이고 $Z$의 smooth point에서 transversal하게 만나므로, $B$를 이 점들의 합이라 하면 $\mathcal{O}_Y(-A)\vert_Z\cong\mathcal{O}_Z(-B)$이다. [§Stable curve, ⁋명제 2](/ko/math/moduli_of_curves/stable_curves#prop2){: data-lid="0vbv3" }에 의하여 $\omega_\pi\vert_Z\cong\omega_Z(B)$이므로 

$$\mathcal{L}\vert_Z\cong\omega_Z(\Sigma\cap Z)$$

이다. 

둘째 단계에서는 $Z$에서 $\ell_v=0$인 component들을 한 점으로 보낸다. $\sum_v\ell_v=2g-2+n>0$이므로 이들의 합집합은 $Z$ 전체가 아니다. $Z$가 connected이므로 이러한 component는 $\mathbb{P}^1$이고 두 special point를 가지며 스스로와 만나지 않는다. 따라서 이들의 합집합의 connected component $W$는 $\mathbb{P}^1$들의 chain이다. 나머지 component들의 합집합을 $Z'$이라 하면, $W$는 marked point를 갖지 않고 $Z'$과 두 점 $q_1,q_2$에서 만나거나, marked point를 하나 갖고 $Z'$과 한 점 $q$에서 만난다. 그렇지 않으면 $W=Z$이기 때문이다. $Z'$에서 첫째 유형의 $W$마다 $q_1$과 $q_2$를 node로 붙이고, 둘째 유형의 $W$마다 $q$를 $W$의 marked point의 새로운 위치로 정하여 얻는 pointed nodal curve를 $(\overline{C},\overline{p}_\bullet)$이라 하자. 각 $W$를 해당하는 점으로 보내는 것은 morphism $c:Z\rightarrow\overline{C}$를 정의한다. $\overline{C}$의 dual graph는 $Z$의 dual graph에서 $W$에 속하는 vertex들을 없애고 양쪽을 이은 것이므로 $\overline{C}$의 genus는 $g$이고, 남은 component의 $\ell_v$는 그대로이다. 따라서 [§Stable curve, ⁋따름정리 5](/ko/math/moduli_of_curves/stable_curves#cor5){: data-lid="mpwoe" }에 의하여 $(\overline{C},\overline{p}_\bullet)$은 stable이다. 

$\overline{\mathcal{N}}=\omega_{\overline{C}}(\sum_i\overline{p}_i)$, $\mathcal{N}=\omega_Z(\Sigma\cap Z)$라 하자. $\overline{\mathcal{N}}$의 local section은 $Z'$ 위의 rational differential로서, 첫째 유형의 $W$에서는 $q_1,q_2$에서의 residue가 $a,-a$이고 둘째 유형에서는 $q$에서의 residue가 $a$이다. $W$를 이루는 각 $\mathbb{P}^1$ 위에서 두 special point가 $0,\infty$인 좌표 $z$를 택하여 $\pm a\dd{z}/z$를 부여하면, 부호를 적당히 택하여 모든 node에서 residue의 합이 $0$이 되게 할 수 있고 그 방법은 유일하다. [§Nodal curve와 dualizing sheaf, ⁋정리 6](/ko/math/moduli_of_curves/nodal_curves#thm6){: data-lid="clwjx" }에 의하여 이는 $\overline{\mathcal{N}}\rightarrow c_\ast\mathcal{N}$을 정의하고, $a\neq0$인 generator는 $W$의 모든 점에서 $\mathcal{N}$의 generator가 되므로 $c^\ast\overline{\mathcal{N}}\cong\mathcal{N}$이다. $W$ 위의 regular function은 상수이므로 $c_\ast\mathcal{O}_Z=\mathcal{O}_{\overline{C}}$이고, 따라서 모든 $r$에 대하여 $H^0(Z,\mathcal{N}^{\otimes r})\cong H^0(\overline{C},\overline{\mathcal{N}}^{\otimes r})$이다. 

셋째 단계에서는 $\mathcal{L}$의 거듭제곱으로 $Y$를 projective space로 보낸다. 제거된 component 위에서 $\mathcal{L}$은 trivial이고 이들은 $Z$에 붙은 tree들을 이루므로, $Z$ 위의 $\mathcal{L}^{\otimes r}$의 section은 $Y_0$ 위의 section으로 유일하게 연장된다. 따라서 $r\geq2$이면 [§Stable curve, ⁋정리 4](/ko/math/moduli_of_curves/stable_curves#thm4){: data-lid="b2pkt" }로부터 

$$h^0(Y_0,\mathcal{L}_0^{\otimes r})=h^0(\overline{C},\overline{\mathcal{N}}^{\otimes r})=r(2g-2+n)+1-g$$

이다. $\mathcal{O}_Y(A)$의 $Y_0$ 위에서의 degree는 식 (1)에 의하여 $A\cdot Y_0=0$이므로 $\deg\mathcal{L}_0=2g-2+n$이고, Riemann–Roch 정리에 의하여 우변은 $\rchi(Y_0,\mathcal{L}_0^{\otimes r})$이다. 따라서 $H^1(Y_0,\mathcal{L}_0^{\otimes r})=0$이고, $\mathcal{L}_K=\omega_{Y_K}(\Sigma_K)$이므로 generic fiber에서도 같은 소멸이 성립한다. $r=3$이라 하자. [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="19pit" }에 의하여 $V=H^0(Y,\mathcal{L}^{\otimes3})$은 free $R$-module이고 $V\otimes\mathbb{K}\cong H^0(Y_0,\mathcal{L}_0^{\otimes3})$이다. $\overline{\mathcal{N}}^{\otimes3}$이 globally generated이므로 $\mathcal{L}_0^{\otimes3}$도 $Z$ 위에서, 따라서 tree들 위에서도 globally generated이고, Nakayama 보조정리에 의하여 $\mathcal{L}^{\otimes3}$은 globally generated이다. 이것이 정의하는 $R$-morphism을 $\varphi:Y\rightarrow\mathbb{P}(V^\vee)$이라 하자. $\varphi_K$는 closed embedding이고, $\varphi_0$은 $Y_0$에서 $\overline{C}$로 가는 morphism과 $\overline{\mathcal{N}}^{\otimes3}$이 정의하는 closed embedding $\overline{C}\rightarrow\mathbb{P}(V^\vee)_0$의 합성이다. 

$\mathcal{C}$를 $\varphi$의 scheme-theoretic image라 하자. $\mathcal{C}$는 integral이고 $\Spec R$를 dominate하므로 $R$ 위에서 flat이며, $\mathcal{C}_K\cong Y_K$이다. $\varphi$가 proper이므로 $\mathcal{C}=\varphi(Y)$이고, $\mathcal{C}_0$의 underlying set은 $\overline{C}$이다. $\overline{C}$가 reduced이므로 이는 $\mathcal{C}_0$의 closed subscheme이다. $\mathcal{C}$가 flat이므로 $\mathcal{C}_0$의 Hilbert polynomial은 $\mathcal{C}_K$의 것과 같은 $m\mapsto3m(2g-2+n)+1-g$이고, 이는 $\overline{C}$의 Hilbert polynomial이다. 따라서 $\mathcal{C}_0=\overline{C}$이다. $\varphi\circ\sigma_i$는 $0$에서 $\overline{p}_i$를 지나므로 이들을 $\overline{\sigma}_i$라 하면 $(\mathcal{C},\overline{\sigma}_\bullet)$은 stable curve의 family이다. 
:::

다음 그림은 genus가 양수인 두 component $F_1,F_2$에 $W$와 제거될 component들이 붙은 경우이다. 

{% diagram Math/Moduli_of_Curves/Stable_Reduction-1.svg width="33.65em" alt="왼쪽의 fiber Y_0에서 rational tail과 special point가 둘인 component들을 contract하여 stable curve를 얻는다. 괄호 안의 수는 d(E)이다" %}

[정리 6](#thm6){: data-lid="uuv4r" }의 구성은 곡면의 birational geometry로도 설명된다. 증명의 첫 단계에서 제거하는 $E$는 $E\cong\mathbb{P}^1$이고, 앞서 제거한 component들을 contract한 뒤에는 $E\cdot E=-1$을 만족한다. Regular인 $Y$에서 시작하면 이러한 $E$는 매번 다시 regular인 scheme의 한 점으로 contract된다. (Castelnuovo) Marked point가 없고 $g\geq1$일 때 이를 반복하면 $Y_K$의 minimal regular model을 얻고, 이것은 $Y_K$에 의해 유일하게 결정된다. (Lichtenbaum, Shafarevich) 둘째 단계에서 한 점으로 보내는 chain $W$는 marked point를 갖지 않으면 self-intersection이 $-2$인 $\mathbb{P}^1$들로 이루어지며, 이를 contract하면 regular가 아닌 점 $zw=t^k$가 생긴다. Marked point를 갖는 $W$에서는 marked point가 놓인 끝의 component만 self-intersection이 $-1$이고, 이를 contract하면 special fiber의 smooth point를 얻는다. 위의 증명은 두 단계를 $\mathcal{L}^{\otimes3}$을 이용하여 한꺼번에 수행하므로 이 사실들을 사용하지 않는다. $\mathcal{L}$이 갖추어야 할 조건은 제거할 component 위에서 degree가 $0$이라는 것이고, [명제 2](#prop2){: data-lid="yf0h3" }에 의하여 제거할 component들 사이의 intersection matrix는 negative definite이므로 $A$는 이 조건으로 유일하게 결정된다. 

지금까지의 결과를 합하면 smooth curve의 경우의 stable reduction 정리를 얻는다. 

::: 정리 7
$\mathbb{K}$의 표수가 $0$이고 $2g-2+n>0$이라 하자. $C_K$가 $K$ 위의 genus $g$의 geometrically connected smooth projective curve이고 $p_1,\ldots,p_n\in C_K(K)$가 서로 다른 점들이면, 적당한 $m\geq1$과 $R'=R[t^{1/m}]$, $K'=\Frac(R')$에 대하여 generic fiber가 $(C_K,p_\bullet)\times_KK'$과 isomorphic한 $\Spec R'$ 위의 stable curve의 family가 존재한다. 
:::
::: 증명
$C_K\subseteq\mathbb{P}^N_K$의 $\mathbb{P}^N_R$에서의 closure는 $\Spec R$ 위에서 flat이고 projective인 integral scheme이다. [정리 3](#thm3){: data-lid="oh9gx" }에 의하여 generic fiber가 $C_K$인 regular scheme $X$로서 $X_0$이 normal crossing인 것을 택하고, $m$을 그 component들의 multiplicity의 최소공배수라 하자. [정리 4](#thm4){: data-lid="s7ry7" }에 의하여 $\Spec R'$ 위의 prestable curve로서 generic fiber가 $C_{K'}$인 것이 존재하고, 여기에 [명제 5](#prop5){: data-lid="8d2ob" }와 [정리 6](#thm6){: data-lid="xvbp0" }을 차례로 적용하면 된다. 
:::

이 증명에서 표수가 $0$이라는 가정은 $m$이 $\mathbb{K}$에서 가역이라는 것에만 쓰였다. 표수 $p$에서도 $X_0$의 multiplicity가 모두 $p$와 서로소이면 같은 결론이 성립하지만, 그렇지 않은 경우에는 $R[t^{1/m}]$이 $K$의 inseparable extension을 주므로 이 방법을 쓸 수 없다. 

## Stable limit의 유일성

다음으로 generic fiber가 stable curve의 family를 결정함을 보인다. 이 결과는 임의의 표수에서 성립하고, $R$의 residue field와 generic fiber의 singularity에 대한 가정도 필요하지 않다. 

::: 정리 8
$R$이 $\mathbb{K}$를 포함하는 임의의 discrete valuation ring이라 하고, $(\mathcal{C},\sigma_\bullet)$과 $(\mathcal{C}',\sigma'_\bullet)$을 $\Spec R$ 위의 stable curve의 두 family라 하자. 그럼 section들을 보존하는 임의의 $K$-isomorphism $\psi_K:\mathcal{C}_K\rightarrow\mathcal{C}'_K$는 section들을 보존하는 $R$-isomorphism $\psi:\mathcal{C}\rightarrow\mathcal{C}'$으로 유일하게 연장된다. 
:::
::: 증명
$\mathcal{C}$는 $R$ 위에서 flat이므로 $\mathcal{C}_K$는 $\mathcal{C}$에서 scheme-theoretically dense이고, $\mathcal{C}'$은 separated이므로 연장은 많아야 하나이며, 연장이 존재하면 section들도 보존한다. 

$\mathcal{L}=\omega_\pi(\Sigma)$, $\mathcal{L}'=\omega_{\pi'}(\Sigma')$이라 하고 $M=H^0(\mathcal{C},\mathcal{L}^{\otimes3})$, $M'=H^0(\mathcal{C}',\mathcal{L}'^{\otimes3})$이라 하자. [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="1eera" }에 의하여 이들은 free $R$-module이고 $\mathcal{C}\subseteq\mathbb{P}(M^\vee)$, $\mathcal{C}'\subseteq\mathbb{P}(M'^\vee)$이다. $\psi_K$가 유도하는 canonical isomorphism $\psi_K^\ast\mathcal{L}'_K\cong\mathcal{L}_K$에 의하여 $M'\otimes K\cong M\otimes K$이다. 이것이 $M'$을 $M$으로 보낸다면 $\psi_K$는 isomorphism $\mathbb{P}(M^\vee)\cong\mathbb{P}(M'^\vee)$으로 연장되고, $\mathcal{C}$와 $\mathcal{C}'$은 $R$ 위에서 flat이므로 각각 $\mathcal{C}_K$와 $\mathcal{C}'_K$의 closure여서 이 isomorphism은 $\mathcal{C}$를 $\mathcal{C}'$으로 보낸다. 대칭성에 의하여 $M'$의 image가 $M$에 포함된다는 것만 보이면 충분하다. 

$s'\in M'$의 image를 $s\in M\otimes K$라 하고, $t^es\in M$인 최소의 $e\geq0$을 택하자. $\xi$를 special fiber $\mathcal{C}_0$의 임의의 component의 generic point라 하자. $\mathcal{C}_0$은 reduced이므로 $\mathcal{O}=\mathcal{O}_{\mathcal{C},\xi}$는 $t$를 uniformizer로 갖는 discrete valuation ring이다. 이제 모든 $\xi$에 대하여 $s\in\mathcal{L}^{\otimes3}_\xi$라고 가정하면 $e=0$이다. 실제로 $e\geq1$이면 $t^es$의 $\mathcal{C}_0$으로의 restriction은 모든 component의 generic point에서 $0$이므로 $0$이고, $\mathcal{C}$가 $R$ 위에서 flat이므로 $t^es\in tM$이 되어 $e$가 최소라는 것에 모순이다. 

따라서 $\xi$를 고정하고 $s\in\mathcal{L}_\xi^{\otimes3}$을 보이면 된다. $E=\Frac(\mathcal{O})$라 하면 $\Spec E$는 $\xi$를 지나는 $\mathcal{C}_K$의 component의 generic point이고, $\mathcal{C}'$이 $R$ 위에서 proper이므로 [\[스킴\] §값매김환, ⁋정리 11](/ko/math/scheme_theory/valuative_criteria#thm11){: data-lid="dpuzz" }에 의하여 $\Spec E\rightarrow\mathcal{C}_K\rightarrow\mathcal{C}'_K$는 $h:\Spec\mathcal{O}\rightarrow\mathcal{C}'$으로 연장된다. Geometric fiber가 reduced이므로 $\xi$는 $\mathcal{C}$의 smooth locus에 속하고 $\Sigma$에는 속하지 않는다. 따라서 $\mathcal{L}_\xi=\Omega_{\mathcal{O}/R}$이다. $x'$을 $h$에 의한 closed point의 image라 하고, $x'$에서의 $\mathcal{L}'$의 generator의 pullback이 $\Omega_{\mathcal{O}/R}\otimes E$ 안에서 $\Omega_{\mathcal{O}/R}$에 속함을 보이자. 

1. $x'$이 smooth point이고 $\Sigma'$에 속하지 않으면, generator는 local coordinate $z'$에 대한 $\dd{z'}$이고 그 pullback $\dd{(h^\ast z')}$은 $\Omega_{\mathcal{O}/R}$에 속한다. 
2. $x'\in\sigma'_i(\Spec R)$이면, $\sigma'_i(\Spec R)$의 local equation $z'$에 대하여 generator는 $\dd{z'}/z'$이다. $h$는 $\Spec E$를 $\mathcal{C}'_K$의 한 component의 generic point로 보내므로 $h^\ast z'\neq0$이고, $h^\ast z'=t^ju$인 $j\geq0$과 $\mathcal{O}$의 unit $u$가 존재한다. $\Omega_{\mathcal{O}/R}$에서 $\dd{t}=0$이므로 pullback은 $\dd{u}/u$이고 $\Omega_{\mathcal{O}/R}$에 속한다. 
3. $x'$이 node이면, [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="jlmva" }에 의하여 étale neighborhood에서 $\mathcal{C}'$은 $xy=a$로 주어지고 generator는 $x\neq0$에서 $\dd{x}/x$, $y\neq0$에서 $-\dd{y}/y$이다. $\mathcal{O}$를 étale extension으로 바꾸는 것은 $\Omega_{\mathcal{O}/R}$에 속하는지의 여부와 $t$가 uniformizer라는 것을 바꾸지 않으므로 $h$가 이 étale neighborhood를 지난다고 해도 된다. $h$가 $\Spec E$를 한 component의 generic point로 보내므로 $h^\ast x$와 $h^\ast y$ 가운데 적어도 하나는 $0$이 아니고, 둘째 경우와 같은 계산에 의하여 pullback은 $\Omega_{\mathcal{O}/R}$에 속한다. 

$s'$은 $x'$에서 generator의 세제곱의 $\mathcal{O}_{\mathcal{C}',x'}$-배수이므로 $s\in\mathcal{L}_\xi^{\otimes3}$이다. 
:::

$(B,0)$이 pointed smooth curve이고 $B$ 위의 stable curve의 두 family가 $B\setminus\{0\}$ 위에서 isomorphic하면, [정리 8](#thm8){: data-lid="iss56" }을 $R=\mathcal{O}_{B,0}$에 적용하여 얻는 isomorphism은 $B\setminus\{0\}$ 위의 것과 generic point에서 일치하므로 서로 붙는다. 즉 $B\setminus\{0\}$ 위의 isomorphism은 $B$ 전체로 유일하게 연장되고, 특히 $0$ 위의 fiber들은 isomorphic하다. 이 결론은 stable이라는 조건에 의존한다. $C\times B$를 $0$ 위의 한 점에서 blowup한 것은 prestable curve이고 $0$ 밖에서 $C\times B$와 isomorphic하지만, $0$ 위의 fiber는 $C$와 $\mathbb{P}^1$의 합집합이다. 

::: 따름정리 9
$T$ 위의 stable curve의 두 family $(\mathcal{C},\sigma_\bullet)$, $(\mathcal{C}',\sigma'_\bullet)$의 genus와 marked point의 개수가 같으면, $\operatorname{Isom}_T\bigl((\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)\bigr)$은 $T$ 위에서 finite이고 unramified이다. 
:::
::: 증명
$I=\operatorname{Isom}_T\bigl((\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)\bigr)$은 [§Stable curve, ⁋명제 7](/ko/math/moduli_of_curves/stable_curves#prop7){: data-lid="vbh1n" }과 [§Stable curve, ⁋따름정리 9](/ko/math/moduli_of_curves/stable_curves#cor9){: data-lid="d0hth" }에 의하여 $T$ 위에서 affine, finite type이고 unramified이다. Locally Noetherian scheme 사이의 finite type morphism이므로 properness의 valuative criterion은 discrete valuation ring $R$에 대해서만 확인하면 되고, $\Spec R\rightarrow T$가 주어졌을 때 $\Spec K\rightarrow I$가 유일하게 $\Spec R\rightarrow I$로 연장된다는 것은 $\mathcal{C}_R$과 $\mathcal{C}'_R$에 대한 [정리 8](#thm8){: data-lid="yn7ol" }이다. 따라서 $I$는 $T$ 위에서 proper이고 affine이므로 finite이다. 
:::

## 일반적인 stable reduction

[정리 7](#thm7){: data-lid="guztk" }에서 $C_K$가 smooth라는 가정과 residue field에 대한 가정을 없애자. $C_K$가 node를 갖는 경우에는 normalization의 component들을 각각 연장한 뒤 다시 붙이면 된다. 

::: 정리 10
$\mathbb{K}$의 표수가 $0$이고 $R$이 $\mathbb{K}$를 포함하는 discrete valuation ring이라 하자. $R$의 residue field가 $\mathbb{K}$이거나 $R$이 complete라 하자. $(C_K,p_\bullet)$이 $K$ 위의 $n$개의 marked point를 갖는 genus $g$의 stable curve이면, finite extension $K'/K$과 $R$을 dominate하는 discrete valuation ring $R'\subseteq K'$으로서 $\Frac(R')=K'$인 것, 그리고 generic fiber가 $(C_K,p_\bullet)\times_KK'$과 isomorphic한 $\Spec R'$ 위의 stable curve의 family가 존재한다. 
:::
::: 증명
우선 $R$의 residue field가 $\mathbb{K}$라 하자. $K$를 finite extension으로 바꾸어 $C_K$의 모든 node와 그 normalization에서의 preimage들이 $K$-rational point이고, normalization의 connected component $\widetilde{C}_v$들이 geometrically connected라 해도 된다. 각 $\widetilde{C}_v$에 special point들을 marked point로 주면 [§Stable curve, ⁋따름정리 5](/ko/math/moduli_of_curves/stable_curves#cor5){: data-lid="ncf2q" }에 의하여 stable이므로, [정리 7](#thm7){: data-lid="04kcq" }에 의하여 $m$을 모든 $v$에 대한 공배수로 택하면 $R'=R[t^{1/m}]$ 위에서 stable curve의 family $\mathcal{C}_v$로 연장된다. $\widetilde{\mathcal{C}}=\coprod_v\mathcal{C}_v$라 하고, $C_K$의 node들을 $q_1,\ldots,q_\delta$, $q_j$의 두 preimage의 연장인 section들을 $\tau_j,\tau_j'$이라 하자. 이 $2\delta$개의 section은 서로 만나지 않는다. 

각 $j$에 대하여 $\tau_j$와 $\tau_j'$을 붙인 곡선을 구성하자. $\widetilde{\mathcal{C}}$는 $\Spec R'$ 위에서 projective이므로 모든 $\tau_j(0)$과 $\tau_j'(0)$을 포함하는 affine open subset $U=\Spec A$가 존재하고, $U$는 이 section들의 image를 포함한다. 이들은 서로 만나지 않는 closed subscheme이므로 $(\tau_j^\ast,\tau_j'^\ast)_j:A\rightarrow\prod_j(R'\times R')$은 전사이다. 그 kernel을 $I$라 하고 $B=\{f\in A\mid\tau_j^\ast f=\tau_j'^\ast f\text{ for all }j\}$라 하면 exact sequence 

$$0\rightarrow I\rightarrow B\rightarrow\prod_{j=1}^\delta R'\rightarrow0$$

이 성립한다. $A/B\cong\prod_jR'$이므로 $A$는 finite $B$-module이고, $R'$이 Noetherian이고 $A$가 finite type $R'$-algebra이므로 $B$도 finite type $R'$-algebra이다. $I$와 $R'$이 flat이므로 $B$는 flat이고, 위의 sequence는 base change와 교환되어 $B\otimes\mathbb{K}$는 $A\otimes\mathbb{K}$의 원소 가운데 각 $j$마다 $\tau_j(0)$과 $\tau_j'(0)$에서 같은 값을 갖는 것들이다. 즉 $\Spec(B\otimes\mathbb{K})$는 $U_0$에서 이 점들의 쌍을 node로 붙인 곡선이고, generic fiber에서도 같다. $\widetilde{\mathcal{C}}$에서 section들을 제외한 부분과 $\Spec B$를, $U$에서 section들을 제외한 부분 위에서 붙이면 scheme $\mathcal{C}$와 finite surjective morphism $\widetilde{\mathcal{C}}\rightarrow\mathcal{C}$를 얻고, $\mathcal{C}$는 $\Spec R'$ 위에서 flat proper이다. $\mathcal{C}$의 generic fiber는 $C_{K'}$이고 special fiber는 connected nodal curve이다. 붙이는 과정에서 각 component의 $\ell_v$는 바뀌지 않으므로 이는 stable curve의 family이다. 

다음으로 $R$이 complete이고 residue field가 $\kappa$라 하자. 표수가 $0$이므로 $\kappa$의 $R$로의 lift를 $\mathbb{K}$를 포함하도록 택하여 $R=\kappa[[t]]$로 볼 수 있다. $\overline{\kappa}$ 안의 finite extension $\kappa'/\kappa$들에 대한 $\kappa'[[t]]$들의 합집합 $R^\mathrm{ur}$은 $t$를 uniformizer로 갖는 discrete valuation ring이고, $\overline{\kappa}$를 포함하며 residue field가 $\overline{\kappa}$이다. 그럼 $\mathbb{K}$ 대신 $\overline{\kappa}$에 대하여 앞의 경우를 적용하면 $\Frac(R^\mathrm{ur})$의 finite extension $K''$과 discrete valuation ring $R''\subseteq K''$ 위의 stable curve의 family $\mathcal{C}''$을 얻는다. $R''$은 $K$의 finite extension $K'\subseteq K''$들에 대한 $R''\cap K'$들의 합집합이고, 각 $R''\cap K'$은 $R$을 dominate하는 discrete valuation ring이다. $\mathcal{C}''$과 그 section들, 그리고 generic fiber의 isomorphism은 유한 개의 방정식으로 주어지므로 충분히 큰 $K'$에 대하여 $R'=R''\cap K'$ 위에서 정의된다. 이는 flat이고 proper이며, 그 geometric fiber는 $\mathcal{C}''$의 geometric fiber이므로 stable이다. 
:::

표수에 대한 가정은 실제로 필요하지 않다. 임의의 표수에서의 다음 결과를 우리는 증명 없이 진술한다. 

::: 정리 11 (Deligne–Mumford)
$\mathbb{K}$의 표수가 임의일 때에도 [정리 10](#thm10){: data-lid="9g5og" }의 결론이 성립한다. 
:::

Deligne와 Mumford의 증명은 $C_K$의 Jacobian의 semistable reduction을 거치며, 이 때 필요한 extension은 multiplicity만으로 정해지지 않는다. 

::: 예시 12
$\mathbb{K}$의 표수가 $2$가 아니라 하자. $g\geq2$이고 $h(\x)$가 중근을 갖지 않는 $2g+2$차 polynomial일 때, 방정식 $\y^2=h(\x)$로 주어지는 genus $g$의 hyperelliptic curve를 $C$, 그 hyperelliptic involution을 $\iota$라 하자. $K$ 위에서 

$$t\y^2=h(\x)$$

로 주어지는 곡선 $C_K$를 생각하자. $K(\sqrt{t})$ 위에서는 $\sqrt{t}\y$를 새로운 좌표로 택하면 $C_K$가 $C$와 isomorphic해지므로, $s=t^{1/2}$에 대한 $R'=R[s]$ 위에서 $C_K$의 stable model은 $C\times\Spec R'$이고 special fiber도 $C$이다. 

이 과정을 [정리 4](#thm4){: data-lid="llzzv" }를 따라 확인하자. $w=t\y$라 하면 방정식은 $w^2=th(\x)$이고, $\x=\infty$에서도 같은 꼴이다. 이 방정식이 정의하는 $R$ 위의 scheme은 $t=h(\x)=0$인 $2g+2$개의 점에서만 regular가 아니며, 이 점들에서 $h$를 local coordinate $u$로 택하면 $w^2=tu$이다. 이 점들을 blowup하면 $w=tw'$, $u=tu'$인 chart에서 $u'=w'^2$이고, $w=uw'$, $t=ut'$인 chart에서 $t'=w'^2$, $t=uw'^2$이다. 따라서 결과 $X$는 regular이고 $X_0=2F+\sum_{i=1}^{2g+2}E_i$는 normal crossing이다. 여기에서 $F$는 $\x$를 좌표로 하는 $\mathbb{P}^1$이고, $E_i\cong\mathbb{P}^1$은 $F$와 한 점에서 만난다. 식 (1)로부터 

$$E_i\cdot E_i=-2,\qquad F\cdot F=-(g+1)$$

이다. $m=2$로 base change하고 normalize한 $Y$에서, 근이 아닌 점에서 $w/s$는 방정식 $(w/s)^2=h(\x)$를 만족하므로 $F$의 preimage $F'$은 $C$이다. $F\cap E_i$에서는 $\gcd(2,1)=1$이므로 preimage가 하나이고 그 thickness는 $k=2\cdot1/(2\cdot1)=1$이다. 즉 $Y$는 regular이고, $E_i$의 preimage $E_i'\cong\mathbb{P}^1$은 self-intersection이 $-1$이며 $F'$과 한 점에서 만난다. [정리 6](#thm6){: data-lid="bwiyc" }은 이 $2g+2$개의 component를 contract하여 $C\times\Spec R'$을 준다. 

{% diagram Math/Moduli_of_Curves/Stable_Reduction-2.svg width="44.30em" alt="quadratic twist의 세 model의 special fiber: 왼쪽부터 X_0, Y_0, 그리고 smooth model의 fiber C" %}

한편 $R$ 위에서는 $C_K$를 generic fiber로 갖는 stable curve의 family $\mathcal{C}$가 존재하지 않는다. 만일 존재한다면 [정리 8](#thm8){: data-lid="7o91o" }에 의하여 $\mathcal{C}\times_{\Spec R}\Spec R'\cong C\times\Spec R'$이다. $\tau$를 $s\mapsto-s$로 주어지는 $R'$의 $R$-automorphism이라 하자. $C_K\times_KK'$ 위에서 $\id\times\tau$는 위의 좌표변환에 의하여 $C\times\Spec K'$의 $\iota\times\tau$에 대응하므로, 유일성에 의하여 $\mathcal{C}\times_{\Spec R}\Spec R'$ 위의 $\id\times\tau$는 $C\times\Spec R'$ 위의 $\iota\times\tau$에 대응한다. 그런데 $s=0$에서 전자는 identity이고 후자는 $\iota\neq\id$이므로 모순이다. 따라서 [정리 7](#thm7){: data-lid="a2lxx" }에서 base change는 일반적으로 피할 수 없다. 
:::

---

**참고문헌**

**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[Liu]** Q. Liu, *Algebraic geometry and arithmetic curves*, Oxford University Press, 2002.  
**[Lip]** J. Lipman, *Desingularization of two-dimensional schemes*, Annals of Mathematics, 1978.
