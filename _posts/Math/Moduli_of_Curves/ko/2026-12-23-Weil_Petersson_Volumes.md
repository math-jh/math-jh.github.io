---
title: "Weil–Petersson 부피"
description: "Geodesic boundary를 갖는 hyperbolic surface의 moduli space의 Weil–Petersson 부피를 정의한다. One-holed torus의 McShane 항등식을 증명하고, Mirzakhani의 점화식을 유도하며, 부피의 계수가 κ class와 ψ class의 intersection number임을 보인다."
excerpt: "McShane 항등식, Mirzakhani의 점화식과 intersection number"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/weil_petersson_volumes
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 36

published: false
---

[§Teichmüller 공간](/ko/math/moduli_of_curves/teichmuller_spaces){: data-lid="gyilp" }과 [§Mapping class group](/ko/math/moduli_of_curves/mapping_class_groups){: data-lid="nvwqv" }에서 우리는 hyperbolic metric을 이용하여 $\operatorname{Teich}_{g,n}$의 좌표를 만들고, 이를 $\operatorname{Mod}_{g,n}$으로 나누어 곡선들의 moduli space를 얻었다. $\operatorname{Teich}_{g,n}$에는 Weil–Petersson form이라 불리는 $\operatorname{Mod}_{g,n}$-invariant symplectic form이 있으므로 moduli space의 부피를 생각할 수 있다. Mirzakhani는 marked point를 길이 $L_i$의 boundary로 바꾸면 이 부피가 $L_i^2$들의 polynomial이 되고, simple closed geodesic의 길이에 대한 항등식으로부터 모든 $(g,n)$에서 이를 계산할 수 있음을 보였다. 이번 글에서는 이 계산을 따라가고, 그 polynomial의 계수가 $\overline{\mathcal{M}}_{g,n}$ 위의 intersection number임을 확인한다. 

## Weil–Petersson form과 부피

