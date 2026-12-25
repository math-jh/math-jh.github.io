---
title: "Teichmüller 공간"
description: "Hyperbolic metric과 marking을 이용하여 Teichmüller space를 정의한다. Right-angled hexagon에서 hyperbolic pair of pants를 분류하고 Fenchel–Nielsen 좌표가 homeomorphism임을 증명한 뒤, 복소구조와 그 tangent space를 quadratic differential로 기술한다."
excerpt: "Hyperbolic pair of pants와 Fenchel–Nielsen 좌표"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/teichmuller_spaces
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 20

published: false
---

$\mathbb{C}$ 위에서 genus $g$의 곡선은 compact Riemann surface이고, 그 바탕의 oriented surface는 $g$만으로 결정된다. 따라서 genus $g$의 곡선들을 분류하는 것은 하나의 고정된 곡면 위의 복소구조들을 분류하는 것과 같다. 이 때 고정된 곡면과의 동일시까지 함께 기억하여 분류하면 Teichmüller space를 얻으며, 이는 곡선의 moduli space와 달리 Euclidean space와 homeomorphic한 다루기 쉬운 공간이다. 이번 글에서는 복소구조를 hyperbolic metric으로 바꾸어 이 사실을 증명한다. 

이 글에서 $\overline{S}$는 genus $g$의 closed connected oriented surface이고, $P=\{s_1,\ldots,s_n\}\subseteq\overline{S}$는 서로 다른 $n$개의 점이며, $S=\overline{S}\setminus P$이다. 우리는 언제나

$$2g-2+n>0$$

이라 가정한다. $\chi(S)=2-2g-n$이므로 이는 $\chi(S)<0$과 같다. Genus $g$의 곡선 $C$와 그 위의 서로 다른 점 $p_1,\ldots,p_n$에 대해서는 $D=\sum p_i$와 $X=C\setminus\{p_1,\ldots,p_n\}$으로 적는다. 

## 쌍곡계량과 uniformization

상반평면 $\mathbb{H}=\{z\in\mathbb{C}:\operatorname{Im}z>0\}$에 metric

$$\frac{\dd{x}^2+\dd{y}^2}{y^2}$$

을 주자. 행렬 $\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\SL_2(\mathbb{R})$은 $z\mapsto(az+b)/(cz+d)$를 통해 $\mathbb{H}$에 작용하고, 이 action은 $\operatorname{PSL}_2(\mathbb{R})=\SL_2(\mathbb{R})/\{\pm1\}$을 지난다. 이 글에서 *hyperbolic surface*는 곡률이 $-1$인 Riemannian metric이 주어진 oriented surface를 뜻한다. 

::: 명제 1
위의 metric에 대하여 다음이 성립한다. 

1. $\mathbb{H}$는 complete이고 곡률은 $-1$이다. $\operatorname{PSL}_2(\mathbb{R})$은 $\mathbb{H}$의 orientation-preserving isometry들의 group과 같고, 단위접선벡터들의 집합에 simply transitive하게 작용한다. 이는 $\mathbb{H}$의 biholomorphism들의 group이기도 하다. 
2. $\mathbb{H}$의 측지선은 $\mathbb{R}$에 수직인 반원과 $\mathbb{R}$에 수직인 직선이다. 
3. Complete이고 단순연결인 hyperbolic surface는 $\mathbb{H}$와 orientation-preserving isometric하다. 
:::
::: 증명
$\gamma(z)=(az+b)/(cz+d)$에 대하여 $\gamma'(z)=(cz+d)^{-2}$이고 $\operatorname{Im}\gamma(z)=\operatorname{Im}z/\lvert cz+d\rvert^2$이므로, $\lvert\gamma'(z)\rvert/\operatorname{Im}\gamma(z)=1/\operatorname{Im}z$이다. 즉 $\gamma$는 isometry이다. $z\mapsto az+b$ ($a>0$)들은 $i$를 임의의 점으로 옮기고, $i$의 stabilizer는 $\gamma=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$들로 이루어지며 $\gamma'(i)=(\cos\theta+i\sin\theta)^{-2}$이다. 따라서 이 action은 단위접선벡터들 위에서 simply transitive하다. Action이 $\mathbb{H}$ 위에서 transitive하므로 어떤 $\varepsilon>0$에 대하여 모든 점에서 길이 $\varepsilon$만큼의 측지선이 존재하고, $\mathbb{H}$는 complete이다. 

