---
title: "모듈라이 공간의 effective divisor"
description: "Brill–Noether number가 -1인 linear series를 갖는 곡선들이 moduli space의 divisor를 이룬다는 것을 보이고, genus 0의 pointed curve와 elliptic tail, genus 2의 Weierstrass point를 이용하여 그 class를 계산한다."
excerpt: "Brill–Noether divisor의 존재와 class, Weierstrass divisor"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/brill_noether_divisors
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 32

published: false
---

$\overline{\mathcal{M}}_g$의 effective divisor는 특별한 성질을 갖는 곡선들의 locus로부터 얻는다. 일반적인 곡선 위에는 $\rho(g,r,d)<0$인 $g^r_d$가 존재하지 않으므로, $\rho(g,r,d)=-1$인 $g^r_d$를 갖는 곡선들은 codimension $1$의 locus를 이룰 것으로 기대된다. 이번 글에서는 이 기대가 옳다는 것을 보이고, 이러한 divisor의 class를 상수배를 제외하고 완전히 결정한다. 계산에 필요한 것은 어떤 stable curve가 이 divisor에 속하지 않는지에 대한 정보뿐이고, 이는 limit linear series가 준다. 

이번 글에서 base는 $\mathbb{C}$이고 $g\geq3$이다. $\lambda$, $\delta_0,\ldots,\delta_{\lfloor g/2\rfloor}$은 [§Test curve와 Picard group](/ko/math/moduli_of_curves/test_curves){: data-lid="q44rm" }에서와 같이 stack $\overline{\mathcal{M}}_g$ 위의 class이고, $1\leq i\leq g-1$에 대하여 $\delta_i$와 $\delta_{g-i}$는 같은 class를 나타낸다. $B$가 test curve일 때 $D\cdot B$는 $D$의 $B$로의 pullback의 degree이다. $g^r_d$와 vanishing sequence $a_i(V,p)$, weight $w(V,p)$, $\rho(V;q_1,\ldots,q_m)$에 대한 표기는 [§Limit linear series](/ko/math/moduli_of_curves/limit_linear_series){: data-lid="murr0" }의 것이다. 

## Brill–Noether divisor