$2g-2+n>0$이라 하고 $L=(L_1,\ldots,L_n)\in\mathbb{R}_{\geq0}^n$이라 하자. Genus $g$의 compact oriented surface에서 $n$개의 점을 뺀 $S$를 고정하고, 각각의 점의 근방을 그 점에 해당하는 *boundary*라 부르기로 한다. $S$ 위의 hyperbolic structure의 boundary length가 $L$이라는 것은, $L_i>0$이면 $i$번째 boundary가 길이 $L_i$의 닫힌 측지선이고 $L_i=0$이면 $i$번째 점이 cusp인 것이다. 이는 [§Teichmüller 공간, ⁋정리 8](/ko/math/moduli_of_curves/teichmuller_spaces#thm8){: data-lid="tmwjv" }에서 pair of pants에 대하여 사용한 규약과 같다. 

::: 정의 1
Boundary length가 $L$인 hyperbolic surface $X$와, boundary의 번호를 보존하는 orientation-preserving diffeomorphism $f:S\rightarrow\interior X$의 쌍 $(X,f)$들을 생각하자. $\varphi\circ f$와 $f'$이 isotopic하도록 하는 orientation-preserving isometry $\varphi:X\rightarrow X'$이 존재할 때 $(X,f)$와 $(X',f')$을 동치라 하고, 그 equivalence class들의 집합을 $\operatorname{Teich}_{g,n}(L)$로 적는다. 
:::

$L=0$이면 이는 $\operatorname{Teich}_{g,n}$이다. $L_i>0$인 boundary에 funnel을 붙이면 $X$는 complete hyperbolic surface $\mathbb{H}/\Gamma$ 안에 들어가고, 이 surface의 essential한 닫힌 측지선은 모두 $X$에 속하며 $X$에서 cusp의 근방을 제외한 부분은 compact이다. 따라서 [§Teichmüller 공간, ⁋명제 5](/ko/math/moduli_of_curves/teichmuller_spaces#prop5){: data-lid="4w5al" }는 그 증명과 함께 $X$에 대해서도 성립한다. 또 pair of pants의 hyperbolic structure는 길이가 $0$ 이상인 임의의 세 boundary length로 결정되므로, pants decomposition $\{c_1,\ldots,c_D\}$에 대하여 [§Teichmüller 공간, ⁋정리 13](/ko/math/moduli_of_curves/teichmuller_spaces#thm13){: data-lid="x2h36" }의 증명은 Fenchel–Nielsen 좌표 

$$(\ell,t):\operatorname{Teich}_{g,n}(L)\rightarrow\mathbb{R}_{>0}^D\times\mathbb{R}^D,\qquad D=3g-3+n$$

에 대해서도 그대로 성립한다. $\operatorname{Mod}_{g,n}$은 marking을 바꾸는 것으로 $\operatorname{Teich}_{g,n}(L)$에 작용한다. 

::: 정리 2 (Wolpert)
$\operatorname{Teich}_{g,n}(L)$ 위의 $2$-form 

$$\omega=\sum_{i=1}^D\dd{t_i}\wedge\dd{\ell_i}$$

은 pants decomposition의 선택과 무관하고, 따라서 $\operatorname{Mod}_{g,n}$-invariant이다. $L=0$이면 이는 $\operatorname{Teich}_{g,n}$의 complex structure에 대하여 positive인 Kähler form이다. 
:::

이 정리는 증명하지 않는다. $\omega$를 *Weil–Petersson form*이라 부른다. $L=0$일 때 이 Kähler form이 정의하는 metric은, $C$의 marked point들의 divisor를 $\sum p_i$로 적을 때 [§Teichmüller 공간, ⁋명제 17](/ko/math/moduli_of_curves/teichmuller_spaces#prop17){: data-lid="y94lw" }의 cotangent space $H^0(C,\omega_C^{\otimes2}(\sum p_i))$ 위에서 hyperbolic metric의 area form $\dd{A}=\rho\frac{i}{2}\dd{z}\wedge\dd{\bar{z}}$에 대하여 정의한 Hermitian form 

$$\langle q,q'\rangle=\int_C\frac{q\overline{q'}}{\rho^2}\dd{A}$$

에서 양의 상수배를 제외하고 얻어지는 것이다. 이 상수는 문헌마다 다르며, 여기서는 위의 식으로 $\omega$를 정의한다. 

문헌에서는 $\omega=\sum\dd{\ell_i}\wedge\dd{\tau_i}$로 적는 경우가 많은데, 이 때의 twist parameter $\tau_i$는 우리의 $t_i$와 부호가 반대이다. 우리의 부호가 complex structure와 맞는다는 것은 $(g,n)=(1,1)$에서 확인할 수 있다. [§Mapping class group, ⁋명제 10](/ko/math/moduli_of_curves/mapping_class_groups#prop10){: data-lid="bro7s" }에 의하여 left Dehn twist $T_a$는 $t_a$를 $t_a-\ell_a$로 바꾼다. 한편 [§Teichmüller 공간, ⁋예시 18](/ko/math/moduli_of_curves/teichmuller_spaces#ex18){: data-lid="ec6yl" }의 $\operatorname{Teich}_{1,1}=\mathbb{H}$에서 점 $\tau$의 marking $f$를 $f\circ T_a^{-1}$로 바꾸면, $T_a^{-1}(b)=a+b$이므로 ([§Mapping class group, ⁋예시 5](/ko/math/moduli_of_curves/mapping_class_groups#ex5){: data-lid="pxd0h" }) $T_a$는 $\tau$를 $\tau+1$로 옮긴다. 즉 $t_a$는 $\operatorname{Re}\tau$가 커지는 방향으로 감소한다. $\ell_a$는 $\operatorname{Im}\tau$가 커지면 감소하므로 $\dd{t_a}\wedge\dd{\ell_a}$는 $\mathbb{H}$의 orientation과 맞는다. 

부피를 정의할 때에는 stabilizer를 세는 방법을 정해야 한다. [§Mapping class group, ⁋명제 13](/ko/math/moduli_of_curves/mapping_class_groups#prop13){: data-lid="xcv0j" }에 의하여 $\operatorname{Mod}_{g,n}$의 action은 $(1,1)$과 $(2,0)$에서만 effective가 아니고, 그 kernel은 hyperelliptic involution으로 생성되는 order $2$의 group이다. $L\neq0$이어도 자명하게 작용하는 원소들은 같다. $\operatorname{Teich}_{g,n}(L)$의 점은 essential simple closed curve들의 길이로 결정되고 서로 다른 두 essential simple closed curve는 어떤 점에서 길이가 다르므로, 이들은 모든 essential simple closed curve를 방향을 무시하고 보존하는 원소들이고 이 조건은 $L$과 무관하기 때문이다. 우리는 $\overline{\mathcal{M}}_{g,n}$ 위의 적분과 맞도록 quotient stack 위의 적분을 사용한다. 

::: 정의 3
$\operatorname{Teich}_{g,n}(L)$에 자명하게 작용하는 $\operatorname{Mod}_{g,n}$의 원소들의 subgroup의 order를 $m$, action의 fundamental domain을 $\mathcal{F}$라 하자. 

$$V_{g,n}(L)=\int_{[\operatorname{Teich}_{g,n}(L)/\operatorname{Mod}_{g,n}]}\frac{\omega^D}{D!}=\frac{1}{m}\int_{\mathcal{F}}\frac{\omega^D}{D!}$$

을 *Weil–Petersson volume<sub>Weil–Petersson 부피</sub>*라 부른다. $D=0$인 경우에는 $V_{0,3}(L)=1$로 둔다. 
:::

따라서 $V_{1,1}$과 $V_{2,0}$은 coarse space의 부피의 절반이다. Mirzakhani의 원래 논문은 이 절반을 취하지 않으므로 그 $V_{1,1}(L)$은 우리의 것의 두 배이고, 대신 점화식에 따로 인자가 붙는다. 

## One-holed torus의 McShane 항등식

$V_{1,1}(L)$을 [정의 3](#def3){: data-lid="gqov3" }에서 직접 계산하려면 $\SL_2(\mathbb{Z})$의 fundamental domain을 Fenchel–Nielsen 좌표로 적어야 한다. McShane의 항등식은 이를 피하게 해 준다. $x\geq0$과 $y,z>0$에 대하여 

$$\mathcal{D}(x,y,z)=2\log\left(\frac{e^{x/2}+e^{(y+z)/2}}{e^{-x/2}+e^{(y+z)/2}}\right)$$

라 하자. 

::: 정리 4 (McShane, Mirzakhani)
$X$를 boundary length가 $L$인 hyperbolic one-holed torus라 하고, $\mathcal{S}$를 $X$의 essential simple closed geodesic들의 집합이라 하자. 방향은 무시한다. $L>0$이면 

$$\sum_{\gamma\in\mathcal{S}}\mathcal{D}(L,\ell_\gamma,\ell_\gamma)=L$$

이고, $L=0$이면 

$$\sum_{\gamma\in\mathcal{S}}\frac{1}{1+e^{\ell_\gamma}}=\frac{1}{2}$$

이다. 
:::

$\partial_x\mathcal{D}(x,y,y)\vert_{x=0}=2/(1+e^y)$이므로 둘째 식은 첫째 식을 $L$로 나누고 $L\rightarrow0$으로 보낸 것이다. 증명은 Bowditch의 방법을 따른다. $\mathcal{S}$의 원소들을 tree의 영역들로 배열하고, 길이를 trace로 바꾸어 유한한 subtree마다 성립하는 등식을 얻은 뒤 극한을 취한다. 

먼저 $\mathcal{S}$를 조합적으로 나타내자. $S$를 한 점을 뺀 torus라 하고, $a,b$를 $a\cdot b=1$이며 한 점에서 만나는 simple closed curve라 하자. Torus의 essential simple closed curve는 separating이 아니므로 모두 $\varphi(a)$, $\varphi\in\operatorname{Mod}_{1,1}$ 꼴이다. [§Mapping class group, ⁋명제 2](/ko/math/moduli_of_curves/mapping_class_groups#prop2){: data-lid="wbgte" }에 의하여 $\operatorname{Mod}_{1,1}\cong\SL_2(\mathbb{Z})$이고, $\pm[a]$를 보존하는 원소는 $\pm T_a^k$들로서 모두 $a$를 방향을 제외하고 보존한다. 따라서 $\mathcal{S}$는 $\mathbb{Z}^2$의 primitive vector들을 부호를 제외하고 모은 것과 같다. $\mathbb{Z}^2$의 basis를 이루는 두 원소의 쌍 $\{\alpha,\beta\}\subseteq\mathcal{S}$를 edge로, 어느 둘을 택하여도 basis인 $\{\alpha,\beta,\gamma\}\subseteq\mathcal{S}$를 vertex로 하는 graph $\Sigma$를 생각하자. Edge $\{\alpha,\beta\}$는 정확히 두 vertex $\{\alpha,\beta,\gamma\}$와 $\{\alpha,\beta,\gamma'\}$에 속하고, 여기서 $\gamma,\gamma'$은 $\alpha\pm\beta$에 해당한다. 각각의 vertex에는 세 edge가 모인다. 

{% diagram Math/Moduli_of_Curves/Weil_Petersson_Volumes-1.svg width="22.02em" alt="Tree의 edge {α,β}와 그 양 끝의 vertex. 위와 아래의 영역은 α와 β, 양 끝의 영역은 γ'과 γ에 해당한다" %}

$\SL_2(\mathbb{Z})$는 $(\alpha,\beta)\mapsto(\alpha,\alpha+\beta)$와 $(\alpha,\beta)\mapsto(\beta,-\alpha)$로 생성되고, 앞의 것은 edge를 이웃한 edge로, 뒤의 것은 자기 자신으로 옮기므로 $\Sigma$는 connected이다. $\alpha\in\mathcal{S}$를 포함하는 edge는 $\{\alpha,\beta+k\alpha\}$, $k\in\mathbb{Z}$이고, 이들은 양쪽으로 무한한 path를 이룬다. 

::: 보조정리 5
$X$를 boundary length가 $L\geq0$인 hyperbolic one-holed torus라 하고 $\gamma\in\mathcal{S}$에 대하여 $x_\gamma=2\cosh(\ell_\gamma/2)$라 하자. $c=2\cosh(L/2)-2$로 두면, $\Sigma$의 vertex $\{\alpha,\beta,\gamma\}$와 위와 같은 edge $\{\alpha,\beta\}$에 대하여 각각 

$$x_\alpha^2+x_\beta^2+x_\gamma^2+c=x_\alpha x_\beta x_\gamma,\qquad x_\gamma+x_{\gamma'}=x_\alpha x_\beta,\quad x_\gamma x_{\gamma'}=x_\alpha^2+x_\beta^2+c$$

가 성립한다. 또 $\Sigma$는 tree이다. 
:::
::: 증명
$\alpha,\beta$를 나타내며 한 점에서 만나는 두 곡선은 $\pi_1(S)$의 free generator $a,b$를 정한다. 그 holonomy를 $\SL_2(\mathbb{R})$로 들어올린 것을 $A,B$라 하고, 부호를 택하여 $\tr(A)=x_\alpha$, $\tr(B)=x_\beta$라 하자. $A=\operatorname{diag}(e^{\ell/2},e^{-\ell/2})$, $B=\begin{pmatrix}u&v\\w&z\end{pmatrix}$이도록 conjugate하면 [§Teichmüller 공간, ⁋예시 14](/ko/math/moduli_of_curves/teichmuller_spaces#ex14){: data-lid="baxbz" }의 계산에 의하여 

$$\tr(ABA^{-1}B^{-1})=2-4vw\sinh^2(\ell/2)$$

이다. $\operatorname{Ax}(BAB^{-1})$과 $\operatorname{Ax}(B^{-1}AB)$는 $\operatorname{Ax}(A)$의 서로 다른 쪽에 있으므로 $B$의 두 fixed point는 $\operatorname{Ax}(A)$의 양쪽에 하나씩 있다. 이들은 $w\xi^2+(z-u)\xi-v=0$의 해이므로 그 곱 $-v/w$는 음수이고, 따라서 $vw>0$이다. $ABA^{-1}B^{-1}$은 boundary를 도는 loop이므로 그 trace의 절댓값은 $2\cosh(L/2)\geq2$이고, 방금 본 것에 의하여 $2$보다 작으므로 $-2\cosh(L/2)$이다. 

$\SL_2(\mathbb{R})$의 항등식 $\tr(ABA^{-1}B^{-1})=\tr(A)^2+\tr(B)^2+\tr(AB)^2-\tr(A)\tr(B)\tr(AB)-2$로부터 

$$x_\alpha^2+x_\beta^2+\tr(AB)^2+c=x_\alpha x_\beta\tr(AB)$$

를 얻는다. 좌변이 양수이므로 $\tr(AB)>0$이고, $ab$는 $\alpha\pm\beta$ 가운데 하나를 나타내므로 이는 $x_\gamma$ 또는 $x_{\gamma'}$이다. $B$를 $B^{-1}$로 바꾸면 같은 식이 $\tr(AB^{-1})$에 대하여 성립하므로 첫째 식을 얻는다. $x_\gamma$와 $x_{\gamma'}$은 $\{\tr(AB),\tr(AB^{-1})\}$이고 $\tr(AB)+\tr(AB^{-1})=\tr(A)\tr(B)$이므로 둘째 식을, 첫째 식을 $x_\gamma$에 대한 이차방정식으로 보면 셋째 식을 얻는다. 

$\{\alpha,\beta,\gamma\}$에서 edge $\{\alpha,\beta\}$를 건너면 $x_\alpha+x_\beta+x_\gamma$에서 $x_\gamma$가 $x_{\gamma'}$으로 바뀐다. 한 vertex에서 이 합을 증가시키지 않는 edge가 둘 있다고 하고, 이들을 건너면 각각 $x_\gamma$와 $x_\alpha$가 바뀐다 하자. 그럼 $2x_\gamma\geq x_\gamma+x_{\gamma'}=x_\alpha x_\beta$이고 마찬가지로 $2x_\alpha\geq x_\beta x_\gamma$이므로, 곱하면 $x_\beta\leq2$가 되어 모순이다. 따라서 각각의 vertex에서 합을 증가시키지 않는 edge는 많아야 하나이다. 만일 $\Sigma$에 cycle이 있다면 그 위에서 합이 최대인 vertex가 이러한 edge를 둘 가져야 하므로 $\Sigma$는 cycle을 갖지 않는다. 
:::

::: 증명 (정리 4)
$q=e^{L/2}$로 두면 $c=(q-1)^2/q$이다. $0\leq u\leq1$에 대하여 $L>0$이면 

$$F(u)=\log\frac{1+(q-1)u}{1+(q^{-1}-1)u}$$

이라 하고, $L=0$이면 $F(u)=u$라 하자. $\Lambda$를 $L>0$이면 $L$, $L=0$이면 $1$이라 하자. $F$는 $F(0)=0$이고 미분이 양수인 smooth function이다. 

Edge $\{\alpha,\beta\}$에 그 한 끝 $\{\alpha,\beta,\gamma\}$를 향하는 방향을 준 것을 $\vec{e}$라 하고 $F(\vec{e})=F(x_\gamma/x_\alpha x_\beta)$라 하자. 반대 방향을 준 것을 $-\vec{e}$라 하면 [보조정리 5](#lem5){: data-lid="qy4iq" }에 의하여 두 변수의 합은 $1$이고, $1+(q^{-1}-1)u=q^{-1}\bigl(1+(q-1)(1-u)\bigr)$이므로 

$$F(\vec{e})+F(-\vec{e})=\Lambda\tag{1}$$

이다. 또 vertex $\{\alpha,\beta,\gamma\}$로 들어오는 세 edge에 대한 $F$의 합도 $\Lambda$이다. 이를 보이기 위하여 $u_1,u_2,u_3$을 $x_\gamma/x_\alpha x_\beta$, $x_\alpha/x_\beta x_\gamma$, $x_\beta/x_\alpha x_\gamma$라 하고, 이들의 elementary symmetric polynomial을 $e_1,e_2,e_3$이라 하자. $e_3=1/x_\alpha x_\beta x_\gamma$이고 $e_1=(x_\alpha^2+x_\beta^2+x_\gamma^2)e_3=1-ce_3$이다. $L=0$이면 $c=0$이므로 이것이 원하는 식이다. $L>0$이면 $\Lambda=\log q^2$이므로 $\prod(1+(q-1)u_i)=q^2\prod(1+(q^{-1}-1)u_i)$를 보이면 된다. 양변을 전개하면 $e_2$의 계수는 모두 $(q-1)^2$이고, 양변의 차는 

$$(1-q^2)+(q^2-1)e_1+\frac{(q-1)^3(q+1)}{q}e_3=(q^2-1)(e_1-1+ce_3)=0$$

이다. 

$T\subseteq\Sigma$를 vertex를 갖는 유한한 subtree라 하고, 정확히 한 끝이 $T$에 속하는 edge들에 $T$를 향하는 방향을 준 것들의 집합을 $\partial T$라 하자. 그럼 

$$\sum_{\vec{e}\in\partial T}F(\vec{e})=\Lambda\tag{2}$$

이다. $T$가 vertex 하나이면 이는 방금 보인 것이다. $\vec{e}\in\partial T$의 다른 쪽 끝을 $T$에 더하면 합에서 $F(\vec{e})$가 빠지고 새 vertex로 들어오는 나머지 두 edge의 $F$가 더해지는데, 이 둘의 합은 $\Lambda-F(-\vec{e})=F(\vec{e})$이므로 식 (2)는 유지된다. 

이제 $T$를 키우자. [§Teichmüller 공간, ⁋명제 5](/ko/math/moduli_of_curves/teichmuller_spaces#prop5){: data-lid="abofs" }의 셋째 결과에 의하여 임의의 $B$에 대하여 $x_\gamma\leq B$인 $\gamma$는 유한 개이므로, $x_\alpha+x_\beta+x_\gamma$가 최소인 vertex $v_0$이 존재한다. $T_N$을 $v_0$에서의 거리가 $N$ 이하인 vertex들이 이루는 subtree라 하자. $v_0$에서 멀어지는 방향으로 edge를 건너면 합이 감소하지 않는다. $v_0$에서는 최소성에 의하여 그러하고, 다른 vertex에서는 $v_0$ 쪽으로 돌아가는 edge가 합을 증가시키지 않으므로 [보조정리 5](#lem5){: data-lid="vqbw8" }의 증명에서 본 것과 같이 나머지 두 edge는 합을 증가시키기 때문이다. 따라서 $\partial T_N$의 edge $\{\alpha,\beta\}$의 $T_N$ 쪽의 영역을 $\gamma$, 반대쪽의 영역을 $\gamma'$이라 하면 $x_\gamma\leq x_{\gamma'}$이다. $u=x_\gamma/x_\alpha x_\beta$라 하면 $u\leq\frac{1}{2}$이고 

$$u(1-u)=\frac{x_\gamma x_{\gamma'}}{(x_\alpha x_\beta)^2}=\varepsilon+\delta+c\varepsilon\delta,\qquad\varepsilon=\frac{1}{x_\alpha^2},\quad\delta=\frac{1}{x_\beta^2}\tag{3}$$

이다. $0\leq m\leq\frac{1}{4}$에서 $h(m)=\frac{1}{2}(1-\sqrt{1-4m})$이라 하면 $u=h(\varepsilon+\delta+c\varepsilon\delta)$이다. 한편 $x_\alpha=2\cosh(\ell_\alpha/2)$이므로 $h(1/x_\alpha^2)=1/(1+e^{\ell_\alpha})$이고, 이를 $F$에 대입하면 

$$2F\bigl(h(1/x_\alpha^2)\bigr)=2\log\frac{q+e^{\ell_\alpha}}{q^{-1}+e^{\ell_\alpha}}=\mathcal{D}(L,\ell_\alpha,\ell_\alpha)\qquad(L>0),\qquad2F\bigl(h(1/x_\alpha^2)\bigr)=\frac{2}{1+e^{\ell_\alpha}}\qquad(L=0)$$

이다. 따라서 정리는 

$$\sum_{\alpha\in\mathcal{S}}2F\bigl(h(1/x_\alpha^2)\bigr)=\Lambda\tag{4}$$

라는 것과 같다. 

$\mathcal{S}$에서 $x_\alpha$의 최솟값은 $2$보다 크므로 $\varepsilon_0=1/\min x_\alpha^2<\frac{1}{4}$이다. $\delta_0>0$을 $\varepsilon_0+\delta_0+c\varepsilon_0\delta_0<\frac{1}{4}$이도록 택하면 

$$G(\varepsilon,\delta)=F(h(\varepsilon+\delta+c\varepsilon\delta))-F(h(\varepsilon))-F(h(\delta))$$

는 $[0,\varepsilon_0]\times[0,\delta_0]$의 근방에서 smooth이고 $\varepsilon=0$ 또는 $\delta=0$에서 $0$이다. 그러므로 어떤 상수 $M$에 대하여 $\lvert G(\varepsilon,\delta)\rvert\leq M\varepsilon\delta$이다. $B_N$을 $\partial T_N$의 edge $\{\alpha,\beta\}$에 대한 $\max(x_\alpha,x_\beta)$의 최솟값이라 하자. $x_\alpha,x_\beta\leq B$인 edge는 유한 개이고 $\partial T_N$들은 서로소이므로 $B_N\rightarrow\infty$이다. 충분히 큰 $N$에 대하여 $B_N^{-2}\leq\delta_0$이고, $\varepsilon\delta\leq B_N^{-2}(\varepsilon+\delta)$이므로 

$$\sum_{\{\alpha,\beta\}\in\partial T_N}\Bigl\lvert F(u)-F\bigl(h(1/x_\alpha^2)\bigr)-F\bigl(h(1/x_\beta^2)\bigr)\Bigr\rvert\leq\frac{M}{B_N^2}\sum_{\{\alpha,\beta\}\in\partial T_N}\Bigl(\frac{1}{x_\alpha^2}+\frac{1}{x_\beta^2}\Bigr)$$

이다. $F(u)\geq M'u$인 $M'>0$이 존재하고 식 (3)에 의하여 $u\geq\varepsilon+\delta$이므로, 식 (2)로부터 우변의 합은 $\Lambda/M'$ 이하이다. 따라서 우변은 $N\rightarrow\infty$일 때 $0$으로 수렴한다. 

$\alpha\in\mathcal{S}$가 $T_N$의 어떤 vertex에 속하면, $\alpha$를 포함하는 edge들의 path와 $T_N$의 교집합은 유한한 path이므로 $\partial T_N$에서 $\alpha$를 포함하는 edge는 정확히 두 개이다. 그러므로 식 (2)와 방금의 부등식에 의하여, $T_N$의 vertex에 속하는 $\alpha$들에 대한 $2F(h(1/x_\alpha^2))$의 합은 $\Lambda$로 수렴한다. 모든 $\alpha$는 충분히 큰 $T_N$에 속하고 항들은 양수이므로 식 (4)를 얻는다. 
:::

일반적인 surface에서는 simple closed geodesic 하나 대신 $1$번째 boundary와 함께 pair of pants를 이루는 geodesic들을 생각한다. 

$$\mathcal{R}(x,y,z)=x-\log\left(\frac{\cosh\frac{y}{2}+\cosh\frac{x+z}{2}}{\cosh\frac{y}{2}+\cosh\frac{x-z}{2}}\right)$$

라 하자. 

::: 정리 6 (Mirzakhani)
$n\geq1$, $2g-2+n>0$이고 $(g,n)\neq(0,3),(1,1)$이라 하자. $X$를 boundary $\beta_1,\ldots,\beta_n$의 길이가 $L_1>0$, $L_2,\ldots,L_n\geq0$인 genus $g$의 hyperbolic surface라 하자. 그럼 

$$\sum_{\{\gamma_1,\gamma_2\}}\mathcal{D}(L_1,\ell_{\gamma_1},\ell_{\gamma_2})+\sum_{i=2}^n\sum_\gamma\mathcal{R}(L_1,L_i,\ell_\gamma)=L_1$$

이다. 첫째 합은 $\beta_1,\gamma_1,\gamma_2$가 $X$에 embed된 pair of pants의 boundary인 essential simple closed geodesic들의 순서 없는 쌍 $\{\gamma_1,\gamma_2\}$에 대한 것이고, 둘째 합은 $\beta_1,\beta_i,\gamma$가 embed된 pair of pants의 boundary인 essential simple closed geodesic $\gamma$에 대한 것이다. $L_1=0$이면 좌변의 각 항을 $L_1$에 대한 미분의 $L_1=0$에서의 값으로, 우변을 $1$로 바꾼 식이 성립한다. 
:::

One-holed torus를 simple closed geodesic $\gamma$를 따라 자르면 boundary가 $\beta_1,\gamma,\gamma$인 pair of pants가 되므로, [정리 4](#thm4){: data-lid="tejff" }는 $\gamma_1=\gamma_2$인 경우에 해당한다. [정리 6](#thm6){: data-lid="43z3z" }은 증명하지 않고 사용하지만, 그 논증의 틀은 다음과 같다. $\beta_1$의 각 점에서 $\beta_1$에 수직으로 출발하는 geodesic을 생각하자. 스스로 만나지 않고 boundary에도 닿지 않으며 영원히 이어지는 geodesic의 출발점들은, simple geodesic들이 지나는 점들의 집합이 Hausdorff dimension $1$이라는 Birman과 Series의 정리에 의하여 $\beta_1$에서 측도가 $0$이다. 그 밖의 geodesic은 처음으로 자기 자신과 만나거나 어떤 boundary에 닿을 때까지의 부분과 $\beta_1$의 근방이 embed된 pair of pants를 하나 정한다. 한 pair of pants를 정하는 출발점들은 $\beta_1$의 유한 개의 구간을 이루고, 그 길이의 합은 pair of pants 안에서 계산되어 $\mathcal{D}$ 또는 $\mathcal{R}$이 된다. 항등식은 이 구간들의 길이의 합이 $L_1$이라는 것이다. 

## Mirzakhani의 점화식

항등식의 양변을 moduli space 위에서 적분하면 좌변의 합은 mapping class group의 action으로 풀린다. 

$$H(x,y)=\frac{1}{1+e^{(x+y)/2}}+\frac{1}{1+e^{(x-y)/2}}$$

이라 하면 직접 계산에 의하여 

$$\frac{\partial\mathcal{D}}{\partial x}(x,y,z)=H(y+z,x),\qquad\frac{\partial\mathcal{R}}{\partial x}(x,y,z)=\frac{1}{2}\bigl(H(z,x+y)+H(z,x-y)\bigr)\tag{5}$$

이고 $\mathcal{D}(0,y,z)=\mathcal{R}(0,y,z)=0$이다. 필요한 적분은 모두 다음의 것들이다. 

::: 보조정리 7
$k\geq0$에 대하여 $F_{2k+1}(t)=\int_0^\infty x^{2k+1}H(x,t)\dd{x}$라 하자. 그럼 

$$\frac{F_{2k+1}(t)}{(2k+1)!}=\sum_{i=0}^{k+1}\rho_i\frac{t^{2k+2-2i}}{(2k+2-2i)!},\qquad\rho_i=\zeta(2i)(2^{2i+1}-4)$$

이다. 여기서 $\zeta(0)=-\frac{1}{2}$이고, $\sum_{i\geq0}\rho_iu^{2i}=2\pi u/\sin(2\pi u)$이다. 또 $r,s\geq0$이면 

$$\int_0^\infty\int_0^\infty x^{2r+1}y^{2s+1}H(x+y,t)\dd{x}\dd{y}=\frac{(2r+1)!(2s+1)!}{(2r+2s+3)!}F_{2r+2s+3}(t)$$

이다. 
:::
::: 증명
$m=2k+1$이라 하자. $F_m$은 $t$에 대하여 짝수 함수이므로 $t\geq0$이라 하고, $H$의 두 항에 각각 $x=y-t$와 $x=y+t$를 대입하면 

$$F_m(t)=\int_t^\infty\frac{(y-t)^m}{1+e^{y/2}}\dd{y}+\int_{-t}^\infty\frac{(y+t)^m}{1+e^{y/2}}\dd{y}$$

이다. 둘째 적분의 $-t\leq y\leq0$인 부분에서 $y$를 $-y$로 바꾸고 $\frac{1}{1+e^{-y/2}}=1-\frac{1}{1+e^{y/2}}$을 사용하면, $m$이 홀수이므로 이 부분은 $\frac{t^{m+1}}{m+1}+\int_0^t\frac{(y-t)^m}{1+e^{y/2}}\dd{y}$이다. 따라서 

$$F_m(t)=\frac{t^{m+1}}{m+1}+\int_0^\infty\frac{(y+t)^m+(y-t)^m}{1+e^{y/2}}\dd{y}=\frac{t^{m+1}}{m+1}+2\sum_{i=1}^{k+1}\binom{m}{2i-1}t^{m+1-2i}\int_0^\infty\frac{y^{2i-1}}{1+e^{y/2}}\dd{y}$$

이다. 마지막 적분은 $2^{2i}(2i-1)!(1-2^{1-2i})\zeta(2i)=(2i-1)!(2^{2i}-2)\zeta(2i)$이므로 첫째 식을 얻는다. $\pi u\cot(\pi u)=-2\sum_{i\geq0}\zeta(2i)u^{2i}$이므로 

$$\sum_{i\geq0}\rho_iu^{2i}=2\sum_{i\geq0}\zeta(2i)(2u)^{2i}-4\sum_{i\geq0}\zeta(2i)u^{2i}=2\pi u\bigl(\cot(\pi u)-\cot(2\pi u)\bigr)=\frac{2\pi u}{\sin(2\pi u)}$$

이다. 마지막 식은 $x+y$를 고정하고 먼저 적분하면 $\int_0^zx^{2r+1}(z-x)^{2s+1}\dd{x}=\frac{(2r+1)!(2s+1)!}{(2r+2s+3)!}z^{2r+2s+3}$에서 나온다. 
:::

처음의 두 경우는 

$$F_1(t)=\frac{t^2}{2}+\frac{2\pi^2}{3},\qquad F_3(t)=\frac{t^4}{4}+2\pi^2t^2+\frac{28\pi^4}{15}$$

이다. 

::: 명제 8
$V_{1,1}(L)=\frac{1}{48}(L^2+4\pi^2)$이다. 
:::
::: 증명
$L>0$이라 하고 [정리 4](#thm4){: data-lid="yqeux" }를 적분하자. $\mathcal{S}$는 $\operatorname{Mod}_{1,1}$의 한 orbit이고, $a\in\mathcal{S}$의 stabilizer $\{\pm T_a^k\}$는 Fenchel–Nielsen 좌표 $(\ell,t)$에 $T_a:t\mapsto t-\ell$로 작용하며 $-1$은 자명하게 작용한다. 따라서 $\operatorname{Teich}_{1,1}(L)$을 $\operatorname{Mod}_{1,1}$로 나눈 것 위에서 $\mathcal{S}$에 대한 합을 적분하는 것은, stabilizer로 나눈 것 위에서 $a$에 해당하는 항을 적분하는 것과 같다. 항이 모두 양수이므로 합과 적분은 교환된다. 즉 

$$L\cdot V_{1,1}(L)=\int_{[\operatorname{Teich}_{1,1}(L)/\operatorname{Mod}_{1,1}]}\sum_{\gamma\in\mathcal{S}}\mathcal{D}(L,\ell_\gamma,\ell_\gamma)\omega=\frac{1}{2}\int_0^\infty\int_0^\ell\mathcal{D}(L,\ell,\ell)\dd{t}\dd{\ell}=\frac{1}{2}\int_0^\infty\ell\mathcal{D}(L,\ell,\ell)\dd{\ell}$$

이다. 식 (5)에 의하여 이를 $L$로 미분하고 $x=2\ell$로 두면 

$$\frac{\partial}{\partial L}\bigl(L\cdot V_{1,1}(L)\bigr)=\frac{1}{2}\int_0^\infty\ell H(2\ell,L)\dd{\ell}=\frac{1}{8}F_1(L)=\frac{L^2}{16}+\frac{\pi^2}{12}$$

이고, $L=0$에서 $0$이 되도록 적분하면 원하는 식을 얻는다. $L=0$이면 [정리 4](#thm4){: data-lid="ht1mq" }의 둘째 식을 같은 방법으로 적분하여 $\frac{1}{2}V_{1,1}(0)=\frac{1}{2}\int_0^\infty\frac{\ell}{1+e^\ell}\dd{\ell}=\frac{\pi^2}{24}$를 얻는다. 
:::

일반적인 경우에도 같은 계산을 한다. 다만 geodesic을 따라 surface를 자르면 더 작은 surface의 moduli space가 나타난다. 이들의 부피를 stack 위의 적분으로 정의하였으므로 추가 인자가 필요하지 않다. 

::: 정리 9 (Mirzakhani)
$n\geq1$, $2g-2+n>0$이고 $(g,n)\neq(0,3),(1,1)$이라 하자. $\widehat{L}=(L_2,\ldots,L_n)$으로 적고, $I\subseteq\{2,\ldots,n\}$에 대하여 $L_I=(L_i)_{i\in I}$, $\widehat{L}_j$를 $\widehat{L}$에서 $L_j$를 뺀 것이라 하자. 그럼 

$$\begin{aligned}
\frac{\partial}{\partial L_1}\bigl(L_1V_{g,n}(L)\bigr)={}&\frac{1}{2}\int_0^\infty\int_0^\infty xyH(x+y,L_1)V_{g-1,n+1}(x,y,\widehat{L})\dd{x}\dd{y}\\
&+\frac{1}{2}\sum_{\substack{g_1+g_2=g\\I\sqcup J=\{2,\ldots,n\}}}\int_0^\infty\int_0^\infty xyH(x+y,L_1)V_{g_1,\lvert I\rvert+1}(x,L_I)V_{g_2,\lvert J\rvert+1}(y,L_J)\dd{x}\dd{y}\\
&+\frac{1}{2}\sum_{j=2}^n\int_0^\infty x\bigl(H(x,L_1+L_j)+H(x,L_1-L_j)\bigr)V_{g,n-1}(x,\widehat{L}_j)\dd{x}
\end{aligned}$$

이다. $g'<0$이거나 $2g'-2+n'\leq0$인 $V_{g',n'}$은 $0$으로 둔다. 특히 $V_{g,n}(L)$은 $L_1^2,\ldots,L_n^2$에 대한 degree $D=3g-3+n$의 polynomial이다. 
:::
::: 증명
$L_1>0$이라 하자. [정리 6](#thm6){: data-lid="tj0vs" }의 양변을 $[\operatorname{Teich}_{g,n}(L)/\operatorname{Mod}_{g,n}]$ 위에서 적분하면 우변은 $L_1V_{g,n}(L)$이다. 

첫째 합을 보자. $\{\gamma_1,\gamma_2\}$를 포함하는 pair of pants를 $Q$라 하면, $\{\gamma_1,\gamma_2\}$들의 $\operatorname{Mod}_{g,n}$-orbit은 $S\setminus Q$의 위상적 종류로 정해진다. $S\setminus Q$는 type $(g-1,n+1)$의 connected surface이거나, type $(g_1,\lvert I\rvert+1)$과 $(g_2,\lvert J\rvert+1)$인 두 surface의 disjoint union이다. 어느 경우이든 $\gamma_1$과 $\gamma_2$를 각각 보존하는 $\operatorname{Mod}_{g,n}$의 원소들의 subgroup을 $G$라 하자. $G$의 원소는 $\beta_1$을 보존하므로 $Q$를 보존하고, $\gamma_1,\gamma_2$를 방향과 함께 보존한다. $\gamma_1,\gamma_2$를 포함하는 pants decomposition을 택하면 [정리 2](#thm2){: data-lid="peb96" }에 의하여 

$$\operatorname{Teich}_{g,n}(L)\cong\bigl\{(x,y,t_1,t_2,Y)\mid x,y>0,t_1,t_2\in\mathbb{R}\bigr\},\qquad\omega=\dd{t_1}\wedge\dd{x}+\dd{t_2}\wedge\dd{y}+\omega_Y$$

이다. 여기서 $x,y$는 $\gamma_1,\gamma_2$의 길이이고, $Y$는 새 boundary의 길이가 $x,y$인 $S\setminus Q$의 Teichmüller space의 점, $\omega_Y$는 그 Weil–Petersson form이다. $S\setminus Q$로 제한하는 homomorphism은 $G$에서 $S\setminus Q$의 mapping class group으로의 surjection이고, 그 kernel은 $T_{\gamma_1},T_{\gamma_2}$로 생성되는 $\mathbb{Z}^2$이다. 이 kernel은 $(t_1,t_2)$에만 작용하고 그 fundamental domain의 넓이는 $xy$이다. $S\setminus Q$의 mapping class group의 fundamental domain을 고르고 그 위의 각 $Y$에서 $(t_1,t_2)$에 대하여 적분하면, 모든 $Y$에 자명하게 작용하는 원소가 $m'$개일 때 이들의 $G$에서의 preimage는 $(t_1,t_2)$에 translation으로 작용한다. $n\geq1$이고 $(g,n)\neq(1,1)$이므로 $\operatorname{Mod}_{g,n}$의 action은 effective이고, 따라서 이 preimage는 $T_{\gamma_1},T_{\gamma_2}$가 주는 translation들을 index $m'$으로 포함하는 translation들의 group이며 그 fundamental domain의 넓이는 $xy/m'$이다. 가령 $S\setminus Q$의 한 component가 type $(1,1)$이면 그 hyperelliptic involution의 lift는 해당하는 twist parameter를 길이의 절반만큼 옮긴다. 인자 $1/m'$은 $S\setminus Q$의 부피를 [정의 3](#def3){: data-lid="f6zx8" }과 같이 stack 위의 적분으로 정의한 것과 같다. 따라서 

$$\int_{[\operatorname{Teich}_{g,n}(L)/G]}\mathcal{D}(L_1,\ell_{\gamma_1},\ell_{\gamma_2})\frac{\omega^D}{D!}=\int_0^\infty\int_0^\infty xy\mathcal{D}(L_1,x,y)V_{S\setminus Q}(x,y,\widehat{L})\dd{x}\dd{y}$$

이고, $V_{S\setminus Q}$는 $V_{g-1,n+1}(x,y,\widehat{L})$ 또는 $V_{g_1,\lvert I\rvert+1}(x,L_I)V_{g_2,\lvert J\rvert+1}(y,L_J)$이다. 

$\{\gamma_1,\gamma_2\}$의 orbit에 대한 합의 적분은 이 쌍의 stabilizer로 나눈 것 위의 적분이다. $S\setminus Q$가 connected이면 $\gamma_1,\gamma_2$를 서로 바꾸는 원소가 존재하므로 stabilizer는 $G$를 index $2$로 포함하고, 인자 $\frac{1}{2}$이 나온다. Disconnected인 경우에는 $(g_1,I)$와 $(g_2,J)$가 다르면 stabilizer는 $G$이지만 순서쌍에 대한 합이 같은 orbit을 두 번 세므로, 같으면 connected인 경우와 같은 이유로 인자 $\frac{1}{2}$이 나온다. 

둘째 합에서 $\beta_1,\beta_j,\gamma$가 정하는 pair of pants의 complement는 type $(g,n-1)$의 connected surface이고, 이러한 $\gamma$들은 각 $j$에 대하여 하나의 orbit을 이룬다. 같은 논증으로 그 적분은 $\int_0^\infty x\mathcal{R}(L_1,L_j,x)V_{g,n-1}(x,\widehat{L}_j)\dd{x}$이다. 이들을 더하고 식 (5)를 사용하여 $L_1$로 미분하면 점화식을 얻는다. 

우변에 나타나는 부피들의 $2g'-2+n'$은 좌변의 것보다 작다. 따라서 [명제 8](#prop8){: data-lid="v7zc9" }과 $V_{0,3}=1$에서 출발하는 귀납법에 의하여 이들은 polynomial이고, [보조정리 7](#lem7){: data-lid="xqh27" }에 의하여 적분들은 $L_1$ 또는 $L_1\pm L_j$에 대한 짝수 차의 polynomial이다. $L_j$에 대해서도 짝수 차인 것은 $L_j$를 $-L_j$로 바꾸면 $L_1+L_j$와 $L_1-L_j$가 서로 바뀌기 때문이다. Degree는 $F_{2k+1}$의 차수가 $2k+2$라는 것에서 나온다. $L_1=0$인 경우에는 [정리 6](#thm6){: data-lid="7qf3c" }의 마지막 식을 같은 방법으로 적분하면 되고, 그 결과는 위의 식에 $L_1=0$을 대입한 것이다. 
:::

::: 예시 10
$(g,n)=(0,4)$이면 첫 두 줄에 나타나는 부피가 없고 $V_{0,3}=1$이므로 

$$\frac{\partial}{\partial L_1}\bigl(L_1V_{0,4}(L)\bigr)=\frac{1}{2}\sum_{j=2}^4\bigl(F_1(L_1+L_j)+F_1(L_1-L_j)\bigr)=\frac{1}{2}\Bigl(3L_1^2+L_2^2+L_3^2+L_4^2+4\pi^2\Bigr)$$

이고, 따라서 

$$V_{0,4}(L)=\frac{1}{2}\bigl(L_1^2+L_2^2+L_3^2+L_4^2+4\pi^2\bigr)$$

이다. 점화식에서 $L_1$은 특별한 역할을 하지만 결과는 $L_1,\ldots,L_4$에 대하여 symmetric이다. 

$(g,n)=(1,2)$이면 첫째 줄에서 $V_{0,3}$이, 셋째 줄에서 $V_{1,1}$이 나타난다. $(0,\cdot)$과 $(1,\cdot)$로 나뉘는 둘째 줄의 항은 $V_{0,2}$를 포함하므로 없다. 따라서 

$$\frac{\partial}{\partial L_1}\bigl(L_1V_{1,2}(L)\bigr)=\frac{F_3(L_1)}{12}+\frac{1}{96}\sum_{\pm}\bigl(F_3(L_1\pm L_2)+4\pi^2F_1(L_1\pm L_2)\bigr)$$

이고, 이를 적분하면 

$$V_{1,2}(L)=\frac{1}{192}\bigl(L_1^2+L_2^2+4\pi^2\bigr)\bigl(L_1^2+L_2^2+12\pi^2\bigr)$$

이다. 만일 $V_{1,1}$을 [명제 8](#prop8){: data-lid="vwkaj" }의 두 배로 두면 같은 계산의 결과는 $L_1$과 $L_2$에 대하여 symmetric이 아니다. 
:::

## 부피와 교차수

$V_{0,4}(0)=2\pi^2$이고 [§Hodge bundle과 tautological class, ⁋정의 7](/ko/math/moduli_of_curves/hodge_bundle#def7){: data-lid="vsxj3" }의 $\kappa_1$에 대하여 $\int_{\overline{\mathcal{M}}_{0,4}}\kappa_1=1$이다. $V_{1,1}(0)=\pi^2/12$이고 $\int_{\overline{\mathcal{M}}_{1,1}}\kappa_1=1/24$이므로 비는 다시 $2\pi^2$이다. 이는 다음의 정리 때문이다. 

::: 정리 11 (Wolpert)
$L=0$일 때 $\omega$는 $\overline{\mathcal{M}}_{g,n}$ 위의 closed current로 연장되고, 그 class는 $H^2(\overline{\mathcal{M}}_{g,n};\mathbb{R})$에서 

$$[\omega]=2\pi^2\kappa_1$$

이다. 또 $V_{g,n}(0)=\int_{\overline{\mathcal{M}}_{g,n}}[\omega]^D/D!$이다. 
:::

이 정리도 증명하지 않는다. 여기서 $\kappa_1$은 marked point를 pole로 허용한 $\kappa_1=\pi_\ast(\psi_{n+1}^2)$이고, $\widetilde{\kappa}_1=\kappa_1-\sum\psi_i$가 아니다. $\overline{\mathcal{M}}_{1,1}$에서 $\widetilde{\kappa}_1=0$이지만 부피는 $0$이 아니다. 

$L\neq0$인 경우는 symplectic reduction으로 설명된다. $L$이 $\mathbb{R}_{>0}^n$에서 움직이도록 하고, hyperbolic surface $X$와 함께 각각의 boundary $\beta_i$ 위의 점을 하나씩 준 것들의 $6g-6+4n$차원의 공간을 생각하자. $\omega$를 $\beta_i$에서의 twist까지 포함하도록 확장하면 이 공간은 symplectic이고, $\beta_i$ 위의 점을 한 바퀴 돌리는 $T^n$-action의 moment map은 $\bigl(\frac{1}{2}L_1^2,\ldots,\frac{1}{2}L_n^2\bigr)$이다. 단위 속도로 돌리는 vector field는 $\pm\dd{L_i}$에 대응하고 한 바퀴의 길이는 $L_i$이기 때문이다. $L$에서의 reduction이 boundary length가 $L$인 surface들의 moduli space이다. ([\[사교기하학\] §사교 축약, ⁋명제 5](/ko/math/symplectic_geometry/symplectic_reduction#prop5){: data-lid="gp13d" }) Reduction의 symplectic form의 class는 moment map의 값에 대하여 일차식으로 변하며 그 계수는 $T^n$-bundle의 Chern class라는 것이 Duistermaat–Heckman의 정리이다. $\beta_i$ 위의 점들의 circle bundle에 해당하는 class는 $\psi_i$이므로, $[\omega_L]$은 $2\pi^2\kappa_1+\frac{1}{2}\sum L_i^2\psi_i$가 된다. 

이 설명을 증명으로 만들려면 boundary에서의 연장을 조사하고 Duistermaat–Heckman의 정리를 orbifold에 적용해야 한다. 우리는 대신 같은 결론을 두 점화식을 비교하여 증명한다. 필요한 것은 [정리 9](#thm9){: data-lid="tqr64" }와, $\psi$ class의 intersection number에 대한 [§Hurwitz 수와 ELSV 공식, ⁋정리 19](/ko/math/moduli_of_curves/hurwitz_numbers#thm19){: data-lid="1c2rz" }의 점화식이다. 

::: 보조정리 12
$2g-2+n>0$이라 하고, 변수 $s$와 $b\geq1$에 대하여 $c_b=-(-s)^b/b!$로 두자. 그럼 

$$\int_{\overline{\mathcal{M}}_{g,n}}\psi_1^{a_1}\cdots\psi_n^{a_n}e^{s\kappa_1}=\sum_{m\geq0}\frac{1}{m!}\sum_{b_1,\ldots,b_m\geq1}c_{b_1}\cdots c_{b_m}\langle\tau_{a_1}\cdots\tau_{a_n}\tau_{b_1+1}\cdots\tau_{b_m+1}\rangle_g$$

이다. 여기서 $n=0$이면 $m=0$인 항은 $\int_{\overline{\mathcal{M}}_g}1=0$으로 둔다. 
:::
::: 증명
$p:\overline{\mathcal{M}}_{g,n+m}\rightarrow\overline{\mathcal{M}}_{g,n}$을 forgetful morphism이라 하자. [§Hodge bundle과 tautological class, ⁋명제 6](/ko/math/moduli_of_curves/hodge_bundle#prop6){: data-lid="pgbwy" }에 의하여 $\psi_{n+1}\cdots\psi_{n+m}$을 곱한 뒤에는 $i\leq n$인 $\psi_i$를 $p^\ast\psi_i$로 바꾸어도 되므로, [§Hodge bundle과 tautological class, ⁋따름정리 12](/ko/math/moduli_of_curves/hodge_bundle#cor12){: data-lid="7wh1p" }와 projection formula에 의하여 우변은 

$$\int_{\overline{\mathcal{M}}_{g,n}}\psi_1^{a_1}\cdots\psi_n^{a_n}\sum_{m\geq0}\frac{1}{m!}\sum_{b_1,\ldots,b_m\geq1}c_{b_1}\cdots c_{b_m}\sum_{\sigma\in S_m}\kappa_\sigma$$

이다. $\kappa_\sigma$는 $\sigma$의 cycle마다 그 위의 $b_j$의 합을 index로 갖는 $\kappa$ class들의 곱이고, 길이 $l$인 cycle은 $(l-1)!$개이므로 $m$에 대한 합은 

$$\exp\Bigl(\sum_{l\geq1}\frac{1}{l}\sum_{b_1,\ldots,b_l\geq1}c_{b_1}\cdots c_{b_l}\kappa_{b_1+\cdots+b_l}\Bigr)$$

이다. $\sum_{b\geq1}c_by^b=1-e^{-sy}$이므로 괄호 안에서 $\kappa_r$의 계수는 $-\log(1-(1-e^{-sy}))=sy$에서 $y^r$의 계수이고, 따라서 괄호 안은 $s\kappa_1$이다. 
:::

::: 정리 13 (Mirzakhani)
$n\geq1$이고 $2g-2+n>0$이면 

$$V_{g,n}(L)=\int_{\overline{\mathcal{M}}_{g,n}}\exp\Bigl(2\pi^2\kappa_1+\frac{1}{2}\sum_{i=1}^nL_i^2\psi_i\Bigr)$$

이다. 즉 $L_1^{2a_1}\cdots L_n^{2a_n}$의 계수는 $m=D-\sum a_i$라 할 때 

$$\frac{(2\pi^2)^m}{m!\prod_i2^{a_i}a_i!}\int_{\overline{\mathcal{M}}_{g,n}}\kappa_1^m\psi_1^{a_1}\cdots\psi_n^{a_n}$$

이다. 
:::
::: 증명
우변을 $v_{g,n}(L)$로 적자. $v_{0,3}=1$이고, $\overline{\mathcal{M}}_{1,1}$에서 $\kappa_1=\psi_1$의 적분은 $\frac{1}{24}$이므로 $v_{1,1}(L)=\frac{1}{24}\bigl(2\pi^2+\frac{L^2}{2}\bigr)=V_{1,1}(L)$이다. ([§Hodge bundle과 tautological class, ⁋예시 13](/ko/math/moduli_of_curves/hodge_bundle#ex13){: data-lid="5yqh1" }) 따라서 $v_{g,n}$이 [정리 9](#thm9){: data-lid="ebo95" }의 점화식을 만족함을 보이면 된다. 

$s=2\pi^2$으로 두고 [보조정리 12](#lem12){: data-lid="qn5j7" }의 값을 $\langle\langle\tau_{a_1}\cdots\tau_{a_n}\rangle\rangle_g$로 적자. $(g,n)\neq(0,3),(1,1)$이고 $A=(a_2,\ldots,a_n)$이라 하자. $m\geq0$이면 $(g,n+m)$도 이 두 경우가 아니므로, $\tau_{k+1}\tau_A\tau_{b_1+1}\cdots\tau_{b_m+1}$에 [§Hurwitz 수와 ELSV 공식, ⁋정리 19](/ko/math/moduli_of_curves/hurwitz_numbers#thm19){: data-lid="189lr" }를 적용하고 $\frac{1}{m!}c_{b_1}\cdots c_{b_m}$을 곱하여 더할 수 있다. $\tau_{k+1}$이 $\tau_{b_j+1}$과 합쳐지는 항들을 좌변으로 옮기면 $k\geq-1$에 대하여 

$$\sum_{b\geq0}\frac{(-s)^b}{b!}\frac{(2k+2b+3)!!}{(2b+1)!!}\langle\langle\tau_{k+b+1}\tau_A\rangle\rangle_g=Y_k\tag{6}$$

이고, 여기서 

$$\begin{aligned}
Y_k={}&\sum_{j=2}^n\frac{(2k+2a_j+1)!!}{(2a_j-1)!!}\langle\langle\tau_{a_2}\cdots\tau_{a_j+k}\cdots\tau_{a_n}\rangle\rangle_g\\
&+\frac{1}{2}\sum_{\substack{r+s'=k-1\\r,s'\geq0}}(2r+1)!!(2s'+1)!!\Bigl(\langle\langle\tau_r\tau_{s'}\tau_A\rangle\rangle_{g-1}+\sum_{\substack{I\sqcup J=A\\g_1+g_2=g}}\langle\langle\tau_r\tau_I\rangle\rangle_{g_1}\langle\langle\tau_{s'}\tau_J\rangle\rangle_{g_2}\Bigr)
\end{aligned}$$

이다. 더해진 점들은 두 component에 나누어지므로 곱의 항도 같은 꼴이 된다. 여기서 $(g_1,\lvert I\rvert+1)$이 $(0,1)$ 또는 $(0,2)$이면 $\langle\langle\tau_r\tau_I\rangle\rangle_{g_1}=0$으로 두고, $\langle\langle\tau_{s'}\tau_J\rangle\rangle_{g_2}$도 같다. 이러한 component에 $l\geq1$개의 점이 더해지면 stable일 수 있지만, 더해진 점들의 index의 합은 $2l$ 이상이고 moduli stack의 차원은 $l-1$ 이하이므로 해당하는 intersection number가 모두 $0$이기 때문이다. $X_k=(2k+3)!!\langle\langle\tau_{k+1}\tau_A\rangle\rangle_g$로 두자. $b!(2b+1)!!=(2b+1)!/2^b$이고 $2s=4\pi^2$이므로 식 (6)은 

$$\sum_{b\geq0}\frac{(-1)^b(2\pi)^{2b}}{(2b+1)!}X_{k+b}=Y_k$$

이다. 계수들의 generating function은 $\sin(2\pi u)/2\pi u$이고, $X_k$와 $Y_k$는 큰 $k$에서 $0$이므로 [보조정리 7](#lem7){: data-lid="5mi06" }의 $\rho_i$에 의하여 $X_k=\sum_{i\geq0}\rho_iY_{k+i}$이다. 

이제 $v_{g,n}$의 $L_2^{2a_2}\cdots L_n^{2a_n}/\prod_{j\geq2}2^{a_j}a_j!$에 해당하는 부분을 보자. $2^{k+1}(k+1)!(2k+1)!!=(2k+2)!$이므로 그 부분에 $L_1$을 곱하고 미분한 것은 

$$\sum_{k\geq-1}\frac{(2k+3)L_1^{2k+2}}{2^{k+1}(k+1)!}\langle\langle\tau_{k+1}\tau_A\rangle\rangle_g=\sum_{k\geq-1}\frac{L_1^{2k+2}}{(2k+2)!}X_k=\sum_{l\geq-1}Y_l\sum_{i=0}^{l+1}\rho_i\frac{L_1^{2l+2-2i}}{(2l+2-2i)!}\tag{7}$$

이다. $l\geq0$이면 마지막의 합은 [보조정리 7](#lem7){: data-lid="jee8k" }에 의하여 $F_{2l+1}(L_1)/(2l+1)!$이다. $Y_l$의 둘째 줄이 식 (7)에 기여하는 것은 

$$\frac{1}{2}\sum_{r,s'\geq0}\frac{(2r+1)!!(2s'+1)!!}{(2r+2s'+3)!}F_{2r+2s'+3}(L_1)\Bigl(\langle\langle\tau_r\tau_{s'}\tau_A\rangle\rangle_{g-1}+\cdots\Bigr)$$

이다. $(2r+1)!=2^rr!(2r+1)!!$이므로 [보조정리 7](#lem7){: data-lid="y0xym" }의 마지막 식에 의하여 이는 $\frac{1}{2}\iint xyH(x+y,L_1)\frac{x^{2r}}{2^rr!}\frac{y^{2s'}}{2^{s'}s'!}\dd{x}\dd{y}$를 같은 계수로 더한 것이고, 모든 $A$에 대하여 모으면 [정리 9](#thm9){: data-lid="gneq3" }의 처음 두 줄이다. 

$Y_l$의 첫째 줄에서 $j$를 고정하고 $e=a_j+l$이라 하자. $L_j^{2a_j}/2^{a_j}a_j!(2a_j-1)!!=L_j^{2a_j}/(2a_j)!$이므로, $e$와 나머지 $a_i$들을 고정하고 $a_j+l=e$, $a_j\geq0$, $l\geq-1$인 항들을 모으면 $\langle\langle\tau_e\cdots\rangle\rangle_g$의 계수는 

$$(2e+1)!!\sum_{i\geq0}\rho_i\sum_{a_j}\frac{L_j^{2a_j}}{(2a_j)!}\frac{L_1^{2e+2-2i-2a_j}}{(2e+2-2i-2a_j)!}=\frac{(2e+1)!!}{2}\sum_{i\geq0}\rho_i\frac{(L_1+L_j)^{2e+2-2i}+(L_1-L_j)^{2e+2-2i}}{(2e+2-2i)!}$$

이다. 우변은 $\frac{(2e+1)!!}{2(2e+1)!}\bigl(F_{2e+1}(L_1+L_j)+F_{2e+1}(L_1-L_j)\bigr)$이고, $(2e+1)!=2^ee!(2e+1)!!$이므로 이는 $\frac{1}{2}\int_0^\infty x\bigl(H(x,L_1+L_j)+H(x,L_1-L_j)\bigr)\frac{x^{2e}}{2^ee!}\dd{x}$이다. 모두 모으면 [정리 9](#thm9){: data-lid="t99gh" }의 셋째 줄을 얻는다. 
:::

$L=0$을 대입하면 [정리 11](#thm11){: data-lid="1161m" }의 $V_{g,n}(0)=\int(2\pi^2\kappa_1)^D/D!$와 같은 식이 $n\geq1$에서 다시 나온다. $n=0$이면 [정리 9](#thm9){: data-lid="7v73k" }를 사용할 수 없고 [정리 11](#thm11){: data-lid="m9myh" }이 필요하다. 가령 $g=2$이면 [보조정리 12](#lem12){: data-lid="lo1mg" }와 [§ψ class의 교차수와 Witten 추정, ⁋예시 16](/ko/math/moduli_of_curves/witten_conjecture#ex16){: data-lid="tsu5e" }의 값들로부터 

$$\frac{1}{3!}\int_{\overline{\mathcal{M}}_2}\kappa_1^3=\frac{\langle\tau_2^3\rangle_2}{6}-\frac{\langle\tau_2\tau_3\rangle_2}{2}+\frac{\langle\tau_4\rangle_2}{6}=\frac{7}{1440}-\frac{29}{11520}+\frac{1}{6912}=\frac{43}{17280}$$

이고, $V_{2,0}=(2\pi^2)^3\cdot\frac{43}{17280}=\frac{43\pi^6}{2160}$이다. 

::: 예시 14
[정리 9](#thm9){: data-lid="vxef0" }로 계산하면 

$$\begin{aligned}
V_{0,5}(L)&=\frac{1}{8}\sum_iL_i^4+\frac{1}{2}\sum_{i<j}L_i^2L_j^2+3\pi^2\sum_iL_i^2+10\pi^4,\\
V_{2,1}(L)&=\frac{L^8}{442368}+\frac{29\pi^2L^6}{138240}+\frac{139\pi^4L^4}{23040}+\frac{169\pi^6L^2}{2880}+\frac{29\pi^8}{192}
\end{aligned}$$

이다. 이를 [정리 13](#thm13){: data-lid="cm8kd" }과 비교하자. $V_{0,5}$의 상수항에서 $\int\kappa_1^2=2\cdot10\pi^4/(2\pi^2)^2=5$이고, 이는 [§Hodge bundle과 tautological class, ⁋예시 13](/ko/math/moduli_of_curves/hodge_bundle#ex13){: data-lid="ioc2r" }의 값이다. $L_i^4$와 $L_i^2L_j^2$의 계수는 $\int\psi_i^2=1$과 $\int\psi_i\psi_j=2$를 $2^2\cdot2!$과 $2^2$으로 나눈 것이다. $V_{2,1}$의 최고차항의 계수는 $\langle\tau_4\rangle_2/(2^4\cdot4!)=\frac{1}{1152\cdot384}=\frac{1}{442368}$이다. $L^6$의 계수로부터 

$$\int_{\overline{\mathcal{M}}_{2,1}}\kappa_1\psi_1^3=\frac{29}{138240}\cdot\frac{2^3\cdot3!}{2}=\frac{29}{5760}$$

을 얻는데, [§Hodge bundle과 tautological class, ⁋명제 11](/ko/math/moduli_of_curves/hodge_bundle#prop11){: data-lid="7z0gj" }에 의하여 이는 $\langle\tau_3\tau_2\rangle_2$이고 [§ψ class의 교차수와 Witten 추정, ⁋예시 16](/ko/math/moduli_of_curves/witten_conjecture#ex16){: data-lid="xh46o" }의 값과 같다. 
:::

## Boundary의 길이가 큰 극한

[정리 13](#thm13){: data-lid="hz3v4" }에서 $L$에 대하여 최고차인 부분은 $\psi$ class만의 적분이다. 이 부분에서 [정리 9](#thm9){: data-lid="gb2h9" }의 점화식이 어떤 식이 되는지 계산하자. 

::: 명제 15
$L\in\mathbb{R}_{>0}^n$에 대하여 

$$V_{g,n}^\infty(L)=\lim_{N\rightarrow\infty}\frac{V_{g,n}(NL)}{N^{2D}}=\sum_{a_1+\cdots+a_n=D}\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g\prod_{i=1}^n\frac{L_i^{2a_i}}{2^{a_i}a_i!}$$

이다. [정리 9](#thm9){: data-lid="ifll5" }의 점화식에서 $L$에 대하여 최고차인 부분을 비교하면, 이 식의 $\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g$들에 대한 [§Hurwitz 수와 ELSV 공식, ⁋정리 19](/ko/math/moduli_of_curves/hurwitz_numbers#thm19){: data-lid="5ou0x" }의 점화식을 얻는다. 
:::
::: 증명
첫째 식은 [정리 13](#thm13){: data-lid="4tekh" }에서 $\sum a_i=D$인 항들을 모은 것이다. 둘째 주장을 보이자. [보조정리 7](#lem7){: data-lid="lb031" }에 의하여 $F_{2k+1}(t)$의 최고차항은 $t^{2k+2}/(2k+2)$이다. $A=(a_2,\ldots,a_n)$이라 하고 양변에서 $L_1^{2k+2}\prod_{j\geq2}L_j^{2a_j}/2^{a_j}a_j!$의 계수를 비교하자. 좌변의 계수는 

$$\frac{2k+3}{2^{k+1}(k+1)!}\langle\tau_{k+1}\tau_A\rangle_g=\frac{(2k+3)!!}{(2k+2)!}\langle\tau_{k+1}\tau_A\rangle_g$$

이다. 우변의 처음 두 줄에서 $\frac{x^{2r}}{2^rr!}\frac{y^{2s}}{2^ss!}$이 주는 최고차항은 $r+s=k-1$일 때 

$$\frac{1}{2}\frac{(2r+1)!(2s+1)!}{(2r+2s+3)!}\frac{1}{2^rr!2^ss!}\frac{L_1^{2r+2s+4}}{2r+2s+4}=\frac{(2r+1)!!(2s+1)!!}{2(2k+2)!}L_1^{2k+2}$$

이다. 셋째 줄에서 $\frac{x^{2e}}{2^ee!}$이 주는 최고차항은 $\frac{1}{2(2e+2)2^ee!}\sum_\pm(L_1\pm L_j)^{2e+2}$이고, $e=a_j+k$일 때 $L_1^{2k+2}L_j^{2a_j}$의 계수는 

$$\frac{1}{(2e+2)2^ee!}\binom{2e+2}{2a_j}=\frac{(2e+1)!!}{(2k+2)!(2a_j)!}$$

이다. 이를 $L_j^{2a_j}/2^{a_j}a_j!$에 대한 계수로 고치면 $\frac{(2k+2a_j+1)!!}{(2k+2)!(2a_j-1)!!}$이다. 양변에 $(2k+2)!$을 곱하면 원하는 점화식이다. 
:::

[명제 15](#prop15){: data-lid="7pnes" }의 계산에서 $\rho_0=1$을 제외한 $\rho_i$들은 사라졌다. $N\rightarrow\infty$일 때 $H(Nx,Nt)$가 $x<t$에서 $1$로, $x>t$에서 $0$으로 수렴하기 때문이다. 이 점화식은 [정리 13](#thm13){: data-lid="69l8m" }의 증명에서 이미 사용하였으므로 [명제 15](#prop15){: data-lid="0cur2" }가 그 새로운 증명은 아니다. 그러나 [정리 11](#thm11){: data-lid="9qrrf" }과 Duistermaat–Heckman의 정리로 [정리 13](#thm13){: data-lid="pg1dw" }을 먼저 얻는다면, [명제 15](#prop15){: data-lid="wii4l" }의 계산은 $\psi$ class의 점화식을 [정리 9](#thm9){: data-lid="evgv9" }로부터 이끌어 낸다. 이것이 Mirzakhani가 Witten 추정을 증명한 방법이다. 

$V_{g,n}^\infty$는 [§ψ class의 교차수와 Witten 추정](/ko/math/moduli_of_curves/witten_conjecture){: data-lid="dc1s5" }에서도 나타났다. 그 글의 식 (10)에 의하면 generic인 $L$에 대하여, 즉 $\{1,\ldots,n\}$을 공집합이 아닌 두 subset으로 어떻게 나누어도 양쪽의 $L_i$의 합이 서로 다르면 

$$2^DV_{g,n}^\infty(L)=\sum_G\frac{1}{\lvert\Aut(G)\rvert}\int_{P_G(L)}\frac{\Theta^D}{D!}$$

이다. 여기서 합은 type $(g,n)$의 trivalent ribbon graph $G$에 대한 것이고, $\Theta=\sum L_i^2\Theta_i$는 [§ψ class의 교차수와 Witten 추정, ⁋정리 17](/ko/math/moduli_of_curves/witten_conjecture#thm17){: data-lid="ka85p" }의 $2$-form이다. Hyperbolic surface의 넓이는 $2\pi(2g-2+n)$으로 $L$과 무관하므로, boundary가 매우 길면 surface는 어떤 graph의 얇은 근방에 가까워지고 $L_i$는 그 graph의 $i$번째 face의 둘레에 가까워진다. $(g,n)=(1,1)$에서 $2V_{1,1}^\infty(L)=L^2/24$이고, 우변은 $\lvert\Aut(G_\theta)\rvert=6$인 graph $G_\theta$ 하나에 대한 $\frac{L^2}{6}\int_{P_{G_\theta}(L)}\Theta_1=L^2/24$이다. ([§ψ class의 교차수와 Witten 추정, ⁋예시 19](/ko/math/moduli_of_curves/witten_conjecture#ex19){: data-lid="wh70s" }) 

---

**참고문헌**

**[Mir1]** M. Mirzakhani, *Simple geodesics and Weil–Petersson volumes of moduli spaces of bordered Riemann surfaces*, Inventiones Mathematicae, 2007.  
**[Mir2]** M. Mirzakhani, *Weil–Petersson volumes and intersection theory on the moduli space of curves*, Journal of the American Mathematical Society, 2007.  
**[McS]** G. McShane, *Simple geodesics and a series constant over Teichmuller space*, Inventiones Mathematicae, 1998.  
**[Bow]** B. H. Bowditch, *A proof of McShane's identity via Markoff triples*, Bulletin of the London Mathematical Society, 1996.  
**[TWZ]** S. P. Tan, Y. L. Wong, Y. Zhang, *Generalizations of McShane's identity to hyperbolic cone-surfaces*, Journal of Differential Geometry, 2006.  
**[Wol1]** S. Wolpert, *On the homology of the moduli space of stable curves*, Annals of Mathematics, 1983.  
**[Wol2]** S. Wolpert, *On the Weil–Petersson geometry of the moduli space of curves*, American Journal of Mathematics, 1985.  
**[LX]** K. Liu, H. Xu, *Recursion formulae of higher Weil–Petersson volumes*, International Mathematics Research Notices, 2009.  
