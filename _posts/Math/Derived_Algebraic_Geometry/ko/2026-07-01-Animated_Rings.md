---
title: "Simplicial 가환환과 animation"
description: "Simplicial 대상과 Dold–Kan 대응으로 simplicial(animated) 가환환을 정의하고, 유도 텐서곱과 자유 분해로 구성하는 완전한 여접 복합체와 추이 삼각형을 다룬다."
excerpt: "Dold–Kan 대응, 유도 텐서곱, 완전한 여접 복합체와 추이 삼각형"

categories: [Math / Derived Algebraic Geometry]
permalink: /ko/math/derived_algebraic_geometry/animated_rings
sidebar: 
    nav: "derived_algebraic_geometry-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 2

published: false

---

[\[스킴\] §변형이론과 여접 복합체, §§변형의 장애와 고차 변형이론](/ko/math/scheme_theory/deformation_theory#변형의-장애와-고차-변형이론){: data-lid="rtgha" }에서 우리는 naive cotangent complex $\NL_{B/A}$가 변형이론의 요구를 온전히 감당하지 못함을 보았다. 그것은 두 항짜리 절단이라 $T^2$ 이상의 장애를 담지 못한다. 또, ring morphism의 사슬 $A\rightarrow B\rightarrow C$에 대하여 $\Omega$가 주는 transition exact sequence는 오른쪽에서만 exact하며 ([\[다중선형대수학\] §미분가군, ⁋명제 13](/ko/math/multilinear_algebra/differential_modules#prop13){: data-lid="ej9l3" }), $\NL$은 flat하지 않은 base change와 교환하지 않는다. 이 세 결함은 모두 같은 뿌리를 가진다. $\Omega$와 $\NL$은 tensor product와 quotient라는 non-exact한 연산을 그 유도된 형태로 다루지 못하고, 오직 $0$차 근사만을 붙든다는 것이다.

우리는 이 글에서 그 뿌리를 직접 교정한다. 곧 commutative ring 자체를 homotopy 이론적으로 정련하여, Tor가 처음부터 내장된 대상인 *animated (simplicial) commutative ring*을 도입한다. 그 무대 위에서 tensor product는 자동으로 derived tensor product $\otimes^{\mathbb{L}}$이 되고, polynomial algebra에 의한 한 번의 presentation은 simplicial 자유 분해로 승격되며, 그 미분을 취해 얻는 완전한 여접 복합체 $\LL_{B/A}$가 모든 degree에서 homology를 갖고 추이 삼각형을 만족하게 된다. 이하에서 별다른 언급이 없으면 모든 ring은 commutative이고 unital이며, $k$는 고정된 commutative ring이다. 가령 $k=\mathbb{Z}$이면 모든 ring을 함께 다루게 된다. $k$가 field라는 가정은 [예시 13](#ex13){: data-lid="z783j" }에서만 사용한다.

## Simplicial 대상과 Dold–Kan 대응

Homotopy 이론적 정련의 출발점은 대상을 하나의 고정된 집합이나 모듈이 아니라, 첨자 위에서 정합적으로 붙은 대상들의 열, 곧 *simplicial* 대상으로 보는 것이다. 그 첨자를 지배하는 것이 다음의 조합적 범주이다.

::: 정의 1
*단체 첨자 범주<sub>simplicial index category</sub>* $\Delta$는 대상이 각 정수 $n\geq0$에 대한 finite ordered set $[n]=\{0<1<\cdots<n\}$이고, morphism이 순서를 보존하는 함수인 범주이다. 범주 $\mathcal{C}$에서의 *simplicial object<sub>단체 대상</sub>*란 functor $X:\Delta^{\op}\rightarrow\mathcal{C}$를 뜻하며, $X_n=X([n])$이라 적는다. $\mathcal{C}=\Set$일 때 이를 *simplicial set<sub>단체 집합</sub>*, $\mathcal{C}$가 $A$-module들의 범주일 때 *simplicial module<sub>단체 가군</sub>*이라 부른다.

$\Delta$의 morphism은 $i$번째 원소를 건너뛰는 단사 *coface<sub>여면</sub>* $\delta^i:[n-1]\rightarrow[n]$과 $i$번째 원소를 겹치는 전사 *codegeneracy<sub>여퇴화</sub>* $\sigma^i:[n+1]\rightarrow[n]$으로 생성되므로, simplicial object $X$는 그 image $X_n$들과 함께 *face map<sub>면 사상</sub>* $d_i=X(\delta^i):X_n\rightarrow X_{n-1}$과 *degeneracy map<sub>퇴화 사상</sub>* $s_i=X(\sigma^i):X_n\rightarrow X_{n+1}$ ($0\leq i\leq n$)으로 완전히 결정되며, 이들은 *simplicial identity<sub>단체 항등식</sub>*, 곧 face 사이의 $d_id_j=d_{j-1}d_i$ ($i<j$), face와 degeneracy 사이의 $d_is_j=s_{j-1}d_i$ ($i<j$)와 $d_js_j=d_{j+1}s_j=\id$와 $d_is_j=s_jd_{i-1}$ ($i>j+1$), 그리고 degeneracy 사이의 $s_is_j=s_{j+1}s_i$ ($i\leq j$)를 만족한다.
:::

직관적으로 $X_n$은 <em-ko>$n$-단체들의 모임</em-ko>이고, face map은 한 단체의 $i$번째 face를 취하며, degeneracy map은 낮은 차원의 단체를 퇴화한 높은 차원 단체로 밀어 넣는다. Ring이나 module 같은 대수적 대상 $\mathcal{C}$에서의 simplicial object는 이렇게 조합적으로 얽힌 대상들의 열로서, 하나의 대상만으로는 볼 수 없는 higher homotopy 정보를 실어 나른다. Simplicial module의 경우 이 정보는 놀랍도록 깔끔한 대수적 형태로 번역되는데, 그 다리가 normalized chain complex이다.

::: 정의 2
Simplicial $A$-module $M$에 대하여, 각 $n$에서 degeneracy들의 image가 생성하는 부분모듈 $D_n=\sum_{i=0}^{n-1}\im(s_i)\subseteq M_n$을 잡고, *normalized chain complex<sub>정규화 사슬 복합체</sub>* $N(M)$를

$$N(M)_n=M_n/D_n,\qquad \partial=\sum_{i=0}^{n}(-1)^id_i:N(M)_n\rightarrow N(M)_{n-1}$$

로 정의한다. 이는 non-negatively graded, 곧 connective한 chain complex이다.
:::

여기서 교대합 $\sum(-1)^id_i$가 $D_n$을 $D_{n-1}$로 보내 quotient 위에 잘 내려오고 $\partial^2=0$이 simplicial identity로부터 따르는 것은 직접 확인된다 ([\[호몰로지 대수학\] §호몰로지](/ko/math/homological_algebra/homology){: data-lid="5gfzz" }의 chain complex 형식). 

$N(M)_n$은 $M_n$의 submodule로도 나타난다. $N'(M)_n=\bigcap_{i=0}^{n-1}\ker(d_i)\subseteq M_n$이라 하자. $M_n$의 endomorphism $p_i=\id-s_id_i$와 그 합성 $p=p_{n-1}\circ\cdots\circ p_1\circ p_0$을 생각하면, $d_ip_i=0$이고 $j<i$일 때 $d_js_id_i=s_{i-1}d_jd_i=s_{i-1}d_{i-1}d_j$이므로 $p_i$는 $\ker(d_j)$를 보존한다. 따라서 $p$의 image는 $N'(M)_n$에 속하고, $x-p(x)\in D_n$이므로 $M_n=N'(M)_n+D_n$이다. 한편 $p$는 $N'(M)_n$ 위에서는 identity이고, $i<j$일 때 $p_i(s_jy)=s_jy-s_is_{j-1}d_iy=s_j(y-s_id_iy)$이며 $p_j(s_jy)=0$이므로 $D_n$ 위에서는 $0$이다. 따라서 $N'(M)_n\cap D_n=0$이고, projection이 isomorphism $N'(M)_n\cong N(M)_n$을 준다. 이 submodule 위에서 $\partial$은 남은 마지막 face $(-1)^nd_n$으로 주어진다. 또, 각 $[n]$의 순서를 뒤집으면 $d_i$와 $d_{n-i}$가 서로 바뀌므로 $\bigcap_{i=1}^{n}\ker(d_i)\rightarrow N(M)_n$도 isomorphism이고, 이 submodule 위에서 $\partial$은 $d_0$이다. 

Simplicial $A$-module $M$의 homotopy group을 $\pi_i(M)=H_i(N(M))$으로 정의하고, morphism $M\rightarrow M'$이 모든 $i$에 대하여 isomorphism $\pi_i(M)\cong\pi_i(M')$을 유도하면 이를 약한 동치라 부른다. 또, simplicial set $\Delta^m=\Hom_\Delta(-,[m])$과 임의의 simplicial set $X$에 대하여, $n$번째 항이 $X_n$이 생성하는 free abelian group인 simplicial abelian group을 $\mathbb{Z}[X]$라 적고, $n$번째 항이 $M_n\otimes\mathbb{Z}[X]_n$인 simplicial module을 $M\otimes\mathbb{Z}[X]$라 적자. 두 morphism $f_0,f_1:M\rightarrow M'$ 사이의 *simplicial homotopy*는 $\Delta^1$의 두 꼭짓점으로의 restriction이 각각 $f_0,f_1$인 morphism $M\otimes\mathbb{Z}[\Delta^1]\rightarrow M'$이다. 다음 정리는 simplicial module과 그 normalized chain complex가 같은 정보를 담는다는 것을 보여준다.

::: 정리 3 (Dold–Kan)
Normalized chain complex functor는 simplicial $A$-module들의 범주와 connective chain complex들의 범주 사이의 범주 동치

$$N:\operatorname{sMod}_A\overset{\sim}{\rightarrow}\operatorname{Ch}_{\geq0}(A)$$

를 준다. 더욱이 두 morphism 사이에 simplicial homotopy가 존재하는 것은 대응되는 chain map들 사이에 chain homotopy가 존재하는 것과 동치이고, 어떤 morphism이 약한 동치인 것은 대응되는 chain map이 quasi-isomorphism인 것과 동치이다.
:::
::: 증명
Inverse functor $\Gamma:\operatorname{Ch}_{\geq0}(A)\rightarrow\operatorname{sMod}_A$를 명시적으로 구성한다. Connective complex $C$에 대하여

$$\Gamma(C)_n=\bigoplus_{\eta:[n]\twoheadrightarrow[k]}C_k$$

로 두는데, 여기서 direct sum은 $[n]$에서 출발하는 $\Delta$의 모든 전사 $\eta$ 위에서 취한다. $\Delta$의 morphism $\alpha:[m]\rightarrow[n]$에 대하여 $\eta\alpha$를 전사 $\eta':[m]\rightarrow[l]$과 단사 $\delta:[l]\rightarrow[k]$의 합성 $\delta\eta'$으로 유일하게 분해하고, $\alpha^\ast:\Gamma(C)_n\rightarrow\Gamma(C)_m$은 $\eta$ 성분 $C_k$를 $\eta'$ 성분 $C_l$로 보내는 다음의 map

$$\delta^\ast=\begin{cases}\id&\delta=\id\\(-1)^k\partial&\delta=\delta^k\\0&\text{otherwise}\end{cases}$$

으로 정의한다. 두 단사 $\delta,\delta'$이 모두 identity가 아니면 $(\delta\delta')^\ast=0$이고, $\delta'^\ast\delta^\ast$이 $0$이 아닐 수 있는 경우는 $\pm\partial^2=0$인 경우뿐이므로 $\alpha\mapsto\alpha^\ast$은 functor이다.

