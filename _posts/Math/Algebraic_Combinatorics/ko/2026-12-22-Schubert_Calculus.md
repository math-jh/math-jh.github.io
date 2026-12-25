---
title: "Schubert calculus"
description: "Schubert class들이 Grassmannian의 cohomology의 basis임을 보이고, Kleiman의 transversality 정리로부터 Pieri 공식을 증명한다. 이를 이용하여 cohomology ring을 대칭함수의 ring의 quotient로 나타내고, 네 직선과 만나는 직선과 cubic surface 위의 직선의 개수를 센다."
excerpt: "Schubert class의 duality, Kleiman의 정리, Pieri 공식과 Giambelli 공식, 고전적인 enumerative 문제"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/schubert_calculus
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 7

published: false

---

[\[대수다양체\] §그라스만 다양체](/ko/math/algebraic_varieties/grassmannians){: data-lid="k85xv" }에서 우리는 Grassmannian의 Schubert variety들을 partition으로 매겼다. 이 글에서는 이들의 class를 cohomology에서 곱한 결과가 Schur function들의 곱과 같음을 보이고, 이를 이용하여 주어진 조건을 만족하는 직선이나 평면의 개수를 센다.

글 전체에서 바탕이 되는 field는 $\mathbb{C}$이고, $V$는 $v_1,\ldots,v_n$을 basis로 갖는 $n$차원 벡터공간이다. $1\leq k\leq n-1$에 대하여 $\Gr(k,n)$은 $V$의 $k$차원 부분공간들의 Grassmannian이며, 그 차원은 $k(n-k)$이다. 또 별다른 언급이 없으면 cohomology의 계수는 $\mathbb{Z}$이고, compact complex manifold $X$ 위에서 $\int_X$는 fundamental class와의 pairing을 뜻한다.

## Schubert class

