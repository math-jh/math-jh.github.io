---
title: "Hypersurface 위의 직선"
description: "Projective hypersurface에 포함되는 직선들의 Fano scheme을 Grassmannian 위의 vector bundle의 zero scheme으로 정의하고, tangent space와 기대되는 차원을 계산한다. 이를 사용하여 smooth cubic surface가 정확히 27개, 일반적인 quintic threefold가 정확히 2875개의 직선을 포함한다는 것을 증명한다."
excerpt: "Fano scheme, cubic surface의 27개 직선, quintic threefold의 2875개 직선"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/lines_on_hypersurfaces
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 26

published: false
---

이번 글에서는 $\mathbb{P}^n$의 hypersurface $X$에 포함되는 직선들을 센다. 직선이 $X$에 포함된다는 조건은 Grassmannian 위의 vector bundle의 section이 $0$이 된다는 조건이므로, 그 class는 top Chern class로 계산된다. 그러나 이 계산이 실제 직선의 개수가 되려면 두 가지를 더 확인해야 한다. 하나는 직선들의 공간이 기대되는 차원을 갖는다는 것이고, 다른 하나는 이 공간이 reduced라는 것이다. 우리는 직선들의 공간에 scheme 구조를 주고 그 tangent space를 계산하여 이 둘을 확인한다. 

$n\geq2$라 하고 $V=\mathbb{K}^{n+1}$, $\mathbb{P}^n=\mathbb{P}(V)$라 하자. $\mathbb{P}^n$의 직선들은 $2(n-1)$차원인 Grassmannian $G=\Gr(2,n+1)$의 점들과 대응되고, $L=\mathbb{P}(W)$에 대응되는 점을 $[L]$로 적는다. $G$의 universal subbundle은 $\mathcal{S}$, universal quotient bundle은 $\mathcal{Q}$이다. 

## Fano scheme

$X\subseteq\mathbb{P}^n$을 degree $a\geq1$인 homogeneous polynomial $f\in\Sym^aV^\vee$가 정의하는 hypersurface라 하자. $f$를 각각의 $2$차원 부분공간 $W\subseteq V$에 제한하면 $\Sym^aW^\vee$의 원소를 얻고, 이는 $G$ 위의 rank $a+1$ vector bundle $\Sym^a\mathcal{S}^\vee$의 section $s_f$를 정의한다. 

::: 정의 1
Zero scheme $F(X)=Z(s_f)\subseteq G$를 $X$에 포함되는 직선들의 *Fano scheme*이라 부른다. 
:::

$F(X)$의 closed point들은 $f\vert_W=0$, 즉 $\mathbb{P}(W)\subseteq X$인 직선들이다. $F(X)$의 scheme 구조 또한 $X$에만 의존하고, 다음의 성질로 결정된다. 임의의 scheme $T$에 대하여 morphism $T\rightarrow G$는 $V\otimes\mathcal{O}_T$의 rank $2$ subbundle $\mathcal{W}$와 같고, 이에 대응되는 직선들의 family는 $\pi:\mathbb{P}(\mathcal{W})\rightarrow T$이다. $f$는 $\mathbb{P}(\mathcal{W})\subseteq T\times\mathbb{P}^n$ 위의 $\mathcal{O}(a)$의 section을 정의하고 $\pi_\ast\mathcal{O}(a)=\Sym^a\mathcal{W}^\vee$이므로, 이 section이 $0$인 것은 $s_f$의 pullback이 $0$인 것과 같다. 즉 $T\rightarrow G$가 $F(X)$를 지나는 것은 $\mathbb{P}(\mathcal{W})\subseteq T\times X$인 것과 동치이다. 

$F(X)$는 $2(n-1)$차원 variety $G$에서 국소적으로 $a+1$개의 식으로 정의되므로, 그 모든 irreducible component의 차원은 

$$2(n-1)-(a+1)=2n-3-a$$