$r\geq1$과 $d$에 대하여, $g^r_d$를 갖는 smooth curve들의 locus를 $\mathcal{M}^r_{g,d}\subseteq\mathcal{M}_g$로 적자. [§Limit linear series, ⁋보조정리 10](/ko/math/moduli_of_curves/limit_linear_series#lem10){: data-lid="rwap0" }에 의하여 이는 closed이고, reduced structure를 준다. $\rho(g,r,d)<0$이면 [§Limit linear series, ⁋정리 11](/ko/math/moduli_of_curves/limit_linear_series#thm11){: data-lid="1uhzv" }에 의하여 $\mathcal{M}^r_{g,d}\neq\mathcal{M}_g$이다. $s=g-d+r$이라 하면 $\rho(g,r,d)=g-(r+1)s$이므로, $\rho(g,r,d)=-1$이라는 것은 

$$g+1=(r+1)s,\qquad d=g+r-s\tag{1}$$

라는 것이다. $s=1$이면 $r=g$, $d=2g-1$이고 이러한 $g^r_d$는 존재하지 않으므로 $s\geq2$인 경우만 생각한다. 따라서 이러한 $r,d$가 존재하는 것은 $g+1$이 composite인 것과 동치이다. $\omega_C$에 대한 dual을 취하면 $\mathcal{L}\in W^r_d(C)$인 것과 $\omega_C\otimes\mathcal{L}^\vee\in W^{s-1}_{2g-2-d}(C)$인 것이 동치이므로, $(r+1,s)$와 $(s,r+1)$은 같은 locus를 정의한다. 

::: 정리 1
$r\geq1$, $s\geq2$이고 (1)이 성립한다 하자. 그럼 $\mathcal{M}^r_{g,d}$는 codimension이 $1$인 irreducible component를 갖는다. 
:::
::: 증명
$\mathcal{M}^r_{g,d}\neq\mathcal{M}_g$이므로 차원이 $3g-4$ 이상인 component를 찾으면 된다. 우리는 $\rho=0$일 때의 [§Limit linear series, ⁋예시 17](/ko/math/moduli_of_curves/limit_linear_series#ex17){: data-lid="1ww16" }과 같이 타원곡선을 일렬로 붙인 곡선 하나를 택하고, 그 근방에서 linear series를 이루는 $r+1$개의 section들의 공간의 차원을 센다. 

우선 필요한 정수들을 정하자. $\{0,\ldots,r\}$의 subset들의 열 $I_1,\ldots,I_g$를 다음과 같이 정하자. $1\leq j\leq r$에 대하여 $I_j=\{j-1\}$, $I_{r+1}=\{0,r\}$, $1\leq j\leq r$에 대하여 $I_{r+1+j}=\{j\}$이고, 그 뒤로는 $\{0\},\{1\},\ldots,\{r\}$을 $s-2$번 반복한다. 전체의 개수는 $2r+1+(s-2)(r+1)=g$이다. $b^{(0)}_i=i$로부터 시작하여 $i\in I_j$이면 $b^{(j)}_i=b^{(j-1)}_i$, $i\notin I_j$이면 $b^{(j)}_i=b^{(j-1)}_i+1$이라 하자. $I_1,\ldots,I_j$ 가운데 $i$를 포함하는 것의 개수는 $i$가 커질 때 증가하지 않으므로 모든 $j$에 대하여 $b^{(j)}_0<\cdots<b^{(j)}_r$이고, 각각의 $i$는 정확히 $s$번 나타나므로 $b^{(g)}_i=i+g-s=d-r+i$이다. $I_1=\{0\}$이고 $I_g=\{r\}$이므로 

$$\bigl(b^{(1)}_0,\ldots,b^{(1)}_r\bigr)=(0,2,3,\ldots,r+1),\qquad\bigl(b^{(g-1)}_0,\ldots,b^{(g-1)}_r\bigr)=(d-r-1,\ldots,d-2,d)\tag{2}$$

이다. $c^{(j)}_i=d-b^{(j)}_i$라 하자. 이들은 $0$ 이상이다. 

타원곡선 $E_1,\ldots,E_g$를 차례로 붙여 $E_j\cap E_{j+1}=\{p_j\}$이고 다른 교점이 없는 stable curve $X_0$을 만들자. $2\leq j\leq g-1$일 때, $j\neq r+1$이면 $\mathcal{O}_{E_j}(p_{j-1}-p_j)$의 order는 유한하지 않고, $j=r+1$이면 이 order는 정확히 $r+1$이라 하자. (1)과 $s\geq2$에 의하여 $2\leq r+1\leq g-1$이므로 이러한 선택은 가능하다. 

$0\in T$를 $X_0$을 나타내는 점으로 갖는 étale chart $T\rightarrow\overline{\mathcal{M}}_g$를 택하자. $T$는 $3g-3$차원의 smooth scheme이고, [§Boundary의 stratification, ⁋보조정리 1](/ko/math/moduli_of_curves/boundary_strata#lem1){: data-lid="y1qc5" }에 의하여 $T$ 위의 family $\mathcal{C}$의 $p_j$를 지나는 node들은 $0$에서의 regular system of parameters의 일부인 $t_1,\ldots,t_{g-1}$에 대하여 $xy=t_j$로 주어진다. 특히 $\mathcal{C}$는 smooth이다. $T$를 $0$의 étale neighborhood로 바꾸면 $\{t_j=0\}$은 connected이고, 그 위에서 $\mathcal{C}$는 $p_j$를 지나는 node들에서 만나는 두 부분의 합집합이다. 이 가운데 $E_{j+1}$을 포함하는 것을 $\mathcal{B}_j$라 하자. $\mathcal{B}_j$는 $\mathcal{C}$의 Cartier divisor이고, $\mathcal{O}_\mathcal{C}(\mathcal{B}_j)$의 $X_0$으로의 restriction은 $E_j$에서 $\mathcal{O}(p_j)$, $E_{j+1}$에서 $\mathcal{O}(-p_j)$이고 다른 component에서 trivial이다. 또 $T$를 더 줄이면 $E_j$의 일반적인 점을 지나는 section $\tau_j:T\rightarrow\mathcal{C}$가 존재한다. 

이제 section들의 공간을 만들자. $\mathcal{C}$의 smooth locus의 $g$개의 fiber product의 점 $(t;x_1,\ldots,x_g)$들 가운데, $t=0$이면 $x_j\in E_j$인 것들의 open subscheme을 $P$라 하자. $P$는 $T$ 위에서 smooth이고 차원은 $4g-3$이다. $\mathcal{C}\times_TP$ 위에서

$$\mathcal{L}=\mathcal{O}\Bigl(\sum_{j=1}^gx_j+(d-1)\tau_1-\sum_{j=2}^g\tau_j\Bigr),\qquad\mathcal{L}_i=\mathcal{L}\Bigl(-\sum_{j=1}^{g-1}c^{(j)}_i\mathcal{B}_j\Bigr)\quad(0\leq i\leq r)$$

라 하자. $\mathcal{L}$의 $X_0$ 위에서의 degree는 $E_1$에서 $d$이고 다른 component에서 $0$이다. $\mathcal{L}\vert_{E_j}$는 $x_j$로 결정되고, 거꾸로 $x_j$를 결정한다. $n$이 충분히 크면 $E=n\sum_j\tau_j$에 대하여, $0\in T$ 위의 모든 fiber에서 $H^1(\mathcal{L}_i(E))=0$이고, $P$를 이 fiber들의 근방으로 줄이면 모든 fiber에서 그러하다. $m=gn$이라 하면 $\mathcal{L}_i(E)$의 $P$로의 pushforward는 rank가 $d+m+1-g$인 vector bundle이고, 그 fiber의 원소가 $\mathcal{L}_i$의 section이라는 것은 rank $m$의 vector bundle로의 restriction이 $0$이라는 것이다. 따라서 $0$이 아닌 $f_i\in H^0(\mathcal{L}_i)$들에 대한 $(t;x_\bullet;[f_0],\ldots,[f_r])$들의 공간 $\mathcal{X}$는 $4g-3+(r+1)(d+m-g)$차원의 smooth scheme에서 local하게 $(r+1)m$개의 식으로 정의되고, 그 모든 component의 차원은 

$$4g-3+(r+1)(d-g)=3g-3+\rho(g,r,d)+r(r+1)=3g-4+r(r+1)\tag{3}$$

이상이다. 모든 $f_i$가 fiber의 모든 node에서 $0$이 아닌 점들은 $\mathcal{X}$의 open subset $\mathcal{X}^\circ$를 이룬다. 

다음으로 $\mathcal{X}^\circ$의 $0\in T$ 위의 fiber가 공집합이 아니고 차원이 $r(r+1)$임을 보이자. $\mathcal{L}_i$의 $E_j$로의 restriction은 

$$\mathcal{L}\vert_{E_j}\bigl(c^{(j-1)}_ip_{j-1}-c^{(j)}_ip_j\bigr)$$

이다. 여기서 $j=1$이면 첫 항이 없고 $j=g$이면 둘째 항이 없다. 그 degree는 $E_1$에서 $b^{(1)}_i$, $E_g$에서 $c^{(g-1)}_i$이고, $2\leq j\leq g-1$이면 $i\in I_j$일 때 $0$, $i\notin I_j$일 때 $1$이다. 

$2\leq j\leq g-1$이라 하고 $p=p_{j-1}$, $q=p_j$, $a_i=b^{(j-1)}_i$, $c_i=c^{(j)}_i$라 하자. $\mathcal{N}=\mathcal{L}\vert_{E_j}(dp)$라 하면 $\mathcal{L}_i\vert_{E_j}=\mathcal{N}(-a_ip-c_iq)$이다. $i\in I_j$이면 이 degree $0$의 line bundle은 $0$이 아닌 section을 가져야 하므로 trivial이고, 따라서 $\mathcal{N}\cong\mathcal{O}(a_ip+c_iq)$가 결정된다. $j=r+1$이면 이 조건은 $i=0$과 $i=r$에서 두 번 주어진다. $b^{(r)}_i=r-1+i$ ($i<r$)이고 $b^{(r)}_r=2r$이므로 $a_r-a_0=r+1$이고, $a_0+c_0=a_r+c_r=d$이며 $p-q$의 order가 $r+1$이므로 두 조건은 같다. 이제 $i\notin I_j$라 하고 $i'\in I_j$를 택하자. $\mathcal{L}_i\vert_{E_j}$의 section은 상수배를 제외하고 유일하고, 그 zero를 $x$, $k=a_{i'}-a_i$라 하면 $a_{i'}+c_{i'}=d=a_i+c_i+1$이므로 

$$\mathcal{O}(x)\cong\mathcal{O}\bigl(kp+(1-k)q\bigr)$$

이다. 따라서 $x=q$이면 $\mathcal{O}(k(p-q))$가 trivial이고, $x=p$이면 $\mathcal{O}((k-1)(p-q))$가 trivial이다. $j\neq r+1$이면 이는 $k=0$ 또는 $k=1$이라는 것인데, $a_i\neq a_{i'}$이므로 $k\neq0$이고, $k=1$이면 $b^{(j)}_i=a_i+1=a_{i'}=b^{(j)}_{i'}$이 되어 모순이다. $j=r+1$이면 $i'=0$으로 택할 때 $1\leq i\leq r-1$이고 $k=-i$이므로, $k$와 $k-1$은 모두 $r+1$의 배수가 아니다. 그러므로 이 section은 $p$와 $q$에서 $0$이 아니다. 

$E_1$에서는 $b^{(1)}_0=0$이므로 $\mathcal{L}\vert_{E_1}\cong\mathcal{O}(dp_1)$이고, $i\geq1$이면 $\mathcal{L}_i\vert_{E_1}\cong\mathcal{O}((i+1)p_1)$이다. 이 line bundle은 base point를 갖지 않고 $h^0=i+1$이므로, $p_1$에서 $0$이 아닌 section들은 상수배를 제외하고 $i$차원의 공간을 이룬다. $i=0$에서도 그러하다. $E_g$에서는 (2)에 의하여 $c^{(g-1)}_r=0$이고 $i<r$이면 $c^{(g-1)}_i=r+1-i\geq2$이다. 따라서 $\mathcal{L}\vert_{E_g}$는 trivial이고, $p_{g-1}$에서 $0$이 아닌 $\mathcal{L}_i\vert_{E_g}$의 section들은 상수배를 제외하고 $r-i$차원의 공간을 이룬다. 이와 같이 결정된 $\mathcal{L}\vert_{E_j}$가 $P$의 점에서 오려면 $x_j$가 node가 아니어야 한다. $j=g$이면 $x_g=\tau_g(0)$이다. $j=1$이면 $\mathcal{O}(x_1)\cong\mathcal{O}(dp_1-(d-1)\tau_1(0))$이고 $d\geq2$이므로, $\tau_1(0)$이 일반적이면 $x_1\neq p_1$이다. $2\leq j\leq g-1$이면 $\mathcal{O}(x_j-\tau_j(0))\cong\mathcal{L}\vert_{E_j}\cong\mathcal{O}(c_{i'}(q-p))$이고 이는 $\tau_j$에 의존하지 않으므로, $\tau_j(0)$이 일반적이면 $x_j$는 $p$도 $q$도 아니다. 

Node에서 $0$이 아닌 section들은 상수배를 조절하여 유일하게 붙일 수 있으므로, $0\in T$ 위에서 $(x_1,\ldots,x_g)$는 유일하게 존재하고 각각의 $[f_i]$는 $i+(r-i)=r$차원의 공간을 움직인다. 

$\mathcal{X}'$을 이 fiber와 만나는 $\mathcal{X}^\circ$의 irreducible component라 하고, 그 image의 $T$에서의 closure를 $T'$이라 하자. (3)과 fiber의 차원으로부터 $\dim T'\geq3g-4$이다. $T'$의 generic point에서 모든 $t_j$가 $0$이 아닌 경우와 그렇지 않은 경우로 나누자. 

어떤 $t_j$가 $T'$에서 $0$이면 차원을 비교하여 $T'=\{t_j=0\}$이다. $T'$의 일반적인 점 위의 곡선은 genus가 $j$와 $g-j$인 smooth curve $Y$와 $Z$를 한 점 $p$에서 붙인 것이고, $(Y,p)$와 $(Z,p)$는 일반적인 pointed curve이다. 이 점 위의 $\mathcal{X}'$의 점이 주는 $f_0,\ldots,f_r$을 생각하자. $\mathcal{L}\vert_Y$의 degree는 $d$이고 $\mathcal{L}_i\vert_Y=\mathcal{L}\vert_Y(-c^{(j)}_ip)$이므로, $f_i\vert_Y$는 $p$에서의 order가 정확히 $c^{(j)}_i$인 $\mathcal{L}\vert_Y$의 section이다. 마찬가지로 $f_i\vert_Z$는 degree가 $d$인 $\mathcal{L}(-d\mathcal{B}_j)\vert_Z$의 section이고 그 $p$에서의 order는 정확히 $d-c^{(j)}_i$이다. 따라서 $f_i\vert_Y$들과 $f_i\vert_Z$들은 각각 $g^r_d$를 생성하고, 이들은 refined limit $g^r_d$이다. [§Limit linear series, ⁋명제 6](/ko/math/moduli_of_curves/limit_linear_series#prop6){: data-lid="pyyp3" }에 의하여 $\rho_Y+\rho_Z=\rho(g,r,d)=-1$이지만, [§Limit linear series, ⁋정리 11](/ko/math/moduli_of_curves/limit_linear_series#thm11){: data-lid="0yscs" }에 의하여 $\rho_Y\geq0$이고 $\rho_Z\geq0$이므로 모순이다. 

그러므로 $T'$의 generic point에서 모든 $t_j$는 $0$이 아니고, 그 위의 곡선은 smooth이며 모든 $\mathcal{L}_i$는 $\mathcal{L}$과 같다. $\mathcal{X}'$의 generic point에서 $f_0,\ldots,f_r\in H^0(\mathcal{L})$이 일차독립임을 보이면 된다. $0\in T$ 위의 점 $\xi\in\mathcal{X}'$을 지나고 generic point에서 모든 $t_j$가 $0$이 아닌 $\mathcal{X}'$ 안의 curve를 normalize하여, discrete valuation ring $R$과 closed point를 $\xi$로 보내는 morphism $\Spec R\rightarrow\mathcal{X}'$을 얻자. $K$를 $R$의 fraction field라 하자. $K$ 위에서 $\sum_ia_if_i=0$인 $a_i\in K$가 모두 $0$은 아니라 하고, 이들을 $R$의 원소이고 어떤 것은 unit이도록 고르자. 그럼 같은 식이 $R$ 위에서 $\mathcal{L}$의 section의 등식으로 성립하고, 이를 $E_1$로 제한하면 $f_i\vert_{E_1}\in H^0(E_1,\mathcal{L}\vert_{E_1})$들 사이의 자명하지 않은 관계식을 얻는다. 그러나 $\mathcal{L}_i\vert_{E_1}=\mathcal{L}\vert_{E_1}(-c^{(1)}_ip_1)$이고 $f_i$는 $p_1$에서 $\mathcal{L}_i$의 section으로서 $0$이 아니므로, $f_i\vert_{E_1}$의 $p_1$에서의 order는 $c^{(1)}_i$이고 이들은 서로 다르다. 이는 모순이다. 일차독립은 $\mathcal{X}'$에서 open condition이므로, $T'$의 일반적인 점 위의 곡선은 $g^r_d$를 갖는다. $T\rightarrow\overline{\mathcal{M}}_g$가 étale이므로 $\mathcal{M}^r_{g,d}$의 차원은 $3g-4$ 이상이다. 
:::

$\rho(g,r,d)=-1$일 때, $\mathcal{M}^r_{g,d}$의 codimension $1$인 component들의 합집합의 $\overline{\mathcal{M}}_g$에서의 closure를 $\overline{\mathcal{D}}^r_{g,d}$로 적고 reduced structure를 주자. 이를 *Brill–Noether divisor*라 부른다. [정리 1](#thm1){: data-lid="0ak6i" }에 의하여 이는 $0$이 아닌 effective divisor이다. 

$r=1$이면 $g=2s-1$이고 $d=s$이며, 이 때 $\overline{\mathcal{D}}^1_{g,d}$는 [§특수한 linear series를 갖는 곡선, ⁋정리 5](/ko/math/moduli_of_curves/hyperelliptic_and_trigonal_loci#thm5){: data-lid="qqqf0" }에서 $k=(g+1)/2$인 경우의 $\mathcal{G}_{g,k}$의 closure이고 irreducible이다. 일반적인 $r$에 대해서는 다음이 알려져 있다. 이는 증명하지 않고, 아래의 계산에도 사용하지 않는다. 

::: 정리 2
$r\geq1$, $s\geq2$라 하자. 

1. (Eisenbud–Harris) $\rho(g,r,d)=-1$이면 $\mathcal{M}^r_{g,d}$의 codimension $1$인 irreducible component는 정확히 하나이다. 
2. (Steffen) $\rho(g,r,d)<0$이면 $\mathcal{M}^r_{g,d}$의 모든 component의 codimension은 $-\rho(g,r,d)$ 이하이다. 

따라서 $\rho(g,r,d)=-1$이면 $\mathcal{M}^r_{g,d}$는 irreducible이고 $\overline{\mathcal{D}}^r_{g,d}$는 그 closure이다. 
:::

## Boundary와의 교차

$\rho(g,r,d)<0$이라 하고 $X$를 stable curve라 하자. $[X]$가 $\mathcal{M}^r_{g,d}$의 $\overline{\mathcal{M}}_g$에서의 closure에 속하면, $X$를 special fiber로 갖고 geometric generic fiber가 $g^r_d$를 갖는 smooth curve인 family $\mathcal{C}\rightarrow\Spec R$가 존재한다. 따라서 $X$가 compact type이면 [§Limit linear series, ⁋명제 15](/ko/math/moduli_of_curves/limit_linear_series#prop15){: data-lid="954dw" }로 $[X]$가 closure에 속하지 않는다는 것을 확인할 수 있다. 아래의 계산에서는 $\Delta_0$의 generic point에 해당하는 정보도 필요하므로, compact type이 아닌 가장 간단한 경우로 이를 확장하자. 

::: 보조정리 3
$C$를 genus $g-1$의 compact type curve, $N$을 node를 하나 갖는 arithmetic genus $1$의 irreducible curve라 하고, $C$와 $N$을 각각의 smooth point에서 붙인 곡선을 $X=C\cup_pN$이라 하자. $r\geq1$이고 $\rho(g,r,d)<0$이라 하자. $C$의 임의의 component $Y$에 대하여, $Y$에 놓인 $X$의 node들을 $y_1,\ldots,y_m$이라 할 때 $Y$ 위의 모든 $g^r_d$ $V$가 $\rho(V;y_1,\ldots,y_m)\geq0$을 만족한다 하자. 그럼 $X$를 special fiber로 갖고 $\mathcal{C}_K$가 smooth인 임의의 prestable curve $\mathcal{C}\rightarrow\Spec R$에 대하여, $\mathcal{C}_{\bar{K}}$ 위에는 $g^r_d$가 존재하지 않는다. 
:::
::: 증명
$\mathcal{C}_{\bar{K}}$ 위에 $g^r_d$가 존재한다 하자. [§Limit linear series, ⁋명제 9](/ko/math/moduli_of_curves/limit_linear_series#prop9){: data-lid="ugj24" }의 증명과 같이 base change와 node들에서의 blowup을 하면, $\mathcal{C}$가 regular이고 $g^r_d$ $(\mathcal{L}_K,V_K)$가 $\mathcal{C}_K$ 위에서 정의된다고 가정할 수 있다. 이 때 special fiber는 $\widetilde{C}\cup W$이다. $\widetilde{C}$는 $C$의 component들과, $C$의 node들과 $p$에서 생긴 $\mathbb{P}^1$들로 이루어진 genus $g-1$의 compact type curve이고, $W$는 $N$이거나, $N$의 normalization과 $N$의 node에서 생긴 $\mathbb{P}^1$들로 이루어진 cycle이다. $\widetilde{C}\cap W=\{p'\}$은 한 점이다. $\widetilde{C}$의 component 가운데 $C$에서 온 것은 가정을, $\mathbb{P}^1$은 [§Limit linear series, ⁋명제 2](/ko/math/moduli_of_curves/limit_linear_series#prop2){: data-lid="b3t8j" }를 만족하므로, $\widetilde{C}$의 모든 component $Y$와 그 위의 모든 $g^r_d$에 대하여, $p'$을 포함한 special fiber의 node들에 대한 $\rho$의 값은 $0$ 이상이다. 

$W=W_0\cup\cdots\cup W_{k-1}$을 component들이라 하고 $p'\in W_0$, 이들이 순서대로 cycle을 이룬다 하자. $k\geq2$일 때 $1\leq b\leq k-1$이면 $W_b\cdot W_b=-2$이고 $W_b$는 $\widetilde{C}$와 만나지 않으므로, $\mathcal{L}$에 $\mathcal{O}_\mathcal{C}(W_b)$를 tensor하면 $\widetilde{C}$의 component들에서의 degree와 $W$에서의 degree의 합은 변하지 않고 $(W_1,\ldots,W_{k-1})$에서의 degree들은 $A_{k-1}$의 Cartan matrix의 한 행의 $-1$배만큼 변한다. 이 행들은 $\mathbb{Z}^{k-1}$에서 $\sum_bb\cdot e_b\equiv0\pmod k$인 $(e_b)$들의 sublattice를 생성한다. 따라서 $W$에서의 degree의 합이 $0$인 line bundle은 이러한 tensor product를 통하여 다음 중 하나로 바꿀 수 있다. 

- (A) $W$의 모든 component에서 degree가 $0$이다. 
- (B) 어떤 $1\leq b\leq k-1$에 대하여 $W_0$에서 degree가 $-1$, $W_b$에서 $1$이고 다른 component에서 $0$이다. 

$k=1$이면 항상 (A)이다. $\widetilde{C}$의 component $Y_0$ 하나를 고정하자. $\mathcal{C}$가 regular이므로 $\mathcal{L}_K$는 $\mathcal{C}$ 위의 line bundle로 확장된다. $\mathcal{O}_\mathcal{C}(W)$의 degree는 $p'$을 포함하는 $\widetilde{C}$의 component에서 $1$, $W_0$에서 $-1$이고 다른 component에서 $0$이므로, 이를 tensor하여 $W$에서의 degree의 합을 $0$으로 만들 수 있다. $\widetilde{C}$의 node $q\in Y\cap Z$에 대하여 special fiber에서 $q$를 떼어 얻는 두 부분 가운데 $Z$를 포함하는 것을 $Z_q$, $Y$를 포함하는 것을 $Y_q$라 하자. $\mathcal{O}_\mathcal{C}(Z_q)$의 degree는 $Y$에서 $1$, $Z$에서 $-1$이고, $W$의 component들을 포함한 다른 모든 component에서 $0$이다. $\widetilde{C}$의 dual graph는 connected이므로 이들을 tensor하면 $\widetilde{C}$에서의 degree를 모두 $Y_0$으로 옮길 수 있다. 마지막으로 $\mathcal{O}_\mathcal{C}(W_b)$ ($b\geq1$)들을 tensor하여, $\mathcal{L}_K$의 확장 $\mathcal{L}_{Y_0}$으로서 degree가 $Y_0$에서 $d$, $\widetilde{C}$의 다른 component에서 $0$이고 $W$에서 (A) 또는 (B)인 것을 얻는다. $\widetilde{C}$의 dual graph는 tree이므로, node $q\in Y\cap Z$마다 $\mathcal{L}_Z=\mathcal{L}_Y(-dZ_q)$로 두면 $\widetilde{C}$의 모든 component $Y$에 대한 $\mathcal{L}_Y$가 정해진다. $\mathcal{L}_Y$의 degree는 $Y$에서 $d$, $\widetilde{C}$의 다른 component에서 $0$이고, $W$에서는 모두 $\mathcal{L}_{Y_0}$과 같다. 

두 경우 모두 $p'$에서 $0$인 $\mathcal{L}_Y\vert_W$의 section은 $0$이다. 그러한 section은 $W_0$에서 $0$이고, $W_0$에서 시작하여 cycle의 양쪽 방향으로 degree가 $0$인 component들에서 차례로 $0$이며, (B)에서 $W_b$에 이르면 degree $1$의 line bundle의 section이 두 점에서 $0$이므로 역시 $0$이기 때문이다. $\mathcal{L}_Y$의 special fiber 위의 section이 $Y$에서 $0$이면, $\widetilde{C}$의 다른 component들에서는 degree $0$의 line bundle의 section이 한 점에서 $0$이므로 차례로 $0$이고, 따라서 $W$에서도 $0$이다. 즉 $M_Y=V_K\cap H^0(\mathcal{C},\mathcal{L}_Y)$에 대하여 $M_Y/tM_Y\rightarrow H^0(Y,\mathcal{L}_Y\vert_Y)$는 단사이고, 그 image $V_Y$는 $Y$ 위의 $g^r_d$이다. [§Limit linear series, ⁋정리 7](/ko/math/moduli_of_curves/limit_linear_series#thm7){: data-lid="2e0om" }의 셋째 결과의 증명은 node $q\in Y\cap Z$에서 이 단사와 $\mathcal{L}_Z=\mathcal{L}_Y(-dZ_q)$, $\mathcal{C}_0=Y_q+Z_q$, 그리고 $\mathcal{C}$가 regular라는 것만 사용하므로 $\widetilde{C}$의 모든 node에서 성립한다. 따라서 $\{V_Y\}$는 $\widetilde{C}$ 위의 limit $g^r_d$이다. 

이제 $Y$를 $p'$을 포함하는 $\widetilde{C}$의 component라 하고, $a_1(V_Y,p')\geq2$임을 보이자. 그렇지 않으면 $u,e\in M_Y$로서 $u\vert_Y$는 $p'$에서 $0$이 아니고 $e\vert_Y$의 $p'$에서의 order는 $1$인 것이 존재한다. (B)이면 $\mathcal{L}_Y\vert_{W_0}$의 degree가 $-1$이므로 $u(p')=0$이 되어 모순이다. (A)이면 $u\vert_W$는 $p'$에서 $0$이 아니고 모든 component에서 degree가 $0$이므로 $\mathcal{L}_Y\vert_W$를 trivialize한다. $e\vert_W$는 $p'$에서 $0$이므로 $0$이고, 따라서 $e$는 $\mathcal{L}_Y(-W)$의 section이다. $\mathcal{O}_\mathcal{C}(-W)\vert_Y\cong\mathcal{O}_Y(-p')$이고 $e\vert_Y$의 order가 $1$이므로, $e$는 $\mathcal{L}_Y(-W)$의 section으로서 $p'$에서 $0$이 아니다. 한편 $\mathcal{O}_\mathcal{C}(-W)\vert_W\cong\mathcal{O}_\mathcal{C}(\widetilde{C})\vert_W\cong\mathcal{O}_W(p')$이므로 $e$는 $p'$에서 $0$이 아닌 $\mathcal{O}_W(p')$의 section을 준다. 이는 $W$ 위의 함수로서 $p'$에서 정확히 simple pole을 갖고 다른 곳에서 regular인 것이다. $W_0$의 normalization $\mathbb{P}^1$에서 이는 degree $1$의 함수이므로 서로 다른 점에서 다른 값을 갖는다. 그러나 이 함수는 $W$의 다른 component들에서 상수이므로, $W_0$이 cycle의 나머지와 만나는 두 점에서, 또는 $k=1$일 때 node 위의 두 점에서 같은 값을 가져야 하고, 이는 모순이다. 

따라서 $i\geq1$이면 $\alpha_i(V_Y,p')\geq1$이고 $w(V_Y,p')\geq r$이다. $\widetilde{C}$와 smooth point $p'$에 [§Limit linear series, ⁋명제 6](/ko/math/moduli_of_curves/limit_linear_series#prop6){: data-lid="azm5l" }을 적용하면 

$$0\leq\sum_{Y\subseteq\widetilde{C}}\rho_Y\leq\rho(g-1,r,d)-r=\rho(g,r,d)<0$$

이고, 이는 모순이다. 
:::

이 증명에서 $N$은 genus가 $1$인 smooth tail과 같은 역할을 한다. $a_1(V_Y,p')\geq2$라는 조건은 $\widetilde{C}$ 위의 $g^r_d$가 $p'$에서 cusp를 갖는다는 것이다. 

[§Limit linear series, ⁋정리 11](/ko/math/moduli_of_curves/limit_linear_series#thm11){: data-lid="oayia" }은 일반적인 pointed curve에 대한 것이어서 어떤 pointed curve가 예외인지는 말해 주지 않는다. Genus가 $2$이고 점이 하나이면 이를 정확히 알 수 있다. 

::: 보조정리 4
$Y$를 genus $2$의 smooth curve라 하고 $y\in Y$가 Weierstrass point가 아니라 하자. 그럼 $Y$ 위의 모든 $g^r_d$ $V$에 대하여 $\rho(V;y)\geq0$이다. 
:::
::: 증명
$V$의 line bundle을 $\mathcal{L}$, $\mathcal{N}=\mathcal{L}(-dy)$라 하고 $0\leq j\leq r$에 대하여 $n_j=d-a_{r-j}(V,y)$라 하자. $0\leq n_0<\cdots<n_r$이고 

$$\rho(V;y)=(r+1)(d-r)-2r-\sum_{i=0}^r\bigl(a_i(V,y)-i\bigr)=\sum_{j=0}^r(n_j-j)-2r$$

이다. $y$에서의 order가 정확히 $d-n_j$인 $\mathcal{L}$의 section이 존재하므로 $n_j$들은 

$$S=\{n\geq0\mid h^0(\mathcal{N}(ny))>h^0(\mathcal{N}((n-1)y))\}$$

에 속한다. $\mathcal{N}$의 degree는 $0$이므로 $n\geq3$이면 $h^0(\mathcal{N}(ny))=n-1$이다. 따라서 $S$는 $4$ 이상의 모든 정수와, $0,1,2,3$ 가운데 두 원소 $s_0<s_1$로 이루어진다. $0\in S$이면 $\mathcal{N}$은 trivial이고, $h^0(\mathcal{O}_Y(y))=1$이고 $y$가 Weierstrass point가 아니어서 $h^0(\mathcal{O}_Y(2y))=1$이므로 $s_1=3$이다. $0\notin S$이면 $s_0+s_1\geq1+2$이다. 어느 경우에나 $s_0+s_1\geq3$이다. $r=0$이면 $\rho(V;y)=n_0\geq0$이고, $r\geq1$이면 

$$\sum_{j=0}^r(n_j-j)\geq s_0+(s_1-1)+2(r-1)\geq2r$$

이다. 
:::

$y$가 Weierstrass point이면 $V=H^0(Y,\mathcal{O}_Y(2y))$는 vanishing sequence가 $(0,2)$인 $g^1_2$이고 $\rho(V;y)=\rho(2,1,2)-1=-1$이다. 따라서 가정은 필요하다. 

{% diagram Math/Moduli_of_Curves/Brill_Noether_Divisors-1.svg width="39.16em" alt="D에 속하지 않는 세 stable curve: P^1에 타원곡선 g개를 붙인 곡선, genus 2의 Y와 genus g-2의 Z를 붙인 곡선, nodal curve N과 타원곡선 E와 Z를 차례로 붙인 곡선" %}

그림의 세 곡선은 아래에서 사용할 것들이다. 첫째는 [§Limit linear series, ⁋명제 15](/ko/math/moduli_of_curves/limit_linear_series#prop15){: data-lid="izjpk" }, 둘째는 [보조정리 4](#lem4){: data-lid="jub5k" }, 셋째는 [보조정리 3](#lem3){: data-lid="rtu47" }에 의하여 $\mathcal{M}^r_{g,d}$의 closure에 속하지 않는다. 다만 둘째에서 $y$는 $Y$의 Weierstrass point가 아니고, 셋째에서 $E$ 위의 $p-y$의 order는 유한하지 않으며, $(Z,y)$는 일반적인 pointed curve이다. 

## Weierstrass divisor

위에서 예외가 되는 것은 $(Y,y)$가 Weierstrass point인 경우이므로, 이러한 pointed curve들의 divisor의 class가 필요하다. 이를 임의의 genus에서 계산하자. $h\geq2$라 하고 $\overline{\mathcal{M}}_{h,1}$의 universal curve를 $\pi$, 그 section을 $\sigma$라 하자. $\overline{\mathcal{M}}_{h,1}$의 boundary divisor는 $\Delta_0$과, marked point가 genus $i$의 component에 놓이는 $\Delta_{i,\{1\}}$ ($1\leq i\leq h-1$)이다. ([§모듈라이 공간의 기약성, ⁋따름정리 17](/ko/math/moduli_of_curves/irreducibility#cor17){: data-lid="q9uzb" }) $\mathcal{I}_\sigma$를 $\sigma$의 ideal이라 하고 

$$\phi:\mathbb{E}\rightarrow\mathcal{J}=\pi_\ast\bigl(\omega_\pi\otimes\mathcal{O}/\mathcal{I}_\sigma^h\bigr)$$

를 restriction이라 하자. 두 vector bundle의 rank는 모두 $h$이다. $\phi$가 $(C,p)$에서 isomorphism이 아니라는 것은 $p$에서의 order가 $h$ 이상인 $0$이 아닌 $\omega_C$의 section이 존재한다는 것이고, $C$가 smooth이면 이는 $p$가 Weierstrass point라는 것이다. $\mathcal{M}_{h,1}$에서 $\det\phi$가 정의하는 divisor의 $\overline{\mathcal{M}}_{h,1}$에서의 closure를 $\overline{\mathcal{W}}_h$로 적고 *Weierstrass divisor*라 부른다. 

::: 정리 5 (Cukierman)
$h\geq2$이면 $\Pic(\overline{\mathcal{M}}_{h,1})\otimes\mathbb{Q}$에서 

$$[\overline{\mathcal{W}}_h]=\binom{h+1}{2}\psi-\lambda-\sum_{i=1}^{h-1}\binom{h-i+1}{2}\delta_{i,\{1\}}$$

이다. 
:::
::: 증명
$\mathcal{J}$는 $0\leq k\leq h-1$에 대한 $\sigma^\ast(\omega_\pi\otimes\mathcal{O}(-k\sigma))\cong(\sigma^\ast\omega_\pi)^{\otimes(k+1)}$들을 graded piece로 갖는 filtration을 가지므로 ([§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="5y44t" }) $c_1(\mathcal{J})=(1+2+\cdots+h)\psi$이다. 따라서 $\det\phi$의 divisor의 class는 $\binom{h+1}{2}\psi-\lambda$이고, boundary divisor들을 따른 $\det\phi$의 order를 구하면 된다. 

$\Delta_0$의 일반적인 점은 genus $h-1$의 smooth curve $C'$의 두 점 $a,b$를 붙인 곡선 $C$와 그 일반적인 점 $p$이다. $H^0(C,\omega_C)=H^0(C',\omega_{C'}(a+b))$는 $C'$ 위의 linear series이고, [§Limit linear series, ⁋명제 2](/ko/math/moduli_of_curves/limit_linear_series#prop2){: data-lid="g7tu0" }에 의하여 그 ramification point는 유한 개이므로 $p$에서 vanishing sequence는 $(0,1,\ldots,h-1)$이다. 즉 $\det\phi$는 $\Delta_0$의 일반적인 점에서 $0$이 아니다. 

$j=h-i$라 하자. $\Delta_{i,\{1\}}$의 일반적인 점은 genus $i$의 $(Y,x,y)$와 genus $j$의 $(Z,x)$를 $x$에서 붙이고 $y$를 marked point로 한 곡선이다. 이 점에서 $\Delta_{i,\{1\}}$과 transversal하게 만나는 curve의 local ring을 택하면, discrete valuation ring $R$ 위의 family $\mathcal{C}\rightarrow\Spec R$로서 $\mathcal{C}$가 regular이고 generic fiber가 smooth이며 special fiber가 $Y\cup_xZ$인 것을 얻고, 구하는 order는 $R$ 위에서 $\det\phi$의 order이다. $n\geq0$에 대하여 $H_n=H^0(\mathcal{C},\omega_\pi(nZ))$라 하자. 이들은 rank $h$의 free $R$-module이고 $H_0=\mathbb{E}\vert_R$이다. $\omega_\pi\vert_Z\cong\omega_Z(x)$이고 $\mathcal{O}_\mathcal{C}(Z)\vert_Z\cong\mathcal{O}_Z(-x)$이므로 exact sequence 

$$0\rightarrow\omega_\pi((n-1)Z)\rightarrow\omega_\pi(nZ)\rightarrow\omega_Z(-(n-1)x)\rightarrow0$$

이 성립한다. $x$는 $Z$의 일반적인 점이므로 $1\leq n\leq j+1$일 때 $h^0(Z,\omega_Z(-(n-1)x))=j-n+1$이고, $0\leq m\leq j$일 때 $h^0(Z,\mathcal{O}_Z(mx))=1$이다. 

$0\leq n\leq j-1$이면 $R^1\pi_\ast\omega_\pi(nZ)\cong R$이다. 실제로 [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="n4juv" }에 의하여 special fiber에서의 $h^1$은 $\mathcal{O}_\mathcal{C}(-nZ)\vert_{Y\cup Z}$의 $h^0$과 같다. $n=0$이면 이는 $1$이다. $n\geq1$이면 이 line bundle의 $Y$에서의 degree는 $-n$이므로 그 section은 $Y$에서 $0$이고, $Z$에서는 $x$에서 $0$인 $\mathcal{O}_Z(nx)$의 section, 즉 $\mathcal{O}_Z((n-1)x)$의 section이므로 역시 $h^0=1$이다. 따라서 $R^1\pi_\ast\omega_\pi(nZ)$는 하나의 원소로 생성되고, generic fiber에서의 차원이 $1$이므로 $R$과 isomorphic하다. 

그러므로 $1\leq n\leq j$일 때 finite length module $H^0(Z,\omega_Z(-(n-1)x))$에서 $R^1\pi_\ast\omega_\pi((n-1)Z)$로의 connecting homomorphism은 $0$이고, $H_n/H_{n-1}$의 length는 $j-n+1$이다. 이를 더하면 $H_j/H_0$의 length는 $j(j+1)/2$이다. 

마지막으로 $\omega_\pi(jZ)\vert_Y\cong\omega_Y((j+1)x)$이고, $Y$에서 $0$인 $\omega_\pi(jZ)\vert_{Y\cup Z}$의 section은 $H^0(Z,\omega_Z(-jx))=0$에 속한다. 따라서 $H_j/tH_j\rightarrow H^0(Y,\omega_Y((j+1)x))$는 단사이고, 양변의 차원은 모두 $h=i+j$이므로 isomorphism이다. $y$는 $Y$의 일반적인 점이므로 이 linear series의 ramification point가 아니다. $\sigma$의 근방에서 $\omega_\pi(jZ)=\omega_\pi$이므로 restriction $H_j\rightarrow\mathcal{J}\vert_R$는 special fiber에서 isomorphism이고, 따라서 isomorphism이다. $\phi$는 $H_0\subseteq H_j$와 이 isomorphism의 합성이므로 $\det\phi$의 order는 $H_j/H_0$의 length $\binom{j+1}{2}$이다. 
:::

$h=2$이면 $\delta_{1,\{1\}}$을 $\delta_1$로 적을 때 

$$[\overline{\mathcal{W}}_2]=3\psi-\lambda-\delta_1\tag{4}$$

이다. $\overline{\mathcal{W}}_2$는 irreducible이다. [§Genus 2 곡선의 moduli, ⁋정리 2](/ko/math/moduli_of_curves/genus_two_curves#thm2){: data-lid="3vi7s" }에 의하여 $\mathcal{M}_2$의 곡선은 서로 다른 여섯 zero를 갖는 binary sextic으로 주어지고 Weierstrass point는 그 zero에 대응하는데, 한 점에서 $0$인 sextic들은 벡터공간을 이루므로 sextic과 그 zero의 순서쌍들의 공간은 irreducible이기 때문이다. 또 고정된 genus $2$의 곡선 $Y$에서 marked point를 움직이는 family 위에서 $\psi$의 degree는 $\deg\omega_Y=2$이고 $\lambda$와 $\delta_1$의 degree는 $0$이므로, $\overline{\mathcal{W}}_2$의 degree는 $6$이다. 이는 $Y$의 Weierstrass point의 개수와 같으므로 $\overline{\mathcal{W}}_2$는 reduced이다. 

## Class의 계산

$D$를 $\overline{\mathcal{M}}_g$의 effective divisor라 하고, $D$가 boundary divisor를 component로 포함하지 않는다 하자. [§Test curve와 Picard group, ⁋정리 8](/ko/math/moduli_of_curves/test_curves#thm8){: data-lid="1w62j" }에 의하여 

$$[D]=a\lambda-\sum_{i=0}^{\lfloor g/2\rfloor}b_i\delta_i$$

로 유일하게 적을 수 있다. $\lfloor g/2\rfloor<i\leq g-1$에 대해서는 $b_i=b_{g-i}$로 적자. 

::: 정리 6 (Harris–Mumford, Eisenbud–Harris)
$g\geq3$이고, $D\neq0$을 모든 component가 $r\geq1$이고 $\rho(g,r,d)<0$인 어떤 $\mathcal{M}^r_{g,d}$의 closure에 포함되는 $\overline{\mathcal{M}}_g$의 effective divisor라 하자. 그럼 유리수 $c>0$이 존재하여 

$$[D]=c\left((g+3)\lambda-\frac{g+1}{6}\delta_0-\sum_{i=1}^{\lfloor g/2\rfloor}i(g-i)\delta_i\right)$$

이다. 특히 (1)이 성립할 때 $\overline{\mathcal{D}}^r_{g,d}$의 class는 이러한 꼴이다. 
:::
::: 증명
$D$는 $\mathcal{M}_g$ 안의 divisor들의 closure의 합이므로 위의 표기를 사용할 수 있다. $D$의 component는 유한 개이므로 아래에서 일반적인 곡선은 필요한 모든 $(r,d)$에 대하여 [§Limit linear series, ⁋정리 11](/ko/math/moduli_of_curves/limit_linear_series#thm11){: data-lid="icf6l" }의 결론을 만족한다고 하자. 

우선 genus $0$의 pointed curve의 family를 사용하여, $c=b_1/(g-1)$이라 할 때 

$$b_i=ci(g-i)\qquad(1\leq i\leq g-1)\tag{5}$$

임을 보이자. $g=3$이면 $b_2=b_1$이므로 자명하고, $g\geq4$라 하자. $n_1+n_2+n_3+n_4=g$인 양의 정수들에 대하여, $n_j=1$이면 타원곡선을, $n_j\geq2$이면 $\mathbb{P}^1$에 $n_j$개의 타원곡선을 붙이고 다른 한 점을 marked point로 한 것을 $X_j$라 하자. $X_j$를 고정하고 $\overline{M}_{0,4}\cong\mathbb{P}^1$ 위의 universal curve의 네 marked point에 $X_1,\ldots,X_4$를 붙여 test curve $B$를 얻는다. 이 family의 모든 원소는 compact type stable curve이고, 그 component는 $\mathbb{P}^1$이거나 node를 하나 갖는 타원곡선이다. 따라서 [§Limit linear series, ⁋명제 15](/ko/math/moduli_of_curves/limit_linear_series#prop15){: data-lid="tztsw" }에 의하여 $B$는 $D$와 만나지 않고 $D\cdot B=0$이다. $\lambda\cdot B=\delta_0\cdot B=0$이고 $\overline{M}_{0,4}$에서 모든 $\psi_j$의 degree는 $1$이므로 ([§Universal curve와 stabilization, ⁋예시 8](/ko/math/moduli_of_curves/universal_curves#ex8){: data-lid="sdq9j" }), [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="0xwmy" }에 의하여 $X_j$를 붙인 node는 $\delta_{n_j}$에 $-1$을 기여하고 $\overline{M}_{0,4}$의 세 boundary point는 $\delta_{n_1+n_2},\delta_{n_1+n_3},\delta_{n_1+n_4}$에 $1$씩 기여한다. 그러므로 

$$b_{n_1}+b_{n_2}+b_{n_3}+b_{n_4}=b_{n_1+n_2}+b_{n_1+n_3}+b_{n_1+n_4}$$

이다. $1\leq k\leq g-3$에 대하여 $(n_1,\ldots,n_4)=(1,1,k,g-2-k)$를 대입하고 $b_i=b_{g-i}$를 사용하면 

$$b_{k+2}-2b_{k+1}+b_k=b_2-2b_1$$

이다. $b_0'=0$으로 두면 이 식은 $b_0',b_1,b_2$에 대해서도 성립하므로, 수열 $b_0',b_1,\ldots,b_{g-1}$의 둘째 차분은 일정하고 어떤 $u,v\in\mathbb{Q}$에 대하여 $1\leq i\leq g-1$에서 $b_i=ui-vi^2$이다. $b_1=b_{g-1}$에서 $u(g-2)=vg(g-2)$이고 $u=vg$이므로 $b_i=vi(g-i)$이고, $i=1$에서 $v=c$이다. 

다음으로 genus $2$의 tail을 움직이자. 일반적인 $(Z,z)\in M_{g-2,1}$을 고정하고, $(Y,y)$의 $y$에 $Z$의 $z$를 붙이는 morphism을 

$$\beta:\overline{\mathcal{M}}_{2,1}\rightarrow\overline{\mathcal{M}}_g$$

라 하자. [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="8rvvv" }과 [§Hodge bundle과 tautological class, ⁋명제 2](/ko/math/moduli_of_curves/hodge_bundle#prop2){: data-lid="oxtk3" }에 의하여 

$$\beta^\ast[D]=a\lambda-b_0\delta_0-b_1\delta_1+b_2\psi\tag{6}$$

이다. $(Y,y)$가 smooth이고 $y$가 Weierstrass point가 아니면, [보조정리 4](#lem4){: data-lid="7tkqz" }와 $(Z,z)$의 선택에 의하여 $Y\cup Z$는 [§Limit linear series, ⁋명제 9](/ko/math/moduli_of_curves/limit_linear_series#prop9){: data-lid="k6ewf" }의 가정을 만족하므로 $D$에 속하지 않는다. 특히 $\beta^\ast D$는 잘 정의된 effective divisor이다. $\overline{\mathcal{M}}_{2,1}$의 boundary divisor는 $\Delta_0$과 $\Delta_1$이고, 이들도 $\beta^\ast D$의 component가 아니다. $\Delta_1$의 일반적인 원소의 image는 $y$를 포함하는 타원곡선 $E$에 다른 타원곡선과 $Z$를 붙인 것이고, $E$ 위의 두 node의 차의 order는 유한하지 않으므로 [§Limit linear series, ⁋명제 15](/ko/math/moduli_of_curves/limit_linear_series#prop15){: data-lid="taei7" }에 의하여 $D$에 속하지 않는다. $\Delta_0$에 속하는 곡선 가운데 nodal curve $N$을 타원곡선 $E$의 점 $p$에 붙이고 $y\in E$인 것을 생각하자. $p-y$의 order가 유한하지 않으면 $C=E\cup_yZ$는 [§Limit linear series, ⁋보조정리 4](/ko/math/moduli_of_curves/limit_linear_series#lem4){: data-lid="hcb4m" }와 $(Z,z)$의 선택에 의하여 [보조정리 3](#lem3){: data-lid="fkthb" }의 가정을 만족하므로, 이 곡선의 image는 $D$에 속하지 않는다. 따라서 $\beta^\ast D$의 support는 irreducible divisor $\overline{\mathcal{W}}_2$에 포함되고, 어떤 정수 $q\geq0$에 대하여 

$$\beta^\ast D=q\overline{\mathcal{W}}_2\tag{7}$$

이다. 

이제 (6)과 (7)의 양변의 degree를 $\overline{\mathcal{M}}_{2,1}$의 세 family에서 비교하자. (4)를 사용한다. 

첫째 family는 고정된 genus $2$의 smooth curve $Y$에서 $y$를 움직인 것이다. $\psi$의 degree는 $2$이고 다른 class의 degree는 $0$이므로 $2b_2=6q$이다. 

둘째 family는 고정된 타원곡선 $E$의 서로 다른 두 점 $p,y$를 택하고, plane cubic의 일반적인 pencil의 곡선을 한 base point에서 $p$에 붙인 것이다. [§Test curve와 Picard group, ⁋명제 5](/ko/math/moduli_of_curves/test_curves#prop5){: data-lid="6kifk" }의 셋째 family와 같은 계산으로 $\lambda$, $\delta_0$, $\delta_1$, $\psi$의 degree는 $1$, $12$, $-1$, $0$이다. (4)의 degree는 $-1+1=0$이므로 $a-12b_0+b_1=0$이다. 

셋째 family는 타원곡선 $E$의 두 점 $p,y$를 고정하고 움직이는 점 $x\in E$를 $p$와 붙인 것이다. $x=p$와 $x=y$에서는 $\mathbb{P}^1$이 생긴다. Base는 $\overline{\mathcal{M}}_{1,\{p,x,y\}}\rightarrow\overline{\mathcal{M}}_{1,\{p,y\}}$의 fiber $E$이므로, [§Test curve와 Picard group, ⁋명제 5](/ko/math/moduli_of_curves/test_curves#prop5){: data-lid="unvvt" }의 첫째 family와 같이 $\psi_p$와 $\psi_y$의 degree는 $1$이고 $\psi_x$의 degree는 $\deg\omega_E(p+y)=2$이다. $x=p$에서 새로 생기는 node는 nodal curve와 $E$를 나누므로 $\delta_1$에 기여하고, $x=y$에서 새로 생기는 node는 $y$를 포함하는 $\mathbb{P}^1$과 $E$가 만나는 두 점 가운데 하나이므로 $\delta_0$에 기여한다. 따라서 $\lambda$, $\delta_0$, $\delta_1$, $\psi$의 degree는 $0$, $-1-2+1=-2$, $1$, $1$이다. (4)의 degree는 $3-1=2$이므로 $2b_0-b_1+b_2=2q$이다. 

이제 $b_1=(g-1)c$와 $b_2=2(g-2)c$를 대입하자. 첫째 식에서 $q=b_2/3$이고, 셋째 식에서 

$$b_0=\frac{1}{2}\left(b_1-\frac{b_2}{3}\right)=\frac{3(g-1)-2(g-2)}{6}c=\frac{g+1}{6}c$$

이며, 둘째 식에서 $a=12b_0-b_1=(g+3)c$이다. 마지막으로 $2(g-2)c=b_2=3q\geq0$이므로 $c\geq0$이고, $c=0$이면 $[D]=0$이다. 그러나 $\overline{M}_g$는 projective이고 ([§곡선의 Hilbert stability, ⁋따름정리 9](/ko/math/moduli_of_curves/stability_of_curves#cor9){: data-lid="y5sh6" }) $D\neq0$은 effective이므로 $[D]\neq0$이다. 
:::

이 결과는 $\overline{\mathcal{M}}_{2,1}$의 divisor class들 사이의 관계식과 비교하여 확인할 수 있다. $\overline{\mathcal{M}}_2$에서 $10\lambda=\delta_0+2\delta_1$이므로 ([§Mumford의 공식, ⁋명제 11](/ko/math/moduli_of_curves/mumford_formula#prop11){: data-lid="2s4pn" }) (6)과 (4)의 $q$배의 차는 이 관계식의 상수배여야 한다. 실제로 $b_2=3q$일 때 그 차는 $(a+q)\lambda-b_0\delta_0-(b_1-q)\delta_1$이고, 위의 값에서 $a+q=10b_0$이고 $b_1-q=2b_0$이다. 

위의 증명에서 $c=3q/(2g-4)$이다. $q$는 $\beta^\ast D$가 $\overline{\mathcal{W}}_2$를 포함하는 multiplicity이고, 이를 구하려면 곡선의 개수를 세어야 한다. $r=1$이고 $g=2k-1$이면 

$$c=\frac{3(2k-4)!}{k!(k-2)!}$$

이라는 것이 Harris와 Mumford의 결과이다. 아래에서는 $c$의 값을 사용하지 않는다. 

::: 따름정리 7
$D$가 [정리 6](#thm6){: data-lid="745eg" }의 divisor이면 $D$의 slope는 

$$s(D)=6+\frac{12}{g+1}$$

이다. 따라서 $g+1$이 composite이면 $s_g\leq6+\frac{12}{g+1}$이다. 또 $D$는 hyperelliptic locus $\mathcal{H}_g$를 포함한다. 
:::
::: 증명
$1\leq i\leq g-1$이면 $i(g-i)\geq g-1\geq(g+1)/6$이므로 $\min_ib_i=b_0$이고 $s(D)=6(g+3)/(g+1)$이다. 둘째 주장은 [정리 1](#thm1){: data-lid="mnsha" }에서 나온다. $(g-1)(g-2)>0$이므로 $12g<(2g+4)(g+1)$이고, 이는 $6+\frac{12}{g+1}<8+\frac{4}{g}$와 같다. 따라서 마지막 주장은 [§모듈라이 공간의 ample divisor, ⁋명제 15](/ko/math/moduli_of_curves/ample_divisors#prop15){: data-lid="nppw6" }에서 나온다. 
:::

$g+1$이 여러 방법으로 두 정수의 곱이 되면 서로 다른 $(r,d)$에 대한 Brill–Noether divisor들이 있지만, [정리 6](#thm6){: data-lid="vfbdk" }에 의하여 이들의 class는 모두 서로의 상수배이다. 가령 $g=11$이면 $12=2\cdot6=3\cdot4$이므로 $g^1_6$을 갖는 곡선들과 $g^2_9$를 갖는 곡선들이 각각 divisor를 이루고, $g^3_{11}$과 $g^5_{14}$는 이들과 dual인 경우이다. 

::: 예시 8
1. $g=3$이면 $(r,d)=(1,2)$이고 [정리 6](#thm6){: data-lid="mfo5x" }의 class는 $c\left(6\lambda-\frac{2}{3}\delta_0-2\delta_1\right)$이다. $c=3/2$이면 이는 $9\lambda-\delta_0-3\delta_1$이고, [§Genus 3 곡선의 moduli, ⁋정리 6](/ko/math/moduli_of_curves/genus_three_curves#thm6){: data-lid="wvbrm" }에서 determinant로 계산한 $[\overline{\mathcal{H}}_3]$과 같다. 

2. $g=5$이면 $\overline{\mathcal{D}}^1_{5,3}$은 trigonal curve들의 closure이고, 그 class는 $8\lambda-\delta_0-4\delta_1-6\delta_2$의 상수배이다. 이를 surface 위의 pencil로 확인하자. $S\subseteq\mathbb{P}^4$를 일반적인 두 quadric의 교집합, $H$를 hyperplane section이라 하면 $S$는 $K_S=-H$, $H^2=4$, $\rchi(\mathcal{O}_S)=1$, $c_2(S)=8$인 surface이고, $\lvert2H\rvert$의 smooth한 원소는 세 quadric의 complete intersection으로서 canonical curve인 genus $5$의 곡선이다. 서로 다른 두 점에서 모두 singular인 원소들은, [§Test curve와 Picard group, ⁋예시 4](/ko/math/moduli_of_curves/test_curves#ex4){: data-lid="5rldf" }의 셋째 경우와 같은 이유로 codimension $2$ 이상의 subset에 포함된다. 따라서 일반적인 pencil의 원소가 두 곡선의 합 $A+A'$이면 $A\cdot A'=1$이다. $A\cdot H\leq A'\cdot H$라 하면 $a=A\cdot H\leq4$이고 $A^2=2a-1$이지만, Hodge index theorem에서 $4(2a-1)\leq a^2$이고 이는 $1\leq a\leq4$에서 성립하지 않는다. 그러므로 모든 원소는 irreducible이고, [§Test curve와 Picard group, ⁋따름정리 3](/ko/math/moduli_of_curves/test_curves#cor3){: data-lid="ej6cf" }에 의하여 이 pencil $B$에서 

    $$\lambda\cdot B=5,\qquad\delta_0\cdot B=8+16+16=40$$

    이다. $\mathbb{P}^4$의 quadric들은 $15$차원 벡터공간을 이루므로 세 quadric의 complete intersection들은 $36$차원의 family를 이루고, canonical embedding은 $\PGL_5$를 제외하고 유일하므로 이들은 $\mathcal{M}_5$의 $36-24=12$차원 subset을 이룬다. 즉 이러한 pencil들은 $\mathcal{M}_5$의 dense subset을 덮는다. 특히 일반적인 $B$는 $\overline{\mathcal{D}}^1_{5,3}$에 포함되지 않고, $8\cdot5-40=0$이므로 $\overline{\mathcal{D}}^1_{5,3}$과 만나지 않는다. [§모듈라이 공간의 ample divisor, ⁋명제 15](/ko/math/moduli_of_curves/ample_divisors#prop15){: data-lid="tacti" }에 의하여 임의의 $D$에 대하여 $s(D)\geq40/5$이고, $\overline{\mathcal{D}}^1_{5,3}$의 slope는 $6+12/6=8$이므로 $s_5=8$이다. 

3. $g=8$이면 $9=3\cdot3$이므로 $(r,d)=(2,7)$이고, $\overline{\mathcal{D}}^2_{8,7}$의 class는 

    $$22\lambda-3\delta_0-14\delta_1-24\delta_2-30\delta_3-32\delta_4$$

    의 상수배이다. 이를 [§모듈라이 공간의 ample divisor, ⁋예시 13](/ko/math/moduli_of_curves/ample_divisors#ex13){: data-lid="ijuwp" }의 hyperelliptic curve의 family $B$ 위에서 계산하면 $\lambda\cdot B=8k$, $\delta_0\cdot B=68k$이므로 degree는 $176k-204k=-28k<0$이다. $B$들이 $\mathcal{H}_8$의 dense subset을 덮으므로 $\mathcal{H}_8$은 $\overline{\mathcal{D}}^2_{8,7}$에 포함되고, 이는 [따름정리 7](#cor7){: data-lid="1w8na" }과 일치한다. 실제로 hyperelliptic curve 위에는 $g^1_2$의 제곱 $g^2_4$에 세 점을 더한 $g^2_7$이 있다. 
:::

$g+1$이 prime이면 $\rho(g,r,d)=-1$인 $r\geq1$, $s\geq2$가 없으므로 이 방법은 divisor를 주지 않는다. 이러한 genus에서는 [§Test curve와 Picard group, ⁋예시 10](/ko/math/moduli_of_curves/test_curves#ex10){: data-lid="tjm2s" }의 genus $4$의 divisor와 같이 $\rho=0$인 linear series의 특별한 성질을 이용해야 한다. 그 예시에서 quadric이 singular라는 것은 두 $g^1_3$이 하나로 합쳐진다는 것이고, 이는 $g^1_3$의 Petri map이 단사가 아니라는 것과 같다. 

---

**참고문헌**

**[HMu]** J. Harris, D. Mumford, *On the Kodaira dimension of the moduli space of curves*, Inventiones Mathematicae 67, 1982.  
**[EH1]** D. Eisenbud, J. Harris, *The Kodaira dimension of the moduli space of curves of genus ≥ 23*, Inventiones Mathematicae 90, 1987.  
**[EH2]** D. Eisenbud, J. Harris, *Irreducibility of some families of linear series with Brill–Noether number −1*, Annales scientifiques de l'École Normale Supérieure 22, 1989.  
**[Ste]** F. Steffen, *A generalized principal ideal theorem with an application to Brill–Noether theory*, Inventiones Mathematicae 132, 1998.  
**[Cuk]** F. Cukierman, *Families of Weierstrass points*, Duke Mathematical Journal 58, 1989.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