[\[대수다양체\] §그라스만 다양체, ⁋정의 12](/ko/math/algebraic_varieties/grassmannians#def12){: data-lid="z5du2" }에서는 조건 $\lambda_1\leq n-k$를 partition의 정의에 포함했지만, 이 과목에서 partition의 정의에는 이러한 제한이 없다. 따라서 이 글에서는 $\ell(\lambda)\leq k$이고 $\lambda_1\leq n-k$인 것을 $\lambda\subseteq((n-k)^k)$로 적는다. 이는 $\lambda$의 Young diagram이 $k$개의 행과 $n-k$개의 열을 갖는 직사각형 안에 들어간다는 뜻이다.

이러한 $\lambda$와 flag $F_\bullet$에 대하여, Schubert variety $\Omega_\lambda(F_\bullet)$는 다음의 조건

$$\dim(W\cap F_{n-k+i-\lambda_i})\geq i\qquad (1\leq i\leq k)$$

을 만족하는 $W\in\Gr(k,n)$들의 집합이었고, 그 codimension은 $\lvert\lambda\rvert$이다. ([\[대수다양체\] §그라스만 다양체, ⁋명제 14](/ko/math/algebraic_varieties/grassmannians#prop14){: data-lid="nrmny" })

::: 정의 1
Partition $\lambda\subseteq((n-k)^k)$에 대하여, $\Omega_\lambda(F_\bullet)$의 cycle class

$$\sigma_\lambda=[\Omega_\lambda(F_\bullet)]\in H^{2\lvert\lambda\rvert}(\Gr(k,n))$$

를 *Schubert class*라 부른다. $\lambda=(p)$일 때에는 $\sigma_\lambda$를 $\sigma_p$로 적고, 이를 *special Schubert class*라 부른다.
:::

두 flag는 $\GL_n(\mathbb{C})$의 원소로 옮겨지고 $\GL_n(\mathbb{C})$는 connected이므로, 이 원소가 $\Gr(k,n)$에 정의하는 함수는 항등함수와 homotopic하다. 따라서 $\sigma_\lambda$는 $F_\bullet$의 선택에 의존하지 않는다. $\lambda=(p)$이면 $i\geq 2$인 조건은 항상 성립하므로

$$\Omega_{(p)}(F_\bullet)=\{W\mid W\cap F_{n-k+1-p}\neq 0\}$$

이다. 반면 $\lambda=(1^p)$이면 $i=p$인 조건 $\dim(W\cap F_{n-k+p-1})\geq p$가 나머지를 모두 함의한다.

두 Schubert class의 곱을 알기 위해서는 우선 차원의 합이 맞는 경우의 intersection number를 계산하면 된다. $\lambda\subseteq((n-k)^k)$에 대하여 $\lambda^\vee$를

$$\lambda^\vee=(n-k-\lambda_k,n-k-\lambda_{k-1},\ldots,n-k-\lambda_1)$$

으로 정의하자. 이는 직사각형에서 $\lambda$를 제외하고 남은 부분을 $180$도 회전한 것이다. 가령 $k=3$이고 $n=7$이면 $(3,1)^\vee=(4,3,1)$이다.

{% diagram Math/Algebraic_Combinatorics/Schubert_Calculus-1.svg width="17.06em" alt="3×4 직사각형 안에서 서로 dual인 두 partition (3,1)과 (4,3,1)" %}

::: 명제 2
$\lambda,\mu\subseteq((n-k)^k)$이고 $\lvert\lambda\rvert+\lvert\mu\rvert=k(n-k)$이면

$$\int_{\Gr(k,n)}\sigma_\lambda\sigma_\mu=\begin{cases}1&\mu=\lambda^\vee\\0&\mu\neq\lambda^\vee\end{cases}$$

이다.
:::
::: 증명
서로 반대 방향의 두 flag $F_i=\span(v_1,\ldots,v_i)$와 $F'_i=\span(v_n,\ldots,v_{n-i+1})$에 대하여 $\Omega_\lambda(F_\bullet)\cap\Omega_\mu(F'_\bullet)$을 계산하자. $a_i=n-k+i-\lambda_i$, $b_i=n-k+i-\mu_i$라 하고 $W$가 이 교집합의 원소라 하자. 그럼 $W$ 안에서 $W\cap F_{a_i}$와 $W\cap F'_{b_{k+1-i}}$의 차원은 각각 $i$와 $k+1-i$ 이상이므로, 이들의 교집합은 $0$이 아니다. 따라서

$$F_{a_i}\cap F'_{b_{k+1-i}}=\span\left(v_j\mid n+1-b_{k+1-i}\leq j\leq a_i\right)\neq 0\tag{1}$$

이고, $n+1-b_{k+1-i}\leq a_i$를 정리하면 $\lambda_i+\mu_{k+1-i}\leq n-k$를 얻는다. 이를 모든 $i$에 대하여 더한 것이 $\lvert\lambda\rvert+\lvert\mu\rvert\leq k(n-k)$이므로, 가정에 의하여 각각의 부등식은 등식이고 $\mu=\lambda^\vee$이다. 즉 $\mu\neq\lambda^\vee$이면 교집합이 비어 있으므로 $\sigma_\lambda\sigma_\mu=0$이다.

이제 $\mu=\lambda^\vee$라 하자. 그럼 식 (1)의 공간은 $v_{a_i}$가 span하는 직선이므로 $W$는 모든 $v_{a_i}$를 포함하고, 따라서 교집합의 원소는 $W_0=\span(v_{a_1},\ldots,v_{a_k})$ 하나이다. $W_0$에서 두 variety가 transverse한 것을 보이면 충분하다. $I=\{a_1,\ldots,a_k\}$라 하면 [\[대수다양체\] §그라스만 다양체, ⁋정의 3](/ko/math/algebraic_varieties/grassmannians#def3){: data-lid="e01zf" }의 열린집합 $U_I$는 $W_0$을 포함하고, $U_I$의 원소는 다음의 벡터들

$$w_i=v_{a_i}+\sum_{j\not\in I}x_{ij}v_j\qquad(1\leq i\leq k)$$

이 span하는 부분공간으로 유일하게 나타난다. $W\in U_I$의 원소 $\sum_lc_lw_l$에서 $v_{a_l}$의 계수는 $c_l$이므로, 이 원소가 $F_{a_i}$에 속한다면 $l>i$일 때 $c_l=0$이다. 따라서 $W\cap F_{a_i}\subseteq\span(w_1,\ldots,w_i)$이고, $\dim(W\cap F_{a_i})\geq i$인 것은 $w_1,\ldots,w_i\in F_{a_i}$인 것과 같다. 이를 모든 $i$에 대하여 모으면 $U_I$에서 $\Omega_\lambda(F_\bullet)$는 $j>a_i$인 모든 $x_{ij}$가 $0$이라는 조건으로 주어진다. 같은 논증을 $F'_{b_{k+1-i}}=\span(v_j\mid j\geq a_i)$에 적용하면 $\Omega_\mu(F'_\bullet)$는 $j<a_i$인 모든 $x_{ij}$가 $0$이라는 조건으로 주어진다. 즉 이들은 affine space $U_I$에서 서로 여집합인 좌표들의 영점집합이므로 원점 $W_0$에서 transverse하다.
:::

이로부터 Schubert class들이 basis를 이루는 것을 안다.

::: 정리 3
$\lambda$가 $((n-k)^k)$에 포함되는 partition들을 움직일 때 $\sigma_\lambda$들은 $H^\ast(\Gr(k,n))$의 $\mathbb{Z}$-basis이다. 또 임의의 $\alpha\in H^\ast(\Gr(k,n))$에 대하여

$$\alpha=\sum_{\lambda}\left(\int_{\Gr(k,n)}\alpha\sigma_{\lambda^\vee}\right)\sigma_\lambda$$

이다. 뿐만 아니라 cycle class map은 ring isomorphism $A^\ast(\Gr(k,n))\cong H^{2\ast}(\Gr(k,n))$을 준다.
:::
::: 증명
Schubert cell들은 $\Gr(k,n)$의 cell complex 구조를 주고, $\lambda$에 해당하는 cell의 실수차원은 $2(k(n-k)-\lvert\lambda\rvert)$이다. 모든 cell의 차원이 짝수이므로 cellular chain complex의 differential은 $0$이고, $H_{2m}(\Gr(k,n))$은 $\lvert\lambda\rvert=k(n-k)-m$인 $\lambda$의 개수를 rank로 갖는 free $\mathbb{Z}$-module이다. ([\[대수적 위상수학\] §CW 복체, ⁋정리 4](/ko/math/algebraic_topology/cw_complexes#thm4){: data-lid="rk2bi" }) 따라서 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 11](/ko/math/algebraic_topology/Poincare_duality#thm11){: data-lid="888mw" }에 의하여 $H^{2d}(\Gr(k,n))$은 $\lvert\lambda\rvert=d$인 $\lambda$의 개수를 rank로 갖는 free $\mathbb{Z}$-module이고, 홀수 degree의 cohomology는 $0$이다.

[명제 2](#prop2){: data-lid="gitx9" }에 의하여 $\lvert\lambda\rvert=d$인 $\sigma_\lambda$들은 일차독립이고, rank를 비교하면 임의의 $\alpha\in H^{2d}(\Gr(k,n))$에 대하여 $m\alpha=\sum_\lambda c_\lambda\sigma_\lambda$인 $m\geq 1$과 정수 $c_\lambda$들이 존재한다. 양변에 $\sigma_{\lambda^\vee}$를 곱하고 적분하면 $c_\lambda=m\int\alpha\sigma_{\lambda^\vee}$이다. $H^{2d}(\Gr(k,n))$에는 torsion이 없으므로 양변을 $m$으로 나누어 원하는 식을 얻고, 따라서 $\sigma_\lambda$들은 basis이다.

Chow group의 경우, Schubert variety들의 합집합으로 이루어진 filtration에 [\[대수다양체\] §저우 군, ⁋명제 8](/ko/math/algebraic_varieties/chow_groups#prop8){: data-lid="ih9uu" }을 반복하여 적용하자. Affine space의 Chow group은 fundamental class로 생성되므로 ([\[대수다양체\] §저우 군, ⁋예시 9](/ko/math/algebraic_varieties/chow_groups#ex9){: data-lid="vhj32" }) $A^\ast(\Gr(k,n))$은 $[\Omega_\lambda(F_\bullet)]$들로 생성된다. Cycle class map은 이들을 basis $\sigma_\lambda$로 보내므로 isomorphism이고, intersection product를 cup product로 옮기므로 ring homomorphism이다.
:::

[명제 2](#prop2){: data-lid="22ck4" }의 증명에서 transversality는 좌표로 직접 확인하였으므로, $\Omega_\lambda$들의 class가 Chow ring의 basis라는 것은 임의의 algebraically closed field 위에서도 같은 방법으로 증명된다.

## Kleiman의 정리

세 개 이상의 Schubert variety의 교집합에서는 [명제 2](#prop2){: data-lid="3vplh" }에서와 같이 좌표를 잘 택하여 계산하는 것이 어렵다. 이를 대신하는 것이 다음 정리로, 이는 homogeneous space에서 두 subvariety를 충분히 일반적으로 움직이면 transverse하게 만들 수 있다는 것이다. 이하에서 일반의 $g\in G$에 대하여 어떤 성질이 성립한다는 것은, 공집합이 아닌 어떤 Zariski 열린집합 $U\subseteq G$에 대하여 모든 $g\in U$가 이 성질을 만족한다는 뜻이다.

::: 정리 4 (Kleiman)
Connected algebraic group $G$가 smooth variety $X$에 transitive하게 작용한다 하고, $Y,Z\subseteq X$가 locally closed subvariety라 하자. 그럼 일반의 $g\in G$에 대하여 다음이 성립한다.

1. $gY\cap Z$는 비어 있거나, 모든 irreducible component의 차원이 $\dim Y+\dim Z-\dim X$이다.
2. $Y$와 $Z$가 smooth이면 $gY$와 $Z$는 모든 교점에서 transverse하다.
:::
::: 증명
우선 $Y,Z$가 smooth라 하고, 함수 $a:G\times Y\rightarrow X$를 $a(g,y)=gy$로 정의하자. $y\in Y$를 고정하면 $g\mapsto gy$는 $G$에서 $X$로의 전사함수이므로 [\[미분다양체\] §Sard 정리와 횡단성, ⁋정리 4](/ko/math/manifolds/transversality#thm4){: data-lid="eanl7" }에 의하여 그 미분이 전사인 점이 존재한다. 이 함수는 $G$-action과 호환되고 $G$는 자기 자신에 transitive하게 작용하므로, 미분은 모든 점에서 전사이다. 따라서 $a$는 submersion이고, 특히 $Z$에 transverse하다. 그럼

$$M=a^{-1}(Z)=\{(g,y)\in G\times Y\mid gy\in Z\}$$

는 smooth이고, projection $\pi:M\rightarrow G$의 regular value $g$에 대하여 함수 $y\mapsto gy$는 $Z$에 transverse하다. ([\[미분다양체\] §Sard 정리와 횡단성, ⁋정리 9](/ko/math/manifolds/transversality#thm9){: data-lid="o46ys" }의 증명) 이는 $gY$와 $Z$가 모든 교점에서 transverse하다는 뜻이다. 한편 $\pi$의 critical point들의 집합은 $M$의 Zariski 닫힌집합이므로, critical value들의 집합은 [\[스킴\] §평탄사상, ⁋정리 13](/ko/math/scheme_theory/flat_morphisms#thm13){: data-lid="dyg7x" }에 의하여 constructible이다. 그런데 이 집합은 measure가 $0$이므로 $G$의 공집합이 아닌 열린집합을 포함할 수 없고, 따라서 그 closure는 $G$ 전체가 아니다. 이 closure의 여집합을 $U$로 택하면 둘째 결과를 얻고, 이 경우 첫째 결과도 성립한다.

일반적인 $Y$와 $Z$에 대해서는, singular locus를 제거하는 과정을 반복하여 이들을 유한 개의 smooth locally closed subvariety들의 분리합집합 $Y=\bigsqcup Y_i$, $Z=\bigsqcup Z_j$로 나타내자. 위의 결과를 각각의 쌍 $(Y_i,Z_j)$에 적용하면, 일반의 $g$에 대하여 $gY_i\cap Z_j$는 비어 있거나 차원이 $\dim Y_i+\dim Z_j-\dim X$이다. 따라서 $gY\cap Z$의 차원은 $\dim Y+\dim Z-\dim X$ 이하이다. 한편 $gY\cap Z$는 $X\times X$ 안에서 $gY\times Z$와 대각선의 교집합이다. $X$가 smooth이므로 대각선은 국소적으로 $\dim X$개의 방정식으로 정의되고, 방정식 하나마다 irreducible component의 차원은 많아야 $1$만큼 줄어든다. 따라서 $gY\cap Z$의 모든 component의 차원은 $\dim Y+\dim Z-\dim X$ 이상이고, 두 부등식을 합치면 모든 component의 차원은 정확히 $\dim Y+\dim Z-\dim X$이다.
:::

이 증명은 Sard 정리를 사용하므로 표수 $0$에서만 작동한다. 임의의 algebraically closed field 위에서도 첫째 결과는 성립하지만, 양의 표수에서 둘째 결과는 성립하지 않을 수 있다. Kleiman은 [Kle]에서 양의 표수의 $\Gr(2,4)$의 $2$차원 smooth subvariety로서, Schubert variety $\{W\mid F_1\subseteq W\}$의 일반의 translate과 한 점에서 만나지만 그 점에서 transverse하지 않은 것의 예를 준다.

::: 따름정리 5
$\lambda^{(1)},\ldots,\lambda^{(r)}\subseteq((n-k)^k)$이고 $\sum_i\lvert\lambda^{(i)}\rvert=k(n-k)$라 하자. 그럼 일반의 $r$개의 flag $F^{(1)}_\bullet,\ldots,F^{(r)}_\bullet$에 대하여, 교집합 $\bigcap_i\Omega_{\lambda^{(i)}}(F^{(i)}_\bullet)$은 유한집합이고 각각의 교점은 transverse하며, 그 원소의 개수는

$$\int_{\Gr(k,n)}\sigma_{\lambda^{(1)}}\cdots\sigma_{\lambda^{(r)}}$$

이다.
:::
::: 증명
$X=\Gr(k,n)$이라 하자. [정리 4](#thm4){: data-lid="xvjn1" }를 $\GL_n(\mathbb{C})^r$이 작용하는 $X^r$에서 $Y=\prod_i\Omega_{\lambda^{(i)}}$와 대각선 $Z\cong X$에 적용한다. $\codim Y=\dim X$이므로 일반의 $(g_1,\ldots,g_r)$에 대하여 $\bigcap_ig_i\Omega_{\lambda^{(i)}}$는 유한집합이다. 또 $Y$의 singular locus는 $Y$보다 차원이 작으므로, 같은 정리에 의하여 일반의 $(g_1,\ldots,g_r)$에 대하여 $Z$와 만나지 않는다. 따라서 모든 교점은 smooth point들의 transverse한 교점이고 중복도는 $1$이다. ([\[대수다양체\] §교차곱, ⁋명제 4](/ko/math/algebraic_varieties/intersection_product#prop4){: data-lid="y2fy2" }) 즉 $Y$의 translate의 class를 대각선으로 제한한 것은 이 교점들의 class의 합이다. 한편 이 제한은 $\prod_i\sigma_{\lambda^{(i)}}$이므로 원하는 결과를 얻는다.
:::

특히 Schubert class들의 곱을 다시 Schubert class들로 전개한 계수는 모두 음이 아닌 정수이다. [정리 3](#thm3){: data-lid="k8fw8" }에 의하여 $\sigma_\lambda\sigma_\mu$에서 $\sigma_\nu$의 계수는 $\int\sigma_\lambda\sigma_\mu\sigma_{\nu^\vee}$이고, 이는 집합의 원소의 개수이기 때문이다.

## Pieri 공식

이제 special Schubert class를 곱하는 것을 계산한다. 결과는 [§Littlewood–Richardson 규칙, ⁋정리 3](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#thm3){: data-lid="78an9" }과 같은 모양이다.

::: 정리 6 (Pieri)
$\lambda\subseteq((n-k)^k)$이고 $0\leq p\leq n-k$이면

$$\sigma_p\sigma_\lambda=\sum_\nu\sigma_\nu$$

이다. 우변은 $\nu/\lambda$가 $p$개의 칸을 갖는 horizontal strip인 $\nu\subseteq((n-k)^k)$ 전체에 대한 합이다.
:::
::: 증명
$\lvert\nu\rvert=\lvert\lambda\rvert+p$인 $\nu\subseteq((n-k)^k)$를 고정하고 $\mu=\nu^\vee$라 하자. [정리 3](#thm3){: data-lid="y2wtn" }에 의하여 $\int\sigma_p\sigma_\lambda\sigma_\mu$가 $\nu/\lambda$가 horizontal strip이면 $1$이고 아니면 $0$임을 보이면 충분하다. 

일반의 두 flag $F_\bullet,F'_\bullet$은 모든 $i$에 대하여 $F_i\cap F'_{n-i}=0$을 만족하고, 이러한 두 flag는 직선 $F_i\cap F'_{n-i+1}$들로부터 얻은 basis를 $v_1,\ldots,v_n$으로 옮기는 $\GL_n(\mathbb{C})$의 원소에 의하여 [명제 2](#prop2){: data-lid="rk8pa" }의 증명의 $F_\bullet,F'_\bullet$으로 옮겨진다. 세 flag를 $\GL_n(\mathbb{C})$의 한 원소로 동시에 옮겨도 이들이 정의하는 Schubert variety들의 교점의 개수는 변하지 않으므로, 세 flag 중 앞의 둘은 이 $F_\bullet,F'_\bullet$으로 고정해도 된다. 따라서 [따름정리 5](#cor5){: data-lid="88e5m" }에 의하여, 일반의 $n-k+1-p$차원 부분공간 $L\subseteq V$에 대하여 다음의 집합

$$\Omega_\lambda(F_\bullet)\cap\Omega_\mu(F'_\bullet)\cap\{W\mid W\cap L\neq 0\}\tag{2}$$

의 원소의 개수를 세면 된다. 앞에서와 같이 $a_i=n-k+i-\lambda_i$, $b_i=n-k+i-\mu_i$라 하면 $n+1-b_{k+1-i}=n-k+i-\nu_i$이다. 이를 $c_i$로 적고

$$C_i=F_{a_i}\cap F'_{b_{k+1-i}}=\span(v_j\mid c_i\leq j\leq a_i),\qquad C=C_1+\cdots+C_k$$

라 하자. $W\in\Omega_\lambda(F_\bullet)\cap\Omega_\mu(F'_\bullet)$이면 [명제 2](#prop2){: data-lid="06re5" }의 증명과 같이 모든 $i$에 대하여 $W\cap C_i\neq 0$이다. 특히 $\lambda\not\subseteq\nu$이면 어떤 $C_i$가 $0$이므로 집합 (2)는 비어 있다. 이제 $\lambda\subseteq\nu$라 하면 $\dim C_i=\nu_i-\lambda_i+1$이다. 

우선 $W\subseteq C$임을 보이자. $a_0=0$, $b_0=0$, $c_{k+1}=n+1$이라 하자. 수열 $a_i$와 $c_i$는 모두 strictly increasing이므로, $v_j$가 어떤 $C_i$에도 속하지 않는 것은 어떤 $0\leq i\leq k$에 대하여 $a_i<j<c_{i+1}$인 것과 같다. 이는 $v_j\not\in F_{a_i}+F'_{b_{k-i}}$인 것과 같으므로

$$C=\bigcap_{i=0}^k(F_{a_i}+F'_{b_{k-i}})$$

이다. 각각의 $i$에 대하여 $F_{a_i}\cap F'_{b_{k-i}}\neq 0$이면 $F_{a_i}+F'_{b_{k-i}}=V$이다. 만일 $F_{a_i}\cap F'_{b_{k-i}}=0$이면, $W\cap F_{a_i}$와 $W\cap F'_{b_{k-i}}$는 차원이 각각 $i$와 $k-i$ 이상이고 교집합이 $0$이므로 그 합은 $W$이다. 두 경우 모두 $W\subseteq F_{a_i}+F'_{b_{k-i}}$이므로 $W\subseteq C$이다.

한편 $\dim C\leq\sum_i(\nu_i-\lambda_i+1)=k+p$이고, 등호는 $C_i$들을 정의하는 구간들이 서로소일 때, 즉 모든 $1\leq i<k$에 대하여 $a_i<c_{i+1}$일 때 성립한다. 이 부등식을 정리하면 $\nu_{i+1}\leq\lambda_i$이고, 이는 $\nu/\lambda$가 horizontal strip인 것과 같다. $\nu/\lambda$가 horizontal strip이 아니면 $\dim C+\dim L\leq n$이므로 일반의 $L$에 대하여 $C\cap L=0$이고, $W\subseteq C$이므로 집합 (2)는 비어 있다.

$\nu/\lambda$가 horizontal strip이라 하자. 그럼 $C=C_1\oplus\cdots\oplus C_k$이고 $\dim C+\dim L=n+1$이므로, 일반의 $L$에 대하여 $C\cap L$은 한 벡터 $u=u_1+\cdots+u_k$가 span하는 직선이고 모든 $u_i\in C_i$는 $0$이 아니다. $W$가 집합 (2)의 원소라면 $W\cap C_i\neq 0$이고 $\dim W=k$이므로 $W=\bigoplus_i(W\cap C_i)$이다. 또 $0\neq W\cap L\subseteq C\cap L$이므로 $u\in W$이고, 따라서 모든 $u_i$는 $W$에 속한다. 즉 $W=\span(u_1,\ldots,u_k)$이다. 거꾸로 이 부분공간은 $F_{a_i}$에 속하는 $u_1,\ldots,u_i$와 $F'_{b_{k+1-i}}$에 속하는 $u_i,\ldots,u_k$, 그리고 $L$에 속하는 $u$를 포함하므로 집합 (2)의 원소이다. 따라서 집합 (2)의 원소는 정확히 하나이다.
:::

가령 $k=3$, $n=8$이고 $\lambda=(3,1)$, $\nu=(4,2)$이면 $C_1,C_2,C_3$은 각각 다음의 표시된 벡터들이 span하는 부분공간이다. 구간들이 서로소이므로 $C$의 차원은 $5=k+p$이고, 일반의 $4$차원 부분공간 $L$은 $C$와 한 직선에서 만난다.

{% diagram Math/Algebraic_Combinatorics/Schubert_Calculus-2.svg width="22.86em" alt="k=3, n=8, λ=(3,1), ν=(4,2)에서 부분공간 C_1, C_2, C_3을 span하는 basis" %}

## Cohomology ring

Pieri 공식은 special Schubert class를 곱하는 것이 $\Lambda$에서 $h_p$를 곱하는 것과 같은 규칙을 따른다는 것을 보여준다. $\Lambda$는 ring으로서 $h_p$들로 생성되므로 이로부터 임의의 곱이 결정된다.

::: 정리 7
다음의 식

$$\varphi(s_\lambda)=\begin{cases}\sigma_\lambda&\lambda\subseteq((n-k)^k)\\0&\lambda\not\subseteq((n-k)^k)\end{cases}$$

으로 정의된 $\mathbb{Z}$-module homomorphism $\varphi:\Lambda\rightarrow H^\ast(\Gr(k,n))$은 전사인 ring homomorphism이다. 또 $\varphi$는 isomorphism

$$\mathbb{Z}[\x_1,\ldots,\x_k]^{S_k}/(h_{n-k+1},h_{n-k+2},\ldots,h_n)\cong H^\ast(\Gr(k,n))$$

을 유도한다. 여기서 $h_m$은 $k$개의 변수 $\x_1,\ldots,\x_k$에 대한 complete homogeneous symmetric polynomial이다.
:::
::: 증명
$p>n-k$이면 $\sigma_p=0$으로 두자. 우선 임의의 $f\in\Lambda$와 $p\geq 0$에 대하여

$$\varphi(h_pf)=\sigma_p\varphi(f)\tag{3}$$

임을 보인다. $f=s_\lambda$일 때 보이면 충분하고, 이 때 $h_ps_\lambda$는 $\nu/\lambda$가 $p$개의 칸을 갖는 horizontal strip인 $s_\nu$들의 합이다. ([§Littlewood–Richardson 규칙, ⁋정리 3](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#thm3){: data-lid="ev85r" }) $\lambda\not\subseteq((n-k)^k)$이면 이러한 $\nu$도 모두 직사각형에 포함되지 않으므로 양변은 $0$이다. $\lambda\subseteq((n-k)^k)$이고 $p\leq n-k$이면 식 (3)은 [정리 6](#thm6){: data-lid="y6ahg" }이다. $\lambda\subseteq((n-k)^k)$이고 $p>n-k$이면, horizontal strip은 각 열에 많아야 한 칸을 가지므로 $\nu$는 $n-k$보다 많은 열을 갖고 양변은 $0$이다.

$\varphi(1)=1$이므로 식 (3)을 반복하면 $\varphi(h_{p_1}\cdots h_{p_r})=\sigma_{p_1}\cdots\sigma_{p_r}$이다. $h_p$들은 $\Lambda$를 ring으로서 생성하므로 ([§대칭함수, ⁋명제 6](/ko/math/algebraic_combinatorics/symmetric_functions#prop6){: data-lid="23i5t" }) $\varphi$는 ring homomorphism이고, [정리 3](#thm3){: data-lid="x9nk2" }에 의하여 전사이다.

$\varphi$의 kernel은 $\lambda\not\subseteq((n-k)^k)$인 $s_\lambda$들이 span한다. $\rho_k:\Lambda\rightarrow\Lambda_k=\mathbb{Z}[\x_1,\ldots,\x_k]^{S_k}$의 kernel은 $\ell(\lambda)>k$인 $s_\lambda$들이 span하므로 ([§Schur function, ⁋명제 3](/ko/math/algebraic_combinatorics/schur_functions#prop3){: data-lid="9qzf3" }) $\varphi$는 $\Lambda_k$를 지나고, 이렇게 얻어지는 $\Lambda_k\rightarrow H^\ast(\Gr(k,n))$의 kernel $J$는 $\ell(\lambda)\leq k$이고 $\lambda_1>n-k$인 Schur polynomial $s_\lambda$들이 span한다. $J$가 ideal $I=(h_{n-k+1},\ldots,h_n)$과 같음을 보이자. $m>n-k$이면 $h_m=s_{(m)}\in J$이므로 $I\subseteq J$이다. 거꾸로, $k$개의 변수에서는 $r>k$일 때 $e_r=0$이므로 $m\geq 1$에 대하여

$$h_m=\sum_{r=1}^k(-1)^{r-1}e_rh_{m-r}$$

이고, $m>n$이면 우변의 $m-r$은 모두 $n-k+1$ 이상이다. 따라서 $m$에 대한 귀납법에 의하여 모든 $m>n-k$에 대해 $h_m\in I$이다. $\ell(\lambda)\leq k$이면 [§Schur function, ⁋정리 6](/ko/math/algebraic_combinatorics/schur_functions#thm6){: data-lid="dcrwu" }에 의하여 $s_\lambda$는 $h_{\lambda_i-i+j}$들의 $k\times k$ 행렬식이고, $\lambda_1>n-k$이면 첫째 행의 성분 $h_{\lambda_1},\ldots,h_{\lambda_1+k-1}$은 모두 $I$에 속한다. 따라서 $s_\lambda\in I$이고 $J\subseteq I$이다.
:::

이제 $\Lambda$에서 얻은 식들을 그대로 $H^\ast(\Gr(k,n))$으로 옮길 수 있다.

::: 따름정리 8
$p<0$이거나 $p>n-k$이면 $\sigma_p=0$으로 두자. 다음이 성립한다.

1. (Giambelli) $\lambda\subseteq((n-k)^k)$이면

    $$\sigma_\lambda=\det(\sigma_{\lambda_i-i+j})_{1\leq i,j\leq k}$$

    이다.
2. $\lambda,\mu\subseteq((n-k)^k)$이면

    $$\sigma_\lambda\sigma_\mu=\sum_{\nu\subseteq((n-k)^k)}c_{\lambda\mu}^\nu\sigma_\nu$$

    이다. 여기서 $c_{\lambda\mu}^\nu$는 [§Littlewood–Richardson 규칙, ⁋정의 1](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#def1){: data-lid="xw2zr" }의 Littlewood–Richardson 수이다.
3. $\lambda,\mu,\nu\subseteq((n-k)^k)$이고 $\lvert\nu\rvert=\lvert\lambda\rvert+\lvert\mu\rvert$이면, $c_{\lambda\mu}^\nu$는 일반의 세 flag $F_\bullet,F'_\bullet,F''_\bullet$에 대하여 $\Omega_\lambda(F_\bullet)\cap\Omega_\mu(F'_\bullet)\cap\Omega_{\nu^\vee}(F''_\bullet)$의 원소의 개수이다.
:::
::: 증명
첫째 결과는 [§Schur function, ⁋정리 6](/ko/math/algebraic_combinatorics/schur_functions#thm6){: data-lid="cj5to" }에, 둘째 결과는 $s_\lambda s_\mu=\sum_\nu c_{\lambda\mu}^\nu s_\nu$에 $\varphi$를 취한 것이다. 둘째 결과와 [정리 3](#thm3){: data-lid="9spas" }에 의하여 $c_{\lambda\mu}^\nu=\int\sigma_\lambda\sigma_\mu\sigma_{\nu^\vee}$이므로, 셋째 결과는 [따름정리 5](#cor5){: data-lid="xlpxn" }로부터 얻어진다.
:::

$\lvert\nu\rvert=\lvert\lambda\rvert+\lvert\mu\rvert$인 임의의 partition $\lambda,\mu,\nu$에 대하여 $k$와 $n-k$를 충분히 크게 택하면 셋째 결과의 가정이 만족된다. 따라서 모든 Littlewood–Richardson 수는 이러한 교점의 개수이고, 이로부터 이들이 음이 아니라는 것의 또 다른 증명을 얻는다. 

## Tautological bundle의 Chern class

[정리 7](#thm7){: data-lid="t3nlp" }의 변수 $\x_1,\ldots,\x_k$에 기하적인 뜻을 주자. $\Gr(k,n)$ 위의 tautological subbundle $\mathcal{S}$는 점 $W$에서의 fiber가 $W$인 rank $k$ vector bundle이고, tautological quotient bundle $\mathcal{Q}$는 fiber가 $V/W$인 rank $n-k$ vector bundle이다. 즉 다음의 exact sequence

$$0\rightarrow\mathcal{S}\rightarrow V\otimes\mathcal{O}\rightarrow\mathcal{Q}\rightarrow 0$$

이 존재한다.

::: 정리 9
$\Gr(k,n)$에서 다음의 식

$$c_i(\mathcal{Q})=\sigma_i\quad(0\leq i\leq n-k),\qquad c_i(\mathcal{S}^\vee)=(-1)^ic_i(\mathcal{S})=\sigma_{(1^i)}\quad(0\leq i\leq k)$$

이 성립한다. 따라서 $\varphi(h_i)=c_i(\mathcal{Q})$이고 $\varphi(e_i)=c_i(\mathcal{S}^\vee)$이며, $\mathcal{S}^\vee$의 Chern root $x_1,\ldots,x_k$에 대하여 $\sigma_\lambda=s_\lambda(x_1,\ldots,x_k)$이다.
:::
::: 증명
$\mathcal{S}$의 fiber 안의 직선들로 이루어진 projective bundle $\mathbb{P}(\mathcal{S})=\{(l,W)\mid l\subseteq W\}$에서 두 projection $p:\mathbb{P}(\mathcal{S})\rightarrow\Gr(k,n)$과 $q:\mathbb{P}(\mathcal{S})\rightarrow\mathbb{P}(V)$를 생각하자. $\mathbb{P}(\mathcal{S})$의 tautological line bundle은 $\mathbb{P}(V)$의 tautological line bundle의 pullback이므로, 그 dual의 first Chern class $\zeta$는 $\mathbb{P}(V)$의 hyperplane class의 pullback이다. 

우선 모든 $0\leq i\leq n-k$에 대하여

$$\sigma_i=p_\ast(\zeta^{k-1+i})\tag{4}$$

임을 보이자. $\dim L=n-k+1-i$인 부분공간 $L\subseteq V$를 택하면 $\mathbb{P}(L)$의 codimension은 $k-1+i$이므로 $\zeta^{k-1+i}=[q^{-1}(\mathbb{P}(L))]$이다. $q$는 fiber가 $\Gr(k-1,n-1)$인 fiber bundle이므로 $q^{-1}(\mathbb{P}(L))$은 irreducible이고, 그 차원은 $(n-k-i)+(k-1)(n-k)=k(n-k)-i$이다. $p$는 이를 $\{W\mid W\cap L\neq 0\}=\Omega_{(i)}$ 위로 보내고, 이 Schubert variety의 cell에 속하는 $W$는 $\dim(W\cap L)=1$을 만족하므로 이 위에서 fiber는 한 점이다. 따라서 [\[대수다양체\] §저우 군, ⁋명제 6](/ko/math/algebraic_varieties/chow_groups#prop6){: data-lid="e8zb5" }에 의하여 식 (4)를 얻는다. $i>n-k$이면 $\zeta^n=0$이므로 $p_\ast(\zeta^{k-1+i})=0$이고, $i<0$이면 degree가 음이므로 역시 $p_\ast(\zeta^{k-1+i})=0$이다. 따라서 이들 경우에도 $\sigma_i=0$으로 두면 식 (4)가 성립한다.

한편 [\[대수다양체\] §천 특성류, ⁋명제 4](/ko/math/algebraic_varieties/chern_classes#prop4){: data-lid="gat3t" }에 의하여 $\sum_{j=0}^kp^\ast c_j(\mathcal{S})\zeta^{k-j}=0$이다. $m\geq 1$에 대하여 여기에 $\zeta^{m-1}$을 곱하고 $p_\ast$를 취하면, projection formula와 식 (4)로부터

$$\sum_{j=0}^kc_j(\mathcal{S})\sigma_{m-j}=0$$

을 얻는다. 즉 $c(\mathcal{S})\sum_i\sigma_i=1$이다. 위의 exact sequence로부터 $c(\mathcal{S})c(\mathcal{Q})=1$이므로 $c_i(\mathcal{Q})=\sigma_i=\varphi(h_i)$이다. 

$\Lambda$에서 $e_i$들은 $e_0=1$과 $\sum_{r=0}^m(-1)^re_rh_{m-r}=0$에 의하여 $h_i$들로부터 결정되므로, 위의 식과 비교하면 $\varphi(e_i)=(-1)^ic_i(\mathcal{S})=c_i(\mathcal{S}^\vee)$이다. $e_i=s_{(1^i)}$이므로 이는 $\sigma_{(1^i)}$와 같다. 마지막으로 $c_i(\mathcal{S}^\vee)=e_i(x_1,\ldots,x_k)$이고 $\Lambda_k$는 $e_1,\ldots,e_k$로 생성되므로, 임의의 $f\in\Lambda$에 대하여 $\varphi(f)=f(x_1,\ldots,x_k)$이다.
:::

부호와 dual을 정리하면, $\sigma_{(1^i)}$에 해당하는 것은 $\mathcal{S}$가 아니라 $\mathcal{S}^\vee$의 Chern class이고, $\mathcal{Q}$에는 dual을 취하지 않는다. 가령 $k=1$이면 $\Gr(1,n)=\mathbb{P}(V)$에서 $\mathcal{S}=\mathcal{O}(-1)$이므로 $c_1(\mathcal{S}^\vee)$는 hyperplane class $\sigma_1$이다.

$W\subseteq V$를 $W$ 위에서 $0$인 linear functional들의 공간 $W^\perp\subseteq V^\vee$로 보내는 것은 isomorphism $\Gr(k,V)\cong\Gr(n-k,V^\vee)$를 준다. $W^\perp=(V/W)^\vee$이므로 이 isomorphism에 의하여 $\Gr(n-k,V^\vee)$의 tautological subbundle은 $\mathcal{Q}^\vee$에, tautological quotient bundle은 $\mathcal{S}^\vee$에 대응된다. 따라서 $\Gr(n-k,V^\vee)$의 $\sigma_i$는 $\Gr(k,V)$의 $\sigma_{(1^i)}$에 대응되고, $\omega(h_i)=e_i$이므로 일반적으로 $\sigma_\lambda$는 $\sigma_{\lambda'}$에 대응된다.

## 직선의 개수

$\mathbb{P}^3=\mathbb{P}(\mathbb{C}^4)$ 안의 직선들은 $\Gr(2,4)$의 점들과 같다. 이 $4$차원 공간에서 $\sigma_1$은 주어진 직선과 만나는 직선들의 class이고, $\sigma_2$는 주어진 점을 지나는 직선들, $\sigma_{(1,1)}$은 주어진 평면에 포함되는 직선들의 class이다.

::: 예시 10
$\mathbb{P}^3$의 일반의 네 직선 $l_1,l_2,l_3,l_4$와 모두 만나는 직선의 개수를 세자. [정리 6](#thm6){: data-lid="oibb5" }에 의하여 $\sigma_1^2=\sigma_2+\sigma_{(1,1)}$이고, [명제 2](#prop2){: data-lid="9v49c" }에 의하여 $\int\sigma_2^2=\int\sigma_{(1,1)}^2=1$, $\int\sigma_2\sigma_{(1,1)}=0$이다. 따라서

$$\int_{\Gr(2,4)}\sigma_1^4=1+0+0+1=2$$

이고, [따름정리 5](#cor5){: data-lid="zo2k3" }에 의하여 이러한 직선은 정확히 두 개이다.

이는 다음과 같이 직접 확인할 수 있다. $l_1,l_2,l_3$이 서로 만나지 않는다 하고 $l_1=\mathbb{P}(A)$, $l_2=\mathbb{P}(B)$라 하면 $\mathbb{C}^4=A\oplus B$이다. $l_3$은 $l_1,l_2$와 만나지 않으므로 어떤 isomorphism $T:A\rightarrow B$의 그래프의 projectivization이다. $l_3$의 점 $[a+Ta]$를 지나고 $l_1,l_2$와 만나는 직선은 $\mathbb{P}(\span(a,Ta))$ 하나이므로, 세 직선과 모두 만나는 직선들은 $[a]\in\mathbb{P}(A)$로 매개화된다. $A$의 basis와 이를 $T$로 옮긴 $B$의 basis를 택하고 해당하는 좌표를 $(x_1,x_2,y_1,y_2)$라 하면, 이 직선들의 합집합은 smooth quadric

$$Q=\{x_1y_2-x_2y_1=0\}$$

이고 직선들은 서로 만나지 않는다. 따라서 $l_4\not\subseteq Q$이면, 네 직선과 모두 만나는 직선들은 $l_4\cap Q$의 점들과 일대일로 대응된다. 

{% diagram Math/Algebraic_Combinatorics/Schubert_Calculus-3.svg width="17.44em" alt="네 직선과 모두 만나는 두 직선" %}

일반의 $l_4$는 $Q$와 서로 다른 두 점에서 만난다. 반면 $l_4\not\subseteq Q$가 $Q$에 접하면 $l_4\cap Q$는 한 점이므로 원하는 직선은 하나뿐이다. 교집합이 유한하면 중복도를 고려하여 센 교점의 개수는 항상 $\int\sigma_1^4=2$이므로, 이 때 해당하는 교점의 중복도는 $2$이다. 마지막으로 $Q$에는 위에서 $[a]$로 매개화한 직선들 외에 또 하나의 직선족 $\{[sa+tTa]\mid[a]\in\mathbb{P}(A)\}$ ($[s:t]\in\mathbb{P}^1$)이 있고, $l_1,l_2,l_3$은 모두 여기에 속한다. 이 족의 직선은 앞의 족의 모든 직선과 만나므로, $l_4$도 이 족에 속하면 네 직선과 모두 만나는 직선은 무한히 많다. 
:::

다음 예에서는 Schubert variety가 아니라 vector bundle의 section의 영점집합을 다룬다. 이 때 결과는 일반의 cubic surface뿐만 아니라 모든 smooth cubic surface에서 성립한다.

::: 정리 11 (Cayley–Salmon)
$\mathbb{P}^3$의 임의의 smooth cubic surface는 정확히 $27$개의 직선을 포함한다.
:::
::: 증명
$X=\{f=0\}$이라 하자. $f$는 $V=\mathbb{C}^4$ 위의 cubic form이므로 각각의 $W\in\Gr(2,4)$에 $f\vert_W$를 대응시키는 것은 rank $4$ vector bundle $\Sym^3\mathcal{S}^\vee$의 section $\tau$를 정의한다. $\mathbb{P}(W)\subseteq X$인 것은 $\tau(W)=0$인 것과 같다. 

우선 $\tau$의 모든 영점이 nondegenerate임을 보이자. $\tau(W_0)=0$이라 하고, $W_0=\{\x_3=\x_4=0\}$이도록 $V$의 좌표를 택하자. 그럼 $f\in(\x_3,\x_4)$이므로 $\x_1,\x_2$에 대한 homogeneous quadratic polynomial $q_3,q_4$가 존재하여

$$f\equiv\x_3q_3(\x_1,\x_2)+\x_4q_4(\x_1,\x_2)\pmod{(\x_3,\x_4)^2}$$

이다. $\Gr(2,4)$에서 $W_0$ 근방의 점은 $\x_1,\x_2$에 대한 linear form $L_3,L_4$를 사용하여 $\{\x_3=L_3,\x_4=L_4\}$로 나타나고, 이 점에서 $\tau$의 값은 $f(\x_1,\x_2,L_3,L_4)$이다. 따라서 $W_0$에서 $\tau$의 미분은 다음의 선형사상

$$(L_3,L_4)\mapsto L_3q_3+L_4q_4$$

이다. 직선 $\mathbb{P}(W_0)$ 위에서 $f$의 편미분들은 순서대로 $0,0,q_3,q_4$이므로, $X$가 smooth라는 것으로부터 $q_3$과 $q_4$는 공통영점을 갖지 않고 따라서 서로소이다. $L_3q_3+L_4q_4=0$이면 $q_4$는 $L_3q_3$을 나누고 따라서 $L_3$을 나누는데, $q_4$의 degree는 $2$이므로 $L_3=0$이고 같은 이유로 $L_4=0$이다. 즉 위의 선형사상은 단사이고, 양변의 차원이 모두 $4$이므로 isomorphism이다. 

따라서 $\tau$의 영점은 모두 isolated이고, compact한 $\Gr(2,4)$에서 그 개수는 유한하다. 이제 $E=\Sym^3\mathcal{S}^\vee$라 하면 $c_4(E)$는 $E$의 Euler class이다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋명제 7](/ko/math/algebraic_topology/characteristic_classes#prop7){: data-lid="8o5pc" }) $E$에서 zero section을 제외한 것을 $E_0$이라 하자. $\tau$는 zero section과 homotopic하므로, Euler class는 Thom class $u\in H^8(E,E_0)$의 $\tau$에 의한 pullback이다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 3](/ko/math/algebraic_topology/characteristic_classes#def3){: data-lid="epono" }) $\tau$의 영점들을 $p_1,\ldots,p_N$이라 하면 $\tau$는 이들 밖에서 $E_0$으로 가므로, $\tau^\ast u$는 $H^8(\Gr(2,4),\Gr(2,4)\setminus\{p_1,\ldots,p_N\})$의 원소로 정의된다. $p_i$들의 서로소인 열린근방 $D_i$를 택하면 excision에 의하여 이 group은 $\bigoplus_iH^8(D_i,D_i\setminus\{p_i\})$와 같고, 이를 $H^8(\Gr(2,4))$로 보낸 뒤 적분한 값은 각 성분에서 얻은 값의 합이다. $E$의 trivialization에서 $\tau$는 $p_i$ 근방에서 $\mathbb{C}^4$의 원점 근방으로의 biholomorphic map이고 따라서 방향을 보존하므로, 각 성분에서 얻은 값은 $1$이다. 즉 $N=\int c_4(E)$이다. $\mathcal{S}^\vee$의 Chern root를 $x_1,x_2$라 하면 $\Sym^3\mathcal{S}^\vee$의 Chern root는 $3x_1,2x_1+x_2,x_1+2x_2,3x_2$이므로

$$\begin{aligned}c_4(\Sym^3\mathcal{S}^\vee)&=9x_1x_2(2x_1+x_2)(x_1+2x_2)\\&=9x_1x_2\left(2(x_1+x_2)^2+x_1x_2\right)=18\sigma_1^2\sigma_{(1,1)}+9\sigma_{(1,1)}^2\end{aligned}$$

이다. 마지막 등식은 [정리 9](#thm9){: data-lid="n3946" }로부터 얻어진다. $\sigma_1^2=\sigma_2+\sigma_{(1,1)}$이므로 [명제 2](#prop2){: data-lid="9u8ih" }에 의하여 $\int\sigma_1^2\sigma_{(1,1)}=\int\sigma_{(1,1)}^2=1$이고, 구하는 개수는 $18+9=27$이다.
:::

가령 $\x_1^3+\x_2^3+\x_3^3+\x_4^3=0$으로 주어진 surface에서는 이 직선들을 모두 적을 수 있다. 네 좌표를 두 쌍 $\{\x_i,\x_j\}$, $\{\x_k,\x_l\}$로 나누고 $1$의 세제곱근 $\varepsilon,\varepsilon'$을 택하면 $\x_i=-\varepsilon\x_j$, $\x_k=-\varepsilon'\x_l$로 주어진 직선은 이 surface에 포함된다. 쌍으로 나누는 방법이 $3$가지이고 $\varepsilon,\varepsilon'$을 택하는 방법이 $9$가지이므로 이들은 $27$개이고, [정리 11](#thm11){: data-lid="gnex6" }에 의하여 이것이 전부이다. Singular인 cubic surface의 경우에는 직선의 개수가 이보다 적거나, cone과 같이 무한히 많을 수 있다.

## Grassmannian의 degree

$\Gr(k,n)$을 Plücker embedding에 의하여 $\mathbb{P}(\bigwedge^kV)$의 subvariety로 보자. ([\[대수다양체\] §그라스만 다양체, ⁋정의 6](/ko/math/algebraic_varieties/grassmannians#def6){: data-lid="cc8mt" }) 그 degree, 즉 일반의 codimension $k(n-k)$인 linear subspace와의 교점의 개수는 standard tableau의 개수로 주어진다.

::: 명제 12
Plücker embedding에 대한 $\Gr(k,n)$의 degree는

$$\int_{\Gr(k,n)}\sigma_1^{k(n-k)}=f^{((n-k)^k)}=(k(n-k))!\prod_{i=0}^{k-1}\frac{i!}{(n-k+i)!}$$

이다.
:::
::: 증명
$\mathbb{P}(\bigwedge^kV)$의 tautological line bundle을 $\Gr(k,n)$으로 제한한 것은 $\bigwedge^k\mathcal{S}$이다. 따라서 hyperplane class의 제한은 $c_1(\bigwedge^k\mathcal{S}^\vee)=c_1(\mathcal{S}^\vee)$이고, [정리 9](#thm9){: data-lid="6ahwy" }에 의하여 이는 $\sigma_1$이다. 이로부터 degree는 $\int\sigma_1^{k(n-k)}$이다.

[정리 6](#thm6){: data-lid="s0ewb" }에 의하여 $\sigma_1$을 곱하는 것은 직사각형 안에서 Young diagram에 한 칸을 추가하는 모든 방법에 대한 합이다. 따라서 $\sigma_1^{k(n-k)}$에서 $\sigma_{((n-k)^k)}$의 계수는 $\varnothing$에서 시작하여 한 칸씩 추가하면서 $((n-k)^k)$에 이르는 방법의 수이고, 추가한 순서대로 칸에 숫자를 적으면 이는 $f^{((n-k)^k)}$이다. $\int\sigma_{((n-k)^k)}=1$이므로 첫째 등식을 얻는다. 직사각형의 $(i,j)$ 위치의 칸의 hook length는 $(n-k-j)+(k-i)+1$이므로 $i$번째 행의 hook length들의 곱은 $(n-i)!/(k-i)!$이고, [§대칭군의 표현, ⁋정리 16](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm16){: data-lid="qxeav" }에 이를 대입하고 $k-i$를 다시 $i$로 적으면 둘째 등식을 얻는다.
:::

$\Gr(2,4)$의 degree는 $2$이고, 이는 $\mathbb{P}^5$의 quadric이다. $\sigma_1$은 $F_{n-k}$와 $0$이 아닌 교집합을 갖는 $W$들의 class이기도 하므로, 이 degree는 [예시 10](#ex10){: data-lid="tmizn" }과 같이 개수를 세는 문제의 답이 된다. 

::: 예시 13
다음은 직선 또는 평면의 개수를 세는 두 예이다.

1. $\Gr(2,5)$는 $\mathbb{P}^4$의 직선들을 매개화하고 $\sigma_1$은 주어진 평면과 만나는 직선들의 class이다. $\Gr(2,5)$의 차원은 $6$이고 degree는 $6!\cdot\frac{0!}{3!}\cdot\frac{1!}{4!}=5$이므로, $\mathbb{P}^4$에서 일반의 여섯 평면과 모두 만나는 직선은 $5$개이다.

2. $\Gr(3,6)$은 $\mathbb{P}^5$의 평면들을 매개화한다. $\lambda=(2,1)$이면 [정의 1](#def1){: data-lid="4l4yc" }의 조건은 $\dim(W\cap F_2)\geq 1$과 $\dim(W\cap F_4)\geq 2$이므로, $\Omega_\lambda$는 $\mathbb{P}^5$의 직선 $l$과 이를 포함하는 $3$차원 linear subspace $M$에 대하여, $l$과 만나고 $M$과의 교집합이 직선을 포함하는 평면들의 집합이다. $(3,2,1)^\vee=(2,1)$이므로 [따름정리 8](#cor8){: data-lid="b8h30" }과 [§Littlewood–Richardson 규칙, ⁋예시 9](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#ex9){: data-lid="tvmbt" }에 의하여

    $$\int_{\Gr(3,6)}\sigma_{(2,1)}^3=c_{(2,1)(2,1)}^{(3,2,1)}=2$$

    이다. 즉 일반의 세 쌍 $l_i\subseteq M_i$에 대하여 이러한 조건을 모두 만족하는 평면은 $2$개이다.
:::

두 계산에서 모두 flag들이 일반적이라는 가정은 교점의 개수를 정확히 세기 위해 필요하다. 임의의 flag에 대해서는, 교집합이 유한집합이라면 중복도를 고려하여 센 교점의 개수가 이 값과 같다.

---

**참고문헌**

**[EH]** D. Eisenbud, J. Harris, *3264 and all that: A second course in algebraic geometry*, Cambridge University Press, 2016.  
**[Ful1]** W. Fulton, *Young tableaux*, London Mathematical Society Student Texts 35, Cambridge University Press, 1997.  
**[Ful2]** W. Fulton, *Intersection theory*, 2nd ed., Springer, 1998.  
**[Kle]** S. L. Kleiman, *The transversality of a general translate*, Compositio Mathematica 28 (1974), 287–297.  
**[Mac]** I. G. Macdonald, *Symmetric functions and Hall polynomials*, 2nd ed., Oxford University Press, 1995.