이상이다. 이를 $F(X)$의 기대되는 차원이라 부르자. 실제 차원을 알기 위해 $F(X)$를 한 점의 근방에서 살펴보자. $L\subseteq X$라 하고 $L=\{\x_2=\cdots=\x_n=0\}$이도록 coordinate을 택하면, $f$는 $\x_2,\ldots,\x_n$이 생성하는 ideal에 속하므로 degree $a-1$인 homogeneous polynomial $q_2,\ldots,q_n\in\mathbb{K}[\x_0,\x_1]$이 존재하여 

$$f\equiv\sum_{i=2}^n\x_iq_i(\x_0,\x_1)\pmod{(\x_2,\ldots,\x_n)^2}\tag{1}$$

이다. $L$ 위에서 $q_i$는 $f$의 $\x_i$에 대한 편미분이고 $\x_0$과 $\x_1$에 대한 편미분은 $0$이다. $q_i$들은 $\mathcal{O}_L(1)^{\oplus(n-1)}\rightarrow\mathcal{O}_L(a)$를 정의하고, 이것이 global section들에 유도하는 선형사상을 

$$\delta_L:\bigoplus_{i=2}^nH^0(L,\mathcal{O}_L(1))\rightarrow H^0(L,\mathcal{O}_L(a));\qquad(\alpha_2,\ldots,\alpha_n)\mapsto\sum_{i=2}^n\alpha_iq_i$$

라 하자. 양변의 차원은 각각 $2(n-1)$과 $a+1$이다. 

::: 명제 2
$L\subseteq X$에 대하여 다음이 성립한다. 