$\eta\neq\id$인 전사는 항상 어떤 $\sigma^i$를 지나므로, $\Gamma(C)_n$에서 degeneracy들의 image의 합은 $\eta\neq\id$인 성분들의 direct sum이다. 따라서 $N(\Gamma(C))_n=C_n$이고, $\eta=\id$ 성분에서 $d_i=(\delta^i)^\ast$은 $i=n$일 때에만 $0$이 아닐 수 있으므로 그 미분은 $(-1)^n(-1)^n\partial=\partial$이다. 곧 $N\circ\Gamma\cong\id$이다. 반대로 simplicial module $M$에 대하여 $N(M)_k$를 $N'(M)_k\subseteq M_k$로 보고, $\eta$ 성분에서 $M(\eta):N'(M)_k\rightarrow M_n$으로 주어지는 map

$$\Psi_n:\Gamma(N(M))_n=\bigoplus_{\eta:[n]\twoheadrightarrow[k]}N(M)_k\rightarrow M_n$$

을 생각하자. $x\in N'(M)_k$와 단사 $\delta:[l]\rightarrow[k]$에 대하여, $\delta$의 image가 어떤 $i<k$를 포함하지 않으면 $M(\delta)$가 $d_i$를 지나므로 $M(\delta)x=0$이고, $\delta=\delta^k$이면 $M(\delta)x=d_kx=(-1)^k\partial x$이다. 따라서 $\Psi$는 simplicial module들의 morphism이고, $N(\Psi)=\id$이다. $K=\ker\Psi$라 하면 $N'$은 kernel과 교환하므로 $N'(K)=0$이다. 그럼 $K_0=N'(K)_0=0$이고, $K_{n-1}=0$이면 $K_n=N'(K)_n+\sum_i s_i(K_{n-1})=0$이므로 $K=0$이다. 한편 $M_n=N'(M)_n+\sum_is_i(M_{n-1})$이므로 $n$에 대한 귀납법에 의하여 $\Psi_n$은 surjective이다. 곧 $\Gamma\circ N\cong\id$이다.

Homotopy에 대한 주장을 보이자. Simplicial abelian group $M,M'$과 $x\in M_p$, $y\in M'_q$, $z\in M_n$, $w\in M'_n$에 대하여 Eilenberg–Zilber shuffle map과 Alexander–Whitney map은

$$x\otimes y\mapsto\sum_{(\mu,\nu)}\operatorname{sgn}(\mu,\nu)s_{\nu_q}\cdots s_{\nu_1}x\otimes s_{\mu_p}\cdots s_{\mu_1}y,\qquad z\otimes w\mapsto\sum_{p+q=n}d_{p+1}\cdots d_nz\otimes d_0^pw$$

