---
title: "Test curve와 Picard group"
description: "곡선의 one-parameter family 위에서 Hodge class와 boundary class의 degree를 계산한다. 이로부터 stable curve의 moduli stack의 divisor class들 사이에 관계가 없음을 증명하고, 그 rational Picard group의 basis를 얻는다."
excerpt: "One-parameter family의 degree와 stable curve의 moduli stack의 Picard group"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/test_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 28

published: false
---

$\overline{\mathcal{M}}_g$ 위의 divisor class를 직접 다루기는 어렵지만, stable curve의 one-parameter family가 주어지면 class의 degree라는 수를 얻는다. 이번 글에서는 $\lambda$와 boundary class들의 degree를 여러 family에서 계산한다. 이 수들은 두 가지를 알려 준다. $g\geq3$이면 이 class들 사이에는 관계가 없고, 이들이 $\overline{\mathcal{M}}_g$의 divisor class 전체를 생성한다는 것을 알고 나면 임의의 divisor의 class를 유한 개의 family 위의 degree만으로 정할 수 있다. 

이번 글에서 $g\geq2$이고, $\varpi:\overline{\mathcal{M}}_g\rightarrow\overline{M}_g$는 coarse moduli space로의 morphism이다. $\lambda$는 [§Hodge bundle과 tautological class, ⁋정의 1](/ko/math/moduli_of_curves/hodge_bundle#def1){: data-lid="jc6op" }의 class이고, $\delta_0,\delta_1,\ldots,\delta_{\lfloor g/2\rfloor}$과 이들의 합 $\delta$는 [§Boundary의 stratification, ⁋정의 8](/ko/math/moduli_of_curves/boundary_strata#def8){: data-lid="jb44v" }의 class이다. 이들은 모두 stack 위의 class이다. 표수에 대한 가정은 필요한 곳에서 따로 적는다. 

## Family의 degree

$\Pic(\overline{\mathcal{M}}_g)$는 stack 위의 line bundle의 isomorphism class들의 group이다. $\mathbb{Q}$를 tensor하면 이는 codimension $1$의 cycle class의 group과 같고, coarse moduli space의 것과도 같다. 

::: 보조정리 1
임의의 표수에서 $\varpi^\ast:\Pic(\overline{M}_g)\otimes\mathbb{Q}\rightarrow\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$와 $c_1:\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}\rightarrow A^1(\overline{\mathcal{M}}_g)_\mathbb{Q}$는 isomorphism이다. 
:::
::: 증명
$\varpi_\ast\mathcal{O}_{\overline{\mathcal{M}}_g}=\mathcal{O}_{\overline{M}_g}$이므로, $\overline{M}_g$ 위의 line bundle $\mathcal{N}$에 대하여 $\varpi_\ast\varpi^\ast\mathcal{N}\cong\mathcal{N}$이다. 따라서 $\varpi^\ast\mathcal{N}$이 trivial이면 $\mathcal{N}$도 trivial이고, $\varpi^\ast$는 단사이다. 전사임을 보이기 위해 $\overline{\mathcal{M}}_g$ 위의 line bundle $\mathcal{L}$을 택하자. $\overline{\mathcal{M}}_g$는 $\overline{M}_g$ 위에서 étale local하게 finite group $G$에 의한 quotient $[V/G]$이고, $G$는 주어진 점 $v\in V$를 고정한다. ([\[스택\] §고유스택, ⁋명제 4](/ko/math/stacks/proper_stacks#prop4){: data-lid="8ceke" }) 여기서 $\overline{M}_g$는 $V/G$이고, 이러한 local chart의 존재는 표수와 무관하다. $s$를 $v$의 근방에서 $\mathcal{L}\vert_V$의 generator라 하면 $\bigotimes_{\alpha\in G}\alpha^\ast s$는 $\mathcal{L}^{\otimes\#G}$의 $G$-invariant generator이다. $\overline{M}_g$는 quasi-compact이므로 어떤 $n\geq1$에 대하여 $\mathcal{L}^{\otimes n}$은 $\overline{M}_g$ 위에서 étale local하게 invariant generator를 갖고, 따라서 $\varpi_\ast(\mathcal{L}^{\otimes n})$은 line bundle이고 그 pullback은 $\mathcal{L}^{\otimes n}$이다. 

$\overline{\mathcal{M}}_g$는 smooth이므로 모든 prime divisor는 Cartier이고 $c_1$은 전사이다. $c_1(\mathcal{L})=0$이라 하자. $\mathcal{L}$을 거듭제곱으로 바꾸면 $\mathcal{L}=\varpi^\ast\mathcal{N}$이므로 $\mathcal{L}$은 $0$이 아닌 rational section $s$를 갖는다. $\overline{\mathcal{M}}_g$는 irreducible이므로 ([§모듈라이 공간의 기약성, ⁋따름정리 17](/ko/math/moduli_of_curves/irreducibility#cor17){: data-lid="zg7ux" }) 가정은 어떤 정수 $n\geq1$과 $\overline{\mathcal{M}}_g$ 위의 rational function $f$에 대하여 $n\operatorname{div}(s)=\operatorname{div}(f)$라는 것이다. 그럼 $s^{\otimes n}/f$는 zero와 pole을 갖지 않는 $\mathcal{L}^{\otimes n}$의 section이고 $\mathcal{L}^{\otimes n}$은 trivial이다. 
:::

$B$를 smooth projective connected curve라 하자. $B$ 위의 genus $g$의 stable curve의 family $\pi:S\rightarrow B$, 즉 morphism $f:B\rightarrow\overline{\mathcal{M}}_g$를 *test curve*라 부른다. $D\in\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$에 대하여 

$$D\cdot B=\deg f^\ast D$$

라 적자. $f$가 상수이면 모든 $D$에 대하여 $D\cdot B=0$이다. 일반적으로 $D\cdot B$는 $f$에 의존하는 수이고, $D=0$이면 모든 test curve에서 $D\cdot B=0$이다. Boundary class의 degree는 $f(B)$가 boundary에 포함되지 않는 경우와 포함되는 경우에 서로 다른 방법으로 계산된다. 앞의 경우는 node의 개수를 세는 것이다. 

::: 명제 2
$B$의 genus를 $h$라 하고, $\pi:S\rightarrow B$를 generic fiber가 smooth인 genus $g$의 stable curve의 family라 하자. 임의의 표수에서 다음이 성립한다. 

1. $S$의 node $q$는 $B$의 local coordinate $s$와 정수 $k_q\geq1$에 대하여 $xy=s^{k_q}$으로 주어지는 étale neighborhood를 갖고, $\delta_i\cdot B$는 type이 $i$인 node $q$에 대한 $k_q$의 합이다. 여기서 $q$가 놓인 fiber를 $C$라 할 때 $C\setminus\{q\}$가 connected이면 $q$의 type은 $0$이고, 그렇지 않으면 $q$가 나누는 두 부분의 genus 가운데 작은 것이다. 
2. $S$가 smooth라 하자. 그럼 모든 $k_q$는 $1$이고 

    $$\lambda\cdot B=\rchi(\mathcal{O}_S)-(g-1)(h-1),\qquad\delta\cdot B=c_2(S)-4(g-1)(h-1)$$

    이다. 
:::
::: 증명
1. $b\in B$를 택하고 $f$를 $\overline{\mathcal{M}}_g$의 étale atlas $V$로 local하게 들어올리자. [§Boundary의 stratification, ⁋보조정리 1](/ko/math/moduli_of_curves/boundary_strata#lem1){: data-lid="zr8se" }에 의하여 $\mathcal{C}_V$의 node들은 $xy=t_j$로 주어지고, $\Delta_i$의 pullback은 type이 $i$인 $j$들에 대한 $t_j$의 곱으로 정의된다. $S$의 $j$번째 node의 방정식은 $xy=f^\ast t_j$이고, generic fiber가 smooth이므로 $f^\ast t_j\neq0$이다. 따라서 $f^\ast t_j$는 unit과 $s^{k_j}$의 곱이고, unit을 $x$에 흡수하면 첫째 주장을 얻는다. $\delta_i\cdot B$의 $b$에서의 기여는 이러한 $k_j$들의 합이다. 

2. $k\geq2$이면 $xy=s^k$은 singular이므로 모든 $k_q$는 $1$이다. [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="ui2qn" }에 의하여 $R^1\pi_\ast\mathcal{O}_S\cong\mathbb{E}^\vee$이고 이는 rank가 $g$이고 degree가 $-\lambda\cdot B$인 vector bundle이다. $\pi_\ast\mathcal{O}_S=\mathcal{O}_B$이므로 $B$ 위의 Riemann–Roch 정리에 의하여 

    $$\rchi(\mathcal{O}_S)=\rchi(\mathcal{O}_B)-\rchi(R^1\pi_\ast\mathcal{O}_S)=(1-h)-\bigl(-\lambda\cdot B+g(1-h)\bigr)$$

    이고 첫째 식을 얻는다. $\mathcal{Z}\subseteq S$를 node들의 집합이라 하자. 이는 $\delta\cdot B$개의 reduced point이고 ideal은 $(x,y)$이다. [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="0owv5" }에 의하여 $\Omega_{S/B}\cong\mathcal{I}_\mathcal{Z}\otimes\omega_\pi$이므로 exact sequence 

    $$0\rightarrow\pi^\ast\omega_B\rightarrow\Omega_S\rightarrow\mathcal{I}_\mathcal{Z}\otimes\omega_\pi\rightarrow0$$

    이 존재한다. $\mathcal{I}_\mathcal{Z}$의 Chern class는 $c_1=0$과 $c_2=[\mathcal{Z}]$이므로 $c_2(S)=\deg(c_1(\pi^\ast\omega_B)c_1(\omega_\pi))+\#\mathcal{Z}=(2h-2)(2g-2)+\delta\cdot B$이다. 
:::

$S$가 smooth이면 $\omega_\pi=\omega_S\otimes\pi^\ast\omega_B^\vee$이므로 $\deg c_1(\omega_\pi)^2=K_S^2-8(g-1)(h-1)$이다. 따라서 Noether formula $12\rchi(\mathcal{O}_S)=K_S^2+c_2(S)$는 ([\[대수다양체\] §Noether Formula, ⁋정리 3](/ko/math/algebraic_varieties/noether_formula#thm3){: data-lid="gscva" }) 이 family 위에서 $\deg c_1(\omega_\pi)^2=12\lambda\cdot B-\delta\cdot B$라는 식이 되고, 이는 [§Mumford의 공식, ⁋따름정리 6](/ko/math/moduli_of_curves/mumford_formula#cor6){: data-lid="w8b7z" }의 $\kappa_1=12\lambda-\delta$와 같다. 

Surface 위의 곡선들의 pencil은 [명제 2](#prop2){: data-lid="sq7zf" }를 적용할 수 있는 family를 준다. $X$를 smooth projective surface, $\mathcal{L}$을 $X$ 위의 very ample line bundle이라 하고, 모든 $x\in X$에 대하여 $H^0(X,\mathcal{L})\rightarrow\mathcal{L}\otimes\mathcal{O}_{X,x}/\mathfrak{m}_x^3$이 전사라 하자. 가령 $X\subseteq\mathbb{P}^N$에 대하여 $\mathcal{O}_X(a)$, $a\geq2$는 이 조건을 만족한다. 

::: 따름정리 3
$X$와 $\mathcal{L}$이 위와 같고 $C\in\lvert\mathcal{L}\rvert$라 하자. $\lvert\mathcal{L}\rvert$의 모든 원소가 connected이고 일반적인 원소의 genus가 $g\geq2$라 하자. 임의의 표수에서, 일반적인 pencil $B\cong\mathbb{P}^1\subseteq\lvert\mathcal{L}\rvert$의 모든 원소는 nodal curve이고, 두 일반적인 원소는 $C^2$개의 점에서 transversal하게 만난다. Pencil의 원소가 모두 irreducible이면, $X$를 이 $C^2$개의 점에서 blowup한 $S$는 $B$ 위의 stable curve의 family이고 

$$\lambda\cdot B=\rchi(\mathcal{O}_X)+g-1,\qquad\delta\cdot B=\delta_0\cdot B=c_2(X)+C^2+4(g-1)$$

이다. 
:::
::: 증명
$x$에서 singular이고 $x$가 node가 아닌 원소들은 $\lvert\mathcal{L}\rvert$에서 codimension $4$의 closed subset을 이룬다. $x$에서의 값과 일차항이 $0$이라는 세 조건과, 이차항이 서로 비례하지 않는 두 일차식의 곱이 아니라는 한 조건이 주어지기 때문이다. $x$가 $2$차원의 $X$를 움직이므로 node가 아닌 singular point를 갖는 원소들은 codimension $2$ 이상의 closed subset에 포함되고, 일반적인 직선은 이를 만나지 않는다. $\mathcal{L}$이 정의하는 morphism $X\rightarrow\lvert\mathcal{L}\rvert^\vee$는 closed embedding이므로, Bertini 정리에 의하여 일반적인 두 원소는 transversal하게 만난다. ([\[대수다양체\] §선형계, ⁋명제 11](/ko/math/algebraic_varieties/linear_systems#prop11){: data-lid="ndvrv" })

Pencil의 모든 원소는 이 $C^2$개의 점에서 smooth이고 서로 다른 접선을 가지므로, $S$는 smooth이고 $S\rightarrow B$의 fiber는 pencil의 원소와 isomorphic하다. Genus가 $2$ 이상인 irreducible nodal curve는 stable이다. $\rchi(\mathcal{O}_S)=\rchi(\mathcal{O}_X)$이고, blowup마다 $K^2$은 $1$만큼 줄어드므로 Noether formula에 의하여 $c_2(S)=c_2(X)+C^2$이다. 이제 [명제 2](#prop2){: data-lid="bbbfr" }를 $h=0$에 적용하면 된다. 
:::

::: 예시 4
다음의 세 pencil에서 표수는 임의이다. 

1. $d\geq4$라 하자. $\mathbb{P}^2$에서 degree $d$의 곡선들의 일반적인 pencil을 생각하자. Degree가 $a$와 $d-a$인 두 곡선의 합집합들은 codimension $a(d-a)\geq2$의 closed subset을 이루므로 일반적인 pencil의 원소는 모두 irreducible이다. $\rchi(\mathcal{O}_{\mathbb{P}^2})=1$, $c_2(\mathbb{P}^2)=3$이고 $2g-2=d(d-3)$이므로 

    $$\lambda\cdot B=g=\frac{(d-1)(d-2)}{2},\qquad\delta_0\cdot B=3+d^2+2d(d-3)=3(d-1)^2$$

    이다. 뒤의 수는 [\[교차이론\] §Dual variety와 class formula](/ko/math/intersection_theory/dual_varieties){: data-lid="qibf7" }에서 plane curve의 discriminant의 degree로 얻은 것이다. $d=4$이면 $(\lambda\cdot B,\delta_0\cdot B)=(3,27)$이고 이는 [§Genus 3 곡선의 moduli, ⁋예시 7](/ko/math/moduli_of_curves/genus_three_curves#ex7){: data-lid="sp5wx" }의 첫째 family이다. 

2. $\mathbb{P}^1\times\mathbb{P}^1$에서 bidegree $(3,3)$인 곡선들은 $\mathbb{P}^{15}$를 이룬다. 두 곡선의 합집합이 되는 것들의 차원은 bidegree가 $(0,1)$과 $(3,2)$일 때 가장 크고, 그 값은 $1+11=12$이다. 따라서 일반적인 pencil의 원소는 모두 irreducible이다. $g=4$, $\rchi(\mathcal{O})=1$, $c_2=4$, $C^2=18$이므로 일반적인 pencil에서 

    $$\lambda\cdot B=4,\qquad\delta_0\cdot B=4+18+12=34$$

    이다. 

3. $X\subseteq\mathbb{P}^3$을 smooth cubic surface, $H$를 hyperplane section이라 하고 $\lvert2H\rvert$의 일반적인 pencil을 생각하자. $K_X=-H$이므로 $2g-2=2H\cdot H=6$이고 $g=4$이다. 서로 다른 두 점 $x,y$에서 모두 singular인 원소들은 codimension $6$의 subset을 이룬다. 다만 직선 $\overline{xy}$가 $x$와 $y$에서 $X$에 접하면 codimension은 $5$이고, 이 때 직선은 $X$와 multiplicity $4$ 이상으로 만나므로 $X$에 포함되는 $27$개의 직선 가운데 하나이다. 따라서 singular point를 둘 이상 갖는 원소들은 codimension $2$ 이상의 subset에 포함되고, 일반적인 pencil의 singular member는 node를 하나만 갖는다. 그러한 원소가 두 곡선의 합 $A+A'$이라 하면 $A\cdot A'=1$이다. $A\cdot H\leq A'\cdot H$라 하고 $a=A\cdot H$라 하면 $a\leq3$이고 $A^2=A\cdot(2H-A')=2a-1$이다. Hodge index theorem에 의하여 $3(2a-1)=H^2A^2\leq(A\cdot H)^2=a^2$이어야 하지만 ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 10](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop10){: data-lid="7nznw" }) 이는 $a=1,2,3$에서 성립하지 않는다. 즉 모든 원소는 irreducible이다. $\rchi(\mathcal{O}_X)=1$, $c_2(X)=12-K_X^2=9$이고 $C^2=12$이므로 

    $$\lambda\cdot B=4,\qquad\delta_0\cdot B=9+12+12=33$$

    이다. 
:::

$2$와 $3$의 family는 모두 genus $4$의 canonical curve들의 family이고 $\lambda$의 degree도 같지만 $\delta_0$의 degree는 다르다. 이 차이는 마지막 절에서 사용한다. 

## Boundary에 포함되는 family

$f(B)$가 $\Delta_i$에 포함되면 $\delta_i\cdot B$는 node의 개수가 아니라 normal bundle의 degree이고, 음수일 수 있다. 이러한 family들은 곡선의 일부를 고정하고 나머지를 움직여 얻는다. 

{% diagram Math/Moduli_of_Curves/Test_Curves-1.svg width="39.17em" alt="boundary에 놓인 세 family: 움직이는 점을 고정된 점과 붙인 것, 붙이는 점을 움직인 것, genus 1의 tail을 움직인 것" %}

::: 명제 5
$g\geq2$라 하자. 임의의 표수에서 다음의 세 test curve의 degree는 다음과 같다. 적지 않은 boundary class의 degree는 $0$이다. 

1. $(C,p)$를 genus $g-1$의 smooth curve와 그 위의 점이라 하고, 움직이는 점 $q\in C$를 $p$와 붙인 family를 $B_0$이라 하자. 그 base는 $C$이고 
    
    $$\lambda\cdot B_0=0,\qquad\delta_0\cdot B_0=2-2g,\qquad\delta_1\cdot B_0=1$$
    
    이다. 
2. $1\leq i\leq g-2$라 하고 $(C_1,p)$와 $C_2$를 genus가 각각 $i$와 $g-i$인 smooth curve라 하자. $p$를 움직이는 점 $q\in C_2$와 붙인 family를 $B_i$라 하자. 그 base는 $C_2$이고, $j=\min(i,g-i)$라 하면 
    
    $$\lambda\cdot B_i=0,\qquad\delta_j\cdot B_i=2-2(g-i)$$
    
    이다. 
3. $(C,p)$를 genus $g-1$의 smooth curve와 그 위의 점이라 하고, plane cubic들의 일반적인 pencil의 곡선을 한 base point에서 $p$와 붙인 family를 $B_\mathrm{ell}$이라 하자. 그 base는 $\mathbb{P}^1$이고 
    
    $$\lambda\cdot B_\mathrm{ell}=1,\qquad\delta_0\cdot B_\mathrm{ell}=12,\qquad\delta_1\cdot B_\mathrm{ell}=-1$$
    
    이다. 
:::
::: 증명
세 family는 모두 edge가 하나인 graph의 clutching morphism $\xi$와 pointed curve의 family의 합성이다. [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="81r98" }에 의하여 

$$\xi^\ast\delta=-\psi_\bullet-\psi_\star+[\partial\overline{\mathcal{M}}_\Gamma]\tag{1}$$

이고, $\xi^\ast\lambda$는 factor들의 $\lambda$의 합이다. ([§Hodge bundle과 tautological class, ⁋명제 2](/ko/math/moduli_of_curves/hodge_bundle#prop2){: data-lid="rx2w1" }) 우변의 $-\psi_\bullet-\psi_\star$는 $\xi$의 edge가 정의하는 boundary class의 것이고, $\partial\overline{\mathcal{M}}_\Gamma$의 각 component는 새로 생기는 node의 type에 해당하는 boundary class의 것이다. 

1. $\overline{\mathcal{M}}_{g-1,\{\bullet,\star\}}\rightarrow\overline{\mathcal{M}}_{g-1,\{\bullet\}}$은 universal curve이므로 그 $(C,p)$ 위의 fiber는 $C$이고, 이것이 두 점 $p$와 $q$를 갖는 곡선들의 family이다. $\lambda$는 $\overline{\mathcal{M}}_{g-1,\{\bullet\}}$에서의 pullback이므로 그 degree는 $0$이다. $D$를 두 marked point가 genus $0$의 component에 놓이는 divisor라 하면 이는 universal curve의 section의 image이고, $C$와 $p$에서 transversal하게 만난다. 따라서 $D$의 degree는 $1$이다. [§Hodge bundle과 tautological class, ⁋명제 6](/ko/math/moduli_of_curves/hodge_bundle#prop6){: data-lid="ee0yk" }에 의하여 $\psi_\bullet$은 pullback과 $D$의 합이므로 그 degree는 $1$이다. 한편 $L_\star$의 $C$로의 restriction은 $\omega_C(p)$이므로 ([§Universal curve와 stabilization, ⁋명제 7](/ko/math/moduli_of_curves/universal_curves#prop7){: data-lid="k2yl9" }) $\psi_\star$의 degree는 $2(g-1)-2+1=2g-3$이다. $q=p$에서 새로 생기는 node는 $C$와, $\mathbb{P}^1$의 두 점을 붙인 genus $1$의 곡선을 나누므로 type이 $1$이다. (1)에 대입하면 $\delta_0\cdot B_0=-1-(2g-3)$과 $\delta_1\cdot B_0=1$을 얻는다. 

2. $C_2$는 $\overline{\mathcal{M}}_{g-i,\{\star\}}\rightarrow\overline{\mathcal{M}}_{g-i}$의 fiber이므로 $\lambda$의 degree는 $0$이고 $\psi_\star$의 degree는 $\deg\omega_{C_2}=2(g-i)-2$이다. $\psi_\bullet$은 constant family의 것이므로 degree가 $0$이고, 새로 생기는 node는 없다. 

3. Reducible cubic들과, singular point가 node가 아닌 irreducible cubic들은 임의의 표수에서 $\mathbb{P}^9$의 codimension $2$의 subset에 포함되므로, [§타원곡선의 moduli stack, ⁋예시 5](/ko/math/moduli_of_curves/elliptic_curves#ex5){: data-lid="nfpe3" }에서와 같이 일반적인 pencil을 아홉 base point에서 blowup한 surface는 $\overline{\mathcal{M}}_{1,1}$로의 morphism을 정의한다. Section $E$는 exceptional curve이므로 $\psi_\star$의 degree는 $-E^2=1$이다. $\overline{\mathcal{M}}_{1,1}$에서 $\lambda=\psi_\star$이고 $\delta=12\lambda$이므로 ([§Mumford의 공식, ⁋예시 10](/ko/math/moduli_of_curves/mumford_formula#ex10){: data-lid="xywwa" }) $\lambda$와 $\delta$의 degree는 $1$과 $12$이다. $\overline{\mathcal{M}}_{1,1}$의 boundary의 점에서 새로 생기는 node의 type은 $0$이므로 (1)로부터 원하는 값을 얻는다. 
:::

둘째 family에서 $i=g-i$이면 $\Delta_i$의 clutching morphism의 degree는 $2$이지만, 위의 계산은 그 source에서 이루어지므로 값은 달라지지 않는다. $i=g-1$이면 $C_2$는 타원곡선이고, $q$를 움직여도 $(C_2,q)$의 isomorphism class가 변하지 않는다. 실제로 $(x,q)\mapsto(x-q,q)$는 $C_2\times C_2$와 diagonal을 constant family와 constant section으로 옮기므로, 이 family는 constant이고 모든 class의 degree는 $0$이다. 

[명제 5](#prop5){: data-lid="7q1g4" }의 값은 모두 stack의 class에 대한 것이다. $\operatorname{char}\mathbb{K}=0$일 때 coarse moduli space의 divisor $\overline{\Delta}_1$에 대해서는 $\varpi^\ast[\overline{\Delta}_1]=2\delta_1$이므로 ([§Boundary의 stratification, ⁋명제 12](/ko/math/moduli_of_curves/boundary_strata#prop12){: data-lid="lmjuw" }) $B_0$과 $B_\mathrm{ell}$ 위에서의 degree가 $2$와 $-2$이다. $\Delta_1$은 이러한 $B_\mathrm{ell}$들로 덮여 있고, $\delta_1\cdot B_\mathrm{ell}<0$은 이들을 $\Delta_1$ 바깥으로 움직일 수 없음을 뜻한다. 실제로 $\Delta_1$에 포함되지 않는 test curve $B$에 대해서는 [명제 2](#prop2){: data-lid="9il1e" }에서와 같이 $\delta_1\cdot B\geq0$이다. 

앞에서 얻은 관계식들을 이 값으로 확인할 수 있다. $g=2$에서 $10\lambda=\delta_0+2\delta_1$은 $B_0$과 $B_\mathrm{ell}$ 위에서 $0=-2+2$와 $10=12-2$이다. 

## 독립성

::: 정리 6
$\mathbb{K}$의 표수가 임의라 하자. 

1. $g\geq3$이면 $\lambda,\delta_0,\delta_1,\ldots,\delta_{\lfloor g/2\rfloor}$은 $\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$에서 linearly independent이다. 
2. $g=2$이면 $\lambda,\delta_0,\delta_1$ 사이의 $\mathbb{Q}$ 위의 linear relation은 $10\lambda=\delta_0+2\delta_1$의 상수배뿐이다. 
:::
::: 증명
$D=a\lambda+\sum_jb_j\delta_j$라 하면 [명제 5](#prop5){: data-lid="p821x" }에 의하여 

$$\begin{aligned}D\cdot B_i&=\bigl(2-2(g-i)\bigr)b_i\qquad(1\leq i\leq\lfloor g/2\rfloor,\quad i\leq g-2),\\D\cdot B_0&=(2-2g)b_0+b_1,\\D\cdot B_\mathrm{ell}&=a+12b_0-b_1\end{aligned}\tag{2}$$

이다. $g\geq3$이면 $\lfloor g/2\rfloor\leq g-2$이므로 첫째 식은 모든 $1\leq i\leq\lfloor g/2\rfloor$에 대하여 성립하고, $2-2(g-i)\neq0$이다. 따라서 $D=0$이면 차례로 $b_i=0$ ($i\geq1$), $b_0=0$, $a=0$이다. $g=2$이고 $D=0$이면 뒤의 두 식으로부터 $b_1=2b_0$이고 $a=-10b_0$이며, $10\lambda=\delta_0+2\delta_1$은 성립하는 관계식이다. ([§Mumford의 공식, ⁋명제 11](/ko/math/moduli_of_curves/mumford_formula#prop11){: data-lid="6efe0" }) 
:::

이 증명은 test curve 위의 degree만을 사용한다. $\mathbb{K}=\mathbb{C}$이면 $D\cdot B$는 $D$의 $H^2(\overline{M}_g;\mathbb{Q})$에서의 image로 정해지므로, $g\geq3$일 때 $\lambda,\delta_0,\ldots,\delta_{\lfloor g/2\rfloor}$은 $H^2(\overline{M}_g;\mathbb{Q})$에서도 linearly independent이다. 

::: 따름정리 7
임의의 표수에서 $g\geq3$이면 exact sequence 

$$0\rightarrow\bigoplus_{i=0}^{\lfloor g/2\rfloor}\mathbb{Q}\delta_i\rightarrow\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}\rightarrow\Pic(\mathcal{M}_g)\otimes\mathbb{Q}\rightarrow0$$

이 존재하고, $\Pic(\mathcal{M}_g)\otimes\mathbb{Q}$에서 $\lambda\neq0$이다. 
:::
::: 증명
$\overline{\mathcal{M}}_g$는 smooth이므로 $\mathcal{M}_g$ 위의 line bundle은 $\overline{\mathcal{M}}_g$로 확장되고, $\mathcal{M}_g$에서 trivial인 line bundle은 boundary의 component들의 정수 계수의 합이 정의하는 line bundle이다. [§모듈라이 공간의 기약성, ⁋따름정리 17](/ko/math/moduli_of_curves/irreducibility#cor17){: data-lid="gbx5t" }에 의하여 이 component들은 $\Delta_0,\ldots,\Delta_{\lfloor g/2\rfloor}$이다. 나머지는 [정리 6](#thm6){: data-lid="qbdyz" }에서 나온다. 
:::

$g=2$에서는 $10\lambda=\delta_0+2\delta_1$이 $\mathcal{M}_2$에서 $\lambda$가 torsion임을 말해 준다. 따라서 [따름정리 7](#cor7){: data-lid="thb0m" }의 마지막 주장은 $g\geq3$에서만 성립한다. 

## Picard group

$\Pic(\mathcal{M}_g)\otimes\mathbb{Q}$가 $\lambda$로 생성된다는 것은 divisor를 직접 다루어서는 보이기 어렵고, mapping class group의 cohomology로부터 얻는다. $g\geq3$이면 [§모듈라이 공간의 stable cohomology, ⁋정리 7](/ko/math/moduli_of_curves/stable_cohomology#thm7){: data-lid="330n9" }에 의하여 $H^1(\operatorname{Mod}_g;\mathbb{Q})=0$이고, 증명 없이 받아들인 [§모듈라이 공간의 stable cohomology, ⁋정리 10](/ko/math/moduli_of_curves/stable_cohomology#thm10){: data-lid="oeoxs" }에 의하여 $H^2(\operatorname{Mod}_g;\mathbb{Q})$는 $1$차원이다. [§Mapping class group, ⁋정리 16](/ko/math/moduli_of_curves/mapping_class_groups#thm16){: data-lid="z397j" }에 의하여 이들은 $H^1(M_g;\mathbb{Q})$와 $H^2(M_g;\mathbb{Q})$이다. 

이 절의 나머지에서 $\mathbb{K}=\mathbb{C}$라 하자. $\overline{M}_g$와 $M_g$는 local하게 smooth variety의 finite group에 의한 quotient이므로 rational homology manifold이고, 이들의 rational cohomology에는 Poincaré duality가 성립한다. $n=3g-3$이라 하면 Borel–Moore homology의 long exact sequence로부터 exact sequence 

$$\bigoplus_{i=0}^{\lfloor g/2\rfloor}\mathbb{Q}\rightarrow H^2(\overline{M}_g;\mathbb{Q})\rightarrow H^2(M_g;\mathbb{Q})\tag{3}$$

을 얻는다. 첫째 항은 boundary의 $n-1$차원 component들의 class가 생성하는 $H_{2n-2}(\overline{M}_g\setminus M_g;\mathbb{Q})$이고, 이들의 $H^2(\overline{M}_g;\mathbb{Q})$에서의 image는 $\delta_i$의 $0$이 아닌 상수배이다. 

::: 정리 8
$\mathbb{K}=\mathbb{C}$이고 $g\geq3$이라 하자. 그럼 

$$\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}\cong H^2(\overline{M}_g;\mathbb{Q})$$

이고, $\lambda,\delta_0,\delta_1,\ldots,\delta_{\lfloor g/2\rfloor}$은 그 basis이다. $\Pic(\mathcal{M}_g)\otimes\mathbb{Q}$는 $\lambda$로 생성되는 $1$차원 벡터공간이다. 
:::
::: 증명
$H^2(M_g;\mathbb{Q})$는 $1$차원이므로 (3)에 의하여 $H^2(\overline{M}_g;\mathbb{Q})$의 차원은 $\lfloor g/2\rfloor+2$ 이하이다. $\lambda,\delta_0,\ldots,\delta_{\lfloor g/2\rfloor}$은 이 안에서 linearly independent이므로 basis이다. 이제 [보조정리 1](#lem1){: data-lid="sfatx" }에 의하여 $c_1:\Pic(\overline{M}_g)\otimes\mathbb{Q}\rightarrow H^2(\overline{M}_g;\mathbb{Q})$가 단사임을 보이면 된다. 

$\overline{M}_g$는 normal projective variety이다. ([§곡선의 Hilbert stability, ⁋따름정리 9](/ko/math/moduli_of_curves/stability_of_curves#cor9){: data-lid="hyn31" }) $U\subseteq M_g$를 smooth point들의 open subset이라 하고, $U$ 위에서 isomorphism인 resolution of singularities $\rho:Y\rightarrow\overline{M}_g$를 택하자. $M_g\setminus U$의 차원은 $n-2$ 이하이므로 $H_{2n-2}^{BM}(M_g\setminus U;\mathbb{Q})=0$이고, $H^1(M_g;\mathbb{Q})\rightarrow H^1(U;\mathbb{Q})$는 전사이다. 한편 $Y\setminus U$의 차원은 $n-1$ 이하이므로 $H^1(Y;\mathbb{Q})\rightarrow H^1(U;\mathbb{Q})$는 단사이다. $H^1(M_g;\mathbb{Q})=0$이므로 $H^1(Y;\mathbb{Q})=0$이고, Hodge decomposition에 의하여 $H^1(Y,\mathcal{O}_Y)=0$이다. ([\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="4wytk" }) 따라서 exponential sequence에 의하여 $c_1:\Pic(Y)\rightarrow H^2(Y;\mathbb{Z})$는 단사이다. 

$\overline{M}_g$ 위의 line bundle $\mathcal{N}$의 $c_1$이 $H^2(\overline{M}_g;\mathbb{Q})$에서 $0$이라 하자. $\mathcal{N}$을 거듭제곱으로 바꾸면 $c_1(\rho^\ast\mathcal{N})=0\in H^2(Y;\mathbb{Z})$이므로 $\rho^\ast\mathcal{N}$은 trivial이다. $\overline{M}_g$가 normal이므로 $\rho_\ast\mathcal{O}_Y=\mathcal{O}_{\overline{M}_g}$이고 $\mathcal{N}\cong\rho_\ast\rho^\ast\mathcal{N}\cong\mathcal{O}_{\overline{M}_g}$이다. 마지막 주장은 [따름정리 7](#cor7){: data-lid="7hzqh" }에서 나온다. 
:::

이보다 강한 정수 계수의 결과와 양의 표수의 결과도 알려져 있다. 우리는 이들을 증명하지 않고, 뒤에서 이들을 사용할 때에는 그 가정을 밝힌다. 

::: 정리 9
$g\geq3$이라 하자. 

1. (Arbarello–Cornalba) $\mathbb{K}=\mathbb{C}$이면 $\Pic(\overline{\mathcal{M}}_g)$는 $\lambda,\delta_0,\delta_1,\ldots,\delta_{\lfloor g/2\rfloor}$을 basis로 갖는 free abelian group이고, $\Pic(\mathcal{M}_g)$는 $\lambda$로 생성되는 free abelian group이다. 
2. (Moriwaki) $\mathbb{K}$가 임의의 표수의 algebraically closed field이면 $\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$는 $\lambda,\delta_0,\delta_1,\ldots,\delta_{\lfloor g/2\rfloor}$을 basis로 갖는다. 
:::

$g=2$이면 $\operatorname{char}\mathbb{K}\neq2$일 때 $\Pic(\overline{\mathcal{M}}_2)$는 $\lambda$와 $\delta_1$을 basis로 갖는 free abelian group이다. ([§Genus 2 곡선의 moduli, ⁋정리 6](/ko/math/moduli_of_curves/genus_two_curves#thm6){: data-lid="9tvk6" }) 

## Divisor의 class를 정하는 방법

$\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$의 basis를 알면 divisor $D$의 class $a\lambda+\sum_jb_j\delta_j$는 (2)에 의하여 $D\cdot B_0$, $D\cdot B_i$, $D\cdot B_\mathrm{ell}$로 정해진다. 그러나 이 family들은 boundary에 포함되므로, $D$가 $\mathcal{M}_g$의 조건으로 정의되었을 때 $D\cdot B_0$ 등을 계산하려면 $D$의 closure가 boundary와 어떻게 만나는지를 알아야 한다. [예시 4](#ex4){: data-lid="0ntvm" }의 family들은 boundary에 포함되지 않으므로 이 어려움이 적고, 대신 $\delta_1,\delta_2,\ldots$의 계수에 대한 정보를 주지 않는다. 

::: 예시 10
$\mathbb{K}=\mathbb{C}$이고 $g=4$라 하자. Hyperelliptic이 아닌 genus $4$의 smooth curve의 canonical embedding $C\subseteq\mathbb{P}^3$은 유일한 quadric $Q$에 포함되고, 어떤 cubic과 $Q$의 complete intersection이다. ([§특수한 linear series를 갖는 곡선, ⁋예시 8](/ko/math/moduli_of_curves/hyperelliptic_and_trigonal_loci#ex8){: data-lid="jngon" }) $Q$가 singular인 곡선들의 locus의 $\overline{\mathcal{M}}_4$에서의 closure를 $D$라 하자. $\mathbb{P}^3$의 singular quadric들은 $8$차원의 irreducible variety를 이루고, 고정된 $Q$ 위에서 cubic이 정의하는 곡선들은 $20-4-1=15$차원의 projective space를 이룬다. $\PGL_4$의 차원은 $15$이고 stabilizer는 유한하므로 $D$는 $8$차원의 irreducible divisor이고, [정리 8](#thm8){: data-lid="3zm0f" }에 의하여 

$$[D]=a\lambda-b_0\delta_0-b_1\delta_1-b_2\delta_2$$

로 적을 수 있다. [예시 4](#ex4){: data-lid="e3eyc" }의 두 family로 $a$와 $b_0$을 구하자. 

$\mathcal{U}\subseteq\overline{\mathcal{M}}_4$를 $\omega_C$가 very ample이고 $\Sym^2H^0(C,\omega_C)\rightarrow H^0(C,\omega_C^{\otimes2})$가 전사인 irreducible curve $C$들의 open substack이라 하자. $\mathcal{U}$ 위에서 

$$\mathcal{N}=\ker\bigl(\Sym^2\mathbb{E}\rightarrow\pi_\ast\omega_\pi^{\otimes2}\bigr)$$

는 rank가 $10-9=1$이고, 그 $C$에서의 fiber는 $Q$의 방정식으로 생성된다. $4\times4$ symmetric matrix의 determinant는 morphism $\mathcal{N}^{\otimes4}\rightarrow(\det\mathbb{E})^{\otimes2}$를 정의하고, $\mathcal{U}\cap\mathcal{M}_4$에서 그 zero locus는 $D$이다. 

$\mathbb{P}^1\times\mathbb{P}^1\subseteq\mathbb{P}^3$ 위의 pencil에서는 모든 원소가 이 smooth quadric에 놓인 irreducible nodal curve이고, adjunction formula에 의하여 $\omega_C=\mathcal{O}_C(1)$이다. $C$는 degree $6$의 irreducible curve이므로 서로 다른 두 quadric에 포함되지 않는다. 따라서 이 pencil은 $\mathcal{U}$에 포함되고, 그 위에서 위의 morphism은 소멸하지 않는다. 특히 이 morphism은 $\Delta_0\cap\mathcal{U}$ 위에서 항등적으로 $0$이 아니므로 $\mathcal{U}$에서의 zero locus는 $D\cap\mathcal{U}$이다. 이 pencil은 $D$와 만나지 않으므로 $4a-34b_0=0$이다. 

Cubic surface $X$ 위의 pencil은 $X\cap Q_{[s:t]}$, $Q_{[s:t]}=\{sF_0+tF_1=0\}$으로 주어진다. 여기서도 $\omega_C=\mathcal{O}_C(1)$이고 $Q_{[s:t]}$는 $C$를 포함하는 유일한 quadric이므로 pencil은 $\mathcal{U}$에 포함된다. $\det(sF_0+tF_1)$은 $s,t$의 $4$차 homogeneous polynomial이고 일반적인 pencil에서 서로 다른 네 해를 가지므로, $\mathcal{N}^{\otimes4}\rightarrow(\det\mathbb{E})^{\otimes2}$는 네 점에서 order $1$로 소멸한다. $D$는 irreducible이므로 이 morphism은 $D\cap\mathcal{U}$를 따라 order $1$로 소멸하고, $D$와 pencil은 네 점에서 transversal하게 만난다. 따라서 $4a-33b_0=4$이고, 두 식으로부터 

$$a=34,\qquad b_0=4$$

를 얻는다. 
:::

이 예시의 $a$와 $b_0$은 $\mathcal{N}$의 class로도 계산된다. [§Genus 3 곡선의 moduli, ⁋보조정리 5](/ko/math/moduli_of_curves/genus_three_curves#lem5){: data-lid="810xe" }에 의하여 $\mathcal{U}$에서 

$$c_1(\mathcal{N})=c_1(\Sym^2\mathbb{E})-c_1(\pi_\ast\omega_\pi^{\otimes2})=5\lambda-(13\lambda-\delta)=\delta-8\lambda$$

이고, $[D]=2\lambda-4c_1(\mathcal{N})=34\lambda-4\delta$이다. $\overline{\mathcal{M}}_4\setminus(\mathcal{U}\cup\Delta_1\cup\Delta_2)$의 codimension은 $2$ 이상이므로 이는 $\overline{\mathcal{M}}_4\setminus(\Delta_1\cup\Delta_2)$에서 성립하고, 위의 값과 일치한다. 두 방법은 모두 $b_1$과 $b_2$를 정하지 않지만, test curve로 그 하한을 얻을 수 있다. $D$에 포함되지 않는 $B$에 대하여 $D\cdot B\geq0$이기 때문이다. $D$가 $\Delta_1$을 포함하지 않으므로 일반적인 $(C,p)$에 대한 $B_\mathrm{ell}$들은 $D$에 포함되지 않고, (2)에 의하여 

$$0\leq D\cdot B_\mathrm{ell}=34-12\cdot4+b_1$$

이므로 $b_1\geq14$이다. 

---

**참고문헌**

**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.  
**[AC]** E. Arbarello, M. Cornalba, *The Picard groups of the moduli spaces of curves*, Topology 26, 1987.  
**[Mor]** A. Moriwaki, *The Q-Picard group of the moduli space of curves in positive characteristic*, International Journal of Mathematics 12, 2001.