이제 $w=(z-i)/(z+i)$로 $\mathbb{H}$를 단위원판과 동일시하면 ([\[복소해석학\] §등각사상과 Möbius 변환, ⁋정리 14](/ko/math/complex_analysis/conformal_maps#thm14){: data-lid="o8tw9" }) metric은 $4\lvert\dd{w}\rvert^2/(1-\lvert w\rvert^2)^2$이 된다. $\lvert w\rvert=\tanh(r/2)$로 두면 $2\dd{\lvert w\rvert}/(1-\lvert w\rvert^2)=\dd{r}$이고 $2\lvert w\rvert/(1-\lvert w\rvert^2)=\sinh r$이므로, 이는 극좌표에서

$$\dd{r}^2+\sinh^2r\dd{\theta}^2\tag{1}$$

이다. 원점에서 나오는 측지선 $\theta=\theta_0$을 따른 변분장 $\partial_\theta$의 길이는 $\sinh r$이고, 이는 이 측지선에 수직인 Jacobi field이다. ([\[리만기하학\] §비교 정리, ⁋명제 4](/ko/math/riemannian_geometry/comparison_theorems#prop4){: data-lid="jxdvw" }) $2$차원에서 Jacobi field의 방정식은 $J''+KJ=0$이므로 $K=-1$이다. 

Orientation-preserving isometry는 한 점에서의 값과 미분으로 결정되므로, 앞에서 본 simple transitivity에 의하여 모두 $\operatorname{PSL}_2(\mathbb{R})$에 속한다. Biholomorphism에 대한 주장은 단위원판의 automorphism들이 ([\[복소해석학\] §등각사상과 Möbius 변환, ⁋정리 12](/ko/math/complex_analysis/conformal_maps#thm12){: data-lid="x12mo" }) 단위접선벡터들 위에서 역시 simply transitive하게 작용하고 $\operatorname{PSL}_2(\mathbb{R})$을 포함한다는 것에서 나온다. 

허수축 위의 두 점 $ia,ib$ ($a<b$)를 잇는 곡선의 길이는 $\int\lvert\dd{y}\rvert/y$ 이상이므로 $\log(b/a)$ 이상이고, 등호는 허수축을 따라 단조롭게 움직일 때에만 성립한다. 따라서 허수축은 측지선이다. $\operatorname{PSL}_2(\mathbb{R})$은 단위접선벡터들 위에서 transitive하므로 다른 측지선은 모두 허수축의 image이고, Möbius 변환은 원과 직선을 원과 직선으로 옮기며 각을 보존하므로 둘째 주장을 얻는다. 

마지막으로 $Y$를 complete이고 단순연결인 hyperbolic surface라 하고 $p\in Y$를 택하자. $\exp_p$는 diffeomorphism이고 ([\[리만기하학\] §비교 정리, ⁋정리 11](/ko/math/riemannian_geometry/comparison_theorems#thm11){: data-lid="pp4l5" }), $p$를 중심으로 하는 극좌표에서 $Y$의 metric은 $\dd{r}^2+G^2\dd{\theta}^2$ 꼴이다. ([\[리만기하학\] §지수사상, ⁋정리 9](/ko/math/riemannian_geometry/exponential_map#thm9){: data-lid="hfdmv" }) 여기서 $G$는 $G(0)=0$, $G'(0)=1$, $G''-G=0$을 만족하므로 $G=\sinh r$이고, metric은 식 (1)과 같다. 
:::

두 측지선이 $\mathbb{R}\cup\{\infty\}$에서 만나면 이들이 *ideal endpoint*를 공유한다고 한다. $1$이 아닌 $\gamma\in\operatorname{PSL}_2(\mathbb{R})$은 trace의 절댓값에 따라 세 종류로 나누어진다. $\lvert\tr\gamma\rvert<2$이면 $\gamma$는 *elliptic*으로, $\mathbb{H}$ 안에 유일한 fixed point를 갖는다. $\lvert\tr\gamma\rvert=2$이면 $\gamma$는 *parabolic*으로, $z\mapsto z\pm1$과 conjugate이고 $\mathbb{R}\cup\{\infty\}$에 유일한 fixed point를 갖는다. $\lvert\tr\gamma\rvert>2$이면 $\gamma$는 *hyperbolic*으로, 어떤 $\ell>0$에 대하여 $z\mapsto e^\ell z$와 conjugate이다. 이 경우 $\gamma$가 보존하는 측지선은 두 fixed point를 잇는 것 하나이며, 이를 $\gamma$의 *axis*라 부르고 $\operatorname{Ax}(\gamma)$로 적는다. $\gamma$는 $\operatorname{Ax}(\gamma)$를 따라 거리

$$\ell=2\operatorname{arccosh}\frac{\lvert\tr\gamma\rvert}{2}\tag{2}$$

만큼 옮기는 translation이고, 이를 *translation length*라 부른다. 

측지선 $L$에 대한 reflection을 $R_L$로 적자. 가령 허수축에 대한 reflection은 $z\mapsto-\bar{z}$이고, 반원 $\lvert z\rvert=r$에 대한 reflection은 $z\mapsto r^2/\bar{z}$이다. 서로 다른 두 측지선 $L,L'$에 대하여 $R_{L'}R_L$은 $L$과 $L'$이 $\mathbb{H}$에서 만나면 그 교점을 고정하므로 elliptic이다. 이들이 ideal endpoint를 하나 공유하면 이를 $\infty$로 옮기고, 그렇지 않으면 두 반원 $\lvert z\rvert=r$, $\lvert z\rvert=r'$으로 옮겨 계산하면 다음을 얻는다. 전자의 경우 $R_{L'}R_L$은 그 ideal endpoint를 고정하는 parabolic element이고, 후자의 경우 $L$과 $L'$의 common perpendicular를 axis로 갖고 $L$에서 $L'$을 향하여 $L$과 $L'$ 사이의 거리의 두 배만큼 옮기는 hyperbolic element이다. 거꾸로 hyperbolic element $\gamma$와 $\operatorname{Ax}(\gamma)$에 수직인 측지선 $L$, 또는 parabolic element $\gamma$와 그 fixed point를 끝점으로 갖는 측지선 $L$이 주어지면, $\gamma=R_{L'}R_L$을 만족하는 측지선 $L'$이 유일하게 존재한다. 

위에서 common perpendicular의 존재와 유일성은 직접 확인할 수 있다. 만나지 않고 ideal endpoint를 공유하지 않는 두 측지선을 허수축과 끝점이 $0<x_1<x_2$인 반원으로 옮기자. 허수축에 수직인 측지선은 반원 $\lvert z\rvert=r$이고, 이것이 둘째 반원에 수직인 것은 $r^2=x_1x_2$인 것과 같다. 마찬가지로 허수축과, 허수축의 끝점이 아닌 점 $x\in\mathbb{R}$가 주어지면 $x$를 끝점으로 갖고 허수축에 수직인 측지선은 $\lvert z\rvert=\lvert x\rvert$ 하나이다. 

곡률이 상수이므로 측지선으로 둘러싸인 영역의 넓이는 각만으로 결정된다. 

::: 보조정리 2
$k$개의 측지선분을 변으로 갖는 $\mathbb{H}$의 다각형의 내각이 $\alpha_1,\ldots,\alpha_k$라 하자. 꼭짓점이 $\mathbb{R}\cup\{\infty\}$에 있는 것을 허용하고, 이 경우 그 내각은 $0$으로 둔다. 그럼 이 다각형의 넓이는 $(k-2)\pi-\sum_{j=1}^k\alpha_j$이다. 
:::
::: 증명
Isometry로 옮겨 어떤 변도 $\mathbb{R}$에 수직인 직선 위에 있지 않고 어떤 꼭짓점도 $\infty$가 아니라 하자. 넓이 형식은 $y^{-2}\dd{x}\wedge\dd{y}=\dd{(y^{-1}\dd{x})}$이므로, [\[미분다양체\] §스토크스 정리, ⁋정리 1](/ko/math/manifolds/stokes_theorem#thm1){: data-lid="s3r0k" }에 의하여 넓이는 boundary를 반시계방향으로 돌며 $y^{-1}\dd{x}$를 적분한 값이다. 꼭짓점이 $\mathbb{R}$에 있는 경우에는 그 근방을 높이 $y=\varepsilon$에서 잘라낸다. 두 변은 이 꼭짓점에서 $\mathbb{R}$에 수직이므로 잘린 부분의 길이는 $O(\varepsilon^2)$이고, 그 위에서의 적분은 $\varepsilon\rightarrow0$일 때 $0$으로 간다. 

$j$번째 변이 반원 $x=c+R\cos\theta$, $y=R\sin\theta$ 위에 있다 하면 그 위에서 $y^{-1}\dd{x}=-\dd{\theta}$이므로, 이 변 위에서의 적분은 $\theta$의 변화량 $\Delta_j$의 $-1$배이다. 반원의 접선의 방향은 $\theta$와 상수만큼 차이가 나므로 $\Delta_j$는 이 변을 따라가는 동안의 접선의 회전각과 같다. 꼭짓점에서의 회전각은 $\pi-\alpha_j$이고 전체 회전각은 $2\pi$이므로 $\sum_j\Delta_j+\sum_j(\pi-\alpha_j)=2\pi$이다. 따라서 넓이는 $-\sum_j\Delta_j=(k-2)\pi-\sum_j\alpha_j$이다. 
:::

이제 곡선을 hyperbolic surface로 바꾸는 것은 다음 정리로 이루어진다. 우리는 이를 증명 없이 사용한다. 

::: 정리 3 (Uniformization)
단순연결 Riemann surface는 $\mathbb{P}^1$, $\mathbb{C}$, $\mathbb{H}$ 중 정확히 하나와 biholomorphic하다. 
:::

Orientation이 주어진 surface 위의 Riemannian metric은 접평면의 $90^\circ$ 회전을 정하므로 복소구조를 정한다. 어떤 복소구조를 정하는 metric을 그 복소구조에 대하여 *conformal*하다고 하자. $\operatorname{PSL}_2(\mathbb{R})$의 두 가지 의미로부터 다음을 얻는다. 

::: 명제 4
Genus $g$의 곡선 $C$와 점 $p_1,\ldots,p_n$, $X=C\setminus\{p_1,\ldots,p_n\}$이 주어졌다 하고 $2g-2+n>0$이라 하자. 

1. $X$ 위에 곡률이 $-1$인 complete conformal metric이 유일하게 존재한다. 이 metric에 대하여 $X=\mathbb{H}/\Gamma$이고, $\Gamma\cong\pi_1(X)$는 $1$ 이외의 원소가 elliptic이 아닌 $\operatorname{PSL}_2(\mathbb{R})$의 subgroup이다. $\Gamma$는 $\mathbb{H}$에 *properly discontinuous*하게 작용한다. 즉 임의의 compact subset $\widetilde{K}\subseteq\mathbb{H}$에 대하여 $\gamma\widetilde{K}\cap\widetilde{K}\neq\emptyset$인 $\gamma\in\Gamma$는 유한 개이다. 
2. 각각의 $p_i$는 $C$ 안에서 근방 $V_i$를 가져, $V_i\setminus\{p_i\}$는 적당한 $h>0$에 대한 $\{\operatorname{Im}z>h\}/\langle z\mapsto z+1\rangle$과 isometric하고 $e^{2\pi iz}$은 $p_i$에서의 local coordinate로 연장된다. 
3. $\Gamma$의 parabolic element는 어떤 $p_i$를 도는 loop의 $0$ 아닌 거듭제곱과 conjugate이고, 그 역도 성립한다. 
:::
::: 증명
1. $X$의 universal cover를 $\widetilde{X}$라 하자. $\mathbb{P}^1$의 biholomorphism은 항상 fixed point를 가지므로, $\widetilde{X}\cong\mathbb{P}^1$이면 $X=\mathbb{P}^1$이고 $\chi(X)=2$이다. $\widetilde{X}\cong\mathbb{C}$이면 fixed point를 갖지 않는 $\mathbb{C}$의 biholomorphism은 translation뿐이므로 $X$는 $\mathbb{C}$를 translation들의 discrete group으로 나눈 것이고, 따라서 $\mathbb{C}$, $\mathbb{C}^\times$ 또는 복소토러스이다. 이들의 Euler characteristic은 각각 $1,0,0$이다. $\chi(X)=2-2g-n<0$이므로 [정리 3](#thm3){: data-lid="duhr8" }에 의하여 $\widetilde{X}\cong\mathbb{H}$이다. [명제 1](#prop1){: data-lid="pp712" }에 의하여 deck transformation들은 isometry이므로 $\mathbb{H}$의 metric은 $X$ 위의 complete metric을 정의한다. Deck transformation은 fixed point를 갖지 않으므로 elliptic이 아니다. 또 $X$가 Hausdorff이고 $\mathbb{H}\rightarrow X$가 covering map이므로, 임의의 두 점 $z,z'\in\mathbb{H}$는 $\gamma U\cap U'\neq\emptyset$인 $\gamma\in\Gamma$가 많아야 하나뿐인 근방 $U,U'$을 갖는다. Compact subset $\widetilde{K}\times\widetilde{K}$를 이러한 $U\times U'$ 유한 개로 덮으면 properly discontinuous임을 안다. 

    곡률이 $-1$인 complete conformal metric이 또 하나 주어지면, 이를 $\widetilde{X}$로 당긴 것은 [명제 1](#prop1){: data-lid="7he19" }의 셋째 결과에 의하여 orientation-preserving isometry $\widetilde{X}\rightarrow\mathbb{H}$를 주고, 이는 conformal이므로 biholomorphism이다. 이를 처음의 biholomorphism $\widetilde{X}\cong\mathbb{H}$과 비교하면 둘은 $\operatorname{PSL}_2(\mathbb{R})$의 원소만큼 차이가 나고, 이는 isometry이므로 두 metric은 같다. 

2. 다른 $p_j$를 포함하지 않는 $p_i$의 근방을 $p_i$에서의 local coordinate로 단위원판과 동일시하여 holomorphic embedding $j:\mathbb{D}\setminus\{0\}\rightarrow X$를 얻고, $c$를 $0$을 반시계방향으로 도는 loop의 $j$에 대한 image라 하자. 만일 $c$가 $\Gamma$에서 자명하면 $j$는 $\mathbb{D}\setminus\{0\}\rightarrow\mathbb{H}$로 들어올려진다. $\mathbb{H}$는 단위원판과 biholomorphic하므로 이 lift는 bounded function이고, [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋정리 5](/ko/math/complex_analysis/isolated_singularities#thm5){: data-lid="wa7ij" }에 의하여 $0$으로 holomorphic하게 연장된다. 최대 절댓값의 원리에 의하여 $0$에서의 값도 $\mathbb{H}$의 점이므로, $j(q)$는 $q\rightarrow0$일 때 $X$의 점으로 수렴한다. 이는 $C$에서 $j(q)\rightarrow p_i$라는 것에 모순이다. 

    따라서 $c$에 해당하는 $\gamma\in\Gamma$는 $1$이 아니다. $\operatorname{PSL}_2(\mathbb{R})$의 $1$이 아닌 유한한 order의 원소는 elliptic이므로 $\gamma$의 order는 무한하고, $q=e^{2\pi iz}$로 $\mathbb{D}\setminus\{0\}$의 universal cover를 $\mathbb{H}$로 두면 $j$는 $J(z+1)=\gamma J(z)$를 만족하는 holomorphic map $J:\mathbb{H}\rightarrow\mathbb{H}$로 들어올려진다. $\mathbb{H}$의 holomorphic self-map은 거리를 늘리지 않으므로 ([\[복소해석학\] §등각사상과 Möbius 변환, ⁋정리 13](/ko/math/complex_analysis/conformal_maps#thm13){: data-lid="08gb3" })

    $$d(J(z),\gamma J(z))\leq d(z,z+1)\leq\frac{1}{\operatorname{Im}z}$$

    이고, $\operatorname{Im}z\rightarrow\infty$일 때 이는 $0$으로 간다. Hyperbolic element는 모든 점을 translation length 이상 움직이므로 $\gamma$는 parabolic이다. Conjugation으로 $\gamma(z)=z+\varepsilon$, $\varepsilon=\pm1$이라 하자. 그럼 $J(z+1)=J(z)+\varepsilon$이므로 $u=e^{2\pi iJ(z)}$은 $q$의 holomorphic function $\mathbb{D}\setminus\{0\}\rightarrow\mathbb{D}\setminus\{0\}$이고, 같은 이유로 $0$으로 연장된다. $q$가 $0$을 한 바퀴 돌 때 $u$는 $0$을 $\varepsilon$바퀴 돈다. $u(0)\neq0$이면 이 횟수가 $0$이 되어 모순이므로 $u(0)=0$이고, $u$의 $0$에서의 order는 $\varepsilon>0$과 같아 $1$이다. 즉 $u$는 $p_i$에서의 local coordinate이고, 충분히 큰 $h$에 대하여 $\{\lvert u\rvert<e^{-2\pi h}\}$가 구하는 근방이다. 

3. 역은 증명하였다. 둘째 결과의 $V_i$들을 서로소가 되도록 택하고, $V_i'\subseteq V_i$를 $\{\operatorname{Im}z>eh\}$에 해당하는 근방이라 하자. $K=C\setminus\bigcup V_i'$은 compact이고 $\Gamma$는 $\mathbb{H}$에 자유롭고 properly discontinuous하게 작용하므로, 어떤 $0<\varepsilon<1$에 대하여 $K$ 위에 있는 모든 $z\in\mathbb{H}$와 모든 $1\neq\gamma\in\Gamma$는 $d(z,\gamma z)\geq\varepsilon$을 만족한다. $\gamma$가 parabolic이면 $d(z,\gamma z)<\varepsilon$인 $z$가 존재하고, 이는 어떤 $V_i'\setminus\{p_i\}$ 위에 있다. $z$를 포함하는 $V_i\setminus\{p_i\}$의 preimage의 component를 $B$라 하면, $\{\operatorname{Im}z>eh\}$의 점과 $\{\operatorname{Im}z=h\}$ 사이의 거리는 $1$보다 크므로 $\gamma z\in B$이다. 따라서 $\gamma$는 $B$를 보존하고, $B$의 stabilizer는 $p_i$를 도는 loop으로 생성된다. 
:::

[명제 4](#prop4){: data-lid="raft6" }의 $V_i\setminus\{p_i\}$를 $p_i$에서의 *cusp*이라 부른다. 거꾸로 compact subset 바깥이 유한 개의 cusp $\{\operatorname{Im}z>h\}/\langle z\mapsto z+1\rangle$인 hyperbolic surface는 complete이고, 각각의 cusp에 좌표 $e^{2\pi iz}$으로 한 점씩을 더하면 compact Riemann surface가 된다. 따라서 $n$개의 점이 표시된 곡선 $(C,p_1,\ldots,p_n)$을 주는 것과 $n$개의 cusp을 갖는 이러한 hyperbolic surface $X$를 주는 것은 같으며, $(C,p_1,\ldots,p_n)$들 사이의 isomorphism은 cusp의 번호를 보존하는 orientation-preserving isometry와 같다. 

## 닫힌 측지선

$X$ 또는 $S$ 위의 닫힌 곡선이 한 점으로도, 어떤 $p_i$ 또는 $s_i$를 도는 loop의 거듭제곱으로도 homotopic하지 않을 때 이를 *essential*하다고 하자. Hyperbolic metric은 각각의 essential homotopy class에서 하나의 대표를 골라준다. 

::: 명제 5
[명제 4](#prop4){: data-lid="uw7oj" }의 $X=\mathbb{H}/\Gamma$에 대하여 다음이 성립한다. 

1. 임의의 essential closed curve $c$는 유일한 닫힌 측지선 $c^\ast$와 freely homotopic하다. $c$에 해당하는 $\Gamma$의 원소를 $\gamma$라 하면 $c^\ast$의 길이 $\ell(c)$는 $2\operatorname{arccosh}(\lvert\tr\gamma\rvert/2)$이다. 
2. $c$가 simple closed curve이면 $c^\ast$도 그러하다. 서로소인 essential simple closed curve $c,d$가 (방향을 무시하고) homotopic하지 않으면 $c^\ast$와 $d^\ast$는 서로소이다. 
3. 임의의 $B>0$에 대하여 $\ell(c)\leq B$인 essential homotopy class $[c]$는 유한 개뿐이다. 
:::
::: 증명
1. [명제 4](#prop4){: data-lid="2gaku" }에 의하여 $\gamma$는 hyperbolic이다. $c$와 homotopic한 닫힌 측지선의 lift 중 하나는 $\gamma$가 보존하는 측지선이므로 $\operatorname{Ax}(\gamma)$이고, 거꾸로 $\operatorname{Ax}(\gamma)$의 image는 그러한 닫힌 측지선이다. 길이는 식 (2)에서 나온다. 

2. $\gamma$가 보존하는 $c$의 lift를 $\tilde{c}$라 하자. $c$가 simple이므로 $\tilde{c}$는 embedded line이고, $\operatorname{Ax}(\gamma)$와 유한한 거리 안에 있으므로 $\operatorname{Ax}(\gamma)$와 같은 ideal endpoint를 갖는다. $\delta\in\Gamma$에 대하여 $\delta\tilde{c}$와 $\tilde{c}$는 같거나 서로소이므로 $\delta\tilde{c}$의 양 끝점은 $\tilde{c}$의 양 끝점을 분리하지 않는다. 두 측지선이 한 점에서 가로질러 만나는 것은 그 끝점들이 서로를 분리하는 것과 동치이므로, $\operatorname{Ax}(\gamma)$와 $\delta\operatorname{Ax}(\gamma)$는 같거나 서로소이다. 

    남은 것은 $c^\ast$가 자신의 image를 한 번만 돈다는 것이다. $\Gamma$가 elliptic element를 갖지 않으므로 $\operatorname{Ax}(\gamma)$의 $\Gamma$에서의 stabilizer는 hyperbolic element $\gamma_0$으로 생성되는 infinite cyclic group이고, $\gamma=\gamma_0^k$이다. 필요하면 $\gamma_0$을 $\gamma_0^{-1}$로 바꾸어 $k\geq1$이라 하자. $c$가 simple이므로 $\tilde{c}$의 stabilizer는 $\gamma$로 생성된다. 따라서 $k\geq2$이면 $\gamma_0\tilde{c}$는 $\tilde{c}$와 서로소이다. $\Omega$를 $\mathbb{H}\setminus\tilde{c}$의 두 component 중 $\gamma_0\tilde{c}$를 포함하는 것이라 하면, $\gamma_0$은 orientation과 두 끝점을 보존하므로 $\gamma_0\Omega\subsetneq\Omega$이다. 이를 $k$번 반복하면 $\gamma\Omega\subsetneq\Omega$인데 $\gamma\tilde{c}=\tilde{c}$이므로 모순이다. 

    $c,d$가 서로소이면 같은 논증에 의하여 이들의 lift의 끝점들은 서로를 분리하지 않으므로 $c^\ast$와 $d^\ast$는 가로질러 만나지 않는다. 이들이 같은 측지선이면 둘 모두 이를 한 번 돌므로 $c$와 $d$는 방향을 무시하고 homotopic하다. 

3. $V_i$를 [명제 4](#prop4){: data-lid="zuevb" }의 근방이라 하자. $\{\operatorname{Im}z>h\}$에 포함되는 측지선 중 $z\mapsto z+m$ ($m\neq0$)으로 보존되는 것은 없으므로 어떤 닫힌 측지선도 $V_i$에 포함되지 않는다. $\{\operatorname{Im}z=h\}$와 $\{\operatorname{Im}z=h'\}$ 사이의 거리는 $\log(h'/h)$이므로, 길이가 $B$ 이하인 닫힌 측지선은 모두 $\operatorname{Im}z>he^{B/2}$에 해당하는 부분을 제외한 compact subset $K_B\subseteq X$에 포함된다. Compact subset $\widetilde{K}\subseteq\mathbb{H}$를 그 image가 $K_B$를 포함하도록 택하면, 길이가 $B$ 이하인 닫힌 측지선에 해당하는 conjugacy class는 $d(z,\gamma z)\leq B$인 $z\in\widetilde{K}$를 갖는 원소 $\gamma$를 포함한다. $\Gamma$의 action이 properly discontinuous하므로, $\widetilde{K}$의 닫힌 $B$-neighborhood를 생각하면 이러한 $\gamma$는 유한 개임을 안다. 
:::

위상적인 곡선과 이들의 homotopy class를 오가기 위하여, surface의 topology에 대한 다음의 고전적인 결과들 또한 증명 없이 사용한다. 이 글에서 $(\overline{S},P)$의 isotopy는 매 순간 $P$의 각 점을 고정하는 $\overline{S}$의 diffeomorphism들의 smooth family를 뜻한다. 

::: 정리 6 (Baer, Epstein)
$\overline{S},P,S$를 이 글의 처음과 같이 두자. 

1. $\overline{S}$의 두 orientation-preserving diffeomorphism이 $P$의 각 점을 고정하고 $S$의 self-map으로서 homotopic하면, 이들은 $P$를 고정하면서 isotopic하다. 
2. $S$ 위의 simple closed curve가 $S$에서 한 점으로 homotopic하면 $S$ 안의 disk를 bound하고, $s_i$를 도는 loop의 거듭제곱과 homotopic하면 $P$의 점들 중 $s_i$만을 포함하는 $\overline{S}$ 안의 disk를 bound한다. 서로소인 두 essential simple closed curve가 방향을 무시하고 homotopic하면 이들은 $S$ 안의 annulus를 bound한다. 
3. 서로소이고 서로 homotopic하지 않은 essential simple closed curve들 $c_1,\ldots,c_N$과, 같은 조건을 만족하는 $c_1',\ldots,c_N'$이 주어졌고 모든 $i$에 대하여 $c_i$와 $c_i'$이 homotopic하다 하자. 그럼 모든 $c_i$를 동시에 $c_i'$으로 옮기는 $(\overline{S},P)$의 isotopy가 존재한다. 
:::

## Hyperbolic pair of pants

구면에서 서로소인 세 open disk를 제거한 surface를 *pair of pants*라 부른다. 모든 hyperbolic surface는 이들을 붙여 만들어지고, pair of pants 위의 hyperbolic metric은 세 boundary component의 길이만으로 결정된다. 이 결과는 직각만을 갖는 육각형에 대한 다음 결과에서 나온다. 만나지 않는 두 측지선 사이의 거리는 이들이 ideal endpoint를 공유하면 $0$으로, 그렇지 않으면 common perpendicular 위의 선분의 길이로 둔다. 

::: 보조정리 7
$d_1,d_2,d_3\geq0$이 주어졌다 하자. 서로 만나지 않는 $\mathbb{H}$의 세 측지선 $L_1,L_2,L_3$으로서, 어느 것도 나머지 둘을 분리하지 않고 $\{i,j,k\}=\{1,2,3\}$일 때마다 $L_i$와 $L_j$ 사이의 거리가 $d_k$인 것이 존재한다. $L_1,L_2,L_3$의 끝점들이 $\mathbb{R}\cup\{\infty\}$에서 놓이는 cyclic order를 고정하면, 이러한 $(L_1,L_2,L_3)$은 $\operatorname{PSL}_2(\mathbb{R})$의 action을 제외하고 유일하다. 
:::
::: 증명
$\mathbb{R}^3$에 $\langle v,w\rangle=v_1w_1+v_2w_2-v_3w_3$을 주고, $\mathbb{H}$를 $\{v:\langle v,v\rangle=-1,v_3>0\}$과 동일시하자. 측지선은 $\langle u,u\rangle=1$인 $u$에 대한 $L_u=\{v\in\mathbb{H}:\langle v,u\rangle=0\}$이고, $u$는 half-plane $D_u=\{v\in\mathbb{H}:\langle v,u\rangle\geq0\}$을 함께 정한다. $D_{-u}$는 반대쪽 half-plane이다. 서로 다른 $L_u$와 $L_{u'}$이 만나지 않는다 하고 isometry로

$$u=\pm(1,0,0),\qquad u'=\pm(-\cosh d,0,\sinh d)$$

꼴이나, ideal endpoint를 공유하는 경우 이에 해당하는 꼴 $u'=\pm(-1,1,1)$로 옮겨 계산하면, $L_u$와 $L_{u'}$ 사이의 거리가 $d$일 때 $\langle u,u'\rangle=-\cosh d$인 것과 $D_u,D_{u'}$이 서로소이거나 $D_{-u},D_{-u'}$이 서로소인 것이 동치이고, $\langle u,u'\rangle=\cosh d$인 것과 $D_u,D_{u'}$ 중 하나가 다른 하나를 포함하는 것이 동치임을 안다. 또 $u,u'$이 linearly independent이고 $L_u$와 $L_{u'}$이 만나면, 교점의 orthogonal complement 위에서 $\langle-,-\rangle$가 positive definite이므로 $\lvert\langle u,u'\rangle\rvert<1$이다. 

조건을 만족하는 $L_1,L_2,L_3$이 주어졌다 하자. $L_i$가 나머지 둘을 분리하지 않으므로 이들을 포함하지 않는 $L_i$의 half-plane이 있고, 이를 $D_{u_i}$라 하면 $D_{u_1},D_{u_2},D_{u_3}$은 서로소이다. 따라서 $u_1,u_2,u_3$의 Gram 행렬은

$$G=\begin{pmatrix}1&-\cosh d_3&-\cosh d_2\\-\cosh d_3&1&-\cosh d_1\\-\cosh d_2&-\cosh d_1&1\end{pmatrix}$$

이다. 거꾸로 임의의 $d_1,d_2,d_3\geq0$에 대하여

$$\det G=1-2\cosh d_1\cosh d_2\cosh d_3-\cosh^2d_1-\cosh^2d_2-\cosh^2d_3\leq-4$$

이고 $G$의 대각성분은 양수이므로, $G$의 signature는 $(2,1)$이다. 따라서 Gram 행렬이 $G$인 $\mathbb{R}^3$의 basis $u_1,u_2,u_3$이 존재하고, 이는 $\langle-,-\rangle$를 보존하는 선형사상들의 group $\operatorname{O}(2,1)$의 action을 제외하고 유일하다. 

이러한 $u_1,u_2,u_3$에 대하여 $L_i=L_{u_i}$들은 서로 만나지 않고 거리는 $d_k$이다. 각각의 쌍 $i\neq j$에 대하여 $D_{u_i},D_{u_j}$가 서로소이거나 $D_{-u_i},D_{-u_j}$가 서로소이다. 만일 어떤 쌍은 전자이고 어떤 쌍은 후자라면, 두 쌍이 공유하는 index가 있으므로 $D_{u_1},D_{u_2}$가 서로소이고 $D_{-u_2},D_{-u_3}$이 서로소라 해도 된다. 그럼 $D_{u_1}\subseteq D_{-u_2}\subseteq D_{u_3}$이므로 $\langle u_1,u_3\rangle\geq1$이 되어 모순이다. 따라서 필요하면 $u_i$를 모두 $-u_i$로 바꾸어 $D_{u_1},D_{u_2},D_{u_3}$이 서로소라 할 수 있고, 이 때 어떤 $L_i$도 나머지 둘을 분리하지 않는다. 

이제 $(L_i)$와 $(L_i')$이 모두 조건을 만족한다 하고 $u_i,u_i'$을 앞에서와 같이 half-plane들이 서로소가 되도록 택하자. $Au_i=u_i'$인 $A\in\operatorname{O}(2,1)$이 존재한다. 만일 $A$가 $\{v_3>0\}$ 쪽의 sheet을 보존하지 않으면 $-A$가 이를 보존하고 $D_{u_i}$를 $D_{-u_i'}$으로 옮기므로, $D_{-u_1'}$과 $D_{-u_2'}$은 서로소이다. 그런데 이들은 모두 $D_{u_3'}$을 포함하므로 모순이다. 따라서 $A$는 $\mathbb{H}$의 isometry이고 $L_i$를 $L_i'$으로 옮긴다. $\mathbb{R}\cup\{\infty\}$에서 $D_{u_1},D_{u_2},D_{u_3}$이 자르는 세 구간의 cyclic order는 orientation-reversing isometry에 의하여 뒤집어지므로, cyclic order가 같으면 $A$는 orientation을 보존한다. $u_1,u_2,u_3$이 basis이므로 이러한 $A$는 유일하다. 
:::

[보조정리 7](#lem7){: data-lid="dvmuv" }의 $L_i$와 $L_j$를 잇는 common perpendicular 위의 선분들은 서로 만나지 않고 $L_k$와도 만나지 않는다. 실제로 $L_i$와 $L_j$를 잇는 선분이 $L_k$와 만나면 이는 $D_{u_k}$에 들어갔다 나와야 하므로 $L_k$와 두 번 만나고, 이는 불가능하다. 또 두 선분은 모두 하나의 $L_i$에 수직이므로, 만난다면 같은 측지선 위에 있어 앞의 경우가 된다. 따라서 $d_1,d_2,d_3>0$이면 이 세 선분과 $L_1,L_2,L_3$ 위의 선분들은 여섯 개의 각이 모두 직각인 육각형을 이룬다. 이를 *right-angled hexagon*이라 부른다. 

{% diagram Math/Moduli_of_Curves/Teichmuller_Spaces-1.svg width="18.88em" alt="단위원판에서의 세 측지선 L_1, L_2, L_3과 그 common perpendicular들이 이루는 right-angled hexagon" %}

$d_k=0$이면 길이가 $d_k$인 변은 하나의 ideal vertex로 바뀐다. 어느 경우든 [보조정리 2](#lem2){: data-lid="xx8ad" }에 의하여 이 다각형의 넓이는 $\pi$이다. 가령 $d_k=0$인 $k$가 하나이면 이는 네 개의 직각과 내각이 $0$인 꼭짓점 하나를 갖는 오각형이므로 넓이는 $3\pi-2\pi=\pi$이다. 

이제 $Q$를 oriented pair of pants의 interior라 하고 세 end에 번호를 붙이자. $\pi_1(Q)$는 rank $2$인 free group이고, 다음의 두 조건

$$a_1a_2a_3=1,\qquad\text{$a_i$는 $i$번째 boundary component를 $Q$가 왼쪽에 놓이는 방향으로 도는 loop과 freely homotopic}$$

을 만족하는 $a_1,a_2,a_3\in\pi_1(Q)$를 택할 수 있다. $\ell_1,\ell_2,\ell_3\geq0$에 대하여, $Q$ 위의 *boundary length $(\ell_1,\ell_2,\ell_3)$의 hyperbolic structure*란, complete hyperbolic surface with geodesic boundary $Y$와 $Q$에서 $Y$의 interior로의 orientation-preserving diffeomorphism으로서, $i$번째 end가 $\ell_i>0$이면 길이 $\ell_i$의 geodesic boundary component에, $\ell_i=0$이면 cusp에 해당하는 것을 뜻한다. $Y$의 각각의 boundary component에 $\mathbb{H}$의 half-plane을 $z\mapsto e^{\ell_i}z$가 생성하는 group으로 나눈 것을 붙이면 complete hyperbolic surface를 얻으므로, [명제 1](#prop1){: data-lid="xqn04" }에 의하여 $Y$의 universal cover는 $\mathbb{H}$에서 서로소인 open half-plane들을 제거한 closed subset $\widetilde{Y}\subseteq\mathbb{H}$이고, $\operatorname{PSL}_2(\mathbb{R})$에서의 conjugation을 제외하고 결정되는 homomorphism $\rho:\pi_1(Q)\rightarrow\operatorname{PSL}_2(\mathbb{R})$를 얻는다. 이를 $Y$의 *holonomy*라 부른다. 

::: 정리 8
$Q$와 $a_1,a_2,a_3$을 위와 같이 두자. 

1. 임의의 $\ell_1,\ell_2,\ell_3\geq0$에 대하여 $Q$ 위에 boundary length $(\ell_1,\ell_2,\ell_3)$의 hyperbolic structure가 존재한다. 그 넓이는 $2\pi$이다. 
2. $\rho$와 $\rho'$이 같은 boundary length를 갖는 두 hyperbolic structure의 holonomy이면, 모든 $a\in\pi_1(Q)$에 대하여 $\rho'(a)=\gamma\rho(a)\gamma^{-1}$을 만족하는 $\gamma\in\operatorname{PSL}_2(\mathbb{R})$이 유일하게 존재한다. 
:::
::: 증명
1. $d_i=\ell_i/2$에 대하여 [보조정리 7](#lem7){: data-lid="jahr9" }의 $L_1,L_2,L_3$을 택하고, 이들이 정하는 다각형을 $W$라 하자. $W$와 orientation을 뒤집은 복사본 $\overline{W}$를 $L_1,L_2,L_3$ 위의 변을 따라 붙인 것을 $Y$라 하자. $L_i$에 대한 reflection이 $\mathbb{H}$의 isometry이므로 붙인 변의 근방에서 $Y$의 metric은 smooth이고 곡률은 $-1$이다. $W$의 각이 직각이므로, 길이가 $d_i$인 변과 그 복사본은 꺾이지 않고 이어져 길이 $2d_i=\ell_i$의 닫힌 측지선을 이룬다. $d_i=0$이면 ideal vertex를 $\infty$로 옮겼을 때 $W$는 그 근방에서 $\{0\leq x\leq r,y>h\}$ 꼴이므로 $Y$는 $\{y>h\}/\langle z\mapsto z+2r\rangle$ 꼴이고, 이는 cusp이다. $Y$의 interior는 구면에서 세 closed disk 또는 점을 제거한 것이고, 필요하면 $W$와 $\overline{W}$를 바꾸어 orientation을 맞출 수 있다. 넓이는 $W$의 넓이의 두 배이다. 

2. $\ell_i>0$이면 $C_i=\operatorname{Ax}(\rho(a_i))$라 하고, $\ell_i=0$이면 $C_i$를 parabolic element $\rho(a_i)$의 fixed point를 중심으로 하는 horocycle, 즉 이 점을 $\infty$로 옮겼을 때 수평선이 되는 곡선이라 하자. $\rho(a_i)$가 옮기는 방향으로 $C_i$에 방향을 준다. $a_i$의 선택에 의하여 $\widetilde{Y}$는, 또는 $\ell_i=0$인 경우 $\widetilde{Y}$에서 cusp의 작은 근방의 preimage를 뺀 것은 $C_i$의 왼쪽에 놓인다. $Y$의 서로 다른 boundary component들과 cusp의 작은 근방들은 양의 거리만큼 떨어져 있으므로, horocycle들을 충분히 작게 택하면 $C_1,C_2,C_3$은 서로소이고, axis인 것들은 ideal endpoint를 공유하지 않으며, horocycle들의 중심은 서로 다르고 axis인 것들의 끝점과도 다르다. 특히 다음이 성립한다. 

    $$i\neq j\implies\text{$C_j$는 $C_i$의 왼쪽에 놓인다.}\tag{3}$$

    $L_3$을 $C_1$과 $C_2$에 모두 수직인 유일한 측지선이라 하자. 여기서 $C_i$가 horocycle이면 $C_i$에 수직이라는 것은 그 중심을 끝점으로 갖는다는 것과 같다. $\rho(a_1)=R_{L_2}R_{L_3}$과 $\rho(a_2)=R_{L_3}R_{L_1}$을 만족하는 측지선 $L_2,L_1$이 유일하게 존재하고, $a_1a_2a_3=1$에서

    $$\rho(a_1)=R_{L_2}R_{L_3},\qquad\rho(a_2)=R_{L_3}R_{L_1},\qquad\rho(a_3)=R_{L_1}R_{L_2}$$

    이다. $\rho(a_i)$들은 hyperbolic 또는 parabolic이므로 $L_1,L_2,L_3$은 서로 만나지 않고, $\{i,j,k\}=\{1,2,3\}$일 때 $L_i$와 $L_j$는 $C_k$에 수직이며 그 사이의 거리는 $\ell_k/2$이다. 

    이제 어떤 $L_i$도 나머지 둘을 분리하지 않음을 보이자. 위의 식은 index의 cyclic permutation에 대하여 대칭이므로 $L_1$이 $L_2$와 $L_3$을 분리한다 가정하자. $C_2$는 $L_1$에서 $L_3$을 향하는 방향이고 $C_3$은 $L_2$에서 $L_1$을 향하는 방향이므로, $C_2$와 $C_3$은 모두 $L_1$을 $L_2$ 쪽에서 $L_3$ 쪽으로 수직으로 가로지르고, 각각 $L_1$과 한 점에서만 만난다. 이 방향의 왼쪽에 해당하는 $L_1$의 방향을 위쪽이라 하면, $C_2$의 왼쪽과 $L_1$의 교집합은 점 $C_2\cap L_1$의 위쪽이므로 식 (3)에 의하여 점 $C_3\cap L_1$은 $C_2\cap L_1$의 위쪽에 있다. 같은 이유로 $C_2\cap L_1$은 $C_3\cap L_1$의 위쪽에 있으므로 모순이다. 

    따라서 $L_1,L_2,L_3$은 $d_k=\ell_k/2$에 대하여 [보조정리 7](#lem7){: data-lid="c14yo" }의 조건을 만족한다. 이로부터 $C_1$이 axis이면 $L_1$은 $C_1$과 만나지 않고, $C_1$이 horocycle이면 $L_1$은 그 중심을 끝점으로 갖지 않으므로 필요하면 이를 더 작게 택하여 $L_1$과 만나지 않게 할 수 있다. $C_2$는 $C_1$의 왼쪽에 있고 $L_1$과 만나므로 $L_1$은 $C_1$의 왼쪽에 있다. $C_1$은 $L_3$에서 $L_2$를 향하므로 이는 $L_1,L_2,L_3$의 끝점들의 cyclic order를 결정한다. $\rho'$에서 같은 방법으로 얻은 측지선들을 $L_i'$이라 하면, [보조정리 7](#lem7){: data-lid="j9nsh" }에 의하여 $\gamma L_i=L_i'$인 $\gamma\in\operatorname{PSL}_2(\mathbb{R})$이 존재하고, $R_{\gamma L}=\gamma R_L\gamma^{-1}$이므로 $\rho'(a_i)=\gamma\rho(a_i)\gamma^{-1}$이다. 

    마지막으로 $\gamma$의 유일성을 위해 $\gamma\neq1$이 $\rho(a_1),\rho(a_2)$와 모두 commute한다 하자. $\mathbb{R}\cup\{\infty\}$에서 $\gamma$의 fixed point의 집합은 $\rho(a_1)$의 것과 같고 $\rho(a_2)$의 것과도 같아야 하는데, 앞에서 보았듯 이 둘은 서로 다르다. 
:::

## Teichmüller 공간

::: 정의 9
Genus $g$의 곡선 $C$와 그 위의 서로 다른 점 $p_1,\ldots,p_n$에 대하여, $f(s_i)=p_i$를 만족하는 orientation-preserving diffeomorphism $f:\overline{S}\rightarrow C$를 $(C,p_1,\ldots,p_n)$의 *marking*이라 한다. 두 쌍 $(C,f)$와 $(C',f')$은, $\varphi\circ f$와 $f'$이 $P$를 고정하면서 isotopic하도록 하는 isomorphism $\varphi:(C,p_1,\ldots,p_n)\rightarrow(C',p_1',\ldots,p_n')$이 존재할 때 동치라 한다. 이러한 equivalence class $[C,f]$들의 집합 $\operatorname{Teich}_{g,n}$을 *Teichmüller space*라 부른다. 
:::

$n=0$이면 $\operatorname{Teich}_g$로 적는다. $2g-2+n>0$이므로 [명제 4](#prop4){: data-lid="sw89u" }의 hyperbolic metric을 통해 $X=\mathbb{H}/\Gamma$이고, marking $f$는 isomorphism

$$\rho:\pi_1(S)\rightarrow\pi_1(X)\cong\Gamma\subseteq\operatorname{PSL}_2(\mathbb{R})$$

을 정의한다. $\widetilde{X}\cong\mathbb{H}$의 선택과 base point의 선택에 의하여, 이 homomorphism은 $\operatorname{PSL}_2(\mathbb{R})$에서의 conjugation을 제외하고 결정된다. 이를 $(C,f)$의 *holonomy*라 부르고, 이렇게 얻어지는 $\rho$들의 집합을 $\mathcal{R}_{g,n}\subseteq\Hom(\pi_1(S),\operatorname{PSL}_2(\mathbb{R}))$로 적는다. 

::: 명제 10
Holonomy는 전단사 $\operatorname{Teich}_{g,n}\rightarrow\mathcal{R}_{g,n}/\operatorname{PSL}_2(\mathbb{R})$을 정의한다. 
:::
::: 증명
$\varphi\circ f$와 $f'$이 isotopic하면 이들의 holonomy는 conjugate이므로, 보일 것은 단사라는 것이다. $(C,f)$와 $(C',f')$의 holonomy를 $\rho,\rho'$이라 하고 $\rho'=\gamma\rho\gamma^{-1}$이라 하자. 그럼 $\gamma:\mathbb{H}\rightarrow\mathbb{H}$는 orientation-preserving isometry $\varphi:X\rightarrow X'$을 정의하고, $\varphi\circ f$와 $f'$은 $\pi_1(S)$에서 $\pi_1(X')$으로의 같은 homomorphism을 conjugation을 제외하고 정의한다. $X'$의 universal cover가 contractible이므로 이들은 homotopic하다. ([\[대수적 위상수학\] §Eilenberg–MacLane 공간, ⁋명제 4](/ko/math/algebraic_topology/eilenberg_maclane_spaces#prop4){: data-lid="bufsc" }) $\varphi$는 $s_i$를 도는 loop에 해당하는 cusp을 같은 loop에 해당하는 cusp으로 보내므로 [명제 4](#prop4){: data-lid="wegrd" }의 좌표를 통해 $\varphi(p_i)=p_i'$인 isomorphism $C\rightarrow C'$으로 연장된다. 따라서 $f'^{-1}\circ\varphi\circ f$에 [정리 6](#thm6){: data-lid="e4na0" }의 첫째 결과를 적용하면 된다. 
:::

$\pi_1(S)$의 유한한 generating set을 고정하여 $\Hom(\pi_1(S),\operatorname{PSL}_2(\mathbb{R}))$을 $\operatorname{PSL}_2(\mathbb{R})$의 유한한 곱의 부분공간으로 보고, $\operatorname{Teich}_{g,n}$에는 $\mathcal{R}_{g,n}$의 quotient topology를 준다. 이는 generating set의 선택에 의존하지 않는다. Essential closed curve $c$에 대하여 [명제 5](#prop5){: data-lid="3jajl" }의 길이는 함수

$$\ell_c:\operatorname{Teich}_{g,n}\rightarrow\mathbb{R}_{>0};\qquad\ell_c([C,f])=\ell(f(c))=2\operatorname{arccosh}\frac{\lvert\tr\rho(c)\rvert}{2}$$

를 정의하고, 이는 연속이다. 

## Fenchel–Nielsen 좌표

$S$ 위의 서로소이고 서로 homotopic하지 않은 essential simple closed curve들의 모임 $\{c_1,\ldots,c_N\}$으로서 $S\setminus\bigcup c_i$의 모든 component가 구면에서 세 점을 뺀 것과 homeomorphic한 것을 $S$의 *pants decomposition*이라 부른다. 

{% diagram Math/Moduli_of_Curves/Teichmuller_Spaces-2.svg width="24.52em" alt="Genus 2인 곡면의 pants decomposition: 곡선 c_1, c_2, c_3을 따라 자르면 두 pair of pants Q_1, Q_2를 얻는다" %}

::: 보조정리 11
서로소이고 서로 homotopic하지 않은 $S$ 위의 essential simple closed curve들은 언제나 많아야 $3g-3+n$개이고, pants decomposition으로 확장할 수 있다. Pants decomposition은 정확히 $3g-3+n$개의 곡선으로 이루어지며, 이는 $S$를 $2g-2+n$개의 조각으로 자른다. 
:::
::: 증명
$S\setminus\bigcup c_i$의 component $Q$가 genus $h$의 closed surface에서 $k$개의 점을 뺀 것과 homeomorphic하다 하자. $\chi(Q)\geq0$인 경우는 $(h,k)=(0,0),(0,1),(0,2),(1,0)$이다. $2g-2+n>0$이므로 $Q$가 구면이나 torus 전체일 수는 없고, 만일 $Q$가 disk, 한 점을 뺀 disk 또는 annulus이면 어떤 $c_i$가 essential이 아니거나, 어떤 두 $c_i,c_j$가 homotopic하거나, $S$가 torus이므로 모두 가정에 모순이다. 따라서 $\chi(Q)<0$이고 $3h-3+k\geq0$이며, 등호는 $(h,k)=(0,3)$일 때에만 성립한다. 

Component들에 대한 합 $\sum_Q(3h_Q-3+k_Q)$는 simple closed curve 하나를 따라 자를 때마다 정확히 $1$씩 줄어든다. 자른 뒤에도 연결된 경우에는 $(h,k)$가 $(h-1,k+2)$로 바뀌고, 둘로 나누어지는 경우에는 $h_1+h_2=h$이고 $k_1+k_2=k+2$이기 때문이다. 처음의 값은 $3g-3+n$이므로 $N\leq3g-3+n$이고, 등호는 모든 component가 $(0,3)$인 것과 동치이다. $\chi(S)=\sum_Q\chi(Q)$이므로 이 경우 component의 개수는 $2g-2+n$이다. 

어떤 $Q$가 $(0,3)$이 아니라 하자. $h\geq1$이면 $Q$를 분리하지 않는 simple closed curve $d\subseteq Q$를, $h=0$이면 $k\geq4$이므로 $k$개의 점을 두 개 이상씩 나누는 simple closed curve $d\subseteq Q$를 택한다. 그럼 $d$는 $Q$에서 disk, 한 점을 뺀 disk 또는 annulus를 잘라내지 않는다. [정리 6](#thm6){: data-lid="fp5sq" }의 둘째 결과에 의하여, $d$가 essential이 아니거나 어떤 $c_i$와 homotopic하면 $d$는 $S$에서 disk, 한 점을 뺀 disk, 또는 $c_i$와 함께 annulus를 bound한다. 이 영역의 interior가 어떤 $c_j$를 포함하면 $c_j$는 다시 disk나 한 점을 뺀 disk를 bound하거나 $c_i$와 homotopic하게 되므로, 이 영역은 $Q$에 포함되어 $d$의 선택에 모순이다. 따라서 $d$를 더할 수 있고, 이 과정을 반복하면 pants decomposition을 얻는다. 
:::

Pants decomposition $\{c_1,\ldots,c_N\}$과 각각의 $c_i$의 방향을 고정하자. [정리 8](#thm8){: data-lid="pez70" }에 의하여 $X$의 조각들은 길이 $\ell_i=\ell_{c_i}$들로 결정되므로, 남은 것은 이웃한 조각들이 $c_i$를 따라 얼마나 어긋나게 붙어 있는지를 재는 것이다. 

$S$의 universal cover를 $\widetilde{S}$, deck transformation들의 group을 $\pi=\pi_1(S)$라 하자. 각각의 $i$에 대하여 $c_i$의 lift $\tilde{c}_i\subseteq\widetilde{S}$를 하나 고정하고, 그 stabilizer의 generator 중 $\tilde{c}_i$를 $c_i$의 방향으로 옮기는 것을 $x_i\in\pi$라 하자. $\widetilde{S}$에서 모든 $c_j$들의 preimage를 뺀 것의 component들을 생각하면, $\tilde{c}_i$의 왼쪽과 오른쪽에 닿는 component가 각각 하나씩 있다. 이들을 $\Omega_i^+$, $\Omega_i^-$로 적는다. Component $\Omega$의 stabilizer $\pi_\Omega\subseteq\pi$는 $\Omega$의 image인 조각 $Q$의 fundamental group이다. $\pi_{\Omega_i^\pm}$의 원소 중 이 조각의 boundary component 가운데 $\tilde{c}_i$에 해당하는 것과 다른 것을 한 바퀴 도는 것을 하나씩 골라 $y_i^\pm$로 적는다. 

$\rho\in\mathcal{R}_{g,n}$에 대하여 $\rho(x_i)$는 hyperbolic이고 $\rho(y_i^\pm)$는 hyperbolic이거나 parabolic이다. [정리 8](#thm8){: data-lid="rua19" }의 증명에서와 같이 $\operatorname{Ax}(\rho(x_i))$와 $\operatorname{Ax}(\rho(y_i^\pm))$의 common perpendicular, 또는 $\rho(y_i^\pm)$가 parabolic이면 그 fixed point를 끝점으로 갖고 $\operatorname{Ax}(\rho(x_i))$에 수직인 측지선이 유일하게 존재한다. 이것이 $\operatorname{Ax}(\rho(x_i))$와 만나는 점을 $p_i^\pm(\rho)$라 하자. 

::: 정의 12
위의 상황에서, $p_i^+(\rho)$에서 $p_i^-(\rho)$까지의 $\operatorname{Ax}(\rho(x_i))$ 위의 signed distance를 $t_i(\rho)$로 적고 *twist parameter*라 부른다. 여기서 $\operatorname{Ax}(\rho(x_i))$의 양의 방향은 $\rho(x_i)$가 옮기는 방향이다. $(\ell_1,\ldots,\ell_N,t_1,\ldots,t_N)$을 $\operatorname{Teich}_{g,n}$의 *Fenchel–Nielsen 좌표*라 부른다. 
:::

{% diagram Math/Moduli_of_Curves/Teichmuller_Spaces-3.svg width="27.59em" alt="상반평면에서 허수축 Ax(ρ(x_i))에 양쪽의 두 측지선으로부터 내린 수선의 발 p_i^+, p_i^-와 그 사이의 signed distance t_i" %}

$t_i$는 $\rho$를 conjugate해도 변하지 않으므로 $\operatorname{Teich}_{g,n}$ 위의 함수이다. $c_i$의 방향을 뒤집으면 왼쪽과 오른쪽이 바뀌고 양의 방향도 바뀌므로 $t_i$는 변하지 않는다. 따라서 $t_i$의 부호는 $S$의 orientation만으로 정해진 것이다. 한편 $\rho\vert_{\pi_{\Omega_i^\pm}}$는 conjugation을 제외하고 길이들로 결정되므로, $y_i^\pm$를 다르게 고르면 $t_i$에는 $\ell_1,\ldots,\ell_N$의 연속함수가 더해질 뿐이다. 즉 $t_i=0$이라는 조건은 선택에 의존하지만, $\ell_j$들을 고정했을 때 $t_i$의 변화량은 선택에 의존하지 않는다. 

::: 정리 13 (Fenchel–Nielsen)
$N=3g-3+n$이라 하자. Pants decomposition $\{c_1,\ldots,c_N\}$이 정하는 Fenchel–Nielsen 좌표

$$(\ell,t):\operatorname{Teich}_{g,n}\rightarrow\mathbb{R}_{>0}^{3g-3+n}\times\mathbb{R}^{3g-3+n}$$

은 homeomorphism이다. 특히 $\operatorname{Teich}_{g,n}$은 $\mathbb{R}^{6g-6+2n}$과 homeomorphic하고 contractible이다. 
:::
::: 증명
$[C,f]\in\operatorname{Teich}_{g,n}$이 주어지면, [명제 5](#prop5){: data-lid="76r5i" }의 둘째 결과에 의하여 $f(c_i)$와 homotopic한 닫힌 측지선들은 서로소인 simple closed curve이고, [정리 6](#thm6){: data-lid="h3zo0" }의 셋째 결과에 의하여 $f$를 동치인 marking으로 바꾸어 $f(c_i)$ 자신이 측지선이라 할 수 있다. 그럼 $X\setminus\bigcup f(c_i)$의 각 component의 closure는 [정리 8](#thm8){: data-lid="829d1" }의 의미에서의 hyperbolic structure이고, component $\Omega\subseteq\widetilde{S}$에 대하여 $\rho\vert_{\pi_\Omega}$는 그 holonomy이다. 

우선 $(\ell,t)$가 전사임을 보이자. $(\ell_1,\ldots,\ell_N)\in\mathbb{R}_{>0}^N$이 주어졌다 하자. $S\setminus\bigcup c_i$의 각각의 component $Q$에 대하여, $c_i$에 해당하는 boundary length가 $\ell_i$이고 $s_j$에 해당하는 것이 $0$인 hyperbolic structure $Y_Q$를 [정리 8](#thm8){: data-lid="hh0h9" }에 의하여 택한다. 같은 $c_i$에 해당하는 두 boundary component는 길이가 같으므로 orientation-reversing isometry로 이들을 붙일 수 있다. 길이 $\ell$의 닫힌 측지선의 한쪽 근방의 metric은 $\ell$로 결정되므로 이렇게 얻은 $X$는 hyperbolic surface이고, compact subset 바깥이 cusp들이므로 complete이다. Diffeomorphism $Q\cong\interior Y_Q$들을 boundary 근방에서 isotopy로 고쳐 이어 붙이면 marking $f$를 얻는다. 이로써 $\ell$이 주어진 값인 점 $[C,f]$가 존재하며, 이 점에서의 twist parameter를 $t^0$이라 하자. 

임의의 $\sigma\in\mathbb{R}^N$에 대하여, $X$를 $f(c_i)$들을 따라 자르고 각각의 $i$에 대하여 $f(c_i)$의 왼쪽의 조각을 오른쪽의 조각에 대하여 $f(c_i)$의 반대 방향으로 거리 $\sigma_i$만큼 밀어 다시 붙인 것을 $X_\sigma$라 하자. Marking $f_\sigma$는 $f(c_i)$들의 왼쪽 근방에서만 $f$를 바꾸어, $c_i$에 다가갈수록 이 이동을 연속적으로 상쇄하도록 정의한다. 이제 $\tilde{c}_j$에 닿는 두 component $\Omega_j^-$와 $\Omega_j^+$를 생각하자. $X_\sigma$의 holonomy $\rho_\sigma$를 $\pi_{\Omega_j^-}$ 위에서 $\rho$와 같도록 잡으면, $\widetilde{S}$에서 $\Omega_j^-$와 $\Omega_j^+$는 $\tilde{c}_j$만을 사이에 두고 이웃하므로 $\rho_\sigma\vert_{\pi_{\Omega_j^+}}$는 $\rho\vert_{\pi_{\Omega_j^+}}$를 $\operatorname{Ax}(\rho(x_j))$를 따라 $-\sigma_j$만큼 옮기는 translation으로 conjugate한 것이다. 따라서 $p_j^-$는 그대로이고 $p_j^+$는 음의 방향으로 $\sigma_j$만큼 움직여, $t_j(\rho_\sigma)=t_j^0+\sigma_j$이다. $\ell_j$들은 변하지 않으므로 $(\ell,t)$는 전사이다. 

다음으로 단사임을 보이자. $\rho,\rho'\in\mathcal{R}_{g,n}$이 같은 Fenchel–Nielsen 좌표를 갖는다 하자. [정리 8](#thm8){: data-lid="76x6r" }에 의하여, 각각의 component $\Omega\subseteq\widetilde{S}$에 대하여 $\pi_\Omega$ 위에서 $\rho'=\gamma_\Omega\rho\gamma_\Omega^{-1}$을 만족하는 $\gamma_\Omega\in\operatorname{PSL}_2(\mathbb{R})$이 유일하게 존재한다. $\delta\in\pi$에 대하여 $\pi_{\delta\Omega}=\delta\pi_\Omega\delta^{-1}$이므로, 유일성에 의하여

$$\gamma_{\delta\Omega}=\rho'(\delta)\gamma_\Omega\rho(\delta)^{-1}\tag{4}$$

이다. $\tilde{c}_i$의 양쪽의 $\Omega^\pm=\Omega_i^\pm$를 생각하자. $\gamma_{\Omega^+}$와 $\gamma_{\Omega^-}$는 모두 $\rho(x_i)$를 $\rho'(x_i)$로 conjugate하므로 $\operatorname{Ax}(\rho(x_i))$를 $\operatorname{Ax}(\rho'(x_i))$로 방향을 보존하며 옮긴다. 또 $\gamma_{\Omega^+}$는 $p_i^+(\rho)$를 $p_i^+(\rho')$으로, $\gamma_{\Omega^-}$는 $p_i^-(\rho)$를 $p_i^-(\rho')$으로 옮긴다. $t_i(\rho)=t_i(\rho')$이므로 $\gamma_{\Omega^-}$ 또한 $p_i^+(\rho)$를 $p_i^+(\rho')$으로 옮기고, 따라서 $\gamma_{\Omega^+}=\gamma_{\Omega^-}$이다. 식 (4)에 의하여 같은 결론이 $\tilde{c}_i$를 $\pi$의 원소로 옮긴 lift들에 대해서도 성립한다. $\widetilde{S}$가 연결되어 있으므로 임의의 두 component는 차례로 이웃한 유한 개의 component들로 이어지고, 모든 $\gamma_\Omega$는 하나의 $\gamma$와 같다. 그럼 식 (4)는 모든 $\delta\in\pi$에 대하여 $\rho'(\delta)=\gamma\rho(\delta)\gamma^{-1}$이라는 것이고, [명제 10](#prop10){: data-lid="p501r" }에 의하여 $\rho$와 $\rho'$은 $\operatorname{Teich}_{g,n}$의 같은 점을 정의한다. 

이제 $(\ell,t)$와 그 역함수가 연속임을 보이자. $\ell_i$가 연속임은 이미 보았다. $\mathcal{R}_{g,n}$ 위에서 $\rho(y_i^\pm)$의 종류는 $y_i^\pm$만으로 정해지고, 항상 hyperbolic이거나 항상 parabolic인 원소의 fixed point들은 행렬의 연속함수이다. 따라서 $p_i^\pm$와 $t_i$는 $\mathcal{R}_{g,n}$ 위의 연속함수이고, quotient topology의 정의에 의하여 $\operatorname{Teich}_{g,n}$ 위의 연속함수이다. 

역함수가 연속임을 보이기 위해서는 $\mathbb{R}_{>0}^N\times\mathbb{R}^N$의 각 점의 근방 $U$에서 $\mathcal{R}_{g,n}$으로의 연속함수로서 $(\ell,t)$와의 합성이 identity인 것을 찾으면 충분하다. 우선 [보조정리 7](#lem7){: data-lid="l6lin" }의 $u_1,u_2,u_3$은 local하게 $d_1,d_2,d_3$의 연속함수로 택할 수 있다. 이들을 열로 갖는 행렬을 $M$이라 하고 $J=\operatorname{diag}(1,1,-1)$이라 하면 $M^tJM=G$인데, 가역행렬 $M$을 $M^tJM$으로 보내는 함수는 symmetric matrix들의 공간으로의 submersion이므로 continuous local section을 갖기 때문이다. $R_{L_u}(v)=v-2\langle v,u\rangle u$이므로, [정리 8](#thm8){: data-lid="03wlk" }의 holonomy 또한 local하게 boundary length의 연속함수로 택할 수 있다. 즉 모든 component $\Omega$에 대하여, $\Omega$의 image인 조각의 holonomy $\tau_\Omega:\pi_\Omega\rightarrow\operatorname{PSL}_2(\mathbb{R})$을 $\ell$에 연속적으로 의존하도록 고정할 수 있다. 

Component $\Omega_0$을 하나 고정하고, $(\ell,t)\in U$에 대하여 이를 좌표로 갖는 $\rho\in\mathcal{R}_{g,n}$을 $\rho\vert_{\pi_{\Omega_0}}=\tau_{\Omega_0}$이도록 택하자. 단사의 증명에 의하여 이러한 $\rho$는 유일하다. 각각의 $\Omega$에 대하여 $\pi_\Omega$ 위에서 $\rho=k_\Omega\tau_\Omega k_\Omega^{-1}$이도록 하는 $k_\Omega\in\operatorname{PSL}_2(\mathbb{R})$이 유일하게 존재하고, $k_{\Omega_0}=1$이다. $\Omega$와 $\Omega'$이 $\delta\tilde{c}_i$를 사이에 두고 이웃하면, $k_{\Omega'}$은 $\tau_{\Omega'}(\delta x_i\delta^{-1})$의 axis를 $\rho(\delta x_i\delta^{-1})$의 axis로 방향을 보존하며 옮기고 이 axis 위의 한 점의 image가 $k_\Omega$와 $t_i$로 정해지는 원소이므로, $k_\Omega$가 $(\ell,t)$의 연속함수이면 $k_{\Omega'}$도 그러하다. 따라서 모든 $k_\Omega$와 $\rho\vert_{\pi_\Omega}$는 $(\ell,t)$의 연속함수이다. 임의의 $\delta\in\pi$에 대하여 $\rho(\delta)$는 $\rho(y)$ ($y\in\pi_{\Omega_0}$)의 fixed point를 $\delta y\delta^{-1}\in\pi_{\delta\Omega_0}$에 대한 $\rho(\delta y\delta^{-1})$의 fixed point로 옮긴다. $\Omega_0$의 boundary에 어떤 $c_i$의 lift가 있으므로, $\rho(y)$가 hyperbolic인 $y\in\pi_{\Omega_0}$ 둘을 그 네 fixed point가 서로 다르도록 택할 수 있다. 그럼 $\rho(\delta)$는 $(\ell,t)$에 연속적으로 의존하는 세 점을 역시 연속적으로 의존하는 세 점으로 옮기는 Möbius 변환이고, 따라서 $(\ell,t)$의 연속함수이다. 
:::

$\operatorname{Teich}_{0,3}$은 한 점이고, 이는 $\mathbb{P}^1$ 위의 세 점이 projective transformation을 제외하고 유일하다는 것과 같다. 또 [정리 8](#thm8){: data-lid="7m1or" }과 [보조정리 11](#lem11){: data-lid="c0wv0" }로부터 모든 $X$의 넓이는 $2\pi(2g-2+n)$이다. 

$c_i$가 아닌 곡선의 길이는 $\ell$과 $t$의 자명하지 않은 함수이다. 좌표의 개수가 $2$인 경우에 이를 계산해 보자. 

::: 예시 14
$(g,n)=(1,1)$이라 하고, $S$의 한 점에서 가로질러 만나는 simple closed curve $a,b$를 택하자. Orientation은 $a$가 북쪽을 향할 때 $b$가 $a$를 오른쪽에서 왼쪽으로 가로지르도록 정한다. $\{a\}$는 pants decomposition이고 $\pi_1(S)$는 $a,b$로 생성되는 free group이다. $\tilde{a}$를 $x=a$가 보존하는 lift라 하면 $b\tilde{a}$는 그 왼쪽에, $b^{-1}\tilde{a}$는 그 오른쪽에 있으므로 $y^+=bab^{-1}$, $y^-=b^{-1}ab$로 택할 수 있다. $\ell=\ell_a$, $t=t_a$라 하자. 

Conjugation으로

$$\rho(a)=A=\begin{pmatrix}e^{\ell/2}&0\\0&e^{-\ell/2}\end{pmatrix},\qquad\rho(b)=B=\begin{pmatrix}u&v\\w&z\end{pmatrix}\qquad(uz-vw=1)$$

라 하자. $\operatorname{Ax}(A)$는 위쪽을 향하는 허수축이다. $\operatorname{Ax}(BAB^{-1})$의 끝점은 $B(0)=v/z$와 $B(\infty)=u/w$이고 $\operatorname{Ax}(B^{-1}AB)$의 끝점은 $B^{-1}(0)=-v/u$와 $B^{-1}(\infty)=-z/w$이므로, $p^+$와 $p^-$의 높이의 제곱은 각각 $uv/zw$와 $vz/uw$이다. 따라서

$$t=\frac{1}{2}\log\left(\frac{vz}{uw}\cdot\frac{zw}{uv}\right)=\log\left\lvert\frac{z}{u}\right\rvert$$

이다. $aba^{-1}b^{-1}$은 $s_1$을 도는 loop이므로 $\tr(ABA^{-1}B^{-1})=\pm2$이다. 직접 계산하면

$$\tr(ABA^{-1}B^{-1})=2uz-2vw\cosh\ell=2-4vw\sinh^2(\ell/2)$$

이고 $vw\neq0$이므로 이 값은 $-2$이다. 그럼 $vw=1/\sinh^2(\ell/2)$, $uz=\coth^2(\ell/2)$이다. $uz>0$이므로 $z/u=e^t$이고, 이들을 함께 풀면 부호를 제외하고 $u=\coth(\ell/2)e^{-t/2}$, $z=\coth(\ell/2)e^{t/2}$이다. 따라서 $b$의 길이는

$$\cosh\frac{\ell_b}{2}=\frac{\lvert u+z\rvert}{2}=\coth\frac{\ell}{2}\cosh\frac{t}{2}$$

로 주어진다. $\ell$을 고정하면 $\ell_b$는 $t=0$에서 최소이고 $t\rightarrow\pm\infty$일 때 무한대로 발산한다. 또 $\ell\rightarrow0$이면 $t$에 관계없이 $\ell_b\rightarrow\infty$이다. 짧은 닫힌 측지선을 가로지르는 곡선은 길어진다. 같은 계산으로

$$\cosh\frac{\ell_{a^{-1}b}}{2}=\frac{\lvert e^{-\ell/2}u+e^{\ell/2}z\rvert}{2}=\coth\frac{\ell}{2}\cosh\frac{t+\ell}{2}\tag{5}$$

도 얻는다. 
:::

## 복소구조

지금까지는 $\operatorname{Teich}_{g,n}$을 topological space로만 보았으나, 그 점들은 곡선이므로 holomorphic family를 이용하여 복소구조를 줄 수 있다. Complex manifold $B$ 위의 *$n$-pointed genus $g$ curve의 family*란, proper holomorphic submersion $\pi:\mathcal{C}\rightarrow B$와 서로소인 holomorphic section $\sigma_1,\ldots,\sigma_n:B\rightarrow\mathcal{C}$로서 모든 fiber $\mathcal{C}_b$가 genus $g$의 곡선인 것을 뜻한다. Ehresmann 정리에 의하여 $\pi$는 $\sigma_i$들과 함께 locally trivial smooth fiber bundle이다. 각각의 fiber에 marking의 isotopy class $[f_b]$가 주어지고 이들이 local trivialization에 대하여 locally constant할 때, 이를 *marked family*라 부른다. Marked family는 함수

$$B\rightarrow\operatorname{Teich}_{g,n};\qquad b\mapsto[\mathcal{C}_b,f_b]$$

을 정의한다. 다음 정리는 이 글의 범위를 벗어나므로 진술만 한다. 

::: 정리 15 (Teichmüller, Ahlfors, Bers)
$2g-2+n>0$이라 하자. $\operatorname{Teich}_{g,n}$에는 다음을 만족하는 복소차원 $3g-3+n$의 complex manifold의 구조가 유일하게 존재한다. 

1. 바탕의 위상은 [명제 10](#prop10){: data-lid="qksdz" } 뒤에서 정의한 것과 같다. 
2. 임의의 marked family $\mathcal{C}\rightarrow B$에 대하여 $b\mapsto[\mathcal{C}_b,f_b]$는 holomorphic map이다. 
3. 점 $[C,f]$ 위의 fiber가 $(C,f)$인 marked family $\mathcal{C}_{g,n}\rightarrow\operatorname{Teich}_{g,n}$이 존재하고, 모든 marked family는 이를 위의 holomorphic map으로 당긴 것과 유일한 방법으로 isomorphic하다. 
4. 점 $[C,f]$에서 이 family의 Kodaira–Spencer map $T_{[C,f]}\operatorname{Teich}_{g,n}\rightarrow H^1(C,\mathcal{T}_C(-D))$는 isomorphism이다. 
:::

유일성은 둘째와 셋째 조건에서 바로 나온다. 두 복소구조가 주어지면 하나에 대한 universal family를 다른 하나의 둘째 조건에 적용하여 identity map이 양쪽 방향으로 holomorphic임을 알기 때문이다. 또 Bers에 의하면 $\operatorname{Teich}_{g,n}$은 $\mathbb{C}^{3g-3+n}$의 어떤 bounded domain과 biholomorphic하다. 특히 $\operatorname{Teich}_{g,n}$은 $\mathbb{C}^{3g-3+n}$과 homeomorphic하지만, $3g-3+n>0$이면 Liouville 정리에 의하여 이와 biholomorphic하지는 않다. 

[§곡선의 family](/ko/math/moduli_of_curves/families_of_curves){: data-lid="rp1yc" }에서와 같이, 넷째 조건의 Kodaira–Spencer map은 family를 local하게 자명한 조각들로 나누어 붙이는 방법의 변화를 재는 것이다. $B\subseteq\mathbb{C}$가 $0$을 포함하는 disk이고 $\mathcal{C}_0=C$라 하자. $C$를 덮는 coordinate chart $U_i$들을 각각의 $p_j$가 그 가운데 하나에만 속하도록 택하고, 필요하면 $B$를 줄여 $\pi^{-1}(B)$를 덮는 열린집합들 위의 좌표 $(\zeta_i,b)$를 section $\sigma_j$들이 $\zeta_i=0$으로 주어지도록 택한다. 좌표변환을 $\zeta_i=\phi_{ij}(\zeta_j,b)$라 하면

$$\theta_{ij}=\frac{\partial\phi_{ij}}{\partial b}(\zeta_j,0)\frac{\partial}{\partial\zeta_i}$$

는 $D$에서 $0$이 되는 holomorphic vector field이고, 이들은 Čech cocycle을 이루어 $\partial/\partial b$의 image $\operatorname{KS}(\partial/\partial b)\in H^1(C,\mathcal{T}_C(-D))$를 정의한다. 

한편 복소구조의 변화는 하나의 고정된 곡면 위에서도 기술할 수 있다. Local하게 $C$의 좌표 $z$에 대한 diffeomorphism $F:C\rightarrow C'$의 *Beltrami coefficient*는

$$\mu_F=\frac{\partial F/\partial\bar{z}}{\partial F/\partial z}$$

이다. 여기서 우변은 $C'$의 holomorphic coordinate를 이용하여 계산하며, 그 선택에 의존하지 않는다. $C$의 좌표를 바꾸면 $\mu_F\dd{\bar{z}}\otimes\partial/\partial z$가 잘 정의되므로 $\mu_F$는 $\mathcal{T}_C$에 값을 갖는 $(0,1)$-form이고, $F$가 orientation을 보존하는 것은 $\lvert\mu_F\rvert<1$인 것과 같다. $\mu_F=0$인 것은 $F$가 holomorphic인 것과 동치이므로 $\mu_F$는 $F$로 당긴 $C'$의 복소구조를 결정한다. 거꾸로 $\lvert\mu\rvert<1$인 smooth한 $\mu$가 주어지면 *Beltrami equation* $\partial F/\partial\bar{z}=\mu\partial F/\partial z$는 local하게 diffeomorphism인 해를 갖고, 이는 $(0,1)$-vector field $\partial_{\bar{z}}-\mu\partial_z$가 정하는 거의 복소구조에 [\[복소기하학\] §거의 복소구조, ⁋정리 12](/ko/math/complex_geometry/almost_complex_structures#thm12){: data-lid="up536" }를 적용한 것이다. 이 해들을 좌표로 하는 $\overline{S}$ 위의 새로운 복소구조를 얻으므로, 임의의 복소구조의 변화는 $\mu$로 기술된다. 

::: 명제 16
위의 family에 대하여, $B$를 줄이면 $F_0=\id_C$이고 $F_b$가 $D$의 근방에서 $\zeta_i\circ F_b=\zeta_i$를 만족하는 smooth trivialization $F_b:C\rightarrow\mathcal{C}_b$가 존재한다. $\mu_b$를 $F_b$의 Beltrami coefficient라 하고 $\dot{\mu}=\partial\mu_b/\partial b\vert_{b=0}$이라 하면, $\dot{\mu}$의 Dolbeault cohomology class는 $H^1(C,\mathcal{T}_C(-D))$에서 $\operatorname{KS}(\partial/\partial b)$와 같다. 
:::
::: 증명
$B$ 위의 두 real 좌표벡터장의 $\mathcal{C}$로의 lift를, $D$의 근방에서는 $\zeta_i$를 상수로 두도록 택하고 다른 곳에서의 임의의 lift와 partition of unity로 이어 붙이자. 각각의 $b$에 대하여 이들의 linear combination으로 상수벡터장 $b$의 lift를 얻고, 그 flow의 시간 $1$에서의 값이 $F_b$를 준다. $w_i(x,b)=\zeta_i(F_b(x))$라 하고 $\dot{w}_i=\partial w_i/\partial b\vert_{b=0}$이라 하자. $w_i(x,0)=\zeta_i(x)$이므로

$$\dot{\mu}=\left.\frac{\partial}{\partial b}\right\vert_{b=0}\frac{\partial w_i/\partial\bar{\zeta}_i}{\partial w_i/\partial\zeta_i}=\frac{\partial\dot{w}_i}{\partial\bar{\zeta}_i}$$

이다. 즉 smooth vector field $v_i=\dot{w}_i\partial/\partial\zeta_i$는 $\bar{\partial}v_i=\dot{\mu}$를 만족하고, $D$의 근방에서는 $v_i=0$이다. $w_i=\phi_{ij}(w_j,b)$를 $b$로 미분하면

$$\dot{w}_i=\frac{\partial\phi_{ij}}{\partial b}(\zeta_j,0)+\frac{\partial\phi_{ij}}{\partial\zeta_j}(\zeta_j,0)\dot{w}_j$$

이므로 $v_i-v_j=\theta_{ij}$이다. [\[복소기하학\] §돌보 코호몰로지, ⁋정리 9](/ko/math/complex_geometry/dolbeault_cohomology#thm9){: data-lid="qsery" }의 증명은 holomorphic vector bundle $\mathcal{T}_C(-D)$를 계수로 하여도 그대로 성립한다. 이 때 얻는 Dolbeault cohomology와 Čech cohomology 사이의 isomorphism은 acyclic resolution의 connecting homomorphism으로 주어지므로, $\bar{\partial}$-closed form $\dot{\mu}$를 $\bar{\partial}v_i=\dot{\mu}$의 local solution들의 차이 $(v_i-v_j)$로 보낸다. 이로부터 주장을 얻는다. 
:::

$\omega_C^{\otimes2}(D)$의 global section, 즉 $C\setminus D$에서 holomorphic이고 각각의 $p_i$에서 많아야 단순극을 갖는 *quadratic differential* $q=q(z)\dd{z}^2$를 생각하자. $\mathcal{T}_C(-D)$에 값을 갖는 $(0,1)$-form $\mu=\mu(z)\dd{\bar{z}}\otimes\partial/\partial z$와의 곱 $\mu q$는 $(1,1)$-form이고, $\mu$가 $D$에서 $0$이므로 $C$ 위에서 smooth이다. 

::: 명제 17
Bilinear form

$$\langle\mu,q\rangle=\int_C\mu(z)q(z)\frac{i}{2}\dd{z}\wedge\dd{\bar{z}}$$

은 perfect pairing $H^1(C,\mathcal{T}_C(-D))\times H^0(C,\omega_C^{\otimes2}(D))\rightarrow\mathbb{C}$를 정의한다. 두 공간의 차원은 $3g-3+n$이고, 따라서 $\operatorname{Teich}_{g,n}$의 $[C,f]$에서의 holomorphic cotangent space는 $H^0(C,\omega_C^{\otimes2}(D))$이다. 
:::
::: 증명
$v$가 $\mathcal{T}_C(-D)$의 smooth section이면 $vq$는 smooth $(1,0)$-form이고 $(\bar{\partial}v)q=\bar{\partial}(vq)=\dd{(vq)}$이므로 Stokes 정리에 의하여 $\langle\bar{\partial}v,q\rangle=0$이다. 따라서 pairing은 $\mu$의 class에만 의존한다. 

$\deg\omega_C^{\otimes2}(D)=4g-4+n=(2g-1)+(2g-3+n)\geq2g-1$이므로 [§곡선의 family, ⁋보조정리 3](/ko/math/moduli_of_curves/families_of_curves#lem3){: data-lid="zar6t" }에 의하여

$$\dim H^0(C,\omega_C^{\otimes2}(D))=(4g-4+n)+1-g=3g-3+n$$

이고, Serre duality에 의하여 $H^1(C,\mathcal{T}_C(-D))$의 차원도 이와 같다. 그러므로 $q\neq0$일 때 $\langle\mu,q\rangle\neq0$인 $\mu$가 존재함을 보이면 충분하다. $C$의 conformal metric $\lambda(z)\lvert\dd{z}\rvert^2$와, $D$의 근방에서 $0$이고 $0$ 이상의 값을 가지며 항등적으로 $0$은 아닌 smooth function $\psi$를 택하고

$$\mu=\psi\frac{\overline{q(z)}}{\lambda(z)}\dd{\bar{z}}\otimes\frac{\partial}{\partial z}$$

로 두자. 좌표변환에 대한 $\bar{q}$와 $\lambda$의 변환식으로부터 이는 잘 정의되고, $\langle\mu,q\rangle=\int_C\psi\lvert q\rvert^2\lambda^{-1}\frac{i}{2}\dd{z}\wedge\dd{\bar{z}}$이다. $q$의 zero는 유한 개이므로 이 값은 양수이다. 

마지막 주장은 [정리 15](#thm15){: data-lid="3jaa9" }의 넷째 결과에서 나온다. 
:::

[명제 16](#prop16){: data-lid="8izjt" }과 [명제 17](#prop17){: data-lid="euhk3" }을 합하면, 복소구조의 일차 변화 $\dot{\mu}$가 $\operatorname{Teich}_{g,n}$에서 자명한 tangent vector를 주는 것은 모든 $q\in H^0(C,\omega_C^{\otimes2}(D))$에 대하여 $\langle\dot{\mu},q\rangle=0$인 것과 같다. 

::: 예시 18
$(g,n)=(1,1)$이라 하고, $\overline{S}$의 $s_1$을 지나며 이 점에서만 가로질러 만나는 닫힌 곡선 $a,b$를, $a$의 방향과 $b$의 방향이 차례로 $\overline{S}$의 oriented basis가 되도록 택하자. $\tau\in\mathbb{H}$에 대하여 $\Lambda_\tau=\mathbb{Z}+\mathbb{Z}\tau$라 하고, $E_\tau=\mathbb{C}/\Lambda_\tau$와 $0$에 $a,b$를 $0$에서 $1$과 $\tau$로의 선분의 image로 보내는 marking $f_\tau$를 준다. Marking이 주어진 임의의 타원곡선 $(E,f)$에 대하여, $E=\mathbb{C}/\Lambda$로 적고 $f(a),f(b)$에 해당하는 $\Lambda$의 원소를 $\omega_1,\omega_2$라 하면 $(E,f)$는 $\tau=\omega_2/\omega_1$에 해당하는 $(E_\tau,f_\tau)$와 동치이고, orientation의 조건은 $\operatorname{Im}\tau>0$과 같다. 실제로 $\omega_1^{-1}$의 곱을 합성하여 $E=E_\tau$라 하면, $f_\tau^{-1}\circ f$는 $H_1(\overline{S};\mathbb{Z})=\pi_1(\overline{S})$ 위에 자명하게 작용하므로 torus의 self-map으로서 identity와 homotopic하다. [정리 6](#thm6){: data-lid="0nxot" }의 첫째 결과는 marked point가 없는 torus에 대해서도 성립하므로 이는 identity와 isotopic하고, 그 isotopy에 매 순간 translation을 합성하여 $s_1$이 고정되도록 할 수 있다. $0$을 보존하는 isomorphism $E_\tau\rightarrow E_{\tau'}$은 $\alpha\Lambda_\tau=\Lambda_{\tau'}$인 $\alpha\in\mathbb{C}^\times$의 곱으로 주어지고 ([\[리만 곡면\] §정칙사상과 Riemann–Hurwitz 공식, ⁋명제 16](/ko/math/riemann_surfaces/holomorphic_maps#prop16){: data-lid="hdsmq" }), 이것이 marking과 양립하면 $\alpha\cdot1=1$이고 $\alpha\tau=\tau'$이므로 $\tau=\tau'$이다. 즉 $\tau\mapsto[E_\tau,f_\tau]$는 전단사 $\mathbb{H}\rightarrow\operatorname{Teich}_{1,1}$이다. $E_\tau$들은 $\mathbb{H}$ 위의 marked family를 이루므로 [정리 15](#thm15){: data-lid="s3hse" }에 의하여 이는 holomorphic이고, $1$차원 complex manifold 사이의 holomorphic 전단사이므로 biholomorphism이다. 따라서 $\operatorname{Teich}_{1,1}=\mathbb{H}$이다. 

기준점 $\tau=i$에서 $E_\tau$로의 marking을 보존하는 map으로 $F_\tau(x+iy)=x+\tau y$를 택하면

$$F_\tau(z)=\frac{1-i\tau}{2}z+\frac{1+i\tau}{2}\bar{z},\qquad\mu_\tau=\frac{1+i\tau}{1-i\tau}=-\frac{\tau-i}{\tau+i}$$

이다. 이는 Cayley 변환의 $-1$배이므로 $\lvert\mu_\tau\rvert<1$인 것은 $\tau\in\mathbb{H}$인 것과 같고, $\tau\mapsto\mu_\tau$는 $\operatorname{Teich}_{1,1}$을 단위원판과 biholomorphic하게 동일시한다. $\tau=i$에서 $\dot{\mu}=\partial\mu_\tau/\partial\tau\vert_{\tau=i}=i/2$이다. $\deg\omega_{E_i}^{\otimes2}(D)=1$이므로 $H^0(E_i,\omega_{E_i}^{\otimes2}(D))$는 $1$차원이고 $\dd{z}^2$으로 생성되며, $E_i$의 넓이가 $1$이므로

$$\langle\dot{\mu},\dd{z}^2\rangle=\frac{i}{2}\neq0$$

이다. 여기서 $\dot{\mu}$는 $0$에서 $0$이 아니지만, $H^0(E_i,\omega_{E_i}^{\otimes2})=H^0(E_i,\omega_{E_i}^{\otimes2}(D))$이므로 [명제 17](#prop17){: data-lid="4w702" }에 의하여 $H^1(E_i,\mathcal{T}_{E_i}(-D))\rightarrow H^1(E_i,\mathcal{T}_{E_i})$는 isomorphism이고, 이 계산은 후자에서 한 것으로 보면 된다. 
:::

$\operatorname{Teich}_{g,n}$의 두 점 $[C,f]$와 $[C,f']$은 marking만 다르고 곡선은 같을 수 있다. 따라서 곡선들의 moduli space를 얻으려면 marking을 바꾸는 group으로 $\operatorname{Teich}_{g,n}$을 나누어야 한다. 다음 글에서 우리는 이 group을 살펴본다. 

---

**참고문헌**

**[FM]** B. Farb and D. Margalit, *A primer on mapping class groups*, Princeton Mathematical Series 49, Princeton University Press, 2012.  
**[Hub]** J. H. Hubbard, *Teichmüller theory and applications to geometry, topology, and dynamics*, Vol. 1, Matrix Editions, 2006.  
**[ACG]** E. Arbarello, M. Cornalba and P. A. Griffiths, *Geometry of algebraic curves*, Vol. II, Grundlehren der mathematischen Wissenschaften 268, Springer, 2011.  
**[Rat]** J. G. Ratcliffe, *Foundations of hyperbolic manifolds*, 2nd ed., Graduate Texts in Mathematics 149, Springer, 2006.