로 주어진다. 여기서 첫째 합은 $\{0,\ldots,p+q-1\}$을 $\mu_1<\cdots<\mu_p$와 $\nu_1<\cdots<\nu_q$로 나누는 모든 방법 위에서 취하고, $\operatorname{sgn}(\mu,\nu)$는 순열 $(\mu_1,\ldots,\mu_p,\nu_1,\ldots,\nu_q)$의 부호이다. 이들이 chain map $N(M)\otimes N(M')\rightarrow N(M\otimes M')$과 $N(M\otimes M')\rightarrow N(M)\otimes N(M')$을 주고, 서로 chain homotopy inverse라는 Eilenberg–Zilber 정리를 받아들인다. (위상공간의 singular chain에 대한 진술은 [\[대수적 위상수학\] §코호몰로지, ⁋정리 9](/ko/math/algebraic_topology/cohomology#thm9){: data-lid="pu2bc" }이다.) $N(\mathbb{Z}[\Delta^1])$은 두 꼭짓점 $v_0,v_1$과 변 $e$가 생성하고 $\partial e=v_1-v_0$이므로, chain map $N(M)\otimes N(\mathbb{Z}[\Delta^1])\rightarrow N(M')$은 두 chain map과 그 사이의 chain homotopy의 자료와 같다. 이제 simplicial homotopy $M\otimes\mathbb{Z}[\Delta^1]\rightarrow M'$의 normalization에 shuffle map을 합성하면 chain homotopy를 얻고, 거꾸로 chain homotopy $N(M)\otimes N(\mathbb{Z}[\Delta^1])\rightarrow N(M')$에 Alexander–Whitney map을 합성하고 $N$의 역을 취하면 simplicial homotopy를 얻는다. 두 map 모두 꼭짓점 $v_0,v_1$ 위에서는 identity이므로 양 끝의 morphism은 유지된다. 마지막으로 약한 동치에 대한 주장은 $\pi_i(M)=H_i(N(M))$에서 곧바로 나온다.
:::

[정리 3](#thm3){: data-lid="0exup" }에 의하여 우리는 이후 simplicial 분해와 chain complex를 자유롭게 오갈 수 있다. 특히 뒤에서 여접 복합체를 simplicial 분해로 정의하면서도 그 결과를 derived category $D(B)$의 한 대상으로 읽을 수 있는 것이 바로 이 대응 덕분이다 ([\[호몰로지 대수학\] §유도범주](/ko/math/homological_algebra/derived_categories){: data-lid="527j7" }).

## Mapping space와 homotopy colimit

Animated ring들은 보통의 category가 아니라 $\infty$-범주를 이룬다. 이 절에서는 앞으로 사용할 $\infty$-범주의 언어를 하나의 모형 위에서 정하고, 증명 없이 받아들이는 사실들을 밝혀 둔다. 

$\Delta^n$에서 유일한 nondegenerate $n$-simplex와 그 $i$번째 face를 뺀 simplicial subset을 $\Lambda^n_i$라 하자. Simplicial set $K$가 모든 $n\geq1$과 $0\leq i\leq n$에 대하여 임의의 $\Lambda^n_i\rightarrow K$를 $\Delta^n\rightarrow K$로 확장할 수 있는 것이면 이를 *Kan complex*라 부르며, 앞으로 *space*는 Kan complex를 뜻한다. $K$의 점은 $K_0$의 원소이고, 두 점을 잇는 path는 그 둘을 face로 갖는 $1$-simplex이다. Path로 이어지는 점들을 같은 것으로 본 집합을 $\pi_0(K)$, 경계가 모두 점 $x$로 가는 $n$-simplex들을 경계를 고정하는 homotopy로 나눈 것을 $\pi_n(K,x)$로 적는다. Space들 사이의 map은 $\pi_0$과 모든 점에서의 $\pi_n$에 bijection을 유도할 때 약한 동치이다. 집합은 모든 단체 연산이 identity인 simplicial set으로 보며, 집합과 약하게 동치인 space를 *discrete*하다고 한다. Simplicial abelian group $M$은 Kan complex이고 이 때 $\pi_n(M,0)$은 앞에서 정의한 $\pi_n(M)$과 같다. 

*$\infty$-범주* $\mathcal{C}$는 대상들과, 두 대상 $x,y$마다 주어진 space $\operatorname{Map}_{\mathcal{C}}(x,y)$, 그리고 결합법칙과 단위원 조건을 만족하는 합성 map 

$$\operatorname{Map}_{\mathcal{C}}(y,z)\times\operatorname{Map}_{\mathcal{C}}(x,y)\rightarrow\operatorname{Map}_{\mathcal{C}}(x,z)$$

으로 이루어진다. 곧 우리의 모형은 Kan complex들로 enriched된 category이다. $\operatorname{Map}_{\mathcal{C}}(x,y)$를 *mapping space*라 부르고 그 점을 morphism이라 부른다. 보통의 category는 mapping space가 모두 집합인 $\infty$-범주이다. $\Hom(x,y)=\pi_0\operatorname{Map}_{\mathcal{C}}(x,y)$로 얻는 보통의 category가 $\mathcal{C}$의 homotopy category이고, 그 안에서 isomorphism이 되는 morphism을 *동치*라 부르며 $x\simeq y$로 적는다. $\infty$-범주에서는 diagram이 commute한다는 것이 성질이 아니라 두 합성을 잇는 path의 선택이고, functor $F:\mathcal{C}\rightarrow\mathcal{D}$ 또한 합성과의 호환을 주는 path와 더 높은 차원의 simplex들을 자료로 갖는다. $F$가 모든 mapping space에 약한 동치를 유도하면 완전 충실하다고 하고, 여기에 더하여 $\mathcal{D}$의 모든 대상이 어떤 $F(x)$와 동치이면 $F$를 $\infty$-범주의 동치라 부른다. 어떤 대상이나 morphism이 유일하다는 것은 그것들이 이루는 space가 contractible하다는 뜻이다. 가장 기본적인 예시는 대상이 space이고 $\operatorname{Map}(K,L)_n=\Hom(K\times\Delta^n,L)$인 $\infty$-범주 $\mathcal{S}$이다. 

$\infty$-범주에서의 limit과 colimit은 언제나 homotopy limit과 homotopy colimit을 뜻한다. 우선 functor $F:I\rightarrow\mathcal{S}$의 limit은 다음 자료들의 space이다. 각각의 $i\in I$에 대한 점 $x_i\in F(i)$와, 각각의 $u:i\rightarrow j$에 대하여 $F(u)(x_i)$와 $x_j$를 잇는 path, 그리고 이어지는 $n$개의 morphism마다 이미 주어진 경계를 채우는 $n$-simplex가 그것이다. 가령 diagram $K\rightarrow M\leftarrow L$의 limit인 homotopy pullback $K\times^h_ML$의 점은 $x\in K$, $y\in L$과 $M$에서 그 image들을 잇는 path의 순서쌍이다. $F$의 값이 모두 집합이면 path는 등식일 뿐이므로 이는 보통의 limit이다. 특히 집합 값을 갖는 functor $E:\Delta\rightarrow\Set$의 limit은 두 coface의 equalizer 

$$\lim_{[n]\in\Delta}E^n=\{e\in E^0\mid\delta^0e=\delta^1e\}$$

이다. 이러한 $e$를 임의의 $[0]\rightarrow[n]$으로 옮긴 것은, 두 morphism $[0]\rightarrow[n]$이 항상 하나의 $[1]\rightarrow[n]$을 지나므로 선택에 의존하지 않기 때문이다. 이제 일반적인 $\infty$-범주 $\mathcal{C}$에서 functor $F:I\rightarrow\mathcal{C}$의 limit과 colimit은 모든 $z\in\mathcal{C}$에 대하여 자연스러운 동치 

$$\operatorname{Map}(z,\lim_IF)\simeq\lim_{i\in I}\operatorname{Map}(z,F(i)),\qquad \operatorname{Map}(\colim_IF,z)\simeq\lim_{i\in I^\op}\operatorname{Map}(F(i),z)$$

를 만족하는 대상이다. 

공집합이 아닌 index category $I$에 대하여 $\mathcal{S}$에서의 $I$ 모양의 colimit이 유한곱과 교환하면 $I$ 모양의 colimit을 *sifted colimit*이라 부른다. Filtered colimit과 $\Delta^{\op}$ 모양의 colimit이 sifted colimit이다. $\infty$-범주 $\mathcal{C}$의 대상 $x$에 대하여 $\operatorname{Map}_{\mathcal{C}}(x,-)$가 sifted colimit을 보존하면 $x$를 *compact projective*라 부른다. 마지막으로, category $\mathcal{C}$와 그 morphism들의 모임 $W$에 대하여, 그 *localization* $\mathcal{C}[W^{-1}]$은 $W$의 morphism들을 동치로 보내는 functor $\mathcal{C}\rightarrow\mathcal{D}$들이 모두 유일하게 지나는 $\infty$-범주이다. 

우리는 이상의 정의가 동치를 무시하고 잘 정의된다는 것, 곧 limit이 $F$를 동치인 functor로 바꾸어도 변하지 않는다는 것과, 이 과목에 나오는 $\infty$-범주들에서 필요한 limit과 colimit, 그리고 위의 localization이 존재한다는 것을 받아들인다. 또, simplicial set $X$를 집합 $X_n$들의 diagram $\Delta^{\op}\rightarrow\mathcal{S}$로 보면 그 colimit은 $X$를 약한 동치를 무시하고 Kan complex로 바꾼 것이라는 사실도 받아들인다. 

## Animated 가환환

이제 대수적 대상을 정련할 차례이다. 우리가 원하는 것은 commutative ring들의 범주를, 그 안에서 tensor product와 quotient가 자동으로 유도된 형태를 취하는 더 큰 범주로 확장하는 것이다. 이를 위해 polynomial ring은 그대로 두고, 그 밖의 모든 대상은 polynomial ring들의 homotopy colimit으로 다시 정의한다.

::: 정의 4
$k$ 위의 finitely generated polynomial ring들이 이루는 범주를 $\operatorname{Poly}_k$라 하자. *animated commutative ring<sub>애니메이트 가환환</sub>*들의 $\infty$-범주 $\operatorname{Ani}(\mathrm{CRing}_k)$은 $\operatorname{Poly}_k$의 *sifted colimit completion*이다. 곧 $\operatorname{Ani}(\mathrm{CRing}_k)$은 $\operatorname{Poly}_k$를 full subcategory로 포함하고 모든 sifted colimit을 가지며, sifted colimit을 갖는 임의의 $\infty$-범주 $\mathcal{D}$에 대하여 임의의 functor $\operatorname{Poly}_k\rightarrow\mathcal{D}$가 sifted colimit을 보존하는 functor $\operatorname{Ani}(\mathrm{CRing}_k)\rightarrow\mathcal{D}$로 유일하게 확장된다는 성질로 결정된다.

$\operatorname{Poly}_k$에서의 대상, 곧 $k[\x_1,\ldots,\x_n]$을 *free animated ring<sub>자유 애니메이트 환</sub>*이라 부른다. 일반적으로 집합 $S$에 대한 free animated ring은 $S$가 첨자하는 변수들의 polynomial ring $k[\x_s]_{s\in S}$이며, 이는 밑범주로의 forgetful functor의 왼쪽 수반이 주는 자유 대상이다 ([\[범주론\] §수반함자](/ko/math/category_theory/adjoints){: data-lid="n1145" }).
:::

이러한 completion의 존재와 다음 두 기술은 증명 없이 받아들인다. 첫째로, $\operatorname{Ani}(\mathrm{CRing}_k)$은 $\operatorname{Poly}_k$의 유한한 coproduct인 tensor product를 곱으로 보내는 functor $\operatorname{Poly}_k^{\op}\rightarrow\mathcal{S}$들의 $\infty$-범주와 동치이고, 이 때 animated ring $R$에 대응하는 functor는 $P\mapsto\operatorname{Map}(P,R)$이다. $\operatorname{Poly}_k$의 대상들은 compact projective이며, 모든 animated ring은 이들로부터 sifted colimit을 반복하여 얻어진다. 둘째로, $\operatorname{Ani}(\mathrm{CRing}_k)$은 simplicial commutative $k$-algebra들의 category를 밑에 깔린 simplicial $k$-module의 약한 동치들에서 localize한 $\infty$-범주와 동치이고, 이 동치에서 simplicial $k$-algebra $R_\bullet$은 ordinary ring $R_n$들의 $\Delta^{\op}$ 모양의 homotopy colimit에 대응한다. 앞으로는 이 둘째 기술을 모형으로 사용한다. 

유한곱과 교환하는 sifted colimit만을 요구하는 것은 ring의 덧셈과 곱셈이 underlying set의 유한곱 위에서 정의된 연산이기 때문이다 ([\[범주론\] §극한](/ko/math/category_theory/limits){: data-lid="09zw3" }). Polynomial ring 위에서만 정의된 functor를 sifted colimit으로 확장하는 이 방법으로 얻은 functor를 *nonabelian derived functor<sub>비아벨 유도 함자</sub>*라 부른다. 

모형에서의 mapping space를 계산하려면 polynomial algebra들로 이루어진 분해가 필요하다. Ordinary ring은 모든 단체 연산이 identity인 constant simplicial ring으로 본다. Simplicial ring $A_\bullet$ 위의 *free simplicial algebra*는 simplicial $A_\bullet$-algebra $P_\bullet$으로서, 각각의 $P_n$이 어떤 subset $S_n\subseteq P_n$을 변수로 하는 polynomial algebra $A_n[S_n]$이고 degeneracy map이 $S_n$을 $S_{n+1}$로 보내는 것이다. Morphism $A_\bullet\rightarrow C_\bullet$에 대하여 $C_\bullet$의 $A_\bullet$ 위에서의 *free simplicial resolution*은 free simplicial $A_\bullet$-algebra $P_\bullet$과, 모든 degree에서 surjective인 약한 동치 $P_\bullet\rightarrow C_\bullet$이다. $C_\bullet$이 ordinary ring $C$이면 $\pi_0(P_\bullet)\cong C$에서 $P_0\rightarrow C$가 surjective이고, degeneracy 때문에 모든 $P_n\rightarrow C$도 surjective이므로 약한 동치라는 조건만 확인하면 된다. 

Free simplicial resolution은 언제나 존재한다. 먼저 $S_n=C_n\setminus\{0\}$의 원소 $c$마다 변수 $x_c$를 두고 $x_0=0$으로 약속하여 $d_ix_c=x_{d_ic}$, $s_ix_c=x_{s_ic}$로 정의하면 free simplicial $A_\bullet$-algebra $P^{(0)}_\bullet$과 모든 degree에서 surjective인 morphism $P^{(0)}_\bullet\rightarrow C_\bullet$을 얻는다. $c\in C_n$의 face가 모두 $0$이면 $x_c$의 face도 모두 $0$이므로 이는 모든 $\pi_n$에서 surjective이다. 이제 모든 degree와 모든 $\pi_n$에서 surjective인 $P^{(r)}_\bullet\rightarrow C_\bullet$이 주어졌다 하고 그 kernel을 $K$라 하자. $\pi_n(P^{(r)}_\bullet)\rightarrow\pi_n(C_\bullet)$의 kernel의 원소는 face가 모두 $0$인 $z\in K_n$으로 대표된다. 이러한 $z$마다 degree $n+1$의 변수 $y_z$와 그 퇴화 $\eta^\ast y_z$ ($\eta:[m]\twoheadrightarrow[n+1]$)들을 더하고 $d_0y_z=z$, $d_iy_z=0$ ($i\geq1$)으로 정의하자. $z$의 face가 모두 $0$이므로 이는 simplicial identity를 만족하고, $y_z\mapsto0$으로 두면 $C_\bullet$으로의 morphism도 확장된다. 이렇게 얻은 $P^{(r+1)}_\bullet$에서는 $P^{(r)}_\bullet$에서 온 $\pi_n$의 kernel이 모두 $0$이 된다. Homology는 증가하는 합집합과 교환하므로 $P_\bullet=\bigcup_rP^{(r)}_\bullet$이 원하는 분해이다. 

이 분해는 homotopy를 무시하고 유일하다. 이는 다음 성질에서 나온다. $P_\bullet$이 free simplicial $A_\bullet$-algebra이고 $E_\bullet\rightarrow B_\bullet$이 모든 degree에서 surjective인 simplicial $A_\bullet$-algebra들의 약한 동치이면, 임의의 $P_\bullet\rightarrow B_\bullet$은 $P_\bullet\rightarrow E_\bullet$로 들어올려진다. $P_\bullet$의 변수들은 다른 변수의 퇴화가 아닌 변수들의 퇴화로 유일하게 적히므로, 이러한 변수 $s\in S_n$의 image를 $n$에 대한 귀납법으로 정하면 된다. 이미 정해진 $d_is$의 image를 $e_i$라 하고 $s$의 $B_n$에서의 image의 lifting $e'\in E_n$을 아무렇게나 택하면, $x_i=e_i-d_ie'$은 $i<j$일 때 $d_ix_j=d_{j-1}x_i$를 만족하는 $K=\ker(E_\bullet\rightarrow B_\bullet)$의 원소들이고, $d_iw=x_i$인 $w\in K_n$이 있으면 $e'+w$가 원하는 image이다. $w_0=0$, $w_{r+1}=w_r+s_r(x_r-d_rw_r)$로 두면 $w_n$은 $i<n$에 대하여 $d_iw_n=x_i$를 만족하고, 이 때 $x_n-d_nw_n$은 모든 face가 $0$인 $K_{n-1}$의 원소이다. $\pi_\ast(K)=0$이므로 $d_iv=0$ ($i<n$), $d_nv=x_n-d_nw_n$인 $v\in K_n$이 존재하고, $w=w_n+v$가 원하는 원소이다. 같은 계산은 $\pi_\ast(K)=0$이면 임의의 $Y\subseteq X$에 대하여 $Y\rightarrow K$가 $X$로 확장된다는 것도 보여준다. 

Simplicial set $X$에 대하여 $n$번째 항이 $\Hom(X\times\Delta^n,E_\bullet)$인 simplicial ring을 $E_\bullet^X$라 하자. 들어올린 두 morphism $P_\bullet\rightarrow E_\bullet$은 $B_\bullet$ 위에서 homotopic하다. 곧 그 둘을 양 끝으로 갖고 $B_\bullet^{\Delta^1}$로의 합성이 constant인 morphism $h:P_\bullet\rightarrow E_\bullet^{\Delta^1}$이 존재한다. 이는 $E_\bullet^{\Delta^1}\rightarrow(E_\bullet\times E_\bullet)\times_{B_\bullet\times B_\bullet}B_\bullet^{\Delta^1}$에 위의 성질을 적용하면 된다. 실제로 방금 본 확장 성질에 의하여 이 map은 모든 degree에서 surjective이고, 그 kernel은 $K^{\Delta^1}\rightarrow K\times K$의 kernel인데, 이 map은 surjective이고 양변의 homotopy group이 모두 $0$이므로 그 kernel의 homotopy group도 $0$이다. $h$는 각 $\sigma\in\Delta^1_n$마다 주어진 ring homomorphism $h_\sigma:P_n\rightarrow E_n$들이 simplicial 구조와 호환되는 것과 같은 자료이므로, ring에서 module로 가는 functor를 degree마다 적용하면 simplicial module들 사이의 simplicial homotopy를 얻는다. 특히 $C_\bullet$의 두 free simplicial resolution $P_\bullet,Q_\bullet$에 대하여 $C_\bullet$ 위의 morphism $P_\bullet\rightarrow Q_\bullet$과 $Q_\bullet\rightarrow P_\bullet$이 존재하고, 이들의 합성은 모두 identity와 $C_\bullet$ 위에서 homotopic하다. 

이제 $P_\bullet$이 free simplicial $k$-algebra이고 $S_\bullet$이 임의의 simplicial $k$-algebra일 때 mapping space는 

$$\operatorname{Map}(P_\bullet,S_\bullet)_n=\Hom_k(P_\bullet,S_\bullet^{\Delta^n})\tag{$\dagger$}$$

으로 주어진다. 이 또한 모형의 일부로 받아들인다. 일반적인 animated ring $R$에 대해서는 그 free simplicial resolution $P_\bullet$에 대하여 ($\dagger$)를 계산한다.

Animated ring $R$의 밑에 깔린 simplicial abelian group의 homotopy가 그 대상의 가장 기본적인 불변량이다.

::: 정의 5
Animated ring $R$을 simplicial commutative ring $R_\bullet$으로 실현했을 때, 그 밑에 깔린 simplicial abelian group의 *homotopy group*

$$\pi_i(R)=H_i\bigl(N(R_\bullet)\bigr)\qquad(i\geq0)$$

을 $R$의 homotopy group이라 부른다. Animated ring morphism $f:R\rightarrow S$가 *약한 동치<sub>weak equivalence</sub>*라는 것은 모든 $i$에 대하여 $\pi_i(f):\pi_i(R)\rightarrow\pi_i(S)$가 isomorphism인 것, 곧 $f$가 $\pi_\ast$-isomorphism인 것을 뜻한다.
:::

약한 동치인 두 실현은 같은 homotopy group을 가지므로 $\pi_i(R)$는 실현 $R_\bullet$의 선택에 무관하다. $\operatorname{Ani}(\mathrm{CRing}_k)$에서의 동치가 정확히 약한 동치이다. $\pi_0(R)$은 $R$이 나르는 <em-ko>고전적인 부분</em-ko>에 해당하고, 높은 $\pi_i$들은 ordinary ring에는 없던 정보이다. 다음 명제는 이 정보들이 어떤 대수 구조를 이루는지 밝힌다.

::: 명제 6
Animated ring $R$에 대하여 $\pi_0(R)$은 자연스럽게 ordinary commutative ring이 되고, $\pi_\ast(R)=\bigoplus_i\pi_i(R)$는 graded commutative ring이 된다. 특히 각 $\pi_i(R)$ ($i\geq1$)은 $\pi_0(R)$-module이다. Ordinary $k$-algebra는 정확히 $\pi_i=0$ ($i\geq1$)인 animated ring, 곧 *discrete*한 animated ring으로서 $\operatorname{Ani}(\mathrm{CRing}_k)$에 완전 충실하게 들어간다.
:::
::: 증명
$R_\bullet$을 $R$의 실현이라 하자. $d_0,d_1:R_1\rightarrow R_0$은 ring homomorphism이고 $d_0s_0=d_1s_0=\id$이므로, $a\in R_0$과 $x\in R_1$에 대하여 $a(d_0x-d_1x)=(d_0-d_1)(s_0(a)x)$이다. 곧 $\im(d_0-d_1)$은 $R_0$의 ideal이고, $\pi_0(R)=R_0/\im(d_0-d_1)$은 commutative ring이다. 일반적으로 $R_\bullet$의 곱셈 $R_\bullet\otimes R_\bullet\rightarrow R_\bullet$의 normalization에 [정리 3](#thm3){: data-lid="utxg4" }의 증명에서 본 shuffle map을 합성하면 chain map

$$N(R_\bullet)\otimes N(R_\bullet)\rightarrow N(R_\bullet)$$

을 얻는다. Shuffle map은 결합법칙을 만족하고, 두 성분을 바꿀 때 $x\in N_p$, $y\in N_q$에 대하여 부호 $(-1)^{pq}$만큼 바뀌므로, 이는 $N(R_\bullet)$을 graded commutative한 differential graded ring으로 만든다. 그 homology $\pi_\ast(R)$는 graded commutative ring이고, degree $0$에서의 곱은 $R_0$의 곱이 유도하는 것이므로 $\pi_i(R)$는 $\pi_0(R)$-module이다.

이제 ordinary $k$-algebra $R,S$에 대하여 $R$의 $k$ 위에서의 free simplicial resolution $P_\bullet$을 택하자. $\Delta^n\times\Delta^m$은 connected이므로 constant simplicial ring $S$에 대하여 $S^{\Delta^n}=S$이고, 따라서 ($\dagger$)에 의하여 $\operatorname{Map}(R,S)$는 집합 $\Hom_k(P_\bullet,S)$이다. 이 집합의 원소는 두 합성 $P_1\rightrightarrows P_0\rightarrow S$가 같은 $k$-algebra homomorphism $P_0\rightarrow S$와 같고, 이는 $\pi_0(P_\bullet)=R$에서 $S$로의 $k$-algebra homomorphism과 같다. 따라서 $\operatorname{Map}(R,S)\simeq\Hom_k(R,S)$이다. 마지막으로 $\pi_i(R)=0$ ($i\geq1$)이면 자연스러운 morphism $R_\bullet\rightarrow\pi_0(R)$이 약한 동치이므로, discrete한 animated ring은 모두 ordinary $k$-algebra와 동치이다.
:::

따라서 discrete한 대상만 볼 때 이 이론은 고전적 가환대수로 되돌아온다. 이제 animated ring들 사이에서 tensor product가 무엇이 되는지를 본다.

## 유도 텐서곱

Ordinary ring들의 범주에서 두 $A$-algebra $B,C$의 tensor product $B\otimes_AC$는 $A$ 아래에서의 pushout, 곧 coproduct이다. Animated 범주는 이 보편 성질을 그대로 물려받되, colimit을 homotopy colimit으로 해석한다.

이를 구체적으로 계산할 때에는 다음 사실을 반복하여 사용한다. $P_\bullet$이 simplicial ring이고 $M$이 simplicial $P_\bullet$-module이라 하자. 곧 각각의 $M_n$은 $P_n$-module이고 그 구조가 단체 연산과 호환된다. 각 $M_n$이 flat $P_n$-module이면, simplicial $P_\bullet$-module들의 약한 동치 $L\rightarrow L'$에 degree마다 tensor product를 취한 

$$M\otimes_{P_\bullet}L\rightarrow M\otimes_{P_\bullet}L'\tag{$\ddagger$}$$

도 약한 동치이다. 이를 보이자. Morphism $f:L\rightarrow L'$에 대하여 $L\otimes\mathbb{Z}[\Delta^1]$의 한쪽 끝을 $f$를 따라 $L'$에 붙이고 다른 쪽 끝을 $0$으로 보낸 simplicial module을 $\Cone(f)$라 하면, 그 normalized chain complex는 $N(f)$의 mapping cone과 quasi-isomorphic하므로 $f$가 약한 동치인 것은 $\pi_\ast(\Cone(f))=0$인 것과 동치이고, $M\otimes_{P_\bullet}\Cone(f)=\Cone(M\otimes_{P_\bullet}f)$이다. 따라서 $\pi_\ast(L)=0$일 때 $\pi_\ast(M\otimes_{P_\bullet}L)=0$임을 보이면 충분하다. $M_m$의 원소는 morphism $P_\bullet\otimes\mathbb{Z}[\Delta^m]\rightarrow M$과 같은 자료이므로, $P_\bullet\otimes\mathbb{Z}[\Delta^m]$ 꼴들의 direct sum $F_i$로 이루어진 exact sequence $\cdots\rightarrow F_1\rightarrow F_0\rightarrow M\rightarrow0$을 얻는다. 각 degree $n$에서 이는 flat module $M_n$의 free resolution이므로 $L_n$을 tensor한 뒤에도 exact이다. 한편 $F_i\otimes_{P_\bullet}L$은 $L\otimes\mathbb{Z}[\Delta^m]$ 꼴들의 direct sum이고, 그 normalized chain complex는 [정리 3](#thm3){: data-lid="xbqvg" }의 증명에서 받아들인 Eilenberg–Zilber 정리에 의하여 $N(L)\otimes N(\mathbb{Z}[\Delta^m])$과 chain homotopy equivalent이다. $N(\mathbb{Z}[\Delta^m])$은 free abelian group들의 bounded complex이므로 그 homology는 $0$이다. 따라서 $N(F_i\otimes_{P_\bullet}L)$들이 이루는 first quadrant double complex의 total complex는 $N(M\otimes_{P_\bullet}L)$과 quasi-isomorphic하고, 다른 한편으로 그 homology가 $0$이므로 $\pi_\ast(M\otimes_{P_\bullet}L)=0$이다.

::: 정의 7
Ring $A$와 $A$-algebra $B,C$에 대하여, 그 *derived tensor product<sub>유도 텐서곱</sub>* $B\otimes_A^{\mathbb{L}}C$는 animated ring들의 $\infty$-범주에서의 homotopy pushout

$$B\otimes_A^{\mathbb{L}}C=B\amalg_AC$$

으로 정의되는 animated ring이다. $A,B,C$가 animated ring일 때에도 같은 식으로 정의한다. 구체적으로 $B$의 $A$ 위에서의 free simplicial resolution $P_\bullet\rightarrow B$를 택하면 $B\otimes_A^{\mathbb{L}}C$는 $P_\bullet\otimes_AC$로 실현된다.
:::

{% diagram Math/Derived_Algebraic_Geometry/Animated_Rings-1.svg width="8.35em" alt="유도 tensor product의 homotopy pushout" %}

$P_\bullet\otimes_AC$가 homotopy pushout을 실현한다는 것은 다음과 같이 확인된다. $A,B,C$를 실현하는 simplicial ring들을 같은 기호로 적자. 우선 $P_\bullet\otimes_AC$는 분해를 바꾸면 simplicial homotopy equivalent한 것으로 바뀌고, $P_n$이 free $A_n$-module이므로 ($\ddagger$)에 의하여 $C$를 약한 동치인 $A$-algebra로 바꾸어도 약한 동치를 무시하고 변하지 않는다. $A'\rightarrow A$가 약한 동치이고 $P'_\bullet$이 $B$의 $A'$ 위에서의 free simplicial resolution이면, $P'_\bullet\otimes_{A'}A$는 다시 ($\ddagger$)에 의하여 $B$의 $A$ 위에서의 free simplicial resolution이므로 $A$를 바꾸어도 마찬가지이다. 따라서 $A$와 $C$가 free simplicial $k$-algebra라 해도 되고, 이 때 임의의 $S_\bullet$에 대하여

$$\operatorname{Map}(P_\bullet\otimes_AC,S_\bullet)=\operatorname{Map}(P_\bullet,S_\bullet)\times_{\operatorname{Map}(A,S_\bullet)}\operatorname{Map}(C,S_\bullet)$$

이다. $S_\bullet^{\Delta^n}\rightarrow S_\bullet^{\Lambda^n_i}$은 모든 degree에서 surjective인 약한 동치이므로, 앞에서 본 들어올림 성질에 의하여 $\operatorname{Map}(P_\bullet,S_\bullet)\rightarrow\operatorname{Map}(A,S_\bullet)$은 horn을 채울 수 있는 map, 곧 Kan fibration이다. Kan fibration을 따른 pullback은 homotopy pullback이라는 사실을 받아들이면, 우변은 homotopy pullback이고 $P_\bullet\otimes_AC$는 homotopy pushout의 universal property를 만족한다. 

Derived tensor product가 classical tensor product와 어떻게 다른지는 homotopy group에 나타난다.

::: 명제 8
Ordinary ring $A$와 ordinary $A$-algebra $B,C$에 대하여, derived tensor product의 homotopy group은 Tor로 주어진다.

$$\pi_n\bigl(B\otimes_A^{\mathbb{L}}C\bigr)\cong\Tor_n^A(B,C)\qquad(n\geq0)$$

특히 $\pi_0(B\otimes_A^{\mathbb{L}}C)=B\otimes_AC$는 classical tensor product이고, $B$나 $C$ 중 하나가 $A$ 위에서 flat이면 higher homotopy가 모두 소멸하여 derived tensor product는 classical tensor product와 약하게 동치이다.
:::
::: 증명
$P_\bullet\rightarrow B$를 $A$ 위에서의 free simplicial resolution이라 하면 [정의 7](#def7){: data-lid="vy7ja" }에 의하여 $B\otimes_A^{\mathbb{L}}C=P_\bullet\otimes_AC$이다. $N(P_\bullet)_n$은 [정리 3](#thm3){: data-lid="ggmmp" }의 증명에서 본 분해에 의하여 $P_n$의 direct summand이고, 이 분해는 $-\otimes_AC$와 교환하므로 $N(P_\bullet\otimes_AC)=N(P_\bullet)\otimes_AC$이다. 각 $P_n$은 polynomial $A$-algebra이므로 free $A$-module이고, 따라서 $N(P_\bullet)_n$은 projective이다. 또 $P_\bullet\rightarrow B$가 약한 동치이므로 $N(P_\bullet)$은 $B$의 projective resolution이다. 그럼 [\[호몰로지 대수학\] §Ext와 Tor, ⁋정의 2](/ko/math/homological_algebra/ext_and_tor#def2){: data-lid="3d48b" }의 $\Tor$ 정의에 의하여

$$\pi_n(P_\bullet\otimes_AC)=H_n\bigl(N(P_\bullet)\otimes_AC\bigr)=\Tor_n^A(B,C)$$

이다. $n=0$일 때 $\Tor_0^A(B,C)=B\otimes_AC$이고, $B$ 또는 $C$가 flat이면 $\Tor_n^A(B,C)=0$ ($n\geq1$)이므로 derived tensor product가 discrete해져 classical tensor product와 약하게 동치이다.
:::

곧 derived tensor product는 classical tensor product를 $\pi_0$으로 복원하면서 $\Tor$를 higher homotopy로 갖는다. 이 차이가 나타나는 가장 간단한 경우는 직선 위의 한 점을 자기 자신과 교차시키는 경우이다.

::: 예시 9 (점의 유도 자기교차)
$A=k[\x]$ 위에서 원점의 coordinate ring $k=k[\x]/(\x)$을 자기 자신과 유도적으로 텐서한 $k\otimes_{k[\x]}^{\mathbb{L}}k$를 계산한다. $\x$는 $k[\x]$의 nonzerodivisor이므로, [\[호몰로지 대수학\] §Ext와 Tor, ⁋정의 7](/ko/math/homological_algebra/ext_and_tor#def7){: data-lid="buaeo" }의 Koszul resolution

$$0\rightarrow k[\x]\overset{\times\x}{\rightarrow}k[\x]\rightarrow k\rightarrow0$$

이 $k$의 free $k[\x]$-module 분해를 준다. 여기에 $-\otimes_{k[\x]}k$를 적용하면 곱셈 $\times\x$가 $0$으로 가므로 미분이 사라진 complex $[k\overset{0}{\rightarrow}k]$를 얻고, 따라서

$$\pi_n\bigl(k\otimes_{k[\x]}^{\mathbb{L}}k\bigr)=\Tor_n^{k[\x]}(k,k)=\begin{cases}k&n=0,1\\0&n\geq2\end{cases}$$

이다. 곧 derived tensor product는 degree $0,1$에 각각 $k$를 갖는 nondiscrete animated ring이며, 그 homotopy ring은 하나의 degree $1$ generator $\varepsilon$이 만드는 exterior algebra

$$\pi_\ast\bigl(k\otimes_{k[\x]}^{\mathbb{L}}k\bigr)\cong\Lambda_k[\varepsilon],\qquad \lvert\varepsilon\rvert=1$$

이다. $\pi_2=0$이므로 $\varepsilon^2=0$이기 때문이다. 고전적으로는 $k\otimes_{k[\x]}k=k$뿐이므로, $\Spec k[\x]$ 안에서 원점을 자기 자신과 교차시킨 결과는 그저 원점으로 보인다. 그러나 derived tensor product에는 $\pi_1\cong k$가 더 있고, 이는 두 부분스킴이 기대한 차원보다 큰 차원에서 만난다는 것을 기록한다.
:::

## 완전한 여접 복합체

이제 목표였던 여접 복합체를 구성한다. Naive cotangent complex는 $B$를 polynomial algebra의 quotient로 한 번 표현한 뒤 conormal sequence의 두 항을 취한 것이었다 ([\[가환대수학\] §미분, ⁋정의 10](/ko/math/commutative_algebra/differentials#def10){: data-lid="21to7" }). 완전한 여접 복합체는 그 <em-ko>한 번의 표현</em-ko>을 simplicial 자유 분해로 승격하여, Kähler differential을 각 항에서 취한 뒤 normalize한다.

::: 정의 10
$A$-algebra $B$의 $A$ 위에서의 free simplicial resolution $P_\bullet\rightarrow B$를 택하자. 이때 $B$의 $A$ 위에서의 *cotangent complex<sub>여접 복합체</sub>* $\LL_{B/A}$는 각 항의 Kähler differential을 $B$로 base change한 simplicial $B$-module

$$\LL_{B/A}=\Omega_{P_\bullet/A}\otimes_{P_\bullet}B$$

를 Dold–Kan 대응을 통해 connective complex로 본 것, 곧 derived category $D(B)$의 대상이다.

$A\rightarrow B$가 animated ring morphism일 때에도 이를 simplicial ring morphism $A_\bullet\rightarrow B_\bullet$으로 실현하고, free simplicial resolution $P_\bullet\rightarrow B_\bullet$을 택하여 같은 식 $\LL_{B/A}=\Omega_{P_\bullet/A_\bullet}\otimes_{P_\bullet}B_\bullet$으로 정의한다. 이 때 $D(B)$는 [명제 6](#prop6){: data-lid="zzlca" }의 증명에서 얻은 differential graded ring $N(B_\bullet)$ 위의 differential graded module들을 quasi-isomorphism에서 localize한 $\infty$-범주이다.
:::

$D(B)$에 대해서는 다음의 약속을 둔다. Simplicial $B_\bullet$-module $M$은 shuffle map $N(B_\bullet)\otimes N(M)\rightarrow N(M)$을 통해 $D(B)$의 대상으로 보며, 이 대응은 simplicial $B_\bullet$-module들을 약한 동치에서 localize한 것과 $D(B)$의 connective한 대상들 사이의 동치를 준다는 사실을 받아들인다. $B$가 ordinary ring이면 $D(B)$의 homotopy category는 보통의 derived category이다. $M,M'\in D(B)$에 대하여 $\pi_i\operatorname{Map}(M,M')=\Hom_{D(B)}(M[i],M')$이고, $H_i(M)$과 $\pi_i(M)$은 같은 것을 뜻한다. Distinguished triangle은 $D(B)$에서의 homotopy pushout $M''\simeq0\amalg_{M'}M$이 주는 $M'\rightarrow M\rightarrow M''$이고, $D(B)$에서는 이러한 사각형이 homotopy pullback이기도 하다. $M\otimes_B^{\mathbb{L}}M'$은 $M$이 connective일 때 이를 각 항이 free인 simplicial $B_\bullet$-module로 실현하여 계산한다. 마지막으로 $B$에서 시작하여 shift와 cone, direct summand를 유한 번 취하여 얻어지는 $D(B)$의 대상을 *perfect complex*라 부른다. $B$가 ordinary ring이면 이는 finitely generated projective module들의 bounded complex와 quasi-isomorphic한 것과 같다.

각 $P_n$이 polynomial algebra이므로 $\Omega_{P_n/A}$는 free $P_n$-module이고, 따라서 $\Omega_{P_n/A}\otimes_{P_n}B$는 free $B$-module이다. 곧 $\LL_{B/A}$는 각 degree에서 free인 connective complex로 실현되며, 두 항만을 갖는 naive cotangent complex와 달리 모든 degree에 항을 가진다. 이 정의가 의미를 가지려면 분해의 선택에 무관해야 하고, 낮은 degree에서는 naive cotangent complex를 복원해야 한다.

::: 정리 11
[정의 10](#def10){: data-lid="jvnq9" }의 $\LL_{B/A}\in D(B)$는 free simplicial resolution $P_\bullet\rightarrow B$의 선택에 quasi-isomorphism을 무시하면 무관하다. 나아가 $A,B$가 ordinary ring이면

$$H_0(\LL_{B/A})\cong\Omega_{B/A}$$

이고, degree $1$ 이하의 절단은 naive cotangent complex와 일치한다.

$$\tau_{\leq1}\LL_{B/A}\simeq\NL_{B/A}$$
:::
::: 증명
$B$의 두 free simplicial resolution $P_\bullet,Q_\bullet$에 대하여, 앞에서 본 것과 같이 $B$ 위의 morphism $P_\bullet\rightarrow Q_\bullet$과 $Q_\bullet\rightarrow P_\bullet$이 존재하고 이들의 합성은 모두 $B$ 위에서 identity와 homotopic하다. $B$ 위의 $A$-algebra $P$에 $B$-module $\Omega_{P/A}\otimes_PB$를 대응시키는 functor를 항마다 적용하면 이 homotopy는 simplicial module들 사이의 simplicial homotopy로 옮겨지므로, $\Omega_{P_\bullet/A}\otimes_{P_\bullet}B$와 $\Omega_{Q_\bullet/A}\otimes_{Q_\bullet}B$는 simplicial homotopy equivalent이고 [정리 3](#thm3){: data-lid="cbxwi" }에 의하여 이들의 normalized chain complex는 chain homotopy equivalent이다.

이제 $A,B$가 ordinary ring이라 하자. $\Omega_{P_\bullet/A}\otimes_{P_\bullet}B$의 normalized chain complex를 $N_\bullet$이라 하면 $N_0=\Omega_{P_0/A}\otimes_{P_0}B$이고

$$\tau_{\leq1}\LL_{B/A}\simeq\bigl[N_1/\partial N_2\overset{\partial}{\rightarrow}N_0\bigr]$$

이다. $I=\ker(P_0\rightarrow B)$라 하면 $\pi_0(P_\bullet)=B$로부터 $I=\{d_0p-d_1p\mid p\in P_1\}$이고, $p\mapsto\overline{d_0p-d_1p}$는 $A$-derivation $P_1\rightarrow I/I^2$이며 simplicial identity에 의하여 $s_0$의 image와 $d_0-d_1+d_2$의 image 위에서 소멸한다. 따라서 이는 전사인 $B$-linear map

$$N_1/\partial N_2\rightarrow I/I^2,\qquad \overline{\dd{p}\otimes1}\mapsto\overline{d_0p-d_1p}\tag{$\ast$}$$

을 준다. 이것이 isomorphism임을 보이자. $B$-module $M$에 대하여 $B$-linear map $N_1/\partial N_2\rightarrow M$은 $D\circ s_0=0$과 $D\circ(d_0-d_1+d_2)=0$을 만족하는 $A$-derivation $D:P_1\rightarrow M$에 대응한다. $K=\ker(d_1:P_1\rightarrow P_0)$라 하면 $P_1=s_0(P_0)\oplus K$이므로 $D$는 $D\vert_K$로 결정되고, $d_0$은 $K$를 $I$ 위로 보낸다. 만일 $z\in K$가 $d_0z=0$을 만족하면, $\pi_1(P_\bullet)=0$이고 이를 submodule $\bigcap_{i\geq1}\ker(d_i)$들로 계산할 수 있으므로 $d_0w=z$이고 $d_1w=d_2w=0$인 $w\in P_2$가 존재하여 $D(z)=D(d_0w-d_1w+d_2w)=0$이다. 따라서 $D\vert_K$는 $d_0$을 거쳐 $I\rightarrow M$을 유도하고, $a\in P_0$과 $x\in K$에 대하여 $D(s_0(a)x)=aD(x)$이므로 이는 $P_0$-linear이며, $I$가 $M$ 위에 $0$으로 작용하므로 $I/I^2$를 지난다. 곧 모든 $N_1/\partial N_2\rightarrow M$이 ($\ast$)를 유일하게 지나므로 ($\ast$)는 isomorphism이다.

이 isomorphism을 통해 $\partial=d_0-d_1$은 $\overline{d_0p-d_1p}$를 $\dd{(d_0p-d_1p)}\otimes1$로 보내는 conormal morphism이 된다. $P_0\rightarrow B$는 polynomial algebra에 의한 presentation이고 naive cotangent complex는 presentation의 선택에 무관하므로 ([\[가환대수학\] §미분, ⁋정리 14](/ko/math/commutative_algebra/differentials#thm14){: data-lid="vvx13" })

$$\tau_{\leq1}\LL_{B/A}\simeq\bigl[I/I^2\overset{\overline{d}}{\rightarrow}\Omega_{P_0/A}\otimes_{P_0}B\bigr]=\NL_{B/A}$$

이고, [\[가환대수학\] §미분, ⁋명제 11](/ko/math/commutative_algebra/differentials#prop11){: data-lid="ok1ja" }에 의하여 $H_0(\LL_{B/A})\cong\Omega_{B/A}$이다.
:::

곧 완전한 여접 복합체는 naive cotangent complex의 정보를 낮은 degree에서 그대로 담으면서 higher homology를 더 갖는 대상이다. 변형이론이 요구했던 추이 삼각형은 이 higher homology까지 고려해야 성립한다.

$A,B$가 animated ring일 때 $\LL_{B/A}$는 이들을 실현하는 simplicial ring의 선택에도 의존하지 않는다. 우선 free simplicial algebra $S_\bullet\rightarrow R_\bullet$이 약한 동치이고 $R_\bullet\rightarrow B_\bullet$이 임의의 morphism이면 $\Omega_{R_\bullet/S_\bullet}\otimes_{R_\bullet}B_\bullet$의 homotopy group이 모두 $0$임을 보이자. ($\ddagger$)에 의하여 $R_\bullet\rightarrow R_\bullet\otimes_{S_\bullet}R_\bullet$은 약한 동치이므로 multiplication $R_\bullet\otimes_{S_\bullet}R_\bullet\rightarrow R_\bullet$도 약한 동치이고, 이는 둘째 성분을 통해 $R_\bullet$ 위의 algebra로 볼 때 $R_\bullet$의 $R_\bullet$ 위에서의 free simplicial resolution이다. $R_\bullet$ 자신도 그러한 resolution이므로, 위의 증명과 같이 $\Omega_{(R_\bullet\otimes_{S_\bullet}R_\bullet)/R_\bullet}\otimes B_\bullet\cong\Omega_{R_\bullet/S_\bullet}\otimes_{R_\bullet}B_\bullet$은 $\Omega_{R_\bullet/R_\bullet}\otimes_{R_\bullet}B_\bullet=0$과 simplicial homotopy equivalent이다. 이제 약한 동치 $A_\bullet\rightarrow A'_\bullet$, $B_\bullet\rightarrow B'_\bullet$이 $A_\bullet\rightarrow B_\bullet$과 $A'_\bullet\rightarrow B'_\bullet$에 호환된다 하고, $B_\bullet$의 $A_\bullet$ 위에서의 free simplicial resolution $P_\bullet$을 택하자. $S_\bullet=P_\bullet\otimes_{A_\bullet}A'_\bullet$은 free simplicial $A'_\bullet$-algebra이고 ($\ddagger$)에 의하여 $S_\bullet\rightarrow B'_\bullet$은 약한 동치이다. $B'_\bullet$의 $S_\bullet$ 위에서의 free simplicial resolution $R_\bullet$을 택하면 이는 $A'_\bullet$ 위에서의 free simplicial resolution이기도 하고, split short exact sequence 

$$0\rightarrow\Omega_{S_n/A'_n}\otimes_{S_n}R_n\rightarrow\Omega_{R_n/A'_n}\rightarrow\Omega_{R_n/S_n}\rightarrow0$$

에 $-\otimes_{R_n}B'_n$을 취하면 $\Omega_{S_\bullet/A'_\bullet}\otimes_{S_\bullet}B'_\bullet\rightarrow\LL_{B'/A'}$이 약한 동치임을 안다. 한편 $\Omega_{S_\bullet/A'_\bullet}\otimes_{S_\bullet}B'_\bullet\cong\Omega_{P_\bullet/A_\bullet}\otimes_{P_\bullet}B'_\bullet$이고, ($\ddagger$)에 의하여 이는 $\Omega_{P_\bullet/A_\bullet}\otimes_{P_\bullet}B_\bullet$과 약하게 동치이다.

또, 여접 복합체는 임의의 base change와 교환한다. Animated ring morphism $A\rightarrow A'$에 대하여 $B'=B\otimes_A^{\mathbb{L}}A'$이라 하고 $P_\bullet$을 $B$의 $A$ 위에서의 free simplicial resolution이라 하면, $P_\bullet\otimes_AA'$은 $B'$을 실현하는 free simplicial $A'$-algebra이고 $\Omega_{P_n\otimes_AA'/A'}\cong\Omega_{P_n/A}\otimes_AA'$이므로

$$\LL_{B'/A'}\simeq\LL_{B/A}\otimes_B^{\mathbb{L}}B'$$

이다.

::: 정리 12 (추이 삼각형)
Ring morphism의 사슬 $A\rightarrow B\rightarrow C$에 대하여, $D(C)$ 안의 distinguished triangle

$$\LL_{B/A}\otimes_B^{\mathbb{L}}C\rightarrow \LL_{C/A}\rightarrow \LL_{C/B}\rightarrow \LL_{B/A}\otimes_B^{\mathbb{L}}C[1]$$

이 존재한다. 이는 $A,B,C$가 animated ring일 때에도 성립한다. 특히 ordinary ring의 전사 $B\rightarrow C=B/I$에 대하여 $H_0(\LL_{C/B})=0$이고

$$H_1(\LL_{C/B})\cong I/I^2$$

이며, $I$가 국소적으로 유한한 길이의 regular sequence로 생성되면 여접 복합체는 conormal module의 shift

$$\LL_{C/B}\simeq (I/I^2)[1]$$

로 집중된다.
:::
::: 증명
$A$ 위에서의 free simplicial resolution $P_\bullet\rightarrow B$를 잡고, 합성 $P_\bullet\rightarrow B\rightarrow C$에 대하여 $C$의 $P_\bullet$ 위에서의 free simplicial resolution $Q_\bullet\rightarrow C$를 택하자. $P_\bullet$의 변수들과 $Q_\bullet$의 변수들을 합하면 $Q_\bullet$은 $C$의 $A$ 위에서의 free simplicial resolution이기도 하다. 또, $Q_n$은 free $P_n$-module이므로 ($\ddagger$)에 의하여 $Q_\bullet=Q_\bullet\otimes_{P_\bullet}P_\bullet\rightarrow Q_\bullet\otimes_{P_\bullet}B$는 약한 동치이다. 따라서 $Q_\bullet\otimes_{P_\bullet}B\rightarrow C$도 약한 동치이고, $Q_\bullet\rightarrow C$가 모든 degree에서 surjective이므로 $Q_\bullet\otimes_{P_\bullet}B$는 $C$의 $B$ 위에서의 free simplicial resolution이다. 한편 $Q_n$이 polynomial $P_n$-algebra이므로, 각 simplicial degree에서 [\[다중선형대수학\] §미분가군, ⁋명제 13](/ko/math/multilinear_algebra/differential_modules#prop13){: data-lid="pen4q" }의 transition exact sequence는 split short exact sequence

$$0\rightarrow\Omega_{P_n/A}\otimes_{P_n}Q_n\rightarrow\Omega_{Q_n/A}\rightarrow\Omega_{Q_n/P_n}\rightarrow0$$

이 된다. 여기에 $-\otimes_{Q_n}C$를 취한 것도 split short exact sequence이다. 첫째 항은 $(\Omega_{P_n/A}\otimes_{P_n}B)\otimes_BC$이고 $\Omega_{P_n/A}\otimes_{P_n}B$는 free $B$-module이므로 $\LL_{B/A}\otimes_B^{\mathbb{L}}C$를 실현한다. 둘째 항은 $\LL_{C/A}$를 실현하고, $\Omega_{Q_n/P_n}\otimes_{Q_n}C\cong\Omega_{(Q_n\otimes_{P_n}B)/B}\otimes C$이므로 셋째 항은 $\LL_{C/B}$를 실현한다. 이를 normalize하여 얻는 chain complex들의 short exact sequence가 위의 삼각형을 준다. $A,B,C$가 animated ring이면 이들을 simplicial ring으로 실현하여 각 degree에서 같은 논증을 하면 된다.

전사 $B\rightarrow C=B/I$의 경우, $B$ 자신을 변수가 없는 polynomial $B$-algebra로 보면 $B\rightarrow C$가 곧 $C$의 presentation이므로 $\NL_{C/B}=[I/I^2\rightarrow0]$이고, [정리 11](#thm11){: data-lid="1ox4k" }에 의하여 $H_0(\LL_{C/B})=0$, $H_1(\LL_{C/B})\cong I/I^2$이다. 

이제 $I$가 국소적으로 regular sequence로 생성된다 하자. $f\in B$에 대하여 $\LL_{C_f/B_f}\simeq\LL_{C/B}\otimes_CC_f$이고 $i\neq1$에 대하여 $H_i(\LL_{C/B})=0$인지는 국소적으로 확인할 수 있으므로, $I=(f_1,\ldots,f_r)$이 regular sequence로 생성된다 해도 된다. $\t_i\mapsto f_i$로 주어지는 $\mathbb{Z}[\t_1,\ldots,\t_r]\rightarrow B$에 대하여 $\mathbb{Z}=\mathbb{Z}[\t_1,\ldots,\t_r]/(\t_1,\ldots,\t_r)$로 보면, [\[가환대수학\] §코쥴 복합체, ⁋따름정리 8](/ko/math/commutative_algebra/koszul_complex#cor8){: data-lid="mp3e1" }에 의하여 $\Tor_i^{\mathbb{Z}[\t_1,\ldots,\t_r]}(\mathbb{Z},B)$는 $f_1,\ldots,f_r$의 Koszul homology이고, $f_1,\ldots,f_r$이 regular sequence이므로 이는 [\[가환대수학\] §코쥴 복합체, ⁋정리 7](/ko/math/commutative_algebra/koszul_complex#thm7){: data-lid="m1ppg" }에 의하여 $i\geq1$에서 $0$이다. 따라서 [명제 8](#prop8){: data-lid="vczsk" }에 의하여 $C\simeq\mathbb{Z}\otimes_{\mathbb{Z}[\t_1,\ldots,\t_r]}^{\mathbb{L}}B$이다. 사슬 $\mathbb{Z}\rightarrow\mathbb{Z}[\t_1,\ldots,\t_r]\rightarrow\mathbb{Z}$의 합성은 identity이므로 그 추이 삼각형에서 $\LL_{\mathbb{Z}/\mathbb{Z}[\t_1,\ldots,\t_r]}\simeq\mathbb{Z}^r[1]$이고, base change에 의하여 $\LL_{C/B}\simeq C^r[1]$이다. 곧 $\LL_{C/B}$의 homology는 $H_1$뿐이고 이는 $I/I^2$이다.
:::

추이 삼각형을 사용하면 여접 복합체를 실제로 계산할 수 있다. $B$를 polynomial algebra의 quotient로 나타내면, polynomial algebra의 여접 복합체는 $\Omega$뿐이고 quotient의 여접 복합체는 conormal module에서 시작하므로 이 둘로부터 $B$의 여접 복합체를 얻는다. 다음은 그 가장 간단한 예시이다.

::: 예시 13 (이중점의 여접 복합체)
$k$가 characteristic이 $2$가 아닌 field라 하고, affine 직선 위 원점의 이중점 $B=k[\x]/(\x^2)$을 생각하자. 사슬 $k\rightarrow k[\x]\rightarrow B$에 [정리 12](#thm12){: data-lid="s2iuu" }을 적용한다. $k[\x]$는 $k$ 위의 polynomial algebra이므로 그 자신이 free simplicial resolution이고, $\LL_{k[\x]/k}=\Omega_{k[\x]/k}=k[\x]\dd{\x}$는 degree $0$에 집중된 free module이다. 한편 $\x^2$은 $k[\x]$의 nonzerodivisor이므로, [정리 12](#thm12){: data-lid="p4njm" }에 의하여

$$\LL_{B/k[\x]}\simeq(I/I^2)[1]\simeq B[1],\qquad I=(\x^2)$$

이다. 따라서 $\LL_{B/k}$의 homology는 degree $0,1$에만 있고, [정리 11](#thm11){: data-lid="9mnub" }에 의하여 $\LL_{B/k}\simeq\NL_{B/k}$이다. 이는 두 항짜리 free complex이고 그 미분은 conormal morphism $\overline{d}:I/I^2\cong B\rightarrow(k[\x]\dd{\x})\otimes B=B\dd{\x}$, 곧 $\overline{\x^2}\mapsto \dd{(\x^2)}=2\x \dd{\x}$이다. 곧

$$\LL_{B/k}\simeq\Bigl[B\overset{\times2\x}{\rightarrow}B\dd{\x}\Bigr]$$

이고 (degree $1$에서 $0$으로), $2$가 $k$에서 invertible이므로 그 homology는

$$H_0(\LL_{B/k})=\coker(\times2\x)=B/(\x)=k\cong\Omega_{B/k},\qquad H_1(\LL_{B/k})=\ker(\times2\x)=\ann_B(\x)=(\x)\cong k$$

이다. 곧 $H_1(\LL_{B/k})\neq0$이고, 이는 다음 [명제 14](#prop14){: data-lid="bdvck" }에서 볼 것과 같이 $B$가 $k$ 위에서 smooth가 아니라는 것을 보여준다. $H_{\geq2}=0$이고 $\LL_{B/k}$는 perfect complex이다.
:::

이중점의 계산은 여접 복합체의 higher homology가 smoothness의 실패를 드러낸다는 것을 보여준다. 그러나 higher homology의 소멸만으로는 smoothness가 따라오지 않는다. 가령 node $B=k[\x,\y]/(\x\y)$에서는 $\LL_{B/k}\simeq[B\rightarrow B^2]$, $1\mapsto(\y,\x)$의 kernel이 $(\x)\cap(\y)=0$이므로 higher homology가 없지만 $B$는 smooth가 아니며, 이 때 smoothness의 실패는 $\Omega_{B/k}$가 projective가 아니라는 데에서 나타난다. 두 조건을 함께 요구하면 정확한 판정을 얻는다.

::: 명제 14 (매끄러움의 판정)
유한표현 $A$-algebra $B$에 대하여, 다음이 동치이다.

1. $B$가 $A$ 위에서 smooth하다.
2. $\LL_{B/A}$가 degree $0$에 집중되어 있고, $H_0(\LL_{B/A})=\Omega_{B/A}$가 finitely generated projective $B$-module이다.
:::
::: 증명
먼저 étale morphism $P\rightarrow B$에 대하여 $\LL_{B/P}\simeq0$임을 보이자. $B$는 $P$ 위에서 flat하므로 $S=B\otimes_PB$는 derived tensor product와 같고, [\[스킴\] §매끄러운 사상과 에탈 사상, ⁋명제 10](/ko/math/scheme_theory/smooth_and_etale_morphisms#prop10){: data-lid="llu7l" }에 의하여 multiplication $S\rightarrow B$는 idempotent $e\in S$에 의한 localization $S\rightarrow S[1/e]$이다. 그럼 $B$는 $S$ 위에서 flat이고 $B\otimes_S^{\mathbb{L}}B\simeq B$이므로 base change에 의하여 $\LL_{B/S}\simeq\LL_{B/B}\simeq0$이다. 이제 $b\mapsto b\otimes1$과 multiplication이 이루는 사슬 $B\rightarrow S\rightarrow B$의 합성은 $\id_B$이므로, [정리 12](#thm12){: data-lid="4i78e" }에 의하여 $\LL_{S/B}\otimes_S^{\mathbb{L}}B\simeq0$이다. 그런데 base change에 의하여 $\LL_{S/B}\simeq\LL_{B/P}\otimes_B^{\mathbb{L}}S$이므로 좌변은 $\LL_{B/P}$이다.

$(1)\Rightarrow(2)$. $B$가 smooth하면 [\[스킴\] §변형이론과 여접 복합체, ⁋명제 2](/ko/math/scheme_theory/deformation_theory#prop2){: data-lid="lhvqs" }에 의하여 $H_1(\NL_{B/A})=0$이고 $\Omega_{B/A}$가 finitely generated projective이다. Localization $B\rightarrow B_f$는 étale이므로 $\LL_{B_f/A}\simeq\LL_{B/A}\otimes_BB_f$이고, 따라서 $\LL_{B/A}$가 degree $0$에 집중되는지는 국소적으로 확인할 수 있다. [\[스킴\] §매끄러운 사상과 에탈 사상, ⁋정리 6](/ko/math/scheme_theory/smooth_and_etale_morphisms#thm6){: data-lid="xvf6t" }에 의하여 $B$는 국소적으로 $(A_a[\x_1,\ldots,\x_n]/(f_1,\ldots,f_c))_g$ 꼴이고 어떤 $c\times c$ Jacobian minor가 가역이다. 이 minor에 나타나지 않는 $n-c$개의 변수가 $A_a$ 위에서 생성하는 polynomial algebra를 $P$라 하면 $B$는 $P$ 위에서 étale하고, $A\rightarrow A_a$ 또한 étale이므로 $\LL_{P/A}\simeq\LL_{P/A_a}$이다. 그럼 $\LL_{B/P}\simeq0$이므로, 사슬 $A\rightarrow P\rightarrow B$에 [정리 12](#thm12){: data-lid="uc68z" }을 적용하면 $\LL_{B/A}\simeq \LL_{P/A}\otimes_P^{\mathbb{L}}B$를 얻는다. $P$는 $A_a$ 위의 polynomial algebra이므로 $\LL_{P/A}\simeq\Omega_{P/A}$가 degree $0$에 집중된 free module이고, $P\rightarrow B$가 étale하여 $\Omega_{P/A}\otimes_PB\cong\Omega_{B/A}$이므로 $\LL_{B/A}\simeq\Omega_{B/A}$도 degree $0$에 집중된다.

$(2)\Rightarrow(1)$. $\LL_{B/A}$가 degree $0$에 집중되면 [정리 11](#thm11){: data-lid="1cjr1" }에 의하여 $H_1(\NL_{B/A})\cong H_1(\LL_{B/A})=0$이고, $\Omega_{B/A}$는 가정에 의하여 finitely generated projective이다. 따라서 [\[스킴\] §변형이론과 여접 복합체, ⁋명제 2](/ko/math/scheme_theory/deformation_theory#prop2){: data-lid="eec8o" }에 의하여 $B$는 $A$ 위에서 smooth하다.
:::

이로써 여접 복합체는 변형이론이 요구한 세 가지, 곧 모든 degree에서의 homology, 추이 삼각형, 그리고 derived tensor product와의 정합성을 모두 만족하는 대상으로 완성되었다. Smoothness는 여접 복합체가 degree $0$의 finitely generated projective module이 되는 경우이고, singularity는 higher homology가 살아남거나 $\Omega_{B/A}$가 projective가 아닌 것으로 나타난다. Animated ring과 그 위의 여접 복합체는 이렇게 고전 가환대수를 homotopy 이론적으로 정련한 무대이며, 이 무대 위에서 quotient와 교차를 유도적으로 다루는 것이 derived algebraic geometry의 출발점이다.

---

**참고문헌**

**[Qui]** D. Quillen, *Homotopical algebra*, Lecture Notes in Mathematics 43, Springer, 1967. 또한 *On the (co-)homology of commutative rings*, Proc. Sympos. Pure Math. 17 (1970), 65–87.  
**[Ill]** L. Illusie, *Complexe cotangent et déformations I, II*, Lecture Notes in Mathematics 239, 283, Springer, 1971–1972.  
**[Lur]** J. Lurie, *Higher algebra* 및 *Higher topos theory*, [www.math.ias.edu/~lurie](https://www.math.ias.edu/~lurie).  
**[Toë]** B. Toën, *Derived algebraic geometry*, EMS Surveys in Mathematical Sciences 1 (2014), 153–240.  
**[Stacks]** The Stacks project authors, *The Stacks project*, [stacks.math.columbia.edu](https://stacks.math.columbia.edu).