1. $F(X)$의 $[L]$에서의 Zariski tangent space는 $\ker\delta_L$이다. 
2. $\delta_L$이 전사이면 $F(X)$는 $[L]$에서 smooth이고 그 차원은 $2n-3-a$이다. 특히 $\delta_L$이 isomorphism이면 $[L]$은 $F(X)$의 reduced인 isolated point이다. 
3. $X$가 $L$의 모든 점에서 smooth이면 $\ker\delta_L=H^0(L,N_{L/X})$이고 $\coker\delta_L=H^1(L,N_{L/X})$이다. 
:::
::: 증명
$[L]$의 근방에서 $G$는 $u_i,v_i$ ($2\leq i\leq n$)를 coordinate으로 갖는 $\mathbb{A}^{2(n-1)}$이고, $(u_i,v_i)$는 $\x_0e_0+\x_1e_1+\sum_i(u_i\x_0+v_i\x_1)e_i$들로 이루어진 직선에 대응된다. ([\[대수다양체\] §그라스만 다양체, ⁋명제 4](/ko/math/algebraic_varieties/grassmannians#prop4){: data-lid="8m377" }) 이 점에서 $s_f$의 값은 $f(\x_0,\x_1,u_2\x_0+v_2\x_1,\ldots,u_n\x_0+v_n\x_1)$이고, 식 (1)에 의하여 이는 

$$\sum_{i=2}^n(u_i\x_0+v_i\x_1)q_i(\x_0,\x_1)\pmod{(u_2,\ldots,u_n,v_2,\ldots,v_n)^2}$$

이다. 

1. $F(X)$는 위의 polynomial에서 $\x_0^{a-l}\x_1^l$의 계수인 $a+1$개의 식으로 정의되고, 그 미분은 $\alpha_i=u_i\x_0+v_i\x_1$로 두었을 때의 $\delta_L$이다. 
2. $\delta_L$이 전사이면 이 $a+1$개의 식의 Jacobian matrix의 rank가 $a+1$이므로 주장은 Jacobian criterion이다. ([\[스킴\] §매끄러운 사상과 에탈 사상, ⁋정리 4](/ko/math/scheme_theory/smooth_and_etale_morphisms#thm4){: data-lid="5kynx" }) 
3. $X$가 $L$을 따라 smooth이므로 $q_i$들은 $L$ 위에서 공통의 zero를 갖지 않고, $N_{L/\mathbb{P}^n}=\mathcal{O}_L(1)^{\oplus(n-1)}$에서 $N_{X/\mathbb{P}^n}\vert_L=\mathcal{O}_L(a)$로의 전사인 homomorphism은 $q_i$들로 주어진다. 그 kernel은 $N_{L/X}$이므로 exact sequence 

    $$0\rightarrow N_{L/X}\rightarrow\mathcal{O}_L(1)^{\oplus(n-1)}\overset{(q_i)}{\rightarrow}\mathcal{O}_L(a)\rightarrow0\tag{2}$$

    을 얻는다. $H^1(L,\mathcal{O}_L(1))=0$이므로 이로부터 얻어지는 long exact sequence가 주장을 준다. 
:::

$X$가 $L$을 따라 smooth인 경우에도 $H^1(L,N_{L/X})$는 $0$이 아닐 수 있고, 따라서 smooth hypersurface의 Fano scheme의 차원이 언제나 기대되는 차원과 같은 것은 아니다. 다만 일반적인 $X$에 대해서는 그러하고, 이를 보이기 위해서는 $\delta_L$이 전사인 쌍 $L\subseteq X$를 하나 찾으면 된다. 

::: 보조정리 3
$a\leq2n-3$이면, $\mathbb{P}^n$의 임의의 직선 $L$에 대하여 $L$을 포함하고 $\delta_L$이 전사인 degree $a$ hypersurface가 존재한다. 
:::
::: 증명
$L=\{\x_2=\cdots=\x_n=0\}$이라 하자. $f=\sum_{i=2}^n\x_iq_i$로 두면 되므로, $n-1$개의 degree $a-1$인 homogeneous polynomial $q_2,\ldots,q_n\in\mathbb{K}[\x_0,\x_1]$을 $\x_0q_i,\x_1q_i$들이 degree $a$인 homogeneous polynomial 전체를 생성하도록 택하면 충분하다. $0\leq l\leq(a-1)/2$인 정수 $l$에 대한 $\x_0^{a-1-2l}\x_1^{2l}$과, $a$가 짝수이면 $\x_1^{a-1}$을 추가로 생각하자. 이들에 $\x_0$과 $\x_1$을 곱하면 degree $a$인 모든 monomial을 얻는다. $a$가 홀수이면 이들의 개수는 $(a+1)/2$, 짝수이면 $a/2+1$이고, $a+1\leq2(n-1)$이므로 두 경우 모두 $n-1$ 이하이다. 나머지 $q_i$는 $0$으로 두면 된다. 
:::

::: 정리 4
Degree $a$인 hypersurface $X\subseteq\mathbb{P}^n$에 대하여 다음이 성립한다. 

1. $a>2n-3$이면 일반적인 $X$는 직선을 포함하지 않는다. 
2. $a\leq2n-3$이면 모든 $X$는 직선을 포함하고, 일반적인 $X$에 대하여 $F(X)$는 pure dimension $2n-3-a$이다. 
3. $a=2n-3$이면 일반적인 $X$에 대하여 $F(X)$는 유한하고 reduced이다. 
:::
::: 증명
$P=\mathbb{P}(\Sym^aV^\vee)$를 degree $a$ hypersurface들의 projective space라 하고, incidence variety 

$$I=\{(X,L)\mid L\subseteq X\}\subseteq P\times G$$

를 생각하자. $f\mapsto s_f$가 정의하는 $\Sym^aV^\vee\otimes\mathcal{O}_G\rightarrow\Sym^a\mathcal{S}^\vee$는 전사이므로 $I$는 그 kernel의 projective bundle이다. 따라서 $I$는 smooth이고 irreducible이며, 그 차원은 $\dim P-(a+1)+2(n-1)=\dim P+(2n-3-a)$이다. Projection $\varphi:I\rightarrow P$의 $X$ 위의 fiber는 $F(X)$이다. 

1. $\dim I<\dim P$이므로 $\varphi(I)$는 $P$가 아닌 closed subset이다. 
2. [보조정리 3](#lem3){: data-lid="g1fyy" }의 쌍 $(X,L)$을 택하면 [명제 2](#prop2){: data-lid="jdu6r" }에 의하여 $\varphi$의 fiber의 $(X,L)$에서의 tangent space의 차원은 $2n-3-a=\dim I-\dim P$이다. 이는 $\varphi$의 미분의 kernel이므로 $\varphi$의 미분은 $(X,L)$에서 전사이고, $I$와 $P$가 smooth이므로 $\varphi$는 $(X,L)$에서 smooth이다. 따라서 $\varphi$는 dominant이고, proper이므로 전사이다. Irreducible variety 사이의 전사인 morphism의 일반적인 fiber는 pure dimension $\dim I-\dim P$이다. 
3. $\varphi$가 étale이 아닌 점들의 집합 $R\subseteq I$는 closed subset이고, 둘째 결과의 증명에 의하여 $R\neq I$이다. $\dim I=\dim P$이므로 $\dim R<\dim P$이고 $\varphi(R)$은 $P$가 아닌 closed subset이다. $X\not\in\varphi(R)$이면 $F(X)$의 모든 점에서 $\varphi$는 étale이므로 $F(X)$는 reduced이고 $0$차원이다. 
:::

셋째 결과는 $\mathbb{K}$의 characteristic에 대한 가정을 필요로 하지 않는다. $\operatorname{char}\mathbb{K}=0$이면 generic smoothness에 의하여 $a<2n-3$인 경우에도 일반적인 $X$의 $F(X)$는 smooth이다. 

## Fano scheme의 class

$F(X)$의 차원이 기대되는 차원과 같으면 그 class는 $X$에 의존하지 않는다. 

::: 명제 5
$F(X)$가 pure dimension $2n-3-a$이면 $A_{2n-3-a}(G)$에서 다음의 식 

$$[F(X)]=c_{a+1}(\Sym^a\mathcal{S}^\vee)\cap[G]$$

이 성립한다. $x$와 $y$를 $\mathcal{S}^\vee$의 Chern root라 하면 $c_{a+1}(\Sym^a\mathcal{S}^\vee)=\prod_{i=0}^a(ix+(a-i)y)$이고, 특히 $a=2n-3$이고 $F(X)$가 유한하면 그 length는 polynomial 

$$(x-y)\prod_{i=0}^a(ix+(a-i)y)$$

에서의 $x^ny^{n-1}$의 계수이다. 
:::
::: 증명
$G$는 smooth variety이므로 그 local ring은 Cohen–Macaulay이고, $F(X)$의 codimension이 $\Sym^a\mathcal{S}^\vee$의 rank와 같으므로 $s_f$는 regular section이다. 따라서 첫째 식은 [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="jnad9" }이고, Chern root에 대한 식은 [§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="bquox" }이다. 

이제 degree $2n-2$인 symmetric polynomial $g(x,y)$에 대하여 $\deg(g(x,y)\cap[G])$가 $(x-y)g(x,y)$에서의 $x^ny^{n-1}$의 계수임을 보이면 된다. 양변은 $g$에 대하여 선형이므로 $g$가 $\lambda_1+\lambda_2=2n-2$인 partition의 Schur polynomial $s_\lambda$라 해도 된다. $s_\lambda(x,y)=\Delta_\lambda(s(\mathcal{S}))$이고, 이를 [§Grassmann bundle과 flag bundle, ⁋정리 8](/ko/math/intersection_theory/grassmann_bundles#thm8){: data-lid="bvy3d" }에 적용하면 $\deg(s_\lambda(x,y)\cap[G])$는 trivial bundle의 Segre class들의 Schur determinant $\Delta_\mu$이고, 여기서 $\mu=(\lambda_1-(n-1),\lambda_2-(n-1))$이다. Trivial bundle의 $i\neq0$차 Segre class는 $0$이고 $\mu_1=-\mu_2\geq0$이므로 이 값은 $\lambda=(n-1,n-1)$일 때 $1$, 그렇지 않으면 $0$이다. 한편 $(x-y)s_\lambda(x,y)=x^{\lambda_1+1}y^{\lambda_2}-x^{\lambda_2}y^{\lambda_1+1}$이고 $\lambda_1\geq\lambda_2$이므로, 여기에서 $x^ny^{n-1}$의 계수 또한 $\lambda=(n-1,n-1)$일 때 $1$이고 그렇지 않으면 $0$이다. 
:::

[정리 4](#thm4){: data-lid="808jw" }와 [명제 5](#prop5){: data-lid="htgfh" }에 의하여, $\mathbb{P}^n$의 degree $2n-3$인 일반적인 hypersurface에 포함되는 직선의 개수는 $n=3,4,5,6$일 때 차례로 

$$27,\qquad2875,\qquad698005,\qquad305093061$$

이다. 

## Cubic hypersurface

[정리 4](#thm4){: data-lid="ojbbr" }는 일반적인 hypersurface에 대한 것이지만, cubic의 경우에는 smooth라는 가정만으로 충분하다. 

::: 정리 6
$n\geq3$이고 $X\subseteq\mathbb{P}^n$이 smooth cubic hypersurface이면, $F(X)$는 공집합이 아니고 pure dimension $2n-6$인 smooth scheme이다. 특히 임의의 characteristic에서 smooth cubic surface는 정확히 $27$개의 직선을 포함한다. 
:::
::: 증명
$3\leq2n-3$이므로 [정리 4](#thm4){: data-lid="flu7b" }에 의하여 $F(X)\neq\emptyset$이다. $L\subseteq X$라 하면 $N_{L/X}$는 rank가 $n-2$이고, 식 (2)에 의하여 degree가 $(n-1)-3=n-4$이다. $L\cong\mathbb{P}^1$ 위의 vector bundle은 line bundle들의 direct sum이므로 $N_{L/X}=\bigoplus_{i=1}^{n-2}\mathcal{O}_L(b_i)$로 적을 수 있다. 이는 $\mathcal{O}_L(1)^{\oplus(n-1)}$의 subbundle이므로 $b_i\leq1$이고, 따라서 임의의 $i$에 대하여 

$$b_i=(n-4)-\sum_{l\neq i}b_l\geq(n-4)-(n-3)=-1$$

이다. 그러므로 $H^1(L,N_{L/X})=0$이고, [명제 2](#prop2){: data-lid="gdnqc" }에 의하여 $\delta_L$은 전사이며 $F(X)$는 $[L]$에서 $2n-6$차원 smooth scheme이다. 

$n=3$이면 $F(X)$는 유한하고 reduced이므로 직선의 개수는 그 length이다. $\sigma_1=x+y$, $\sigma_{11}=xy$라 하면 

$$c_4(\Sym^3\mathcal{S}^\vee)=3x\cdot3y\cdot(2x+y)(x+2y)=9\sigma_{11}(2\sigma_1^2+\sigma_{11})$$

이다. $\sigma_1^2\sigma_{11}=s_{(3,1)}+s_{(2,2)}$이고 $\sigma_{11}^2=s_{(2,2)}$이므로 $\deg(\sigma_1^2\sigma_{11}\cap[G])=\deg(\sigma_{11}^2\cap[G])=1$이고, 구하는 개수는 $9(2+1)=27$이다. 
:::

$\mathbb{K}=\mathbb{C}$일 때 $27$이라는 결과는 [\[대수적 조합론\] §Schubert calculus, ⁋정리 11](/ko/math/algebraic_combinatorics/schubert_calculus#thm11){: data-lid="dzc8d" }에서 Euler class를 사용하여 얻은 것이고, 위의 증명은 같은 계산이 임의의 characteristic에서 성립함을 보인다. Cubic surface의 경우 $N_{L/X}=\mathcal{O}_L(-1)$이므로 $L$은 $X$에서 움직이지 않는다. 

$n=4$이면 $F(X)$는 surface이고, 그 불변량도 같은 방법으로 계산할 수 있다. 

::: 예시 7
$X\subseteq\mathbb{P}^4$를 smooth cubic threefold라 하자. $F=F(X)$는 $6$차원인 $G=\Gr(2,5)$의 smooth surface이고, $\sigma_1$은 Plücker embedding의 hyperplane class이므로 $F$의 degree는 

$$\deg\bigl(9\sigma_1^2\sigma_{11}(2\sigma_1^2+\sigma_{11})\cap[G]\bigr)=9(2\cdot2+1)=45$$

이다. 여기서 $\deg(\sigma_1^4\sigma_{11}\cap[G])=2$, $\deg(\sigma_1^2\sigma_{11}^2\cap[G])=1$을 사용하였다. 

$F$의 normal bundle은 $\Sym^3\mathcal{S}^\vee\vert_F$이고 $T_G=\mathcal{S}^\vee\otimes\mathcal{Q}$이므로, exact sequence $0\rightarrow\mathcal{S}^\vee\otimes\mathcal{S}\rightarrow(\mathcal{S}^\vee)^{\oplus5}\rightarrow T_G\rightarrow0$에 의하여 

$$c(T_F)=\frac{(1+x)^5(1+y)^5}{(1-(x-y)^2)\prod_{i=0}^3(1+ix+(3-i)y)}\Bigg\vert_F$$

이다. $T_G$의 $1$차, $2$차 Chern class는 $5\sigma_1$, $11\sigma_1^2+\sigma_{11}$이고 $\Sym^3\mathcal{S}^\vee$의 것은 $6\sigma_1$, $11\sigma_1^2+10\sigma_{11}$이므로 

$$c_1(T_F)=-\sigma_1\vert_F,\qquad c_2(T_F)=(6\sigma_1^2-9\sigma_{11})\vert_F$$

이다. 즉 $F$의 canonical bundle은 Plücker embedding의 $\mathcal{O}(1)$이고, $K_F^2=45$이다. 또 

$$\deg(\sigma_{11}\cap[F])=\deg\bigl(9\sigma_{11}^2(2\sigma_1^2+\sigma_{11})\cap[G]\bigr)=9(2+1)=27$$

이므로 $\deg c_2(T_F)=6\cdot45-9\cdot27=27$이다. 여기서 $\sigma_{11}$은 $\mathbb{P}^4$의 hyperplane에 포함되는 직선들의 class이므로, $\deg(\sigma_{11}\cap[F])$는 일반적인 hyperplane section인 smooth cubic surface에 포함되는 $27$개의 직선을 센 것이다. Noether formula로부터 $\chi(\mathcal{O}_F)=(45+27)/12=6$을 얻는다. ([\[대수다양체\] §Hirzebruch-Riemann-Roch, ⁋명제 4](/ko/math/algebraic_varieties/hirzebruch_riemann_roch#prop4){: data-lid="wko81" }) 
:::

$X$가 singular이면 $F(X)$가 유한하더라도 reduced가 아닐 수 있고, 이 때 $27$은 직선들을 중복도까지 고려하여 센 수이다. 

::: 예시 8
$X\subseteq\mathbb{P}^3$를 점 $P=[1:0:0:0]$에서 node를 갖는 cubic surface 

$$f=\x_0q(\x_1,\x_2,\x_3)+c(\x_1,\x_2,\x_3)$$

라 하자. $q$와 $c$는 degree가 각각 $2$, $3$인 homogeneous polynomial이고, $q$가 정의하는 conic은 smooth이며 두 plane curve $\{q=0\}$과 $\{c=0\}$이 서로 다른 여섯 점 $p_1,\ldots,p_6\in\mathbb{P}^2$에서 transverse하게 만난다고 하자. $X$의 $P$가 아닌 singular point를 $[b:p]$라 하면 $q(p)=0$이고 $b\dd{q}(p)+\dd{c}(p)=0$이며, $f=0$으로부터 $c(p)=0$이다. 이는 transversality에 모순이다. 즉 $X$의 singular point는 $P$뿐이다. 

$P$를 지나고 $X$에 포함되는 직선은 $P$와 $[0:p_i]$를 잇는 여섯 직선 $L_1,\ldots,L_6$이다. $P$를 지나지 않는 직선 $L\subseteq X$에 대하여 $P$와 $L$이 생성하는 평면을 $\Pi$라 하면, $X\cap\Pi$는 $L$과 conic의 합이고 이 conic은 $P$에서 singular이므로 $P$를 지나는 두 직선의 합이다. $\Pi$는 $\mathbb{P}^2$의 직선 $\ell$에 대응되고, $q\vert_\ell$과 $c\vert_\ell$은 이 conic을 정의하는 두 일차식의 곱으로 나누어진다. 이 두 일차식이 $\ell$ 위의 같은 점 $p_i$에서 $0$이 되면 두 곡선은 $p_i$에서 모두 $\ell$에 접하므로 transversality에 모순이고, 따라서 $\Pi$는 서로 다른 $L_i$, $L_j$를 포함한다. 거꾸로 $i<j$에 대하여 $p_i$와 $p_j$를 잇는 직선을 $\ell$이라 하고, $p_i$와 $p_j$에서 $0$이 되는 $\ell$ 위의 일차식을 $m_i$, $m_j$라 하자. $q$가 정의하는 conic은 smooth이므로 $q\vert_\ell=bm_im_j$인 $b\neq0$이 존재하고, $c\vert_\ell=gm_im_j$인 일차식 $g$가 존재한다. 따라서 $X\cap\Pi$는 $L_i$, $L_j$와 $P$를 지나지 않는 직선 $L_{ij}=\{b\x_0+g=0\}$으로 이루어진다. 이상에서 $X$에 포함되는 직선은 $6$개의 $L_i$와 $\binom{6}{2}=15$개의 $L_{ij}$이고, $F(X)$는 유한하다. 

$X$는 $L_{ij}$의 모든 점에서 smooth이므로 [정리 6](#thm6){: data-lid="6e8v6" }의 증명에 의하여 $[L_{ij}]$는 $F(X)$의 reduced인 점이다. $L_i$에 대해서는 $p_i=[1:0:0]$이고 $q$와 $c$의 $p_i$에서의 접선이 각각 $\x_2=0$, $\x_3=0$이도록 coordinate을 택하면 식 (1)의 $q_2,q_3$은 $0$이 아닌 상수배를 무시하고 $\x_0\x_1$, $\x_1^2$이다. 따라서 $\ker\delta_{L_i}$는 $(\x_1,-\x_0)$으로 생성되는 $1$차원 부분공간이고, $F(X)$의 $[L_i]$에서의 length는 $2$ 이상이다. 한편 [명제 5](#prop5){: data-lid="uv31f" }에 의하여 $F(X)$의 length는 $27$이므로 여섯 점 $[L_i]$에서의 length의 합은 $27-15=12$이고, 각각의 length는 정확히 $2$이다. 
:::

## Quintic threefold

::: 정리 9
$\mathbb{P}^4$의 일반적인 quintic hypersurface $X$는 정확히 $2875$개의 직선을 포함하고, 각각의 직선 $L$에 대하여 $N_{L/X}\cong\mathcal{O}_L(-1)\oplus\mathcal{O}_L(-1)$이다. 
:::
::: 증명
$n=4$, $a=5=2n-3$이므로 [정리 4](#thm4){: data-lid="1mntc" }에 의하여 $F(X)$는 유한하고 reduced이며, 직선의 개수는 $c_6(\Sym^5\mathcal{S}^\vee)\cap[G]$의 degree이다. 

$$\begin{aligned}c_6(\Sym^5\mathcal{S}^\vee)&=5x\cdot5y\cdot(4x+y)(x+4y)\cdot(3x+2y)(2x+3y)\\&=25\sigma_{11}(4\sigma_1^2+9\sigma_{11})(6\sigma_1^2+\sigma_{11})\\&=25(24\sigma_1^4\sigma_{11}+58\sigma_1^2\sigma_{11}^2+9\sigma_{11}^3)\end{aligned}$$

이고 $\sigma_1^4\sigma_{11}$, $\sigma_1^2\sigma_{11}^2$, $\sigma_{11}^3$의 degree는 각각 $2$, $1$, $1$이므로 이 수는 $25(48+58+9)=2875$이다. 

일반적인 $X$는 smooth이고, $F(X)$가 $[L]$에서 reduced인 isolated point이므로 $\ker\delta_L=0$이다. $\delta_L$의 양변의 차원은 모두 $6$이므로 $\delta_L$은 isomorphism이고, [명제 2](#prop2){: data-lid="iwqfl" }에 의하여 $H^0(L,N_{L/X})=H^1(L,N_{L/X})=0$이다. $\mathbb{P}^1$ 위의 line bundle 가운데 두 cohomology가 모두 $0$인 것은 $\mathcal{O}(-1)$뿐이고 $N_{L/X}$는 rank $2$ bundle이므로 마지막 주장을 얻는다. 
:::

같은 수 $2875$는 [\[그로모프-위튼 이론\] §Perfect obstruction theory, ⁋예시 16](/ko/math/gromov-witten_theory/perfect_obstruction_theory#ex16){: data-lid="94eq2" }에서 임의의 smooth quintic threefold로의 degree $1$ stable map들의 virtual class의 degree로 얻어졌다. 이 수가 실제 직선의 개수라는 것은 일반적인 $X$에 대해서만 성립한다. 

::: 예시 10
$\operatorname{char}\mathbb{K}\neq5$라 하고 smooth quintic threefold 

$$X=\{\x_0^5+\x_1^5+\x_2^5+\x_3^5+\x_4^5=0\}$$

을 생각하자. $\varepsilon^5=1$이고 $a_2^5+a_3^5+a_4^5=0$이면 두 점 $[1:-\varepsilon:0:0:0]$과 $[0:0:a_2:a_3:a_4]$를 잇는 직선은 $X$에 포함된다. 즉 $X$는 plane quintic curve 위의 cone을 포함하고, coordinate의 쌍과 $\varepsilon$을 택하는 방법에 따라 이러한 cone은 $10\cdot5=50$개이다. 따라서 기대되는 차원이 $0$인 것과 달리 $F(X)$의 차원은 $1$ 이상이다. 

이 경우에도 [§Refined Gysin homomorphism의 성질, ⁋명제 3](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop3){: data-lid="20wjn" }의 class $0_E^![G]\in A_0(F(X))$는 정의되고 그 degree는 $2875$이다. 여기서 $E$는 $\Sym^5\mathcal{S}^\vee$의 total space이다. $\mathbb{K}=\mathbb{C}$일 때 Albano와 Katz는 이 수가 $F(X)$ 위에 분포하는 방식을 계산하였다. $X$를 포함하는 일반적인 $1$-parameter family에서 $2875$개의 직선이 $X$의 직선으로 수렴할 때, 각각의 cone의 직선들의 family에는 $20$개가 수렴하고, 두 cone에 공통으로 포함되는 직선마다 $5$개가 수렴한다. 이러한 직선은 다섯 coordinate에서 서로소인 두 쌍을 택하는 $15$가지 방법과 각각의 쌍에 대한 $\varepsilon$의 선택에 대응되므로 $15\cdot25=375$개이고, 실제로 $50\cdot20+375\cdot5=2875$이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
**[AK]** A. Albano and S. Katz, *Lines on the Fermat quintic threefold and the infinitesimal generalized Hodge conjecture*, Trans. Amer. Math. Soc. 324 (1991), 353–368.  
